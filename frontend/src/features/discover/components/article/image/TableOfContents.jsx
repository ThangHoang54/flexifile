import React from "react";
import { mainSections } from "../../../data/imageArticle";
import SharedTableOfContents from "../SharedTableOfContents";

const TableOfContents = (props) => <SharedTableOfContents sections={mainSections} {...props} />;
export default TableOfContents;