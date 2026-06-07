import React, { useEffect, useState } from "react";

const CustomizeProducts = ({ onBack, formData, setFormData, isEdit }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch existing product names (optional)
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data.map((p) => p.productName));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isEdit
        ? `${import.meta.env.VITE_API_URL}/update/product/${formData.id}`
        : `${import.meta.env.VITE_API_URL}/create/product`;
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: formData.name,
          ios: formData.ios,
          unit: formData.unit,
          price: formData.price,
        }),
      });

      const data = await response.json();

      alert(isEdit ? "Product updated successfully!" : "Product created successfully!");
      window.location.reload()
      onBack();
    } catch (err) {
      console.error(err);
      alert(isEdit ? "Failed to update product" : "Failed to create product");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start overflow-y-auto py-10 px-4 sm:py-20">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onBack}
      ></div>

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 z-10"
      >
        <h1 className="text-3xl font-extrabold text-center text-white mb-8 tracking-wide">
          {isEdit ? "Update Product" : "Create Product"}
        </h1>

        {/* Product Dropdown */}
        <div className="mb-6">
          <label className="block text-gray-300 text-sm font-semibold mb-2">
            Select Product Name
          </label>
          <select
            id="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="">-- Select a Product --</option>
            {loading ? (
              <option>Loading...</option>
            ) : (
              products.map((item, i) => (
                <option key={i} value={item} className="bg-slate-800 text-white">
                  {item}
                </option>
              ))
            )}
          </select>
        </div>

        {/* iOS Checkbox */}
        <div className="mb-6 flex items-center gap-2">
          <input
            type="checkbox"
            id="ios"
            checked={formData.ios}
            onChange={handleChange}
            className="w-5 h-5 accent-blue-500"
          />
          <label className="text-gray-300 text-sm font-medium">For iOS?</label>
        </div>

        {/* Unit & Price */}
        <div className="flex flex-col sm:flex-row sm:gap-4 mb-4 items-center">
          <input
            type="text"
            id="unit"
            value={formData.unit}
            onChange={handleChange}
            placeholder="Unit (e.g. 100 UC)"
            className="flex-1 px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-2 sm:mb-0"
          />
          <input
            type="text"
            id="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price (tk)"
            className="flex-1 px-4 py-3 rounded-xl border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            type="submit"
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-lg shadow-lg hover:shadow-blue-400/30 transition-all duration-300"
          >
            {isEdit ? "Update" : "Create"}
          </button>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="w-full mt-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold transition"
        >
          Back to Dashboard
        </button>
      </form>
    </div>
  );
};

export default CustomizeProducts;
