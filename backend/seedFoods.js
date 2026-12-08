
require('dotenv').config()
const mongoose = require('mongoose')
const Food = require('./models/Food')

const foods = [
  {
    id: 1,
    name: 'Cheese Pizza',
    category: 'Pizza',
    description: 'Delicious cheesy pizza',
    price: 199,
    rating: 4.8,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500'
  },
  {
    id: 2,
    name: 'Chicken Burger',
    category: 'Burger',
    description: 'Tasty chicken burger',
    price: 149,
    rating: 4.6,
    discount: '10% OFF',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'
  },
  {
    id: 3,
    name: 'Chicken Biryani',
    category: 'Biryani',
    description: 'Spicy and delicious biryani',
    price: 249,
    rating: 4.9,
    discount: '15% OFF',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500'
  },
  {
    id: 4,
    name: 'Margherita Pizza',
    category: 'Pizza',
    description: 'Classic cheese and tomato pizza',
    price: 179,
    rating: 4.5,
    discount: '10% OFF',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500'
  },
  {
    id: 5,
    name: 'Veg Burger',
    category: 'Burger',
    description: 'Fresh and crispy veg burger',
    price: 129,
    rating: 4.4,
    discount: '5% OFF',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500'
  },
  {
    id: 6,
    name: 'Chocolate Cake',
    category: 'Dessert',
    description: 'Rich and delicious chocolate cake',
    price: 159,
    rating: 4.7,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500'
  },
  {
    id: 7,
    name: 'Cold Coffee',
    category: 'Drinks',
    description: 'Chilled creamy cold coffee',
    price: 99,
    rating: 4.3,
    discount: '10% OFF',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
  }
]

async function seedFoods() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected!')

    await Food.deleteMany({})
    await Food.insertMany(foods)

    console.log('7 food items added successfully! 🍕')
  } catch (error) {
    console.log('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedFoods()
