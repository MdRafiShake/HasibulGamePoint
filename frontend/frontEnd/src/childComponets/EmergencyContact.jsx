import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const EmergencyContact = () => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen(!open);

  const iconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <div>
      <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-4 z-50">
        {/* WhatsApp & Telegram */}
        <AnimatePresence>
          {open && (
            <>
              <motion.a
                href="https://wa.me/+8801878666388"
                target="_blank"
                rel="noopener noreferrer"
                variants={iconVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110"
              >
                <FaWhatsapp size={24} />
              </motion.a>

              <motion.a
                href="http://t.me/shuvomridha02"
                target="_blank"
                rel="noopener noreferrer"
                variants={iconVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="bg-blue-500 text-white p-4 rounded-full shadow-lg hover:scale-110"
              >
                <FaTelegramPlane size={24} />
              </motion.a>
            </>
          )}
        </AnimatePresence>

        {/* Emergency Button with floating animation */}
        <motion.button
          onClick={toggleOpen}
          className="bg-red-600 text-white p-5 rounded-full shadow-xl"
          animate={{ y: [0, -10, 0] }} // basic up-down floating
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <FaPhoneAlt size={28} />
        </motion.button>
      </div>
    </div>
  );
};

export default EmergencyContact;
