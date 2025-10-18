import React from "react";
import { motion } from "framer-motion";

const PageLoader = ({
  text = "Loading...",
  fullscreen = false,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        fullscreen ? "fixed inset-0 z-50" : "min-h-[60vh]"
      } bg-white text-gray-700 overflow-hidden`}
    >
      {/* Glowing ring with subtle motion */}
      <motion.div
        className="relative w-16 h-16 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute w-full h-full rounded-full border-4 border-t-blue-600 border-gray-200"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 1.5,
          }}
          style={{
            boxShadow: "0 0 20px rgba(37, 99, 235, 0.25)",
          }}
        />

        {/* Inner pulsing core */}
        <motion.div
          className="w-6 h-6 rounded-full bg-blue-600"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Brand text */}
      <motion.div
        className="mt-6 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-xl font-bold tracking-wide text-slate-900">
          FlexiFile
        </h1>
        <p className="text-sm text-gray-500 mt-1">{text}</p>
      </motion.div>

      {/* Floating soft bubbles (background aesthetics) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-500/10 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0.3 + Math.random() * 0.3,
              scale: 0.8 + Math.random() * 0.5,
            }}
            animate={{
              y: [null, -100],
              opacity: [null, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              repeatDelay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default PageLoader;