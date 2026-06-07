import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion";

const Card = ({ product }) => {
  const [products, setProducts] = useState([]);
  const [iosProducts, setIosProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  // Fetch products
  const getProduct = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/getCategory/product/${product}`);
      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      setProducts(data.filter((item) => !item.ios).slice(0, 15));
      setIosProducts(data.filter((item) => item.ios).slice(0, 15));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (product) getProduct();
  }, [product]);

  if (loading) return <h1 className="text-white text-center mt-5">Loading...</h1>;
  if (!products.length && !iosProducts.length)
    return <h1 className="text-white text-center mt-5">No products found</h1>;

  // Redirect to product page
  const handleSelect = (item) => {
    if (!item) return;
    if (!user) {
      navigate("/login");
      return;
    }
    const query = new URLSearchParams({
      category: item.productName,
      name: product,
      unit: item.unit,
      price: item.price,
      ios: item.ios ? "true" : "false",
    }).toString();

    navigate(`/products?${query}`);
  };

  // Card animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const renderCard = (title, items) => {
    const firstItem = items[0];
    const firstProductName = firstItem?.productName || title;
    const iosValue = firstItem?.ios ? "true" : "false";

    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={cardVariants}
        className="w-[95vw] md:w-[97%] 2xl:max-w-[2000px] my-auto mx-auto min-h-[200px] md:min-h-[300px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 mt-4 rounded-2xl shadow-lg overflow-hidden border border-white/10"
      >
        {/* Title */}
        <h1 className="relative text-2xl sm:text-3xl md:text-4xl 2xl:text-6xl font-extrabold tracking-tight mt-4 ml-3 inline-block">
          {title}
          <span className="absolute bottom-0 left-0 h-1 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400
            w-[60px] sm:w-[100px] md:w-[140px] lg:w-[180px] xl:w-[220px] 2xl:w-[260px]" />
        </h1>

        {/* Packages Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 2xl:grid-cols-8 gap-3 mt-6 ml-3 sm:ml-4">
          {items.map((item) => (
            <motion.button
              key={item._id}
              onClick={() => handleSelect(item)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-[100px] sm:w-[110px] md:w-[120px] lg:w-[200px] h-[50px] lg:h-[70px] 2xl:h-[50px] rounded-xl text-white
                backdrop-blur bg-slate-800/60 border border-blue-400/40 shadow-sm shadow-cyan-500/20
                flex justify-center items-center lg:text-xl hover:bg-blue-700 transition"
            >
              {item.unit}
            </motion.button>
          ))}
        </div>

        {/* See More */}
        <div className="w-full flex justify-center items-center mt-4 mb-3">
          <Link to={!user ? "/login" : `/products?category=${encodeURIComponent(firstProductName)}&ios=${iosValue}`}>
            <div className="flex items-center cursor-pointer text-blue-400 hover:text-blue-600 transition font-semibold text-lg 2xl:text-2xl">
              <span>See more</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6 ml-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </div>
          </Link>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {products.length > 0 && renderCard(product, products)}
      {iosProducts.length > 0 && renderCard(`${product} (iOS)`, iosProducts)}
    </div>
  );
};

export default Card;
