import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.items?.reduce((s, i) => s + i.qty, 0) || 0;

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="backdrop-blur-md bg-white/70 border-b shadow-sm sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-3">
        <Link to="/" className="text-3xl font-bold text-indigo-600">Uday</Link>
        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative text-3xl">
            🛒
            {count > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full"
              >
                {count}
              </motion.span>
            )}
          </Link>
          <button className="px-4 py-2 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
            Login
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
