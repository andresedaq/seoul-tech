import React, { useState, createContext, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);


export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (productToAdd, quantity) => {

    const existingProductIndex = cart.findIndex(prod => prod.id === productToAdd.id);

    if (existingProductIndex !== -1) {

      const updatedCart = cart.map((prod, index) => {
        if (index === existingProductIndex) {

          const newQuantity = prod.quantity + quantity;
          return { ...prod, quantity: newQuantity > prod.stock ? prod.stock : newQuantity };
        }
        return prod;
      });
      setCart(updatedCart);
    } else {

      const newQuantity = quantity > productToAdd.stock ? productToAdd.stock : quantity;
      setCart([...cart, { ...productToAdd, quantity: newQuantity }]);
    }
  };

  const removeItem = (productId) => {
    const updatedCart = cart.filter(prod => prod.id !== productId);
    setCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotalItems = () => {
    return cart.reduce((total, prod) => total + prod.quantity, 0);
  };

  const getCartTotalPrice = () => {
    return cart.reduce((total, prod) => total + (prod.price * prod.quantity), 0);
  }

  const contextValue = {
    cart,
    addItem,
    removeItem,
    clearCart,
    getCartTotalItems,
    getCartTotalPrice
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;