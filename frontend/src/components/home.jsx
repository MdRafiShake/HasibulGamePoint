import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../childComponets/Navbar";
import Header from "../childComponets/header";
import Card from "../childComponets/card";
import ProductLayout from "../childComponets/productLayout.jsx";
import WellcomeLoadder from "../childComponets/WelcomeAnimation/WelcomeAnimation.jsx";
import EmergencyContact from "../childComponets/EmergencyContact.jsx";

const Home = () => {
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  const productCategory = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setCategory(data.map((p) => p.productName));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      const MIN_LOADING_TIME = 2000; // 5 seconds
      const startTime = Date.now();

      await productCategory(); // fetch products

      const elapsed = Date.now() - startTime;
      const remainingTime = MIN_LOADING_TIME - elapsed;

      if (remainingTime > 0) {
        setTimeout(() => setLoading(false), remainingTime);
      } else {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <WellcomeLoadder />;
  }

  // Framer Motion variants for animation
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div>
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Header />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      >
        <ProductLayout />
      </motion.div>

      <div className=" mt-6 px-4">
        {category.map((product, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Card product={product} />
          </motion.div>
        ))}
      </div>
      <EmergencyContact/>
    </div>
  );
};

export default Home;
