import React, { useEffect, useState } from "react";
import { AlertCircle, Search } from "lucide-react";
import { Link } from "react-router";

const BadRequest400 = () => {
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

          {/* Bad Request Icon */}
          <AlertCircle size={70} className="text-yellow-400 mb-4 animate-pulse" />

          <h1 className="text-3xl font-bold mb-2">400 Bad Request</h1>
          <p className="text-gray-300 mb-4">
            Oops! The page you are looking for doesn’t exist or the request is invalid.
          </p>

          <div className="bg-gray-700 p-3 rounded-xl mb-6 flex items-center gap-3">
            <Search size={22} className="text-yellow-300" />
            <span className="text-gray-300">Try navigating through valid links.</span>
          </div>

          {/* Home Button */}
          <Link
            to="/"
            className="mt-4 inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BadRequest400;
