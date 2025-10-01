import React from 'react'
import './CartWidget.css'
import Cart from '../assets/cart.svg'

function CartWidget() {
  return (
    <div className="cart-widget-container">
        <img src={Cart} alt="Carrito" className='cart' />
        <span className='item-count'>3</span>
    </div>
  )
}

export default CartWidget