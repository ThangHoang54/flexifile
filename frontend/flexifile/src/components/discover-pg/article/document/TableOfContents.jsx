import { mainSections } from "../../../../data/documentArticle";

const TableOfContents = () => {
  return (
  <nav className="sticky top-24 hidden lg:block">
    <h3 className="font-sans font-semibold text-gray-800 mb-4">Table of Contents</h3>
    <ul className="space-y-2">
      {mainSections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className={`flex items-center text-gray-600 hover:text-black transition-colors duration-200 group`}
          >
            <span className={`w-1 h-1 mr-3 rounded-full bg-gray-300 group-hover:bg-current transition-colors duration-200`}></span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);
};

export default TableOfContents