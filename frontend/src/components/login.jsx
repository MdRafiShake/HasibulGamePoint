import React, { useState } from "react";
import Navbar from "../childComponets/Navbar";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/features/authSlice.js";
import { auth } from "../Auth/auth.js";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
 

      // Navigate Main Page
      navigate("/");

      setIsError(false);
      setMessage("Login Successful!");
    } catch (error) {
      setIsError(true);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const user = result.user;
      
      await fetch(`${import.meta.env.VITE_API_URL}/verifyuser`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.displayName || "",
          email: user.email,
          phone: user.phoneNumber || "",
        }),
      });

      dispatch(loginSuccess(user));

      navigate("/");
    } catch (error) {
      setMessage("Network Error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Form Container */}
      <div className="flex justify-center items-start px-4 mt-5">
        <form
          className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20 transition-all duration-500 hover:shadow-blue-500/30"
          onSubmit={handleLogin}
        >
          <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
            Welcome Back
          </h2>

          {message && (
            <div
              className={`text-sm mb-4 text-center ${
                isError ? "text-red-500" : "text-green-400"
              }`}
            >
              {message}
            </div>
          )}

          {/* Username */}
          <div className="mb-6">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="username"
            >
              Email
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="email"
              id="username"
              placeholder="Enter your email@adress"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-8">
            <label
              className="block text-gray-300 text-sm font-semibold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Login Button */}
          <button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold tracking-wide text-lg shadow-lg hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-400/30 transition-all duration-300"
            type="submit"
          >
            {loading ? "Loging In..." : "Log In"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-600" />
            <span className="px-3 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-600" />
          </div>

          {/* Social Login Buttons */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={googleLogin}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white text-gray-800 font-semibold shadow-md hover:bg-gray-100 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continue with Google
            </button>
          </div>

          {/* Extra Links */}
          <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
            <Link to="/forgot" className="hover:text-blue-400 transition">
              Forgot Password?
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

export default Login;
