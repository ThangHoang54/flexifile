import { Database, Table, FileJson, FileSpreadsheet, Braces, FileText } from "lucide-react";

const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

const csv_video = "https://www.youtube.com/watch?v=UofTplCVkYI";
const json_video = "https://www.youtube.com/watch?v=iiADhChRriM";
const yaml_video = "https://www.youtube.com/watch?v=BEki_rsWu4E";
const xlsx_video = "https://www.youtube.com/watch?v=oDtY1f8t9aI";
const parquet_video = "https://www.youtube.com/watch?v=5NA57Pfpdr4";
const xml_video = "https://www.youtube.com/watch?v=O7fmNwbtCjo";
const ndjson_image = "https://opengraph.githubassets.com/f7ab94a576a92044e9896ed07a345e9bbe0e8561b5630f350f8d7cb54e961bc0/ndjson/ndjson-spec";
const tsv_video = "https://www.youtube.com/watch?v=tb0ZsCa8Mfk";
const feather_image = "https://www.dremio.com/wp-content/uploads/2022/07/Graph-Fig_.jpg";
const yml_image = "https://wp.keploy.io/wp-content/uploads/2025/01/Whats-the-Correct-Syntax.webp";

export const dataData = {
  title: "Structured Data: Formats for the Digital Age",
  subtitle: "Understanding 10 data formats from CSV and JSON to Parquet and Feather for analytics, APIs, and big data processing.",
  heroImage: `${cloudinaryBase}v1761573254/hero_qufrz6.avif`,
};

export const timelineEvents = [
  { year: "1972", title: "CSV Emerges with RFC", description: "Comma Separated Values becomes a simple standard for tabular data exchange." },
  { year: "1996", title: "XML Standardized", description: "Extensible Markup Language is released as a flexible data interchange format." },
  { year: "2001", title: "JSON Introduced", description: "Douglas Crockford specifies JavaScript Object Notation as a lightweight data format." },
  { year: "2001", title: "YAML Created", description: "YAML Ain't Markup Language designed for human readable configuration files." },
  { year: "2006", title: "XLSX Format Released", description: "Microsoft introduces Office Open XML spreadsheet format with Excel 2007." },
  { year: "2013", title: "Apache Parquet", description: "Columnar storage format revolutionizes big data analytics performance." },
  { year: "2016", title: "Apache Arrow & Feather", description: "In memory columnar format enables zero copy data sharing between tools." },
  { year: "2010s", title: "NDJSON for Streaming", description: "Newline Delimited JSON becomes standard for log processing and streaming data." },
];

export const mainSections = [
  {
    id: "csv",
    title: "CSV (Comma Separated Values)",
    subtitle: "The Universal Tabular Format",
    Icon: Table,
    color: "text-green-600",
    accent: "bg-green-50",
    video: csv_video,
    alt: "CSV explained",
    description: [
      "CSV is the simplest and most universal format for tabular data. Each line represents a row, with values separated by commas. Despite its simplicity, or perhaps because of it, CSV has become the universal language of data exchange.",
      "CSV files are human readable, work in any text editor, and are universally supported by spreadsheet applications, databases, and data analysis tools. While it lacks features like data types and multiple sheets, its simplicity makes it the default choice for data portability."
    ],
    features: ["Plain text format", "One row per line, comma separated", "Universal compatibility", "Human readable"],
    pros: ["Opens in any text editor or spreadsheet", "Smallest file size for tabular data", "Universally supported", "Easy to generate and parse"],
    cons: ["No data type information", "No support for multiple sheets", "Encoding issues can occur", "Limited structure (flat tables only)"],
  },
  {
    id: "json",
    title: "JSON (JavaScript Object Notation)",
    subtitle: "The API Standard",
    Icon: Braces,
    color: "text-blue-600",
    accent: "bg-blue-50",
    video: json_video,
    alt: "JSON explained",
    description: [
      "JSON has become the dominant format for data exchange on the web. Its syntax, derived from JavaScript object literals, supports nested structures, arrays, and basic data types (strings, numbers, booleans, null). This makes it far more flexible than CSV for representing complex data.",
      "JSON is the backbone of modern web APIs: nearly every REST API sends and receives JSON. It is human readable, easy to parse in any programming language, and strikes a perfect balance between simplicity and expressiveness. While more verbose than binary formats, its universality makes it indispensable."
    ],
    features: ["Nested object and array support", "Basic data types (string, number, boolean, null)", "Human readable text format", "Language independent"],
    pros: ["Perfect for APIs and web services", "Supports complex nested structures", "Native JavaScript integration", "Widely supported across all languages"],
    cons: ["Verbose (larger than binary formats)", "No date or time type (stored as strings)", "No comments allowed", "Inefficient for large datasets"],
  },
  {
    id: "yaml",
    title: "YAML (YAML Ain't Markup Language)",
    subtitle: "Human Friendly Configuration",
    Icon: FileText,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: yaml_video,
    alt: "YAML Tutorial: Learn YAML in 10 Minutes",
    description: [
      "YAML was designed to be the most human readable data serialization format. It uses indentation (like Python) instead of brackets and minimizes punctuation, making configuration files easy to read and write. YAML is a superset of JSON, so any valid JSON is also valid YAML.",
      "YAML has become the standard for configuration files in DevOps tools (Docker, Kubernetes, Ansible, GitHub Actions). It supports comments, multiline strings, and references, making it ideal for complex configurations. The .yml and .yaml extensions are used interchangeably."
    ],
    features: ["Indentation based structure", "Supports comments", "Multiline strings", "Superset of JSON"],
    pros: ["Most human readable data format", "Perfect for configuration files", "Supports comments and anchors", "Less verbose than JSON or XML"],
    cons: ["Indentation sensitive (can be error prone)", "Slower to parse than JSON", "No standard schema validation", "Whitespace issues can cause bugs"],
  },
  {
    id: "xlsx",
    title: "XLSX (Excel Open XML)",
    subtitle: "The Spreadsheet Standard",
    Icon: FileSpreadsheet,
    color: "text-emerald-600",
    accent: "bg-emerald-50",
    video: xlsx_video,
    alt: "30 years of Excel: the Story of Excellence!",
    description: [
      "XLSX is Microsoft Excel's modern file format, introduced in 2007 as part of Office Open XML. Unlike older .xls files, XLSX is actually a ZIP archive containing XML files, making it more robust, compact, and easier to process programmatically.",
      "XLSX supports multiple sheets, formulas, formatting, charts, and complex data types. It is the de facto standard for business data exchange, financial reports, and data analysis. While less efficient than specialized formats like Parquet, its rich features and universal business adoption make it essential."
    ],
    features: ["Multiple sheets and tabs", "Formulas and calculations", "Rich formatting and charts", "ZIP based XML structure"],
    pros: ["Universal business adoption", "Rich feature set (formatting, formulas)", "Supports complex data structures", "Native Excel compatibility"],
    cons: ["Large file sizes", "Proprietary Microsoft format", "Slow to parse for large datasets", "Not ideal for automated processing"],
  },
  {
    id: "parquet",
    title: "Parquet (Apache Parquet)",
    subtitle: "Columnar Storage for Big Data",
    Icon: Database,
    color: "text-orange-600",
    accent: "bg-orange-50",
    video: parquet_video,
    alt: "Parquet File Format Explained Simply",
    description: [
      "Parquet is a columnar storage format designed for big data analytics. Unlike row based formats (CSV, JSON), Parquet stores data by column, which dramatically improves performance for analytical queries that read only specific columns. It is a core technology in the Hadoop ecosystem.",
      "Parquet uses efficient compression and encoding schemes optimized for each column's data type. This results in smaller file sizes and faster query performance compared to CSV or JSON. It is the format of choice for data lakes, data warehouses, and large scale analytics with tools like Spark, Presto, and BigQuery."
    ],
    features: ["Columnar storage format", "Efficient compression per column", "Schema embedded in file", "Optimized for analytics"],
    pros: ["10x to 100x faster for analytical queries", "Excellent compression (smaller than CSV)", "Preserves data types and schema", "Standard in big data ecosystem"],
    cons: ["Binary format (not human readable)", "Requires specialized tools to read", "Slower for row by row access", "Overkill for small datasets"],
  },
  {
    id: "xml",
    title: "XML (Extensible Markup Language)",
    subtitle: "The Enterprise Data Exchange",
    Icon: FileText,
    color: "text-red-600",
    accent: "bg-red-50",
    video: xml_video,
    alt: "Introduction to XML",
    description: [
      "XML was designed in the late 1990s as a flexible, self describing data format for document exchange. It uses tags (like HTML) to define hierarchical data structures and supports attributes, namespaces, and schema validation. XML became the backbone of enterprise integration and web services.",
      "While JSON has largely replaced XML for web APIs due to its simplicity, XML remains important in enterprise systems, configuration files (Maven, Android), document formats (DOCX, SVG), and industries with established XML standards (finance, healthcare). Its verbosity is both a strength (self documenting) and weakness (file size)."
    ],
    features: ["Tag based hierarchical structure", "Schema validation (XSD)", "Supports attributes and namespaces", "Self describing format"],
    pros: ["Excellent for complex document structures", "Strong schema validation", "Widely used in enterprise systems", "Human readable"],
    cons: ["Extremely verbose (large file sizes)", "Slower to parse than JSON", "More complex syntax", "Being replaced by JSON in many areas"],
  },
  {
    id: "ndjson",
    title: "NDJSON (Newline Delimited JSON)",
    subtitle: "Streaming JSON Data",
    Icon: Braces,
    color: "text-cyan-600",
    accent: "bg-cyan-50",
    image: ndjson_image,
    alt: "NDJSON Specification on GitHub",
    description: [
      "NDJSON (also called JSON Lines) is a format where each line is a valid JSON object, separated by newlines. This simple convention makes it perfect for streaming data, log files, and processing large datasets line by line without loading everything into memory.",
      "NDJSON is the standard format for log aggregation systems (Elasticsearch, Logstash), data pipelines, and streaming APIs. Each line can be processed independently, enabling parallel processing and append only operations. It combines JSON's expressiveness with the simplicity of line based processing."
    ],
    features: ["One JSON object per line", "Streamable and appendable", "Line by line processing", "Compatible with standard JSON"],
    pros: ["Perfect for log files and streams", "Process line by line (low memory)", "Easy to append new records", "Parallel processing friendly"],
    cons: ["Slightly less human readable than standard JSON", "No overall document structure", "Redundant field names in each line", "Less tool support than standard JSON"],
  },
  {
    id: "tsv",
    title: "TSV (Tab Separated Values)",
    subtitle: "The CSV Alternative",
    Icon: Table,
    color: "text-gray-600",
    accent: "bg-gray-50",
    video: tsv_video,
    alt: "TSV format",
    description: [
      "TSV is essentially CSV, but uses tabs instead of commas as delimiters. This simple change eliminates the most common CSV problem: data values containing commas do not need escaping or quoting, making TSV more reliable for certain types of data like natural language text.",
      "TSV is common in bioinformatics, linguistics, and data science where text fields frequently contain commas. It is also the clipboard format used when copying from spreadsheets, making it easy to paste data between applications. While less universal than CSV, TSV is simpler and more robust for text heavy data."
    ],
    features: ["Tab separated columns", "Plain text format", "No escaping needed for commas", "One row per line"],
    pros: ["Simpler than CSV for text data", "No comma escaping issues", "Human readable", "Easy to parse"],
    cons: ["Less universal than CSV", "Tabs can be invisible or confusing", "Data with tabs needs escaping", "Less standardized than CSV"],
  },
  {
    id: "feather",
    title: "Feather (Apache Arrow)",
    subtitle: "Ultra Fast Columnar Format",
    Icon: Database,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    image: feather_image,
    alt: "Origins of Apache Arrow",
    description: [
      "Feather is a fast, lightweight columnar format built on Apache Arrow, designed for quickly reading and writing data frames between Python (pandas) and R. It uses Arrow's in memory format directly on disk, enabling zero copy reads so data can be accessed without deserialization.",
      "Feather excels at temporary storage and data interchange between analytical tools. It is significantly faster than CSV or Parquet for reading and writing (up to 100x faster than CSV), though it sacrifices some compression and cross platform guarantees. It is ideal for intermediate results in data pipelines."
    ],
    features: ["Arrow based columnar format", "Zero copy reads", "Extremely fast I/O", "Preserves data types"],
    pros: ["Fastest read and write performance", "Perfect for intermediate data storage", "Preserves pandas and R data frame metadata", "Simple format"],
    cons: ["Less compression than Parquet", "Primarily Python and R ecosystem", "Not designed for long term archival", "Version compatibility issues"],
  },
  {
    id: "yml",
    title: "YML (YAML Extension)",
    subtitle: "Configuration File Standard",
    Icon: FileText,
    color: "text-violet-600",
    accent: "bg-violet-50",
    image: yml_image,
    alt: "YML configuration",
    description: [
      "YML is simply an alternative file extension for YAML files: there is no technical difference between .yml and .yaml. The .yml extension became popular because it follows the 8.3 filename convention from DOS and early Windows, while .yaml is the official extension.",
      "Today, both extensions are used interchangeably, with .yml being slightly more common in DevOps tooling (Docker Compose, CI/CD configs) and .yaml in application configuration. Most tools accept both extensions without distinction. The choice is purely stylistic and often governed by team or project conventions."
    ],
    features: ["Identical to YAML", "Alternative file extension", "Indentation based syntax", "Human readable configuration"],
    pros: ["Same benefits as YAML", "Shorter extension (.yml vs .yaml)", "Universal tool support", "Perfect for configuration files"],
    cons: ["Same limitations as YAML", "Extension choice can cause confusion", "Indentation sensitive", "No standardization on which to use"],
  },
];