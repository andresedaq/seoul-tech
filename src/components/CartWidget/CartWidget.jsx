import React from 'react';
import './CartWidget.css';
import Cart from '../../assets/cart.svg';
import { useCart } from '../../context/CartContext'; 

function CartWidget() {

  const { getCartTotalItems } = useCart();
  const totalItems = getCartTotalItems();

  return (
    <div className="cart-widget-container">
      <img src={Cart} alt="Carrito" className='cart' />
      <span className='item-count'>{totalItems}</span>
    </div>
  )
}

export default CartWidget;