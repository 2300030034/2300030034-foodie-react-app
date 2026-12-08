require('dotenv').config()
const mongoose = require('mongoose')
const Food = require('./models/Food')
const Order = require('./models/Order')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Admin = require('./models/Admin')

const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
function verifyAdminToken(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Admin login required!'
    })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.admin = decoded
    next()

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired admin token!'
    })
  }
}
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required'
      })
    }

    const admin = await Admin.findOne({ username })

    if (!admin) {
      return res.status(401).json({
        message: 'Invalid username or password'
      })
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid username or password'
      })
    }

    const token = jwt.sign(
      {
        adminId: admin._id,
        username: admin.username
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )

    res.json({
      message: 'Login successful',
      token,
      username: admin.username
    })

  } catch (error) {
    console.error('Admin login error:', error)

    res.status(500).json({
      message: 'Server error during login'
    })
  }
})

app.get('/', (req, res) => {
  res.send('Foodie Backend is Running! 🍕')
})
app.post('/api/foods', verifyAdminToken, async (req, res) => {
  try {
    const newFood = new Food(req.body)
    const savedFood = await newFood.save()

    res.status(201).json(savedFood)
  } catch (error) {
    res.status(500).json({
      message: 'Error adding food',
      error: error.message
    })
  }
})
app.get('/api/foods', async (req, res) => {
  try {
    const foods = await Food.find()
    res.json(foods)
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching foods',
      error: error.message
    })
  }
})
app.post('/api/orders', async (req, res) => {
  try {
    const newOrder = new Order(req.body)

    const savedOrder = await newOrder.save()

    res.status(201).json(savedOrder)

  } catch (error) {
    res.status(500).json({
      message: 'Error saving order',
      error: error.message
    })
  }
})
app.get('/api/orders', verifyAdminToken, async (req, res) => {
  try {
    const orders = await Order.find()

    res.json(orders)

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching orders',
      error: error.message
    })
  }
})
app.delete('/api/orders/:id', verifyAdminToken, async (req, res) => {
  try {
    const deletedOrder = await Order.findOneAndDelete({
      id: Number(req.params.id)
    })

    if (!deletedOrder) {
      return res.status(404).json({
        message: 'Order not found'
      })
    }

    res.json({
      message: 'Order deleted successfully!'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting order',
      error: error.message
    })
  }
})
app.put('/api/orders/:id', verifyAdminToken, async (req, res) => {
  try {
    const updatedOrder = await Order.findOneAndUpdate(
      { id: Number(req.params.id) },
      { status: req.body.status },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      return res.status(404).json({
        message: 'Order not found'
      })
    }

    res.json(updatedOrder)

  } catch (error) {
    res.status(500).json({
      message: 'Error updating order',
      error: error.message
    })
  }
})
app.delete('/api/orders', verifyAdminToken, async (req, res) => {
  try {
    await Order.deleteMany({})

    res.json({
      message: 'All orders deleted successfully!'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting all orders',
      error: error.message
    })
  }
})
app.delete('/api/foods/:id', verifyAdminToken, async (req, res) => {
  try {
    const deletedFood = await Food.findByIdAndDelete(req.params.id)

    if (!deletedFood) {
      return res.status(404).json({
        message: 'Food not found'
      })
    }

    res.json({
      message: 'Food deleted successfully!'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting food',
      error: error.message
    })
  }
})

app.put('/api/foods/:id', verifyAdminToken, async (req, res) => {
  try {
    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!updatedFood) {
      return res.status(404).json({
        message: 'Food not found'
      })
    }

    res.json(updatedFood)

  } catch (error) {
    console.error('Update food error:', error)

    res.status(500).json({
      message: 'Error updating food',
      error: error.message
    })
  }
})

const PORT = 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully! ❤️')

    app.listen(PORT, () => {
      console.log(`Foodie server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.log('MongoDB connection error:', error)
  })
