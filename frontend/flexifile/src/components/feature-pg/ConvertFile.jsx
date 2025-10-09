import React, { useState, useEffect } from 'react';
import api from '../../../api';

const ConvertFile = () => {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("pdf-to-docx");
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setDownloadUrl(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) { // no file selected
      alert("Please select a file first!");
      return;
    }
    setLoading(true);
    setDownloadUrl(null);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("input_file", file);

      // Make API request
      const response = await api.post(`/convert/${mode}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob", // important for file downloads
      });

      // Extract filename and content type from headers
      const contentDisposition = response.headers["content-disposition"];
      let filename = "converted-file";
      if (contentDisposition && contentDisposition.includes("filename=")) {
        filename = contentDisposition.split("filename=")[1].replace(/"/g, "");
      }

      const blob = new Blob([response.data], { // create a blob from response
        type: response.headers["content-type"] || "application/octet-stream",
      });

      // Create a download link and trigger it
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadUrl(url);
    } catch (err) {
      console.error("Conversion error:", err);
      setError("Conversion failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Clean up blob URL
  useEffect(() => {
    return () => {
      if (downloadUrl) {
        window.URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  const getOutputExtension = () => {
    switch (mode) {
      case "pdf-to-docx":
        return ".docx";
      case "docx-to-pdf":
      case "txt-to-pdf":
      case "markdown-to-pdf":
        return ".pdf";
      case "pdf-to-txt":
      case "docx-to-txt":
      case "markdown-to-txt":
        return ".txt";
      case "pdf-to-markdown":
      case "docx-to-markdown":
      case "txt-to-markdown":
        return ".md";
      case "txt-to-docx":
      case "markdown-to-docx":
        return ".docx";
      default:
        return "";
    }
  };

  return (
    <main className="py-20 px-6 max-w-2xl mx-auto text-center">
      <h1 className="text-4xl font-bold mb-6">Convert Your Files</h1>
      <p className="text-gray-600 mb-8">
        Upload your document and choose a conversion type.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 space-y-6"
      >
        {/* File input */}
        <div>
          <input
            type="file"
            onChange={handleFileChange}
            className="block w-full text-gray-700 border border-gray-300 rounded-md p-2"
          />
          {file && (
            <p className="text-sm text-gray-500 mt-2">
              Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
            </p>
          )}
        </div>

        {/* Mode selection */}
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="block w-full border border-gray-300 rounded-md p-2"
        >
          {/* PDF ↔ DOCX */}
          <option value="pdf-to-docx">PDF → DOCX</option>
          <option value="docx-to-pdf">DOCX → PDF</option>

          {/* PDF ↔ TXT */}
          <option value="pdf-to-txt">PDF → TXT</option>
          <option value="txt-to-pdf">TXT → PDF</option>

          {/* PDF ↔ Markdown */}
          <option value="pdf-to-markdown">PDF → Markdown</option>
          <option value="markdown-to-pdf">Markdown → PDF</option>

          {/* DOCX ↔ TXT */}
          <option value="docx-to-txt">DOCX → TXT</option>
          <option value="txt-to-docx">TXT → DOCX</option>

          {/* DOCX ↔ Markdown */}
          <option value="docx-to-markdown">DOCX → Markdown</option>
          <option value="markdown-to-docx">Markdown → DOCX</option>

          {/* TXT ↔ Markdown */}
          <option value="txt-to-markdown">TXT → Markdown</option>
          <option value="markdown-to-txt">Markdown → TXT</option>
        </select>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading || !file}
          className={`font-semibold px-6 py-2 rounded-lg shadow-md transition-colors ${loading || !file
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-amber-500 hover:bg-amber-600 text-white"
            }`}
        >
          {loading ? "Converting..." : "Convert"}
        </button>
      </form>

      {/* Error message */}
      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Download link */}
      {downloadUrl && (
        <div className="mt-6 bg-green-50 border border-green-200 px-4 py-3 rounded-lg">
          <p className="text-green-700 mb-2">✅ Conversion successful!</p>
          <a
            href={downloadUrl}
            download={`converted-${file?.name?.split(".")[0]}${getOutputExtension()}`}
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-colors"
          >
            Download Converted File
          </a>
        </div>
      )}
    </main>
  );
};

export default ConvertFile;