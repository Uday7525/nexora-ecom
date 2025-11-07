import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const { checkout } = useCart();
  const navigate = useNavigate();

  const handlePay = async () => {
    await checkout();
    navigate("/success");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Payment</h2>
      <button onClick={handlePay} className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
        Pay Now
      </button>
    </div>
  );
}
