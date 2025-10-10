import React from "react";
import { motion } from "framer-motion";
import { articleIndexData, featuredArticles } from "../../data/articleIndexData";

// Animation settings
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  },
};

const General = () => {
  const { title, subtitle } = articleIndexData;

  return (
    <div className="bg-gray-50 min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Hero / Header Section - Attention Grabbing */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 pt-8 pb-12 bg-white rounded-xl shadow-lg"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            File Format Deep Dive
          </p>
          <h1 className="text-5xl font-extrabold text-gray-900 sm:text-6xl tracking-tight">
            {title}
          </h1>
          <p className1="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </motion.header>

        {/* 2. Featured Articles Grid - Advanced UI/UX with Motion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4"
        >
          {featuredArticles.map((article) => (
            <motion.a
              key={article.id}
              href={article.link}
              variants={cardVariants}
              // Advanced UI: Hover effects for interactivity
              className="group block rounded-xl shadow-2xl hover:shadow-indigo-400/50 transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-[1.02] bg-white p-8 border border-gray-100"
            >
              <div className={`flex items-center justify-center w-14 h-14 rounded-full ${article.bgAccent} mb-6 transition-colors duration-300`}>
                <article.icon className={`w-8 h-8 ${article.theme}`} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                {article.title}
              </h2>

              <p className="text-gray-600 mb-6 line-clamp-3">
                {article.description}
              </p>
              
              <div className="mt-4">
                <p className="text-sm font-semibold text-gray-500 mb-2">Key Formats:</p>
                <div className="flex flex-wrap gap-2">
                  {article.formats.map((format, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
                    >
                      {format}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`mt-6 font-semibold flex items-center ${article.theme} group-hover:underline`}>
                Explore Full Guide &rarr;
              </div>
            </motion.a>
          ))}
        </motion.div>
        
        {/* 3. Footer Call-to-Action / Conclusion */}
        <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-20 pt-10 border-t border-gray-200 text-center"
        >
            <h3 className="text-3xl font-bold text-gray-800 mb-3">Optimize Your Digital Life</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Understanding these core standards is the first step toward building faster websites, handling data more efficiently, and ensuring your creations are universally accessible. Click a guide to start your deep dive!
            </p>
        </motion.footer>
      </div>
      {/* Floating Element */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float"></div>
            <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-3 h-3 bg-gray-400 rounded-full opacity-60 animate-float delay-2000"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-orange-400 rounded-full opacity-60 animate-float delay-3000"></div>
    </div>
  );
};

export default General;