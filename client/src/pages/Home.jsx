import React from "react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

const API = "http://localhost:4000";

export default function Home() {
  const [products, setProducts] = useState([]);
  const { add } = useCart();

  useEffect(() => {
    fetch(`${API}/api/products`).then(r => r.json()).then(setProducts);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-2xl font-semibold mb-6">Products</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => (
          <motion.div
            key={p._id}
            whileHover={{ scale: 1.03 }}
            className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition"
          >
            <img src={p.image} className="h-48 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-gray-500 mb-3">₹{p.price}</p>
              <button
                onClick={() => add(p._id)}
                className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
