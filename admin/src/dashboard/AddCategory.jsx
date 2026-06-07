import React, { useState, useEffect } from "react";
import { FaCheck, FaTimes, FaSpinner } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

const AddCategory = ({ onAdd, onCancel }) => {
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false); // for adding
  const [deletingId, setDeletingId] = useState(null); // for deleting
  const [error, setError] = useState("");

  // Fetch existing categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/products`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load categories. Please try again later.");
      }
    };
    fetchCategories();
  }, []);

  // Add new category
  const handleAdd = async () => {
    if (!category.trim()) {
      alert("Please enter a category name!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("productName", category);
    if (imageFile) formData.append("image", imageFile);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/product`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to add category");

      const data = await res.json();
      setCategories([data.product, ...categories]);
      setCategory("");
      setImageFile(null);
      onAdd?.(data.product);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      setDeletingId(id);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/delete/category/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete category");

      setCategories(categories.filter((cat) => cat.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete category");
    } finally {
      setDeletingId(null);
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
          Add New Category
        </h2>

        {/* Error message */}
        {error && <p className="text-red-500 mb-3">{error}</p>}

        {/* Image preview */}
        {imageFile && (
          <div className="mb-4">
            <img
              src={URL.createObjectURL(imageFile)}
              alt="preview"
              className="w-full h-32 object-cover rounded-xl border border-white/20"
            />
          </div>
        )}

        {/* Input fields */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category name"
            className="px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white placeholder-gray-400"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white"
          />

          {/* Action buttons */}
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

          {/* Existing categories */}
          {categories.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Existing Categories</h3>
              <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="relative w-full rounded-xl border border-white/20 p-2 flex items-center justify-between bg-white/5 text-white"
                  >
                    <span>{cat.productName}</span>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      disabled={deletingId === cat.id}
                      className={`rounded-full p-1 ${
                        deletingId === cat.id
                          ? "bg-gray-500 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-500"
                      }`}
                    >
                      {deletingId === cat.id ? <FaSpinner className="animate-spin" /> : <RiDeleteBin6Fill size={20} />}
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

export default AddCategory;
