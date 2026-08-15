import React from 'react'

const Cart = ({ cartQuant, items, onRemoveItem }) => {
    const cartItems = items.filter((item) => (cartQuant[item.name] || 0) > 0)

    let totalItems = 0
    let totalPrice = 0

    for (const itemName in cartQuant) {
        totalItems += cartQuant[itemName]
    }

    for (const item in items) {
        const quant = cartQuant[item.name]
        if (quant > 0) {
            totalPrice += item.price * quant
        }
    }
    return (
        <aside className="cart-container">
            <h2 className="cart-title">Your Cart ({totalItems})</h2>
            {cartItems.length === 0 ? (
                <div className="cart-empty">
                    <p>Your added items will appear here</p>
                </div>
            ) : (
                <div className="cart-content">
                    <ul className="cart-items-list">
                        {cartItems.map((item) => {
                            const quant = cartQuant[item.name]
                            const itemTotal = item.price * quant

                            return (
                                <li key={item.name} className='cart-items'>
                                    <div className="cart-item-details">
                                        <span className="cart-item-name">{item.name}</span>
                                        <div className="cart-item-info">
                                            <span className="cart-item-quantity">{quant}x</span>
                                            <span className="cart-item-unit-price">${item.price.toFixed(2)}</span>
                                            <span className="cart-item-total-price">${itemTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <div className="cart-item-actions">
                                        <button className="cart-remove-btn"
                                            onClick={() => onRemoveItem(item.name)}
                                            aria-label='Remove item'>
                                        </button>
                                    </div>
                                </li>

                            )
                        })}
                    </ul>
                    <div className="cart-sumary">
                        <div className="order-total">
                            <span>Order total</span>
                            <strong className="cart-total-price">${totalPrice.toFixed(2)}</strong>
                        </div>
                        <button className="confirm-order-btn"
                            onClick={() => { }}>Confirm Order
                        </button>
                    </div>
                </div>
            )}
        </aside>
    )
}

export default Cart