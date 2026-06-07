import React, { useState, useEffect } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

const AddCoupon = ({ onAdd, onCancel }) => {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch existing coupons
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/get/coupon`);
        const data = await res.json();
        setCoupons(data.coupons || []);
      } catch (err) {
        console.error("Failed to fetch coupons:", err);
      }
    };
    fetchCoupons();
  }, []);

  // Add new coupon
  const handleAdd = async () => {
    if (!code.trim() || !discount) {
      alert("Please enter both coupon code and discount amount!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/create/coupon`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, discount: parseFloat(discount) }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to add coupon");

      setCoupons([data.coupon, ...coupons]);
      setCode("");
      setDiscount("");
      onAdd?.(data.coupon);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete coupon
  const handleDelete = async (_id) => {
    setDeletingId(_id);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/delete/coupon/${_id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete coupon");
      }

      setCoupons(coupons.filter((c) => c._id !== _id));
      alert("Coupon deleted successfully");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to delete coupon");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start overflow-y-auto py-10 px-4 sm:py-20">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 z-10">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Add New Coupon
        </h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter coupon code"
            className="px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white placeholder-gray-400"
          />

          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="Enter discount amount"
            className="px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white placeholder-gray-400"
          />

          <div className="flex gap-3 justify-end mt-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={loading}
              className={`p-3 rounded-full text-white ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-500"
              }`}
            >
              <FaCheck />
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="p-3 bg-red-600 hover:bg-red-500 rounded-full text-white"
            >
              <FaTimes />
            </button>
          </div>

          {/* Existing coupons */}
          {coupons.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Existing Coupons</h3>
              <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
                {coupons.map((c) => (
                  <div
                    key={c._id}
                    className="relative w-full rounded-xl border border-white/20 p-2 flex items-center justify-between bg-white/5 text-white"
                  >
                    <span>
                      {c.code} - {c.discount}%
                    </span>
                    <button
                      onClick={() => handleDelete(c._id)}
                      disabled={deletingId === c._id}
                      className={`rounded-full p-1 ${
                        deletingId === c._id
                          ? "bg-gray-500 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-500"
                      }`}
                    >
                      <RiDeleteBin6Fill size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddCoupon;
