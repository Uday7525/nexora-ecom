import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export default function Cart() {
  const { cart, remove, updateQty } = useCart();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

      {cart.items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          {cart.items.map(item => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-between items-center border rounded-xl p-4 bg-white shadow-sm mb-3"
            >
              <div>
                <div className="font-semibold">{item.product.name}</div>
                <div className="text-gray-600">₹{item.product.price}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-2 py-1 bg-gray-200 rounded"
                  onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                >−</button>
                <span className="font-bold">{item.qty}</span>
                <button
                  className="px-2 py-1 bg-gray-200 rounded"
                  onClick={() => updateQty(item._id, item.qty + 1)}
                >+</button>
              </div>

              <button className="text-red-600 hover:underline"
                onClick={() => remove(item._id)}>
                Remove
              </button>
            </motion.div>
          ))}

          <div className="text-xl font-bold mt-3">Total: ₹{cart.total}</div>

          <Link to="/payment">
            <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition">
              Proceed to Payment
            </button>
          </Link>
        </>
      )}
    </motion.div>
  );
}
