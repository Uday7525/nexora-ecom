import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center mt-24"
    >
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2 }}>
        🎉
      </motion.div>
      <h1 className="text-3xl font-bold text-green-600 mt-4">Payment Successful!</h1>
      <p className="mt-2 text-lg">Your order is successful.</p>
      <div onClick={()=>navigate("/")} className="mt-6 flex justify-center items-center gap-2 text-blue-600 underline cursor-pointer">
        <a className="text-blue-600 text-bold">continue shopping</a>
      </div>
    </motion.div>
  );
}
