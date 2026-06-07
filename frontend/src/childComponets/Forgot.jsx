import React, { useState } from "react";
import Navbar from "../childComponets/Navbar";
import { auth } from "../Auth/auth";
import { sendPasswordResetEmail } from "firebase/auth";
import { Link } from "react-router";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setStatus(`Password reset email sent to ${email}. Check your inbox or Spam box!`);
      setIsError(false);
      setEmail("");
    } catch (error) {
      setStatus(`Something went wrong. Please try again later. `);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Form Container */}
      <div className="flex justify-center items-start px-4 mt-5">
        <form
          onSubmit={handleReset}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20 transition-all duration-500 hover:shadow-blue-500/30"
        >
          <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
            Reset Password
          </h2>

          {status && (
            <div
              className={`text-sm mb-4 text-center ${
                isError ? "text-red-500" : "text-green-400"
              }`}
            >
              {status}
            </div>
          )}

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-gray-300 text-sm font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
            />
          </div>

          {/* Reset Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold tracking-wide text-lg shadow-lg hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-400/30 transition-all duration-300"
          >
            {loading ? "Sending..." : "Send Reset Mail"}
          </button>

          {/* Extra Links */}
          <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
            <Link to="/login" className="hover:text-blue-400 transition">
              Back to Login
            </Link>
            <Link to="/register" className="hover:text-blue-400 transition">
              Create Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
