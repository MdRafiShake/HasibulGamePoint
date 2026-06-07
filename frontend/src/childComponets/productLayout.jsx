import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import {Link, useNavigate } from 'react-router'

const ProductLayout = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate()

      const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        setCategories(data); // duplicate for smooth scroll
      } catch (err) {
        console.error("Could not load categories", err);
        navigate("/error")
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="w-[97%] 2xl:max-w-[2000px] mx-auto mt-6 rounded-2xl shadow-lg overflow-hidden border border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-4">
      <h2 className="text-2xl font-bold mb-4">Our Services</h2>

      <div className="overflow-hidden relative w-full">
        <div className=" whitespace-nowrap gap-4 grid grid-cols-4 md:grid-cols-6 xl:grid-cols-10 m-3 justify-center items-center">
          {categories.map((cat, index) => (
            <Link to={!user ? "/login" : `/products?category=${encodeURIComponent(cat.productName)}`}>
            <div
              key={index}
              className="flex flex-col items-center justify-center p-2 bg-slate-800 rounded-xl shadow hover:scale-110 transition-transform w-[90px] md:w-[120px]    h-[90px] md:h-[120px]"
            >
              {cat.image ? (
                <img
                  src={cat.image}
                  alt={cat.productName}
                  className="w-[70px] h-[70px] object-cover rounded-full mb-1"
                />
              ) : (
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-600 mb-1 text-white font-bold text-sm">
                  {cat.productName[0].toUpperCase()}
                </div>
              )}
              <span className="text-center text-xs">{cat.productName}</span>
            </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductLayout;
