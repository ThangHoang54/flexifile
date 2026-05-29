import React from "react";
import { motion } from "framer-motion";
import { dataData, mainSections } from "../data/dataArticle";
import  Timeline from "./article/data/Timeline";
import TableOfContents from "./article/data/TableOfContents";
import ArticleSection from "./article/data/ArticleSection";

const DataArticle = () => {
  return (
    <article className="bg-white font-serif">
      {/* Hero Section */}
      <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
        <img 
            src={dataData.heroImage} 
            alt={`${dataData.title} background`}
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
            {dataData.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 text-shadow-sm"
          >
            {dataData.subtitle}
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
                <p className="text-xl leading-relaxed text-gray-700 mb-12">In the age of big data and APIs, how we structure and exchange information has become as important as the information itself. From the humble CSV that predates the internet to columnar formats that power modern data warehouses, data formats have evolved to serve an explosion of use cases: web APIs, configuration files, analytics pipelines, and real-time streams. This exploration covers 10 formats that structure the digital world's information.</p>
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
                <h2 className="font-sans text-3xl font-bold text-gray-900">The Language of Machines</h2>
                <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-600">From CSV's universal simplicity to JSON's API dominance, from Parquet's analytical power to YAML's human-friendly configuration—each format serves a specific purpose in the data ecosystem. Whether exchanging business data, powering web services, configuring cloud infrastructure, or processing petabytes in data lakes, these 10 formats are the common languages that allow systems, tools, and humans to share and understand structured information at every scale.</p>
            </section>
          </main>
        </div>
      </div>
    </article>
  );
};

export default DataArticle;