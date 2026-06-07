import React, { useState } from "react";
import { useNavigate } from "react-router";
import { SignJWT } from "jose";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const SECRET_KEY = "my_super_secret_key"; // Browser-only secret (for testing)

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
      const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

      if (email === adminEmail && password === adminPassword) {
        // Convert secret to Uint8Array for jose
        const secret = new TextEncoder().encode(SECRET_KEY);

        // Generate JWT
        const token = await new SignJWT({ email })
          .setProtectedHeader({ alg: "HS256" })
          .setExpirationTime("1h")
          .sign(secret);

        setIsError(false);
        setMessage("Login successful!");

        setTimeout(() => {
          navigate(`/admin/dashboard?token=${token}`);
        }, 1000);
      } else {
        setIsError(true);
        setMessage("Invalid email or password.");
      }
    } catch (err) {
      console.error(err);
      setIsError(true);
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex flex-col justify-center items-center">
      <form
        className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20 transition-all duration-500 hover:shadow-blue-500/30"
        onSubmit={handleLogin}
      >
        <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
          Admin Login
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

        <div className="mb-6">
          <label className="block text-gray-300 text-sm font-semibold mb-2" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
          />
        </div>

        <div className="mb-8">
          <label className="block text-gray-300 text-sm font-semibold mb-2" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold tracking-wide text-lg shadow-lg hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-400/30 transition-all duration-300"
        >
          {loading ? "Logging In..." : "Log In"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
