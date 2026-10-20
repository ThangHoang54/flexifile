import React from "react";
import { dataData, mainSections, timelineEvents } from "../data/dataArticle";
import ArticleLayout from "./article/ArticleLayout";

const DataArticle = () => {
  return (
    <ArticleLayout
      categoryBadge="Data Formats"
      heroData={dataData}
      introText="In the era of big data and APIs, how we structure and exchange information is just as important as the information itself. From CSV tables that predate the modern web to columnar formats that power cloud data warehouses, this guide covers 10 formats that structure information for APIs, configuration, analytics, and real time streams."
      timelineEvents={timelineEvents}
      sections={mainSections}
      conclusionTitle="The Language of Machines"
      conclusionText="From CSV universal simplicity to JSON API dominance, and from Parquet analytical speed to YAML human friendly configuration, each format serves a distinct role in the data ecosystem. Together, these 10 formats allow systems, tools, and teams to share and understand structured information at every scale."
    />
  );
};

export default DataArticle;