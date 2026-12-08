require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const Admin = require('./models/Admin')

async function createAdmin() {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
    console.log('Admin credentials are missing in .env')
    process.exitCode = 1
    return
  }

  try {
    await mongoose.connect(process.env.MONGO_URI)

    const existingAdmin = await Admin.findOne({
      username: process.env.ADMIN_USERNAME
    })

    if (existingAdmin) {
      console.log('Admin account already exists.')
      return
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    )

    await Admin.create({
      username: process.env.ADMIN_USERNAME,
      password: hashedPassword
    })

    console.log('Admin account created successfully! ❤️')
  } catch (error) {
    console.error('Admin creation error:', error)
    process.exitCode = 1
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
  }
}

createAdmin()