import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/recipes', (req, res) => {
  res.send('Hello World')
})

app.get('/recipes/:id', (req, res) => {
  res.send('Hello World')
})

app.post('/recipes/new', (req, res) => {
  res.send('Hello World')
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
