import React, { useEffect, useState } from "react";
import { Hourglass, RefreshCcw } from "lucide-react";
import { Link } from "react-router";

const Error504 = () => {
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

          {/* Error Icon */}
          <Hourglass size={70} className="text-yellow-400 mb-4 animate-pulse" />

          <h1 className="text-3xl font-bold mb-2">504 Gateway Timeout</h1>
          <p className="text-gray-300 mb-6">
            The server took too long to respond. This usually happens due to slow internet
            or server overload. Please try again.
          </p>

          {/* Retry Button */}
  

          {/* Go Home */}
          <Link
            to="/"
            className="mt-4 inline-block text-yellow-300 hover:text-yellow-400 transition-all"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error504;
