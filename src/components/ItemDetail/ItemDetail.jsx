import React from 'react';
import ItemCount from '../ItemCount/ItemCount'; 
import { useCart } from '../../context/CartContext';

const ItemDetail = ({ product }) => {

  const { addItem } = useCart();
  const handleOnAdd = (quantity) => {
    console.log(`Agregando ${quantity} de ${product.name}`);
    addItem(product, quantity);
    
  };

  if (!product) {
    return <div>Cargando...</div>; 
  }

  return (
    <div className="item-detail">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h2>Precio: ${product.price}</h2>

      <ItemCount 
        stock={product.stock} 
        onAdd={handleOnAdd} 
      />
    </div>
  );
}

export default ItemDetail;