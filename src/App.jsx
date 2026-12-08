
import { useState, useEffect } from 'react'
import './App.css'
import EditFood from './pages/EditFood'

function App() {
  const [cart, setCart] = useState([])
  const [foods, setFoods] = useState([])
const [loadingFoods, setLoadingFoods] = useState(true)
useEffect(() => {
  fetch('https://foodie-backend-sai.onrender.com/api/foods')
    .then(response => response.json())
    .then(data => {
      setFoods(data)
      setLoadingFoods(false)
    })
    .catch(error => {
      console.error('Error fetching foods:', error)
      setLoadingFoods(false)
    })
}, [])
  const [showCart, setShowCart] = useState(false)
  const [customerName, setCustomerName] = useState('')
const [phone, setPhone] = useState('')
const [address, setAddress] = useState('')
const [showCheckout, setShowCheckout] = useState(false)
const [showAdmin, setShowAdmin] = useState(false)
const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)

const [adminUsername, setAdminUsername] = useState('')
const [adminPassword, setAdminPassword] = useState('')
const [adminToken, setAdminToken] = useState('')
const [showPassword, setShowPassword] = useState(false)
const [showContact, setShowContact] = useState(false)
const [adminTab, setAdminTab] = useState('Dashboard')
const [foodName, setFoodName] = useState('')
const [foodCategory, setFoodCategory] = useState('Pizza')
const [editingFoodId, setEditingFoodId] = useState(null)
const [isEditingFood, setIsEditingFood] = useState(false)
const [showEditFoodPage, setShowEditFoodPage] = useState(false)
const [foodDescription, setFoodDescription] = useState('')
const [foodPrice, setFoodPrice] = useState('')
const [foodRating, setFoodRating] = useState('4.5')
const [foodDiscount, setFoodDiscount] = useState('')
const [foodImage, setFoodImage] = useState('')
const [complaintFilter, setComplaintFilter] = useState('All')
const [orderPlaced, setOrderPlaced] = useState(false)
const [orderDetails, setOrderDetails] = useState(null)
const [orders, setOrders] = useState([])

const [complaints, setComplaints] = useState(() => {
  const savedComplaints = localStorage.getItem('foodieComplaints')

  return savedComplaints ? JSON.parse(savedComplaints) : []
})
useEffect(() => {
  localStorage.setItem(
    'foodieComplaints',
    JSON.stringify(complaints)
  )
}, [complaints])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [orderType, setOrderType] = useState('Delivery')
  const [location, setLocation] = useState('')
  const [complaintName, setComplaintName] = useState('')
const [complaintPhone, setComplaintPhone] = useState('')
const [complaintSubject, setComplaintSubject] = useState('')
const [complaintMessage, setComplaintMessage] = useState('')

async function clearOrders() {
  const confirmClear = window.confirm(
    'Are you sure you want to delete ALL orders?'
  )

  if (!confirmClear) return

try {
  const response = await fetch(
    'https://foodie-backend-sai.onrender.com/api/orders',
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    }
  )

    if (!response.ok) {
      throw new Error('Failed to clear orders')
    }

    setOrders([])

    alert('All orders cleared successfully! ❤️')

  } catch (error) {
    console.error('Clear orders error:', error)
    alert('Unable to clear orders. Please try again!')
  }
}
async function fetchAdminOrders(token) {
  try {
    const response = await fetch(
      'https://foodie-backend-sai.onrender.com/api/orders',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch orders')
    }

    const data = await response.json()
    setOrders(data)

  } catch (error) {
    console.error('Error fetching admin orders:', error)
    alert('Unable to load customer orders!')
  }
}
async function handleAdminLogin() {
  try {
    const response = await fetch(
      'https://foodie-backend-sai.onrender.com/api/admin/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: adminUsername,
          password: adminPassword
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      alert(data.message || 'Invalid username or password!')
      return
    }

setAdminToken(data.token)
await fetchAdminOrders(data.token)
setIsAdminLoggedIn(true)
setShowAdmin(true)
    setAdminUsername('')
    setAdminPassword('')

    alert('Admin login successful! ❤️')

  } catch (error) {
    console.error('Admin login error:', error)
    alert('Unable to connect to server!')
  }
}
useEffect(() => {
  if (!adminToken) return

  const timer = setTimeout(() => {
handleAdminLogout('Your admin session has expired. Please log in again!')
  }, 60 * 60 * 1000)

  return () => clearTimeout(timer)
}, [adminToken])
function handleAdminLogout(message = 'Admin logged out successfully! 👋') {
  setIsAdminLoggedIn(false)
  setAdminToken('')
  setShowAdmin(false)
  setAdminTab('Dashboard')
alert(message)
}
function submitComplaint(complaint) {
  setComplaints(prevComplaints => [
    ...prevComplaints,
    {
      id: Date.now(),
      name: complaint.name,
      phone: complaint.phone,
      subject: complaint.subject,
      message: complaint.message,
      date: new Date().toLocaleString(),
      status: 'Open'
    }
  ])

  alert('Your complaint submitted successfully! ❤️')
}
function resolveComplaint(complaintId) {
  setComplaints(prevComplaints =>
    prevComplaints.map(complaint =>
      complaint.id === complaintId
        ? { ...complaint, status: 'Resolved' }
        : complaint
    )
  )
}

function deleteComplaint(complaintId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this complaint?'
  )

  if (confirmDelete) {
    setComplaints(prevComplaints =>
      prevComplaints.filter(
        complaint => complaint.id !== complaintId
      )
    )
  }
}
async function deleteOrder(orderId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this order?'
  )

  if (!confirmDelete) return

  try {
const response = await fetch(
  `https://foodie-backend-sai.onrender.com/api/orders/${orderId}`,
  {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${adminToken}`
    }
  }
)

    if (!response.ok) {
      throw new Error('Failed to delete order')
    }

    setOrders(prevOrders =>
      prevOrders.filter(order => order.id !== orderId)
    )

    alert('Order deleted successfully! ❤️')

  } catch (error) {
    console.error('Delete order error:', error)
    alert('Unable to delete order. Please try again!')
  }
}
async function updateOrderStatus(orderId, newStatus) {
  try {
    const response = await fetch(
      `https://foodie-backend-sai.onrender.com/api/orders/${orderId}`,
      {
        method: 'PUT',
headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${adminToken}`
},
        body: JSON.stringify({ status: newStatus })
      }
    )

    if (!response.ok) {
      throw new Error('Failed to update order status')
    }

    const updatedOrder = await response.json()

    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? updatedOrder : order
      )
    )

    alert('Order status updated successfully! ❤️')
  } catch (error) {
    console.error('Status update error:', error)
    alert('Unable to update order status. Please try again!')
  }
}
  function addToCart(food) {
    const existing = cart.find(item => item.name === food.name)

    if (existing) {
      setCart(cart.map(item =>
        item.name === food.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...food, quantity: 1 }])
    }
  }
  async function deleteFood(foodId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this food?'
  )

  if (!confirmDelete) return

  try {
const response = await fetch(
  `https://foodie-backend-sai.onrender.com/api/foods/${foodId}`,
  {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${adminToken}`
    }
  }
)

    if (!response.ok) {
      throw new Error('Failed to delete food')
    }

    setFoods(prevFoods =>
      prevFoods.filter(food => food._id !== foodId)
    )

    alert('Food deleted successfully! ❤️')

  } catch (error) {
    console.error('Delete food error:', error)
    alert('Unable to delete food!')
  }
}
function startEditFood(food) {
  setEditingFoodId(food._id)

  setFoodName(food.name)
  setFoodCategory(food.category)
  setFoodDescription(food.description)
  setFoodPrice(String(food.price))
  setFoodRating(String(food.rating))
  setFoodDiscount(
    food.discount === 'No Discount' ? '' : food.discount
  )
  setFoodImage(food.image)

  setIsEditingFood(true)
  setShowEditFoodPage(true)
}

async function updateFood() {
  if (
    !foodName.trim() ||
    !foodDescription.trim() ||
    !foodPrice ||
    !foodImage.trim()
  ) {
    alert('Please fill all food details!')
    return
  }

  const updatedFood = {
    name: foodName,
    category: foodCategory,
    description: foodDescription,
    price: Number(foodPrice),
    rating: Number(foodRating),
    discount: foodDiscount || 'No Discount',
    image: foodImage
  }

  try {
    const response = await fetch(
      `https://foodie-backend-sai.onrender.com/api/foods/${editingFoodId}`,
      {
        method: 'PUT',
headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${adminToken}`
},
        body: JSON.stringify(updatedFood)
      }
    )

    if (!response.ok) {
      throw new Error('Failed to update food')
    }

    const savedFood = await response.json()

    setFoods(prevFoods =>
      prevFoods.map(food =>
        food._id === editingFoodId ? savedFood : food
      )
    )

    setEditingFoodId(null)
    setIsEditingFood(false)
    setShowEditFoodPage(false)

    setFoodName('')
    setFoodCategory('Pizza')
    setFoodDescription('')
    setFoodPrice('')
    setFoodRating('4.5')
    setFoodDiscount('')
    setFoodImage('')

    alert('Food updated successfully! ❤️')

  } catch (error) {
    console.error('Update food error:', error)
    alert('Unable to update food!')
  }
}

  async function addFood() {
  if (
    !foodName.trim() ||
    !foodDescription.trim() ||
    !foodPrice ||
    !foodImage.trim()
  ) {
    alert('Please fill all food details!')
    return
  }
  const newFood = {
    name: foodName,
    category: foodCategory,
    description: foodDescription,
    price: Number(foodPrice),
    rating: Number(foodRating),
    discount: foodDiscount || 'No Discount',
    image: foodImage
  }

  try {
    const response = await fetch('https://foodie-backend-sai.onrender.com/api/foods', {
      method: 'POST',
headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${adminToken}`
},
      body: JSON.stringify(newFood)
    })

    if (!response.ok) {
      throw new Error('Failed to add food')
    }

    const savedFood = await response.json()

    setFoods(prevFoods => [...prevFoods, savedFood])

    setFoodName('')
    setFoodCategory('Pizza')
    setFoodDescription('')
    setFoodPrice('')
    setFoodRating('4.5')
    setFoodDiscount('')
    setFoodImage('')

    alert('New food added successfully! ❤️')

  } catch (error) {
    console.error('Add food error:', error)
    alert('Unable to add food. Please try again!')
  }
}
  function reorderItems(order) {
  order.items.forEach(item => {
    const food = foods.find(
      food => food.name === item.name
    )

    if (food) {
      setCart(prevCart => {
        const existing = prevCart.find(
          cartItem => cartItem.name === food.name
        )

        if (existing) {
          return prevCart.map(cartItem =>
            cartItem.name === food.name
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity + item.quantity
                }
              : cartItem
          )
        }

        return [
          ...prevCart,
          { ...food, quantity: item.quantity }
        ]
      })
    }
  })

  alert('Previous order added to your cart! 🛒')
}

  function changeQuantity(name, amount) {
    setCart(cart
      .map(item =>
        item.name === name
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter(item => item.quantity > 0)
    )
  }

async function placeOrder() {

  if (
    customerName.trim() === '' ||
    phone.trim() === '' ||
    address.trim() === ''
  ) {
    alert('Please fill all customer details!')
    return
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert('Please enter a valid 10-digit mobile number!')
    return
  }

  const newOrder = {
    id: Date.now(),
    name: customerName,
    phone: phone,
    address: address,
    total: grandTotal,
    items: [...cart],
    date: new Date().toLocaleString(),
    status: 'Pending'
  }

  try {
    const response = await fetch('https://foodie-backend-sai.onrender.com/api/orders', {
      method: 'POST',
headers: {
  'Content-Type': 'application/json'
},
      body: JSON.stringify(newOrder)
    })

    if (!response.ok) {
      throw new Error('Failed to save order')
    }

    const savedOrder = await response.json()

    setOrderDetails(savedOrder)
    setOrderPlaced(true)

    setCart([])
    setCustomerName('')
    setPhone('')
    setAddress('')

    setShowCheckout(false)
    setShowCart(false)

    alert('Your order has been placed successfully! 🎉')

  } catch (error) {
    console.error('Order error:', error)
    alert('Unable to place order. Please try again!')
  }
}

const totalOrders = orders.length

const totalRevenue = orders.reduce(
  (sum, order) => sum + order.total,
  0
)

const totalCustomers = new Set(
  orders.map(order => order.phone)
).size
const totalComplaints = complaints.length

const openComplaints = complaints.filter(
  complaint => (complaint.status || 'Open') === 'Open'
).length

const resolvedComplaints = complaints.filter(
  complaint => complaint.status === 'Resolved'
).length

const resolutionRate = totalComplaints === 0
  ? 0
  : Math.round((resolvedComplaints / totalComplaints) * 100)

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

const deliveryCharge = totalPrice === 0 ? 0 : 40

const discount = totalPrice >= 500 ? 50 : 0

const grandTotal = totalPrice + deliveryCharge - discount


  
const filteredFoods = foods.filter(food => {
  const matchesCategory =
    selectedCategory === 'All' ||
    food.category === selectedCategory

  const matchesSearch =
    food.name.toLowerCase().includes(searchTerm.toLowerCase())

  return matchesCategory && matchesSearch
})
if (showEditFoodPage) {
  return (
    <EditFood
      foodName={foodName}
      setFoodName={setFoodName}
      foodCategory={foodCategory}
      setFoodCategory={setFoodCategory}
      foodDescription={foodDescription}
      setFoodDescription={setFoodDescription}
      foodPrice={foodPrice}
      setFoodPrice={setFoodPrice}
      foodRating={foodRating}
      setFoodRating={setFoodRating}
      foodDiscount={foodDiscount}
      setFoodDiscount={setFoodDiscount}
      foodImage={foodImage}
      setFoodImage={setFoodImage}
      updateFood={updateFood}
      onBack={() => setShowEditFoodPage(false)}
    />
  )
}
if (loadingFoods) {
  return <h2>Loading Foodie Menu... 🍕</h2>
}
if (showCart) {
  return (
    <div className="website">
      <main className="main-container">
        <section className="cart-summary">
          <h2>🛒 My Shopping Cart</h2>

          <button onClick={() => setShowCart(false)}>
            ← Continue Shopping
          </button>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <h1>🛒</h1>
              <h2>Your Cart is Empty!</h2>
              <p>Looks like you haven't added anything yet.</p>
              <button onClick={() => setShowCart(false)}>
                Explore Food 🍕
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.name}>
                <strong>{item.name}</strong>
                <p>₹{item.price} × {item.quantity}</p>

                <button onClick={() => changeQuantity(item.name, -1)}> - </button>
                <strong>{item.quantity}</strong>
                <button onClick={() => changeQuantity(item.name, 1)}> + </button>

                <button onClick={() =>
                  setCart(cart.filter(food => food.name !== item.name))
                }>
                  Remove
                </button>
              </div>
            ))
          )}


<div className="checkout-summary">
  <h3>Order Summary 🧾</h3>

  <div>
    <span>Subtotal</span>
    <strong>₹{totalPrice}</strong>
  </div>

  <div>
    <span>Delivery Charges</span>
    <strong>₹{deliveryCharge}</strong>
  </div>

  <div>
    <span>Discount</span>
    <strong className="discount-price">-₹{discount}</strong>
  </div>

  <hr />

  <h2>Grand Total: ₹{grandTotal}</h2>

<button
  className="checkout-btn"
  disabled={cart.length === 0}
  onClick={() => setShowCheckout(true)}
>
  Proceed to Checkout 🚀
</button>

</div>

{showCheckout && (
  <div className="checkout-form">
    <h2>Customer Details 📝</h2>

    <label>Full Name</label>
    <input
      type="text"
      placeholder="Enter your name"
      value={customerName}
      onChange={e => setCustomerName(e.target.value)}
    />

    <label>Mobile Number</label>
    <input
      type="tel"
      placeholder="Enter mobile number"
      value={phone}
      onChange={e => setPhone(e.target.value)}
    />

    <label>Delivery Address</label>
    <textarea
      placeholder="Enter your full address"
      value={address}
      onChange={e => setAddress(e.target.value)}
    />

    <button
      className="checkout-btn"
      onClick={placeOrder}
    >
      Place Order 🎉
    </button>
  </div>
)}

        </section>

      </main>
    </div>
  )
}
if (showAdmin && !isAdminLoggedIn) {
  if (showCart) {
  return (
    <div className="website">
      <main className="main-container">
        <section className="cart-summary">
          <h2>🛒 My Shopping Cart</h2>

          <button onClick={() => setShowCart(false)}>
            ← Continue Shopping
          </button>

          {cart.length === 0 ? (
            <div className="empty-cart">
  <h1>🛒</h1>
  <h2>Your Cart is Empty!</h2>
  <p>Looks like you haven't added anything yet.</p>
  <button onClick={() => setShowCart(false)}>
    Explore Food 🍕
  </button>
</div>
          ) : (
            cart.map(item => (
<div className="cart-item" key={item.name}>
  <div className="cart-item-details">
    <img
      src={item.image}
      alt={item.name}
      className="cart-food-image"
    />

    <div>
      <h3>{item.name}</h3>
      <p>₹{item.price} per item</p>
      <strong>₹{item.price * item.quantity}</strong>
    </div>
  </div>

  <div className="cart-actions">
    <button onClick={() => changeQuantity(item.name, -1)}>
      −
    </button>

    <strong>{item.quantity}</strong>

    <button onClick={() => changeQuantity(item.name, 1)}>
      +
    </button>

    <button
      className="remove-cart-btn"
      onClick={() =>
        setCart(cart.filter(food => food.name !== item.name))
      }
    >
      Remove
    </button>
  </div>
</div>
            ))
          )}

          <h2>Grand Total: ₹{grandTotal}</h2>
<button
  className="checkout-btn"
  disabled={cart.length === 0}
  onClick={() => setShowCheckout(true)}
>
  Proceed to Checkout 🚀
</button>

        </section>
      </main>
    </div>
  )
}
  return (
    <div className="website">
      <main className="main-container">
        <section className="contact-section">

          <button
            className="back-button"
            onClick={() => setShowAdmin(false)}
          >
            ← Back to Website
          </button>

          <div className="contact-form">
            <h2>🔐 Admin Login</h2>
            <p>Only authorized administrators can access this page.</p>

            <input
              type="text"
              placeholder="Enter admin username"
              value={adminUsername}
              onChange={e => setAdminUsername(e.target.value)}
            />

<div className="password-input-container">
  <input
    type={showPassword ? 'text' : 'password'}
    value={adminPassword}
    onChange={(e) => setAdminPassword(e.target.value)}
    placeholder="Enter admin password"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? 'Hide' : 'Show'}
  </button>
</div>

            <button onClick={handleAdminLogin}>
              Login to Dashboard 🚀
            </button>
          </div>

        </section>
      </main>
    </div>
  )
}
if (showContact) {
  return (
    <div className="website">
      <main className="main-container">

        <section className="contact-section">

<button
  className="back-button"
  onClick={() => setShowContact(false)}
>
  ← Back to Website
</button>

          <h2>📞 Contact Us</h2>
          <p>Have a problem? We're here to help!</p>

          <div className="contact-form">

            <h3>Submit Your Complaint 📝</h3>

            <input
              type="text"
              placeholder="Enter your name"
              value={complaintName}
              onChange={e => setComplaintName(e.target.value)}
            />

            <input
              type="tel"
              placeholder="Enter mobile number"
              value={complaintPhone}
              onChange={e => setComplaintPhone(e.target.value)}
            />

            <input
              type="text"
              placeholder="Complaint subject"
              value={complaintSubject}
              onChange={e => setComplaintSubject(e.target.value)}
            />

            <textarea
              placeholder="Describe your problem..."
              value={complaintMessage}
              onChange={e => setComplaintMessage(e.target.value)}
            />

            <button onClick={() => {
              if (
                !complaintName.trim() ||
                !complaintPhone.trim() ||
                !complaintSubject.trim() ||
                !complaintMessage.trim()
              ) {
                alert('Please fill all details!')
                return
              }

              if (!/^[0-9]{10}$/.test(complaintPhone)) {
                alert('Enter a valid 10-digit mobile number!')
                return
              }

              submitComplaint({
                name: complaintName,
                phone: complaintPhone,
                subject: complaintSubject,
                message: complaintMessage
              })

              setComplaintName('')
              setComplaintPhone('')
              setComplaintSubject('')
              setComplaintMessage('')
            }}>
              Submit Complaint 🚀
            </button>

          </div>

        </section>

      </main>
    </div>
  )
}
if (showAdmin && isAdminLoggedIn) {
  return (
    <div className="website">
      <main className="main-container">

        <section className="admin-dashboard">

          <button onClick={handleAdminLogout}>
  🚪 Logout
</button>

          <h2>📊 Admin Dashboard</h2>

          <p>Welcome to Foodie Admin Panel!</p>
          <nav className="admin-nav">

<a
  href="#admin-overview"
  onClick={() => setAdminTab('Dashboard')}
>
  📊 Dashboard
</a>

<a
  href="#admin-orders"
  onClick={() => setAdminTab('Orders')}
>
  📦 Orders
</a>

<a
  href="#admin-customers"
  onClick={() => setAdminTab('Customers')}
>
  👥 Customers
</a>
<button
  type="button"
  onClick={() => setAdminTab('Complaints')}
>
  🎫 Complaints ({complaints.length})
</button>
<button
  type="button"
  onClick={() => setAdminTab('Foods')}
>
  🍕 Manage Foods
</button>
<button onClick={handleAdminLogout}>
  🚪 Logout
</button>

</nav>
{adminTab === 'Dashboard' && (
          <div className="order-stats">

            <div>
              <h3>Total Orders</h3>
              <h2>{totalOrders}</h2>
            </div>

            <div>
              <h3>Total Revenue</h3>
              <h2>₹{totalRevenue}</h2>
            </div>

            <div>
              <h3>Total Customers</h3>
              <h2>{totalCustomers}</h2>
            </div>
            <div>
  <h3>Total Complaints</h3>
  <h2>{totalComplaints}</h2>
</div>

<div>
  <h3>Open Complaints</h3>
  <h2>{openComplaints}</h2>
</div>

<div>
  <h3>Resolved Complaints</h3>
  <h2>{resolvedComplaints}</h2>
</div>

<div>
  <h3>Resolution Rate</h3>
  <h2>{resolutionRate}%</h2>
</div>
          </div>
          )}

        </section>
        {adminTab === 'Orders' && (
        <section className="orders-section">

          <h2>All Customer Orders 📦</h2>

          {orders.length === 0 ? (
            <p>No orders available!</p>
          ) : (
            orders.map(order => (
              <div className="order-card" key={order.id}>

                <h3>Order #{order.id}</h3>

                <p>Name: {order.name}</p>
                <p>Mobile: {order.phone}</p>
                <p>Address: {order.address}</p>
                <p>Date: {order.date}</p>

                <h3>Ordered Items</h3>

                {order.items.map(item => (
                  <p key={item.name}>
                    {item.name} × {item.quantity}
                  </p>
                ))}

                <h3>Total: ₹{order.total}</h3>

                <p>
  Order Status: {order.status || 'Pending'}
</p>
<div className="order-status-buttons">

  <button onClick={() => updateOrderStatus(order.id, 'Pending')}>
    🟡 Pending
  </button>

  <button onClick={() => updateOrderStatus(order.id, 'Preparing')}>
    🟠 Preparing
  </button>

  <button onClick={() => updateOrderStatus(order.id, 'Delivered')}>
    🟢 Delivered
  </button>

</div>

                <button onClick={() => deleteOrder(order.id)}>
                  Delete Order 🗑️
                </button>

              </div>
            ))
          )}

          {orders.length > 0 && (
            <button onClick={clearOrders}>
              Clear All Orders
            </button>
          )}

        </section>
        )}
        {adminTab === 'Foods' && (
  <section className="orders-section">

    <h2>🍕 Add New Food</h2>

    <div className="contact-form">

      <input
        type="text"
        placeholder="Food Name"
        value={foodName}
        onChange={e => setFoodName(e.target.value)}
      />

      <select
        value={foodCategory}
        onChange={e => setFoodCategory(e.target.value)}
      >
        <option value="Pizza">Pizza</option>
        <option value="Burger">Burger</option>
        <option value="Biryani">Biryani</option>
        <option value="Dessert">Dessert</option>
        <option value="Drinks">Drinks</option>
      </select>

      <textarea
        placeholder="Food Description"
        value={foodDescription}
        onChange={e => setFoodDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Food Price"
        value={foodPrice}
        onChange={e => setFoodPrice(e.target.value)}
      />

      <input
        type="number"
        placeholder="Food Rating"
        value={foodRating}
        onChange={e => setFoodRating(e.target.value)}
      />

      <input
        type="text"
        placeholder="Discount (Example: 20% OFF)"
        value={foodDiscount}
        onChange={e => setFoodDiscount(e.target.value)}
      />

      <input
        type="text"
        placeholder="Food Image URL"
        value={foodImage}
        onChange={e => setFoodImage(e.target.value)}
      />

<button onClick={isEditingFood ? updateFood : addFood}>
  {isEditingFood ? '✏️ Update Food' : '➕ Add Food'}
</button>

    </div>

    <h2>📋 All Available Foods</h2>

    <div className="food-grid">
      {foods.map(food => (
        <div className="food-card" key={food._id}>

          <img src={food.image} alt={food.name} />

          <h3>{food.name}</h3>

          <p>{food.category}</p>

          <p>₹{food.price}</p>
          <button onClick={() => startEditFood(food)}>
  ✏️ Edit Food
</button>

          <button
            onClick={() => deleteFood(food._id)}
          >
            🗑️ Delete Food
          </button>

        </div>
      ))}
    </div>

  </section>
)}
        {adminTab === 'Customers' && (
  <section className="orders-section" id="admin-customers">
    <h2>👥 All Customers</h2>

    {orders.length === 0 ? (
      <p>No customers available!</p>
    ) : (
      [...new Map(orders.map(order => [order.phone, order])).values()].map(customer => (
        <div className="order-card" key={customer.phone}>
          <h3>{customer.name}</h3>
          <p>Mobile: {customer.phone}</p>
          <p>Address: {customer.address}</p>
        </div>
      ))
    )}
  </section>
)}
{adminTab === 'Complaints' && (
  <section className="orders-section" id="admin-complaints">

    <h2>🎫 Customer Complaints</h2>

    <h3>Total Tickets: {complaints.length}</h3>
    <div className="complaint-filters">

  <button onClick={() => setComplaintFilter('All')}>
    All
  </button>

  <button onClick={() => setComplaintFilter('Open')}>
    🔴 Open
  </button>

  <button onClick={() => setComplaintFilter('Resolved')}>
    🟢 Resolved
  </button>

</div>

    {complaints.length === 0 ? (
      <p>No complaints available! 🎉</p>
    ) : (
complaints
  .filter(complaint =>
    complaintFilter === 'All' ||
    (complaint.status || 'Open') === complaintFilter
  )
  .map(complaint => (
        <div className="order-card" key={complaint.id}>

          <h3>🎫 Ticket #{complaint.id}</h3>

          <p><strong>Customer:</strong> {complaint.name}</p>

          <p><strong>Mobile:</strong> {complaint.phone}</p>

          <p><strong>Subject:</strong> {complaint.subject}</p>

          <p><strong>Message:</strong> {complaint.message}</p>

          <p><strong>Date:</strong> {complaint.date}</p>

          <span>
  {complaint.status === 'Resolved'
    ? '🟢 Resolved'
    : '🔴 Open Ticket'}
</span>

{complaint.status !== 'Resolved' && (
  <button onClick={() => resolveComplaint(complaint.id)}>
    Mark as Resolved ✅
  </button>
)}

<button
  onClick={() => deleteComplaint(complaint.id)}
  style={{ background: '#dc3545' }}
>
  🗑️ Delete Complaint
</button>
        </div>
      ))
    )}

  </section>
)}

      </main>
    </div>
  )
}

  return (
    <div className="website">
     
{orderPlaced && orderDetails && (
  <div className="order-success">

    <h1>🎉 Order Placed Successfully!</h1>

    <h3>Customer Details</h3>

    <p>Name: {orderDetails.name}</p>
    <p>Mobile: {orderDetails.phone}</p>
    <p>Address: {orderDetails.address}</p>

    <h3>Ordered Items 🍔</h3>

    {orderDetails.items.map(item => (
      <p key={item.name}>
        {item.name} × {item.quantity} = ₹
        {item.price * item.quantity}
      </p>
    ))}

    <h2>Grand Total: ₹{orderDetails.total}</h2>

    <p>Thank you for ordering with Foodie ❤️</p>

  </div>
)}

      <main className="main-container">

        <header className="navbar">
          <h2 className="logo">🍔 Foodie<span>.</span></h2>

          <nav>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#offers">Offers</a>
            <a href="#services">Services</a>
            <a
  href="#contact"
  onClick={(e) => {
    e.preventDefault()
    setShowContact(true)
  }}
>
  Contact
</a>
            <a href="#admin"
  onClick={(e) => {
    e.preventDefault()
    setShowAdmin(true)
  }}
>
  Admin
</a>
          </nav>

<button
  className="cart-link"
  onClick={() => setShowCart(true)}
>
  🛒 Cart ({totalItems})
</button>
        </header>

        <section className="hero" id="home">
          <div className="hero-content">
            <p className="welcome-text">Fresh food, fast delivery!</p>

            <h1>
              Be The Fastest
              <br />
              In Delivering
              <br />
              Your Food
            </h1>

            <p className="hero-description">
              We are the fastest and favourite food delivery
              service. Search for your favourite food or
              restaurant in your area.
            </p>

            <input
              className="location-input"
              type="text"
              placeholder="📍 Search location"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />

            <div className="order-buttons">
              <button
                className={orderType === 'Delivery' ? 'active' : ''}
                onClick={() => setOrderType('Delivery')}
              >
                Delivery
              </button>

              <span>Or</span>

              <button
                className={orderType === 'Pickup' ? 'active' : ''}
                onClick={() => setOrderType('Pickup')}
              >
                Pickup
              </button>
            </div>
          </div>

          <div className="hero-images">
            <img className="hero-food pizza" src={foods[0].image} alt="Pizza" />
            <img className="hero-food burger" src={foods[1].image} alt="Burger" />
            <img className="hero-food biryani" src={foods[2].image} alt="Biryani" />
          </div>
        </section>

        <section className="menu-section" id="menu">
          <h2>Popular Dishes 🍽️</h2>
          <p>Choose your favourite food</p>

<input
  className="food-search"
  type="text"
  placeholder="🔍 Search your favourite food..."
  value={searchTerm}
  onChange={e => setSearchTerm(e.target.value)}
/>

          <div className="category-buttons">
            {['All', 'Pizza', 'Burger', 'Biryani', 'Dessert', 'Drinks'].map(category => (
              <button
                key={category}
                className={selectedCategory === category ? 'selected' : ''}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="food-container">
            {filteredFoods.map(food => (
              <div className="food-card" key={food.name}>
                <img src={food.image} alt={food.name} />

<h3>{food.name}</h3>
<p>{food.description}</p>

<p className="food-rating">⭐ {food.rating} / 5</p>

<span className="discount-label">{food.discount}</span>

<h3>₹{food.price}</h3>

                <button onClick={() => addToCart(food)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="cart-summary" id="cart">
          <h2>Your Cart 🛒 ({totalItems} items)</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.name}>
                <div>
                  <strong>{item.name}</strong>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>

                <button onClick={() => changeQuantity(item.name, -1)}>
                  -
                </button>

                <strong>{item.quantity}</strong>

                <button onClick={() => changeQuantity(item.name, 1)}>
                  +
                </button>

                <button onClick={() =>
                  setCart(cart.filter(food => food.name !== item.name))
                }>
                  Remove
                </button>
              </div>
            ))
          )}

<div className="checkout-summary">
  <h3>Order Summary 🧾</h3>

  <div>
    <span>Subtotal</span>
    <strong>₹{totalPrice}</strong>
  </div>

  <div>
    <span>Delivery Charges</span>
    <strong>₹{deliveryCharge}</strong>
  </div>

  <div>
    <span>Discount</span>
    <strong className="discount-price">-₹{discount}</strong>
  </div>

  <hr />

  <h2>Grand Total: ₹{grandTotal}</h2>

<button
  className="checkout-btn"
  disabled={cart.length === 0}
  onClick={() => setShowCheckout(true)}
>
  Proceed to Checkout
</button>
</div>

{showCheckout && (
  <div className="checkout-form">
    <h2>Customer Details 📝</h2>

    <label>Full Name</label>
    <input
      type="text"
      placeholder="Enter your name"
      value={customerName}
      onChange={(e) => setCustomerName(e.target.value)}
    />

    <label>Mobile Number</label>
    <input
      type="tel"
      placeholder="Enter mobile number"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
    />

    <label>Delivery Address</label>
    <textarea
      placeholder="Enter your full address"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
    />

<button
  className="checkout-btn"
  onClick={placeOrder}
>
  Place Order
</button>
  </div>
)}

        </section>
      </main>
    </div>
  )
}


export default App
