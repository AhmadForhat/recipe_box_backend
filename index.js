import express from 'express'
import cors from 'cors'
import mongoose, { Types } from 'mongoose'
import { v2 as cloudinary } from 'cloudinary';
import { v4 as uuidv4 } from 'uuid';
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT || 3000

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

app.use(express.json({ limit: '10mb' }));
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB error:', err.message))

const recipeSchema = new mongoose.Schema({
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
    const requestedId = new Types.ObjectId(req.params.id)

    const recipe = await Recipe.findById(requestedId)
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' })
    }
    res.json(recipe)
  } catch (err) {
    console.log("GET error:", err.message)
    res.status(500).json({ message: err.message })
  }
})

app.post('/recipes/new', async (req, res) => {
  try {
    const imageId = uuidv4();
    await cloudinary.uploader.upload(req.body.image, { public_id: imageId });

    const optimizeUrl = cloudinary.url(imageId, {
      fetch_format: 'auto',
      quality: 'auto',
    });

    const newRecipe = new Recipe({ ...req.body, image: optimizeUrl });
    const saved = await newRecipe.save();
    res.status(201).json(saved);
  } catch (err) {
    console.log("POST error:", err.message)
    res.status(400).json({ message: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

