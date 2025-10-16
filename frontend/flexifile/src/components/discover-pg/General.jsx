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
    <div className="relative min-h-screen font-sans overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* === Decorative Gradient and Floating Orbs === */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large background glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-indigo-200 via-purple-200 to-transparent rounded-full blur-3xl opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-blue-100 via-sky-200 to-transparent rounded-full blur-3xl opacity-40 animate-pulse-slow delay-1000" />

        {/* Floating small dots */}
        <div className="absolute top-24 left-20 w-5 h-5 bg-blue-400 rounded-full opacity-60 animate-float" />
        <div className="absolute top-40 right-28 w-8 h-8 bg-purple-400 rounded-full opacity-60 animate-float delay-1000" />
        <div className="absolute bottom-32 left-24 w-4 h-4 bg-gray-400 rounded-full opacity-50 animate-float delay-2000" />
        <div className="absolute bottom-16 right-12 w-6 h-6 bg-orange-400 rounded-full opacity-60 animate-float delay-3000" />
      </div>

      {/* === Main Content === */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
        
        {/* Hero Section */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 py-12 bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">
            File Format Deep Dive
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
            {title}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.header>

        {/* Featured Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 md:gap-10"
        >
          {featuredArticles.map((article) => (
            <motion.a
              key={article.id}
              href={article.link}
              variants={cardVariants}
              className="group block bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-100 shadow-md hover:shadow-indigo-300/50 transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-[1.02]"
            >
              <div className={`flex items-center justify-center w-14 h-14 rounded-full ${article.bgAccent} mb-6`}>
                <article.icon className={`w-8 h-8 ${article.theme}`} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                {article.title}
              </h2>

              <p className="text-gray-600 mb-5 line-clamp-3 leading-relaxed">
                {article.description}
              </p>

              <div>
                <p className="text-sm font-semibold text-gray-500 mb-2">Key Formats:</p>
                <div className="flex flex-wrap gap-2">
                  {article.formats.slice(0, 6).map((format, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
                    >
                      {format}
                    </span>
                  ))}
                  {article.formats.length > 6 && (
                    <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-200 text-gray-600 rounded-full">
                      +{article.formats.length - 6}
                    </span>
                  )}
                </div>
              </div>

              <div className={`mt-6 font-semibold flex items-center ${article.theme} group-hover:underline`}>
                Explore Full Guide &rarr;
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer CTA */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-24 pt-12 border-t border-gray-200 text-center"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-3">
            Optimize Your Digital Life
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Understanding these 67 formats is your first step toward building faster websites,
            optimizing data workflows, and ensuring your creations are accessible across every device.  
            Click a guide to begin your deep dive.
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default General;