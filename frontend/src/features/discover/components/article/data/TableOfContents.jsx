import React from "react";
import { mainSections } from "../../../data/dataArticle";
import SharedTableOfContents from "../SharedTableOfContents";

const TableOfContents = (props) => <SharedTableOfContents sections={mainSections} {...props} />;
export default TableOfContents;