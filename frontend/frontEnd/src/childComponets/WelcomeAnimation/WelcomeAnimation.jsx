import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { useNavigate } from "react-router";
import TextTyping from "./TypingText.jsx";

export default function WelcomeAnimation() {
  const [showIntro, setShowIntro] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { width, height } = useWindowSize();
  const navigate = useNavigate();

  useEffect(() => {
    // Hide intro after 4 seconds
    const timer = setTimeout(() => setShowIntro(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Navigate to /home after intro is finished do it i dont know you can change it or not
    if (!showIntro) {
      navigate("/");
    }
  }, [showIntro, navigate]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* PARTY POPPER CONFETTI */}
      {showIntro && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={150}
        />
      )}

      {/* POP WELCOME ANIMATION */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            className="fixed inset-0 bg-white/10 backdrop-blur-xl flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex flex-col items-center justify-center text-center px-4"
              initial={{ y: -50, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.8 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 25,
                duration: 0.8,
              }}
            >
              <img
                src="../public/hgplogo.jpg"
                className="w-[15vw] 2xl:w-[10vw] rounded-full border-2 border-blue-500"
                alt="Icon"
                onLoad={() => {
                  setTimeout(() => setImageLoaded(true), 800); // 1 sec img loag time
                }}
              />
              {imageLoaded && <TextTyping />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
