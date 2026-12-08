const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: String,
  phone: String,
  address: String,
  total: Number,

  items: [{
    id: Number,
    name: String,
    category: String,
    description: String,
    price: Number,
    rating: Number,
    discount: String,
    image: String,
    quantity: Number
  }],

  date: String,

  status: {
    type: String,
    default: 'Pending'
  }
})

const Order = mongoose.model('Order', orderSchema)

module.exports = Order