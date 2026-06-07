import React, { useState, useEffect } from "react";
import { FaCheck, FaTimes, FaSpinner } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

const AddBanner = ({ onAdd, onCancel }) => {
  const [imageFile, setImageFile] = useState(null);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing banners
  useEffect(() => {
    const fetchBanners = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/banners`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setBanners(data);
      } catch (err) {
        console.error("Failed to fetch banners:", err);
        setError("Failed to load banners. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // Handle file change
  const handleFileChange = (e) => setImageFile(e.target.files[0]);

  // Upload new banner
  const handleAdd = async () => {
    if (!imageFile) {
      alert("Please select an image!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/banner`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to add banner");

      const data = await response.json();
      setBanners([data.banner, ...banners]);
      setImageFile(null);
      onAdd?.(data.banner);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete banner
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this banner?")) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/delete/banner/${id}`,
        { method: "DELETE" }
      );
      if (!response.ok) throw new Error("Failed to delete banner");
      setBanners(banners.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
      alert("Could not delete banner. Try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start overflow-y-auto py-10 px-4 sm:py-20">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 z-10">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Add New Banner
        </h2>

        {/* Image Preview */}
        {imageFile && (
          <div className="mb-4">
            <img
              src={URL.createObjectURL(imageFile)}
              alt="preview"
              className="w-full h-40 object-cover rounded-xl border border-white/20"
            />
          </div>
        )}

        {/* File Input */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full mb-4 text-white"
        />

        {/* Action Buttons */}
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
            {loading ? <FaSpinner className="animate-spin" /> : <FaCheck />}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="p-3 bg-red-600 hover:bg-red-500 rounded-full text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* Error */}
        {error && <p className="text-red-500 mt-2">{error}</p>}

        {/* Existing Banners */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-3">
            Existing Banners
          </h3>
          <div className="flex flex-col gap-4 max-h-64 overflow-y-auto">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className="relative w-full h-40 rounded-xl border border-white/20 overflow-hidden"
              >
                <img
                  src={banner.image}
                  alt="banner"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => handleDelete(banner.id)}
                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-500 text-white rounded-full p-1"
                >
                  <RiDeleteBin6Fill size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBanner;
