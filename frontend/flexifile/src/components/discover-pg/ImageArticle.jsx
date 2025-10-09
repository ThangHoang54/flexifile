import React from "react";
import { motion } from "framer-motion";
import  Timeline from "./article/image/Timeline";
import TableOfContents from "./article/image/TableOfContents";
import ArticleSection from "./article/image/ArticleSection";
import { imageData, mainSections } from "../../data/imageArticle";

const ImageArticle = () => {
  return (
    <article className="bg-white font-serif">
      {/* Hero Section */}
      <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${imageData.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="relative z-10 p-6 flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-4 text-shadow"
          >
            {imageData.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 text-shadow-sm"
          >
            {imageData.subtitle}
          </motion.p>
        </div>
      </header>
      
      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-12 gap-8">
          
          {/* Table of Contents */}
          <div className="col-span-12 lg:col-span-3">
             <TableOfContents />
          </div>

          {/* Article Body */}
          <main className="col-span-12 lg:col-span-9">
            {/* Introduction and Timeline */}
            <section className="mb-16">
                 <p className="text-xl leading-relaxed text-gray-700 mb-12">The image format you choose dictates the critical balance between visual fidelity** and web performance. Over the past few decades, we've seen an evolution from limited-color standards to modern formats that dramatically speed up page load times.</p>
                <p className="text-xl leading-relaxed text-gray-700 mb-12">This journey tracks the four core formats, JPG, PNG, WebP, and GIF, that define how we see and share images on the modern web, helping you pick the right tool for every visual task.</p>
                <Timeline />
            </section>
            
            {/* Dynamic Sections */}
            <div>
              {mainSections.map((section) => (
                <ArticleSection key={section.id} section={section} />
              ))}
            </div>

            {/* Conclusion */}
            <section className="mt-20 pt-10 border-t text-center">
               <h2 className="font-sans text-3xl font-bold text-gray-900">Optimizing the Digital Canvas</h2>
                <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">Mastering the capabilities of these formats is the key to a faster, richer web experience. By choosing the right tool—be it the efficiency of WebP or the lossless fidelity of PNG, you ensure your visuals are displayed perfectly and perform optimally.</p>
                <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">Always prioritize the modern standard, WebP, and use older formats only as necessary fallbacks to build the most efficient digital experience.</p>
            </section>
          </main>
        </div>
      </div>
    </article>
  );
};

export default ImageArticle;