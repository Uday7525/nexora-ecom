
import React, { createContext, useContext, useState, useEffect } from "react";

const API = "http://localhost:4000";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });

  const refresh = () =>
    fetch(`${API}/api/cart`)
      .then((r) => r.json())
      .then(setCart);

  const add = (productId) =>
    fetch(`${API}/api/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, qty: 1 }),
    }).then(refresh);

  const remove = (id) =>
    fetch(`${API}/api/cart/${id}`, { method: "DELETE" }).then(refresh);

  const updateQty = (id, qty) =>
    fetch(`${API}/api/cart/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty }),
    }).then(refresh);

  const checkout = () =>
    fetch(`${API}/api/checkout`, { method: "POST" }).then((r) => r.json());

  useEffect(() => {
    
    refresh();
  }, []);

  return (
    <CartContext.Provider value={{ cart, add, remove, updateQty, checkout }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

