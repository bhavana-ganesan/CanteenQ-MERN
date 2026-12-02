import React, { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const placeOrder = (cart) => {
    const newOrder = {
      id: Date.now(),
      queueNumber: orders.length + 1,
      items: cart.map((item) => ({ ...item })),
      total: cart.reduce(
        (sum, item) =>
          sum +
          Math.round(item.caloriesPerServing / 10) * item.quantity,
        0
      ),
      date: new Date().toLocaleString(),
      status: "Confirmed",
      waitTime: (orders.length + 1) * 5,
    };

    setOrders((prevOrders) => [...prevOrders, newOrder]);

    return newOrder;
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};