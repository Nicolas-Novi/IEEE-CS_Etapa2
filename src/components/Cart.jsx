import React from 'react'


const Cart = ({ cartQuant, items, onRemoveItem, setOrderConfirmed }) => {
    const cartItems = items.filter((item) => (cartQuant[item.name] || 0) > 0)

    let totalItems = 0
    let totalPrice = 0

    for (const itemName in cartQuant) {
        totalItems += cartQuant[itemName]
    }

    return (
        <aside className="cart-container">
            <h2 className="cart-title">Your Cart ({totalItems})</h2>
            {cartItems.length === 0 ? (
                <div className="cart-empty">
                    <img src="assets/images/illustration-empty-cart.svg" alt="" />
                    <p>Your added items will appear here</p>
                </div>
            ) : (
                <div className="cart-content">
                    <ul className="cart-items-list">
                        {cartItems.map((item) => {
                            const quant = cartQuant[item.name]
                            const itemTotal = item.price * quant
                            totalPrice += itemTotal
                            return (
                                <li key={item.name} className='cart-item'>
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
                                            <img src="assets/images/icon-remove-item.svg" alt="" />
                                        </button>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                    <div className="cart-summary">
                        <div className="cart-total-row">
                            <span className='cart-total-label'>Order total</span>
                            <strong className="cart-total-price">${totalPrice.toFixed(2)}</strong>
                        </div>
                        <div className="carbon-neutral-badge">
                            <img src="assets/images/icon-carbon-neutral.svg" alt="" />
                            This is a <strong>carbon-neutral</strong> delivery
                        </div>
                        <button className="confirm-order-btn"
                            onClick={() => setOrderConfirmed(true)}>Confirm Order
                        </button>
                    </div>
                </div>
            )}
        </aside>
    )
}

export default Cart