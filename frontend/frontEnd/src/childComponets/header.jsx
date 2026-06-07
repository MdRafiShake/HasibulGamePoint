import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";


const Header = () => {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  // Fetch banners from backend
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/banners`);
        const data = await res.json();
        // data should be an array of banner objects with 'image' property
        const urls = data.map((banner) => banner.image).filter(Boolean);
        setImages(urls);
      } catch (err) {
        console.error("Failed to fetch banners:", err);
        
         navigate("/error")
      }
    };

    fetchBanners();
  }, []);

  // Carousel effect
  useEffect(() => {
    if (!images.length) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [images]);

  if (!images.length) {
    // fallback if no banners yet
    return (
      <div className="w-full h-64 flex justify-center items-center bg-gray-800 text-white">
        Loading banners...
      </div>
    );
  }

  return (
    <div className="w-[97%] 2xl:max-w-[2000px] mx-auto min-h-[400px] md:min-h-[320px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex md:flex-row items-center justify-between px-4 sm:px-6 md:px-10 lg:px-16 py-8 md:py-12 mt-6 md:mt-10 rounded-2xl shadow-lg overflow-hidden border border-white/10 flex-col-reverse">
      {/* Left Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-start gap-4 sm:gap-6 mb-6 md:mb-0">
        <h1 className="text-2xl sm:text-3xl mt-[40px] md:mt-0 md:text-4xl 2xl:text-6xl font-extrabold leading-tight tracking-tight">
          Top-up your favourite games <br className="hidden md:block" /> in minutes
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-md leading-relaxed">
          Pay with <span className="font-semibold text-pink-400">bKash</span>,
          <span className="font-semibold text-red-400">Nagad</span>, or Card.
          Enter your UID, choose amount, and relax — our team completes your order
          <span className="font-semibold text-green-400"> fast</span>.
        </p>
        {/* Feature badges omitted for brevity */}
      </div>

      {/* Right Content - Banner Carousel */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <div
          className="w-[18rem] sm:w-[22rem] md:w-[26rem] lg:w-[30rem] 2xl:w-[48rem]
          h-[10rem] sm:h-[12rem] md:h-[14rem] lg:h-[18rem] 2xl:h-[26rem]
          bg-gray-700/30 rounded-2xl shadow-white/20 shadow-2xl
          flex justify-center items-center overflow-hidden relative
          transition-all duration-300 backdrop-blur-md"
        >
          <div
            className="flex w-full h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Banner ${index}`}
                className="w-full h-full object-cover object-center flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
