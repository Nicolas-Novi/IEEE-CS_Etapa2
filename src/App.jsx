import { useState } from 'react'
import './App.css'
import Item from './components/Item'
import Cart from './components/Cart'
import OrderConfirmed from './components/OrderConfirmed'
import items from './data.json'

function App() {
  const [cartQuant, setCartQuant] = useState({})
  const [orderConfirmed, setOrderConfirmed] = useState()

  const handleAddToCart = (itemName) => {
    setCartQuant((prev) => ({
      ...prev,
      [itemName]: (prev[itemName] || 0) + 1
    }))
  }

  const handleDecrement = (itemName) => {
    setCartQuant((prev) => {
      const currentQuant = prev[itemName] || 0
      if (currentQuant <= 1) {
        const newCart = { ...prev }
        delete newCart[itemName]
        return newCart
      }
      return { ...prev, [itemName]: currentQuant - 1 }
    })
  }

  const handleRemoveItem = (itemName) => {
    setCartQuant((prev) => {
      const newCart = { ...prev }
      delete newCart[itemName]
      return newCart
    })
  }

  const handleNewOrder = (cartItems) => {
    setCartQuant([])
  }
  return (
    <div className='page-container'>
      <section className="products-section">
        <h1 className='products-title'>Desserts</h1>
        <div className="products-grid">
          {items.map((item) => (
            <Item
              key={item.name}
              name={item.name}
              price={item.price}
              image={item.image}
              category={item.category}
              quant={cartQuant[item.name] || 0}
              addToCart={handleAddToCart}
              decrement={handleDecrement}
            />
          ))}
        </div>
      </section>
      <Cart
        cartQuant={cartQuant}
        items={items}
        onRemoveItem={handleRemoveItem}
        setOrderConfirmed={setOrderConfirmed}
      />
      {orderConfirmed && <OrderConfirmed
        setOrderConfirmed={setOrderConfirmed}
        items={items}
        cartQuant={cartQuant}
        handleNewOrder={handleNewOrder}
      />}
    </div>
  )
}

export default App
