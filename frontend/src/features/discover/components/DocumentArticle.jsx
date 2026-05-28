import React from "react";
import { motion } from "framer-motion";
import { documentData, mainSections } from "../data/documentArticle";
import  Timeline from "./article/document/Timeline";
import TableOfContents from "./article/document/TableOfContents";
import ArticleSection from "./article/document/ArticleSection";

const DocumentArticle = () => {
  return (
    <article className="bg-white font-serif">
      {/* Hero Section */}
      <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
        <img 
            src={documentData.heroImage} 
            alt={`${documentData.title} background`}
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
            {documentData.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 text-shadow-sm"
          >
            {documentData.subtitle}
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
                <p className="text-xl leading-relaxed text-gray-700 mb-12">The documents we create are reflections of the tools we use. Over the past 60 years, the evolution from simple text files to rich, interactive documents has fundamentally changed how we share knowledge. This journey tracks the four formats that became titans of the digital word.</p>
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
                <h2 className="font-sans text-3xl font-bold text-gray-900">A Legacy Written in Code</h2>
                <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">Each format, a chapter in our digital story, serves a unique purpose. From the raw simplicity of TXT to the universal promise of PDF, from the web-native structure of HTML to the academic precision of LaTeX—they are the invisible architecture of modern communication. Together, these 12 formats enable us to write, publish, and preserve human knowledge across every platform and purpose.</p>
            </section>
          </main>
        </div>
      </div>
    </article>
  );
};

export default DocumentArticle;