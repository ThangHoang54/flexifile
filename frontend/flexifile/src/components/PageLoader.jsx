import React from "react";
import { motion } from "framer-motion";

const PageLoader = ({ 
  text = "Loading...", 
  fullscreen = false,
  spinnerColor = "border-t-blue-600",
  bg = "bg-white"
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        fullscreen ? "fixed inset-0 z-50" : "min-h-[60vh]"
      } ${bg}`}
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`w-12 h-12 border-4 border-gray-300 ${spinnerColor} rounded-full`}
      />
      {text && <p className="mt-4 text-gray-600 text-sm">{text}</p>}
    </div>
  );
};

export default PageLoader;