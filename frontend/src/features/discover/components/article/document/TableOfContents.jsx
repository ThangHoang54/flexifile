import React from "react";
import { mainSections } from "../../../data/documentArticle";
import SharedTableOfContents from "../SharedTableOfContents";

const TableOfContents = (props) => <SharedTableOfContents sections={mainSections} {...props} />;
export default TableOfContents;