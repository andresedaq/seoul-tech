import { FaShoppingCart } from "react-icons/fa";
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import "./cartwidget.css";

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);
  const quantity = totalQuantity();

  return (
    <Link to="/cart" className="cart-widget">
      <FaShoppingCart size={30} />
      <p>{ quantity !== 0 && quantity }</p>
    </Link>
  )
}

export default CartWidget;