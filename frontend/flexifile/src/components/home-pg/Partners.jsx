import React, { useState } from 'react';
import { partnersData } from '../../data/partners';
import { motion } from 'framer-motion';

// --- PartnerCard Component ---
// This new sub-component handles the "wow" interaction for each card.
const PartnerCard = ({ partner }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Get mouse position relative to the card
    setMousePos({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY });
  };

  const handleMouseLeave = () => {
    // Move glow off-screen
    setMousePos({ x: -100, y: -100 });
  };

  return (
    <motion.a
      href={partner.url} //
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group flex items-center justify-center 
                 h-32 w-full max-w-xs mx-auto
                 rounded-xl bg-white shadow-lg 
                 border border-gray-100 overflow-hidden 
                 transition-all duration-300 hover:shadow-2xl"
      // Animation for the card appearing in the grid
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      {/* --- Interactive Glow Effect --- */}
      <motion.div
        className="absolute inset-0 transition-all duration-300 -z-10"
        style={{
          background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, 
                       rgba(59, 130, 246, 0.1), transparent 80%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: mousePos.x === -100 ? 0 : 1 }}
      />
      
      {/* Default Logo (Fades back on hover) */}
      <img
        src={partner.logo} //
        alt={partner.name} //
        className="max-h-16 max-w-[120px] object-contain 
                   transition-all duration-300 ease-out 
                   group-hover:opacity-20 group-hover:scale-90"
      />

      {/* Hover Content (Fades in on hover) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center 
                      text-center p-4 opacity-0 
                      group-hover:opacity-100 transition-all duration-300 ease-out">
        
        <h3 className="text-sm font-semibold text-slate-900">{partner.name}</h3> {/* */}
        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
          {partner.description || "Trusted Partner"} {/* */}
        </p>
      </div>
    </motion.a>
  );
};


// --- Main Partners Component ---
const Partners = ({ hasAnimated }) => {
  // Animation variants for the grid container
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Each child will animate 0.1s after the previous one
      },
    },
  };

  return (
    <section className="relative mb-8 py-16">
      { /* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 w-78 h-45 bg-gradient-to-br from-gray-400 to-blue-600 rounded-full opacity-5 blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 container relative mt-8" id="partners">
        {/* Header Section (Unchanged, but using data) */}
        <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex px-4 py-1.5 bg-black text-white rounded-full text-xs font-semibold mb-3 gap-1.5"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>{partnersData.greeting}</span> {/* */}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center mt-4">
            {partnersData.name} {/* */}
          </h2>
          <p className="text-sm text-slate-600 mb-12 mx-auto text-center max-w-2xl">
            {partnersData.description} {/* */}
          </p>
        </motion.div>

        {/* --- NEW Animated Logos Grid --- */}
        <motion.div 
          className="w-full mx-auto max-w-6xl relative px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible" // Triggers animation when in view
          viewport={{ once: true, amount: 0.3 }} // Triggers when 30% is visible
        >
          {partnersData.partner.map((p, index) => ( //
            <PartnerCard key={index} partner={p} />
          ))}
        </motion.div>
      </div>

      {/* Floating Elements (Unchanged) */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float"></div>
      <div className="absolute top-20 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-float delay-1000"></div>
      <div className="absolute bottom-20 left-20 w-3 h-3 bg-gray-400 rounded-full opacity-60 animate-float delay-2000"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-orange-400 rounded-full opacity-60 animate-float delay-3000"></div>
    </section>
  );
};

export default Partners;