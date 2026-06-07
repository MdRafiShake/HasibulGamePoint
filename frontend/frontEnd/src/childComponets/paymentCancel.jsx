import React, { useEffect, useState } from "react";
import { XCircle } from "lucide-react";
import { Link } from "react-router";

const PaymentCancel = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);
  

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 px-4">
      <div
        className={`bg-gray-800 text-white p-8 rounded-2xl shadow-xl max-w-md w-full transform transition-all duration-700 ${
          fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <div className="flex flex-col items-center text-center">
          {/* Cancel Icon */}
          <XCircle size={70} className="text-red-400 mb-4" />

          <h1 className="text-3xl font-bold mb-2">Payment Cancelled</h1>
          <p className="text-gray-300 mb-6">
            Your payment was not completed. If this was a mistake, you can try again.
          </p>

          {/* Go Back Button */}
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
