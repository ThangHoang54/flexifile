import React, { useState } from "react";
import { HelpCircle, ShieldCheck, FileType, AlertTriangle, Mail, ChevronDown, Settings2, CloudUpload, Search, Book, Zap } from "lucide-react";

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
      answer: (
        <div className="space-y-2">
          <p>It's a simple 3-step process:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              <strong>Upload:</strong> On the <strong>Convert</strong> page, drag and drop your file or click to select it.
            </li>
            <li>
              <strong>Select:</strong> Choose the output format you want (e.g., PDF, JPG, MP3).
            </li>
            <li>
              <strong>Convert:</strong> Click the 'Convert' button. Your new file will be ready to download in moments.
            </li>
          </ol>
        </div>
      ),
      category: "Conversion",
    },
    {
      icon: <FileType className="w-6 h-6 text-amber-500" />,
      question: "Which file types are supported?",
      answer: (
        <div className="space-y-2">
          <p>We support over 70 formats across 5 major categories:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Documents:</strong> PDF, DOCX, MD, EPUB, PPTX, & more.</li>
            <li><strong>Images:</strong> JPG, PNG, WebP, HEIC, SVG, PSD, RAW, & more.</li>
            <li><strong>Media:</strong> MP4, MP3, MOV, MKV, FLAC, GIF, & more.</li>
            <li><strong>Archives:</strong> ZIP, RAR, 7Z, TAR.GZ, & more.</li>
            <li><strong>Data:</strong> CSV, JSON, XLSX, Parquet, & more.</li>
          </ul>
          <p>We're always adding new formats based on user feedback!</p>
        </div>
      ),
      category: "General",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-500" />,
      question: "Is my file data secure?",
      answer: (
        <div className="space-y-2">
          <p><strong>Yes, 100%.</strong> We take your privacy seriously.</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Secure Transfer:</strong> All files are encrypted during upload and download.</li>
            <li><strong>Automatic Deletion:</strong> Your files are <strong>permanently deleted</strong> from our servers 30 minutes after conversion.</li>
            <li><strong>Zero-Retention:</strong> We never store, share, or even look at your files. Your data is yours, period.</li>
          </ul>
        </div>
      ),
      category: "Privacy",
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
      question: "Why did my conversion fail?",
      answer: (
        <div className="space-y-2">
          <p>This is rare, but it's usually for two key reasons:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              <strong>The file is corrupted or protected.</strong> The file might be damaged, or it could be password-protected (e.g., a locked PDF). Try opening it on your device first.
            </li>
            <li>
              <strong>The file format is invalid.</strong> The file might have the wrong extension (e.g., a text file saved as <code>.mp4</code>).
            </li>
          </ol>
          <p><strong>Solution:</strong> Please double-check the file. If it still fails, try a different file to confirm, and feel free to report the issue to us!</p>
        </div>
      ),
      category: "Troubleshooting",
    },
    {
      icon: <Mail className="w-6 h-6 text-amber-500" />,
      question: "How can I contact support?",
      answer: (
        <div>
          <p>We're here to help! The best way to reach us is by emailing <strong>support@flexifile.com</strong>.</p>
          <p className="mt-2">Please include any helpful details (like the file formats you were using or any error messages), and our team will get back to you as soon as possible.</p>
        </div>
      ),
      category: "Contact",
    },
  ];

  const categories = ["All", "Conversion", "General", "Privacy", "Troubleshooting", "Contact"];

  const filteredFaqs = faqs.filter((faq) => {
    const questionText = faq.question.toLowerCase();
    const answerText =
      typeof faq.answer === "string" ? faq.answer.toLowerCase() : "";

    const matchesSearch =
      questionText.includes(searchQuery.toLowerCase()) ||
      answerText.includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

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
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category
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
                className={`bg-white border-2 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 ${openIndex === index ? "border-amber-300" : "border-gray-200"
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
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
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