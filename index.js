import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB error:', err.message))

const recipeSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String },
  people: { type: Number },
  time: { type: String },
  calories: { type: Number },
  mealType: { type: String },
  image: { type: String },
  steps: [{ type: String }],
})

const Recipe = mongoose.model('Recipe', recipeSchema)

app.get('/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find()
    res.json(recipes)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

app.get('/recipes/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findOne({ id: req.params.id })
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' })
    }
    res.json(recipe)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

app.post('/recipes/new', async (req, res) => {
  try {
    const lastRecipe = await Recipe.findOne().sort({ id: -1 })
    const nextId = lastRecipe ? lastRecipe.id + 1 : 1

    const newRecipe = new Recipe({ ...req.body, id: nextId })
    const saved = await newRecipe.save()
    res.status(201).json(saved)
  } catch (err) {
    console.log("POST error:", err.message)
    res.status(400).json({ message: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

