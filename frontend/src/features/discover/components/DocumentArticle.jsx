import React from "react";
import { documentData, mainSections, timelineEvents } from "../data/documentArticle";
import ArticleLayout from "./article/ArticleLayout";

const DocumentArticle = () => {
  return (
    <ArticleLayout
      categoryBadge="Document Formats"
      heroData={documentData}
      introText="The documents we create are reflections of the tools we use. Over the past 60 years, the evolution from simple text files to rich, interactive documents has fundamentally changed how we share knowledge. This guide explores the 11 document formats that power modern writing, publishing, and collaboration."
      timelineEvents={timelineEvents}
      sections={mainSections}
      conclusionTitle="A Legacy Written in Code"
      conclusionText="Each format serves a unique purpose in our digital story. From the raw simplicity of TXT to the universal promise of PDF, from the web native structure of HTML to the academic precision of LaTeX, they form the invisible architecture of modern communication. Together, these 11 formats enable us to write, publish, and preserve human knowledge across every platform."
    />
  );
};

export default DocumentArticle;