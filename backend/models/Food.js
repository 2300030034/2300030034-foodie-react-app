const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
  id: Number,
  name: String,
  category: String,
  description: String,
  price: Number,
  rating: Number,
  discount: String,
  image: String
})

const Food = mongoose.model('Food', foodSchema)

module.exports = Food