import React from 'react'

const OrderConfirmed = ({ setOrderConfirmed, cartQuant, items, handleNewOrder }) => {
    const cartItems = items.filter((item) => (cartQuant[item.name] || 0) > 0)
    let totalPrice = 0
    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="success-icon">
                    <img src="assets/images/icon-order-confirmed.svg" alt="" />
                </div>
                <h2 className="modal-title">Order Confirmed</h2>
                <p className="modal-subtitle">We hope you enjoy your food</p>

                <div className="order-summary">
                    <ul className="item-list">
                        {cartItems.map((item) => {
                            const quant = cartQuant[item.name]
                            const itemTotal = item.price * quant
                            totalPrice += itemTotal

                            return (
                                <li key={item.name} className="item">
                                    <img src={item.image.thumbnail} alt={item.name} className="item-thumb" />

                                    <div className="item-details">
                                        <span className="item-name">{item.name}</span>
                                        <div className="item-quant-price">
                                            <span className="item-quant">{quant}x</span>
                                            <span className="item-price">${item.price.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <span className="item-total-price">${itemTotal.toFixed(2)}</span>
                                </li>
                            )
                        })}
                    </ul>
                    <div className="order-total-container">
                        <span className="order-total-label">Order Total</span>
                        <span className="order-total-price">${totalPrice.toFixed(2)}</span>
                    </div>
                </div>
                <button className="new-order-btn" onClick={() => {
                    handleNewOrder()
                    setOrderConfirmed(false)
                }}>
                    Start New Order
                </button>
            </div>
        </div>
    )
}

export default OrderConfirmed