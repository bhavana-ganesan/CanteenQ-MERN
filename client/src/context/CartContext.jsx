import React, { createContext, useReducer } from "react";
import { cartReducer, initialState } from "./CartReducer";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (food) => {
    dispatch({ type: "ADD", payload: food });
  };

  const increaseQuantity = (id) => {
    dispatch({ type: "INCREASE", payload: id });
  };

  const decreaseQuantity = (id) => {
    dispatch({ type: "DECREASE", payload: id });
  };

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR" });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};