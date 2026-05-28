import React from "react";
import { motion } from "framer-motion";
import { articleIndexData, featuredArticles } from "../data/articleIndexData"; // Updated path

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 0, rotateY: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const General = () => {
  const { title, subtitle } = articleIndexData;

  const layout = [
    [featuredArticles[0], featuredArticles[1], featuredArticles[2]],
    [featuredArticles[3], featuredArticles[4]],
    [featuredArticles[5], featuredArticles[6], featuredArticles[7]],
  ];

  return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 font-sans overflow-hidden">
            {/* === Background Glow === */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-indigo-200 via-purple-200 to-transparent rounded-full blur-3xl opacity-40 animate-pulse-slow" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-blue-100 via-sky-200 to-transparent rounded-full blur-3xl opacity-40 animate-pulse-slow delay-1000" />
            </div>

            {/* === Main Content === */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-24">
                {/* Hero Section */}
                <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-20 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-100 p-10 md:p-16"
                >
                <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">
                    File Format Deep Dive
                </p>
                <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                    {title}
                </h1>
                <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    {subtitle}
                </p>
                </motion.header>

                {/* === Butterfly Layout === */}
                <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center gap-10 md:gap-12"
                >
                {layout.map((row, i) => (
                    <div
                    key={i}
                    className={`flex flex-wrap justify-center gap-6 ${
                        i === 1 ? "md:gap-10" : "md:gap-8"
                    } ${i === 1 ? "mt-2" : ""}`}
                    >
                    {row.map(
                        (article) =>
                        article && (
                            <motion.a
                            key={article.id}
                            href={article.link}
                            variants={cardVariants}
                            whileHover={{ y: -6, scale: 1.03 }}
                            transition={{ duration: 0.25 }}
                            className="group bg-white/90 border border-slate-100 rounded-2xl p-6 sm:p-8 w-[260px] md:w-[280px] shadow-sm hover:shadow-lg hover:border-indigo-200 hover:bg-white/95 transition-all duration-300 ease-in-out"
                            >
                            <div
                                className={`flex items-center justify-center w-14 h-14 rounded-full ${article.bgAccent} mb-5`}
                            >
                                <article.icon className={`w-8 h-8 ${article.theme}`} />
                            </div>

                            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                                {article.title}
                            </h2>

                            <p className="text-slate-600 mb-5 line-clamp-3 leading-relaxed">
                                {article.description}
                            </p>

                            <div className="space-y-2">
                                <p className="text-sm font-semibold text-slate-500">
                                Key Formats:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                {article.formats.slice(0, 4).map((format, i) => (
                                    <span
                                    key={i}
                                    className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-full"
                                    >
                                    {format}
                                    </span>
                                ))}
                                {article.formats.length > 4 && (
                                    <span className="px-3 py-1 text-xs font-medium bg-slate-200 text-slate-600 rounded-full">
                                    +{article.formats.length - 4}
                                    </span>
                                )}
                                </div>
                            </div>

                            <div className="mt-6 text-indigo-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                                <span>Explore Full Guide</span>
                                <span aria-hidden="true">→</span>
                            </div>
                            </motion.a>
                        )
                    )}
                    </div>
                ))}
                </motion.div>

                {/* Footer CTA */}
                <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mt-24 pt-12 border-t border-gray-200 text-center"
                >
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                    Optimize Your Digital Life
                </h3>
                <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Understanding these 73 formats is your first step toward building faster websites,
                    optimizing workflows, and ensuring accessibility across every device.
                </p>
                <div className="mt-8">
                    <a
                    href="/convert"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
                    >
                    Start Converting →
                    </a>
                </div>
                </motion.footer>
            </div>
        </div>
    );
};

export default General;