import React, { useState } from "react";
import Navbar from "../childComponets/Navbar";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { auth } from "../Auth/auth";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";


const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [verifyPass, setVerifyPass] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Password verification
    if (password !== verifyPass) {
      setMessage("Confirm your password again!!");
      setIsError(true);
      return;
    }


    try {
      // Firebase signup
      await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(auth.currentUser, {
        displayName: name,
      });
      const data = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),

      });
      const res=await data.json()

      setMessage(res.message)

      setTimeout(() => navigate("/"), 1500);
      
      
      
    } catch (error) {
     setMessage("Network Error")
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex flex-col">
      <Navbar />
      <div className="flex justify-center items-start px-4 mt-5">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20 transition-all duration-500 hover:shadow-blue-500/30"
        >
          <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
            Create Account
          </h2>

          {/* dynamic message */}
          {message && (
            <div
              className={`text-sm mb-4 text-center ${
                isError ? "text-red-500" : "text-green-400"
              }`}
            >
              {message}
            </div>
          )}

          {/* Email */}
          <div className="mb-4">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="email"
              id="email"
              placeholder="Enter your email@adress"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="phone"
            >
              Phone Number
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Username */}
          <div className="mb-4">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="username"
            >
              Username
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="text"
              id="username"
              placeholder="Choose a username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-white mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 
               focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              minLength={8}
              required
            />
            <p className="text-xs text-gray-300 mt-1">
              Use at least 8 characters
            </p>
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={verifyPass}
              onChange={(e) => setVerifyPass(e.target.value)}
              required
            />
          </div>

          {/* Submit */}
          <button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold tracking-wide text-lg shadow-lg hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-400/30 transition-all duration-300"
            type="submit"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="text-center text-gray-300 text-sm mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-400 hover:text-blue-300 font-semibold transition"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
