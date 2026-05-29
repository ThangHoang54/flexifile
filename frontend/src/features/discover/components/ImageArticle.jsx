import React from "react";
import { motion } from "framer-motion";
import  Timeline from "./article/image/Timeline";
import TableOfContents from "./article/image/TableOfContents";
import ArticleSection from "./article/image/ArticleSection";
import { imageData, mainSections } from "../data/imageArticle";

const ImageArticle = () => {
  return (
    <article className="bg-white font-serif">
      {/* Hero Section */}
      <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
        <img 
            src={imageData.heroImage} 
            alt={`${imageData.title} background`}
            fetchpriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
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
                 <p className="text-xl leading-relaxed text-gray-700 mb-12">Every image we see online is the result of decades of innovation in compression, color science, and digital representation. From the limited 256-color palettes of the 1980s to today's high-dynamic-range formats, image formats have evolved to balance three competing demands: quality, file size, and compatibility. This journey explores 15 formats that transformed how we capture, share, and display visual information.</p>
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
               <h2 className="font-sans text-3xl font-bold text-gray-900">Painting the Digital Canvas</h2>
                <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">From JPEG's ubiquitous compression to PNG's transparent precision, from WebP's modern efficiency to RAW's uncompromising quality—each format serves a specific role in our visual ecosystem. Whether optimizing for web performance, preserving professional photography, or enabling creative design workflows, these 15 formats give us the tools to capture and share the world as we see it, pixel by pixel.</p>
            </section>
          </main>
        </div>
      </div>
    </article>
  );
};

export default ImageArticle;