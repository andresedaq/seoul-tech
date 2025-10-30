import React, { useState } from 'react';
import './ItemCount.css';

const ItemCount = ({ stock, initial = 1, onAdd }) => {

  const [count, setCount] = useState(initial);


  const increment = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  return (
    <div className="item-count-container">
      <div className="count-controls">
        <button className="control-btn" onClick={decrement}>-</button>
        <span className="count-number">{count}</span>
        <button className="control-btn" onClick={increment}>+</button>
      </div>

      <button 
        className="add-to-cart-btn" 
        onClick={() => onAdd(count)}
        disabled={stock === 0}
      >
        {stock === 0 ? "Sin Stock" : "Agregar al Carrito"}
      </button>
    </div>
  );
}

export default ItemCount;