import React from "react";
import { Link } from "react-router-dom";
import { Home, RefreshCw, Compass, FileQuestion } from "lucide-react";

const NotFoundPage = () => {
    return (
        <main className="screen-section bg-slate-50 px-4 py-10 text-center">
            <div className="max-w-lg w-full mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-md p-8 sm:p-10 animate-fade-in-up">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 text-orange-600 mb-5">
                    <FileQuestion className="w-7 h-7" />
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                    Page Not Found
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                    The page you’re looking for doesn’t exist or may have been moved. Let’s get you back to converting your files.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors no-underline"
                    >
                        <Home className="w-4 h-4" />
                        <span>Back to Home</span>
                    </Link>

                    <Link
                        to="/convert"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-sm rounded-xl transition-colors no-underline"
                    >
                        <RefreshCw className="w-4 h-4 text-emerald-600" />
                        <span>Open Converter</span>
                    </Link>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors no-underline"
                    >
                        <Compass className="w-3.5 h-3.5" />
                        <span>Explore all 73 supported file formats →</span>
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default NotFoundPage;
