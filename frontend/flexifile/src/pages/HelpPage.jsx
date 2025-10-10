import React, { useState } from "react";
import {HelpCircle, ShieldCheck, FileType, AlertTriangle, Mail, ChevronDown, Settings2, CloudUpload, Search, Book, Zap} from "lucide-react";

const HelpPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      icon: <CloudUpload className="w-6 h-6 text-amber-500" />,
      question: "How do I convert my file?",
      answer:
        "Converting your file with FlexiFile is straightforward and efficient. First, navigate to the Convert page from the main menu. You'll see a designated drop zone where you can either drag and drop your file directly or click to browse and select it from your device. Once your file is uploaded, you'll be presented with a list of available output formats compatible with your input file type. Simply select your desired format from the dropdown menu and click the Convert button to initiate the process. Our advanced conversion engine will process your file in real-time, typically completing within seconds to a few minutes depending on file size and complexity. Once the conversion is complete, you'll receive an instant notification, and a download button will appear allowing you to save the converted file directly to your device. The entire process is designed to be user-friendly, requiring no technical expertise or software installation.",
      category: "Conversion",
    },
    {
      icon: <FileType className="w-6 h-6 text-amber-500" />,
      question: "Which file types are supported?",
      answer:
        "FlexiFile currently supports a comprehensive range of document formats to meet your everyday conversion needs. Our platform handles PDF (Portable Document Format), DOCX (Microsoft Word documents), TXT (plain text files), and Markdown files with full fidelity preservation. Each format is processed using industry-standard libraries to ensure maximum compatibility and quality. We understand that file conversion needs are constantly evolving, which is why we're actively developing support for additional formats. In our upcoming releases, you can expect support for popular image formats including JPG, PNG, and SVG, as well as eBook formats such as EPUB and MOBI. We're also working on spreadsheet support for XLSX and CSV files. Our development roadmap is influenced by user feedback, so if there's a specific format you need, please don't hesitate to reach out to our team with your suggestions.",
      category: "General",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-500" />,
      question: "Is my file data secure?",
      answer:
        "Security and privacy are fundamental priorities at FlexiFile, and we've implemented multiple layers of protection to safeguard your data. Every file you upload is processed in a completely isolated, secure environment using enterprise-grade encryption protocols. Our systems employ end-to-end encryption during transmission, ensuring that your files are protected from the moment they leave your device until processing is complete. All conversions are performed on secure servers with strict access controls, and no human eyes ever view your files. Most importantly, we have a strict zero-retention policy: your original files and converted outputs are automatically and permanently deleted from our servers immediately after you download them, or within 24 hours if not downloaded, whichever comes first. We do not store, analyze, share, or use your files for any purpose beyond the conversion you requested. FlexiFile is fully compliant with international data protection regulations including GDPR and CCPA, and we regularly undergo third-party security audits to maintain the highest standards of data protection.",
      category: "Privacy",
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
      question: "Why did my conversion fail?",
      answer:
        "Conversion failures can occur for several technical reasons, and understanding them can help you successfully complete your conversion. The most common cause is a corrupted or damaged input file, which may have occurred during the original creation, download, or transfer process. If you suspect this is the issue, try opening the file in its native application to verify its integrity. Another frequent cause is attempting to convert between incompatible format combinations—while FlexiFile supports a wide range of conversions, some format pairs may have limitations due to fundamental structural differences. File size can also be a factor, as our system currently has a maximum file size limit of 100MB per conversion to ensure optimal performance for all users. Additionally, files with excessive complexity, such as PDFs with hundreds of high-resolution images or documents with intricate formatting, may occasionally encounter processing challenges. If your conversion fails, we recommend trying these troubleshooting steps: first, verify that your file opens correctly in its native application; second, try converting to a more basic format like TXT or PDF; third, if the file is large, consider compressing it or splitting it into smaller segments; and finally, ensure your internet connection is stable throughout the upload process. If problems persist after trying these solutions, please contact our support team with details about your file type and error message for personalized assistance.",
      category: "Troubleshooting",
    },
    {
      icon: <Mail className="w-6 h-6 text-amber-500" />,
      question: "How can I contact support?",
      answer:
        "Our dedicated support team is committed to providing you with prompt, helpful assistance whenever you need it. You can reach us through multiple convenient channels. The fastest way to get help is by sending an email directly to support@flexifile.com with a detailed description of your issue, including any relevant error messages, file types you're working with, and screenshots if applicable. Our support specialists typically respond within 24 hours during business days (Monday through Friday), though many inquiries receive responses much sooner. We pride ourselves on providing personalized, technical support rather than automated responses, ensuring that each inquiry receives the attention it deserves. For urgent issues affecting business-critical operations, please mark your email as high priority and include 'URGENT' in the subject line. Additionally, we maintain a comprehensive knowledge base and regularly updated blog with tutorials, tips, and announcements about new features. We value your feedback and use it to continuously improve our service, so please don't hesitate to reach out with suggestions, bug reports, or questions about using FlexiFile more effectively.",
      category: "Contact",
    },
  ];

  const categories = ["All", "Conversion", "General", "Privacy", "Troubleshooting", "Contact"];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const quickLinks = [
    { icon: <Book className="w-5 h-5" />, title: "Documentation", desc: "Complete guides & tutorials" },
    { icon: <Zap className="w-5 h-5" />, title: "Quick Start", desc: "Get started in 2 minutes" },
    { icon: <Settings2 className="w-5 h-5" />, title: "Advanced Features", desc: "Pro tips & tricks" },
  ];

  return (
    <main className="min-h-screen py-16 px-6 bg-gradient-to-br from-white via-amber-50/20 to-white text-gray-800">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-5">
            <div className="bg-amber-100 p-4 rounded-2xl">
              <HelpCircle className="w-12 h-12 text-amber-600" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Help Center
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Find quick answers, tips, and troubleshooting guides for FlexiFile
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-amber-400 focus:outline-none transition-all shadow-sm hover:shadow-md"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {quickLinks.map((link, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-200 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-amber-500 mb-3 group-hover:scale-110 transition-transform">
                {link.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1">{link.title}</h3>
              <p className="text-sm text-gray-500">{link.desc}</p>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-amber-500 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:shadow-sm"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="space-y-4 mb-16">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white border-2 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 ${
                  openIndex === index ? "border-amber-300" : "border-gray-200"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="group-hover:scale-110 transition-transform">
                      {faq.icon}
                    </div>
                    <div>
                      <h2 className="font-semibold text-lg mb-1">{faq.question}</h2>
                      <span className="text-xs text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                  <div className={`transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-300">
              <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No results found for "{searchQuery}"</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter</p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 border-2 border-amber-200 rounded-3xl p-10 text-center shadow-lg">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">Still need help?</h2>
            <p className="text-gray-700 mb-6 text-lg">
              We're here to assist you — reach out to our team for any issue or feature request
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:support@flexifile.com"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-xl hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                Contact Support
              </a>
              <button className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-8 py-4 rounded-xl transition-all border-2 border-gray-200 hover:border-amber-300 shadow-sm hover:shadow-md">
                <Book className="w-5 h-5" />
                View Documentation
              </button>
            </div>
          </div>
        </div>

        {/* Floating Glowing Orbs */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400 rounded-full opacity-40 blur-2xl animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-400 rounded-full opacity-40 blur-2xl animate-float delay-1000"></div>
        <div className="absolute bottom-40 left-32 w-36 h-36 bg-gray-400 rounded-full opacity-40 blur-2xl animate-float delay-2000"></div>
        <div className="absolute bottom-20 right-16 w-28 h-28 bg-orange-400 rounded-full opacity-40 blur-2xl animate-float delay-3000"></div>
        <div className="absolute top-1/4 left-1/2 w-44 h-44 bg-yellow-400 rounded-full opacity-40 blur-3xl animate-float delay-1500"></div>
        <div className="absolute top-32 right-1/3 w-24 h-24 bg-red-300 rounded-full opacity-50 blur-2xl animate-float delay-2500"></div>
      </div>
    </main>
  );
};

export default HelpPage;