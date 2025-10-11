import React from 'react';
import { partnersData } from '../../data/partners';
import { motion } from 'framer-motion';

const Partners = ({ hasAnimated }) => {
    return (
        <section className="relative mb-8 ">
            { /* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 w-78 h-45 bg-gradient-to-br from-gray-400 to-blue-600 rounded-full opacity-5 blur-3xl animate-pulse delay-500"></div>
            </div>
            <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 container relative mt-8 ${hasAnimated.partners ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-0'}`} id="partners">
                 {/* Header Section */}
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={hasAnimated.partners ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium mb-6 shadow-lg"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={hasAnimated.partners ? { scale: 1, opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        <span>Trusted Partners</span>
                    </motion.div>
                    {/* Name */}
                    <h2 className="text-4xl font-bold mb-8 text-center mt-8">
                        {partnersData.name}
                    </h2>
                    {/* Description */}
                    <p className="text-x text-gray-700 mb-12 max-w-2xl mx-auto text-center">
                        {partnersData.description}
                    </p>
                </motion.div>

                {/* Logos Grid */}
                <div className="w-full mx-auto max-w-6xl relative px-6">
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:gap-12">
                        {partnersData.partner.map((p, index) => (
                            <a
                                key={index}
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative group flex items-center justify-center h-24 w-40 rounded-xl transition-all duration-300 mx-auto overflow-hidden"
                            >
                                {/* Default Logo */}
                                <img
                                    src={p.logo}
                                    alt={p.name}
                                    width={109}
                                    height={48}
                                    className="max-h-16 max-w-[120px] object-contain transition-transform duration-300 group-hover:scale-110"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/80 text-white opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-center p-3 transition-opacity duration-300">
                                    <img
                                        src={p.logo}
                                        alt={p.name}
                                        className="h-10 mb-2 object-contain"
                                    />
                                    <h3 className="text-sm font-semibold">{p.name}</h3>
                                   
  <p className="text-xs text-gray-200 mt-1 line-clamp-2">
    {p.description || "Trusted Partner"}
  </p>
                          </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Element */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float"></div>
            <div className="absolute top-20 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-20 left-20 w-3 h-3 bg-gray-400 rounded-full opacity-60 animate-float delay-2000"></div>
            <div className="absolute bottom-20 right-10 w-5 h-5 bg-orange-400 rounded-full opacity-60 animate-float delay-3000"></div>
        </section>
    );
};

export default Partners;