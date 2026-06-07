import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { jwtVerify } from "jose";
import { FaPlus } from "react-icons/fa";

import CustomizeProducts from "./CustomizeProducts";
import ClientsOders from "./ClientsOders";
import AllProducts from "./Products/AllProducts";
import AddCategory from "./AddCategory";
import AddBanner from "./AddBanner";
import CompletedOrders from "./orderRecord";
import AddCoupon from "./Copon";

const SECRET_KEY = "my_super_secret_key"; // Must match the key used to sign JWT

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  // UI states
  const [showCustomize, setShowCustomize] = useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const [showAddBanner, setShowAddBanner] = useState(false);
  const [showAddCoupon, setShowAddCoupon] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({ id: "", name: "", ios: false, unit: "", price: "" });
  const [message, setMessage] = useState(""); // success/error message

  // Verify JWT on mount
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const token = query.get("token");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    const verifyToken = async () => {
      try {
        const secret = new TextEncoder().encode(SECRET_KEY);
        const { payload } = await jwtVerify(token, secret);
        setEmail(payload.email);
      } catch (err) {
        console.error("Invalid token", err);
        navigate("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [location, navigate]);

  // Handlers
  const handleAddCategory = (newCat) => {
    setMessage("Category added successfully!");
    setShowCategory(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleAddBanner = (newBanner) => {
    setMessage("Banner added successfully!");
    setShowAddBanner(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleAddProductClick = () => {
    setFormData({ id: "", name: "", ios: false, unit: "", price: "" });
    setIsEdit(false);
    setShowCustomize(true);
  };

  if (loading) return <p className="text-white text-center mt-20">Verifying token...</p>;

  return (
    <div className="min-h-screen bg-slate-900 text-white relative">
      <div className="w-full h-auto py-10 px-4 flex flex-col items-center gap-10">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="mb-1 text-lg">Welcome, {email}</p>

        {/* Success/Error Message */}
        {message && (
          <div className="bg-green-600 text-white px-4 py-2 rounded-lg mb-4 transition-all">
            {message}
          </div>
        )}

        {/* Add Category & Coupon Section */}
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <p>Add Category</p>
            <button
              type="button"
              onClick={() => setShowCategory(true)}
              className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition"
            >
              <FaPlus />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <p>Add Coupon</p>
            <button
              type="button"
              onClick={() => setShowAddCoupon(true)}
              className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition"
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Add Product Section */}
        <div className="border p-6 rounded-3xl w-full bg-white/10 backdrop-blur-lg shadow-lg">
          <div className="flex justify-between items-center">
            <p className="text-2xl">Add New Products</p>
            <button
              type="button"
              onClick={handleAddProductClick}
              className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition"
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Add Banner Section */}
        <div className="border p-6 rounded-3xl w-full bg-white/10 backdrop-blur-lg shadow-lg">
          <div className="flex justify-between items-center">
            <p className="text-2xl">Add Banner</p>
            <button
              type="button"
              onClick={() => setShowAddBanner(true)}
              className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition"
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Orders & Products */}
        <ClientsOders />
        <AllProducts setShowCustomize={setShowCustomize} setFormData={setFormData} setIsEdit={setIsEdit} />
      </div>

      {/* Modals */}
      {showCategory && <AddCategory onAdd={handleAddCategory} onCancel={() => setShowCategory(false)} />}
      {showAddBanner && <AddBanner onAdd={handleAddBanner} onCancel={() => setShowAddBanner(false)} />}
      {showAddCoupon && <AddCoupon onAdd={() => setShowAddCoupon(false)} onCancel={() => setShowAddCoupon(false)} />}
      {showCustomize && (
        <CustomizeProducts
          onBack={() => setShowCustomize(false)}
          formData={formData}
          setFormData={setFormData}
          isEdit={isEdit}
        />
      )}

      <CompletedOrders />
    </div>
  );
};

export default Dashboard;
