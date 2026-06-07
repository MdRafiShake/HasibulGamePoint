import React, { useEffect, useState } from "react";

const AllProducts = ({ setShowCustomize, setFormData, setIsEdit }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from backend
  const fetchProduct = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/getall/products`);
      if (!response.ok) throw new Error("Failed to fetch products");

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  // Delete product function
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/delete/product/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to delete product");

      alert(`Product "${name}" deleted successfully!`);
      setProducts((prev) => prev.filter((p) => p.id !== id)); // Remove from state
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="w-full">
      <div className="border p-4 sm:p-6 rounded-3xl w-full bg-white/10 backdrop-blur-lg shadow-lg relative">
        {/* Header */}
        <div className="flex justify-between items-center w-full">
          <p className="text-xl sm:text-2xl flex gap-2 font-semibold">
            All Products
            <span className="text-sm text-lime-500">({products.length})</span>
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center justify-center w-10 h-10 rounded-full text-white text-lg font-bold transition 
              ${isOpen ? "bg-red-600 hover:bg-red-500" : "bg-blue-600 hover:bg-blue-500"}`}
          >
            {isOpen ? "-" : "+"}
          </button>
        </div>

        {/* Dropdown table */}
        {isOpen && (
          <div className="mt-4 overflow-x-auto transition-all duration-300">
            <table className="w-full border-collapse text-center min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-400 text-gray-200">
                  <th className="py-2 px-3 text-sm sm:text-base">Product ID</th>
                  <th className="py-2 px-3 text-sm sm:text-base">Name</th>
                  <th className="py-2 px-3 text-sm sm:text-base">Unit</th>
                  <th className="py-2 px-3 text-sm sm:text-base">Price</th>
                  <th className="py-2 px-3 text-sm sm:text-base">iOS</th>
                  <th className="py-2 px-3 text-sm sm:text-base">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="bg-white/20 hover:bg-blue-500/40 transition cursor-pointer"
                  >
                    <td className="py-2 px-3 font-semibold">{product.id}</td>
                    <td className="py-2 px-3 font-semibold">{product.productName}</td>
                    <td className="py-2 px-3">{product.unit}</td>
                    <td className="py-2 px-3 text-lime-400 font-semibold">{product.price}</td>
                    <td className="py-2 px-3">{product.ios ? "Yes" : "No"}</td>
                    <td className="py-2 px-3 flex justify-center items-center gap-2">
                      {/* Edit Button */}
                      <button
                        onClick={() => {
                          setFormData({
                            id: product.id,
                            name: product.productName,
                            ios: product.ios,
                            unit: product.unit,
                            price: product.price,
                          });
                          setIsEdit(true);
                          setShowCustomize(true);
                        }}
                        className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-lg text-xs sm:text-sm transition"
                      >
                        Edit
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(product.id, product.productName)}
                        className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-lg text-xs sm:text-sm transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
