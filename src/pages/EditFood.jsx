
function EditFood({
  foodName,
  setFoodName,
  foodCategory,
  setFoodCategory,
  foodDescription,
  setFoodDescription,
  foodPrice,
  setFoodPrice,
  foodRating,
  setFoodRating,
  foodDiscount,
  setFoodDiscount,
  foodImage,
  setFoodImage,
  updateFood,
  onBack
}) {
  return (
    <div className="website">
      <main className="main-container">
        <section className="orders-section">

          <button onClick={onBack}>
            ← Back to Manage Foods
          </button>

          <h2>✏️ Edit Food Details</h2>
          <p>Update your food information below.</p>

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
              placeholder="Discount"
              value={foodDiscount}
              onChange={e => setFoodDiscount(e.target.value)}
            />

            <input
              type="text"
              placeholder="Food Image URL"
              value={foodImage}
              onChange={e => setFoodImage(e.target.value)}
            />

            <button onClick={updateFood}>
              💾 Save Changes
            </button>

          </div>
        </section>
      </main>
    </div>
  )
}

export default EditFood
