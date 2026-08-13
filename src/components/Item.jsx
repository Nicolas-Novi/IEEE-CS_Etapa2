import React, { useState } from 'react'

const Item = (props) => {
    const isSelected = props.quant > 0

    return (
        <div className={`product-card ${isSelected ? 'selected' : ''}`}>
            <div className="product-image-container">
                <img src={props.image.desktop} alt={props.name} className='product-image' />
                {!isSelected ? (
                    <button className="add-to-cart-button" onClick={() => props.addToCart(props.name)}>
                        <img src="../../public/assets/images/icon-add-to-cart.svg" alt="Adicionar ao carrinho" />
                        Add to Cart
                    </button>
                ) :
                    <div className="quantity-control-button">
                        <button className="quantity-action-icon" onClick={() => props.decrement(props.name)}>-</button>
                        <span>{props.quant}</span>
                        <button className="quantity-action-icon" onClick={() => props.addToCart(props.name)}>+</button>
                    </div>}
            </div>
            <div className="product-info">
                <span className="product-category">{props.category}</span>
                <h2 className="product-name">{props.name}</h2>
                <span className="product-price">$ {props.price.toFixed(2)}</span>
            </div>
        </div>
    )
}

export default Item