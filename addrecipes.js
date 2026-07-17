import mongoose from 'mongoose'
import 'dotenv/config'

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

const recipes = [
  { id: 1, title: "Mushroom Risotto", description: "Creamy Italian rice dish with earthy mushrooms and parmesan.", people: 2, time: "45 min", calories: 430, mealType: "Dinner", steps: ["Heat the broth and keep it warm. Sauté onions and garlic in butter.", "Add the rice and toast for a minute, then add broth one ladle at a time.", "Stir in the mushrooms and parmesan until creamy. Season and serve."], image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400" },
  { id: 2, title: "Spaghetti Carbonara", description: "Classic Roman pasta with egg, cheese, and crispy pancetta.", people: 4, time: "30 min", calories: 600, mealType: "Dinner", steps: ["Cook the spaghetti in salted boiling water until al dente.", "Fry the pancetta until crispy. Whisk eggs with parmesan.", "Combine pasta, pancetta, and egg mixture off the heat until creamy."], image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400" },
  { id: 3, title: "Margherita Pizza", description: "Simple pizza with tomato, fresh mozzarella, and basil.", people: 3, time: "20 min", calories: 800, mealType: "Lunch", steps: ["Roll out the dough and spread tomato sauce evenly.", "Add fresh mozzarella and a drizzle of olive oil.", "Bake in a hot oven until golden, then top with fresh basil."], image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400" },
  { id: 4, title: "Chicken Curry", description: "Aromatic Indian curry with tender chicken and warm spices.", people: 4, time: "50 min", calories: 550, mealType: "Dinner", steps: ["Brown the chicken pieces and set aside.", "Sauté onions, garlic, ginger, and spices until fragrant.", "Add tomatoes and chicken, simmer until tender. Serve with rice."], image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400" },
  { id: 5, title: "Beef Tacos", description: "Mexican tacos with seasoned beef, salsa, and fresh toppings.", people: 3, time: "25 min", calories: 480, mealType: "Lunch", steps: ["Cook the ground beef with taco seasoning.", "Warm the tortillas and prepare the toppings.", "Assemble tacos with beef, salsa, and fresh vegetables."], image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400" },
  { id: 6, title: "Caesar Salad", description: "Crisp romaine with creamy Caesar dressing, croutons, and parmesan.", people: 2, time: "15 min", calories: 320, mealType: "Lunch", steps: ["Chop the romaine lettuce and toast the croutons.", "Whisk together the Caesar dressing.", "Toss everything with parmesan and serve immediately."], image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400" },
  { id: 7, title: "Pancakes", description: "Fluffy breakfast pancakes served with maple syrup and berries.", people: 4, time: "20 min", calories: 450, mealType: "Breakfast", steps: ["Mix the flour, eggs, milk, and baking powder into a batter.", "Cook spoonfuls on a hot greased pan until bubbles form, then flip.", "Serve stacked with maple syrup and fresh berries."], image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400" },
  { id: 8, title: "Sushi Rolls", description: "Fresh Japanese sushi with rice, seaweed, and assorted fillings.", people: 2, time: "60 min", calories: 380, mealType: "Dinner", steps: ["Cook and season the sushi rice, let it cool.", "Lay rice on a nori sheet and add your fillings.", "Roll tightly, slice into pieces, and serve with soy sauce."], image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400" },
  { id: 9, title: "Chocolate Cake", description: "Rich, moist chocolate cake with a smooth chocolate frosting.", people: 8, time: "70 min", calories: 520, mealType: "Dessert", steps: ["Mix the dry and wet ingredients into a smooth batter.", "Pour into a pan and bake until a toothpick comes out clean.", "Let cool, then spread with chocolate frosting."], image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
]

async function addrecipes() {
  await mongoose.connect(process.env.MONGO_URI)
  await Recipe.deleteMany({})
  await Recipe.insertMany(recipes)
  console.log('9 recipes added to database!')
  mongoose.disconnect()
}

addrecipes()