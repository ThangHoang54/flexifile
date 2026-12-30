import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Home, RefreshCw } from "lucide-react";
import Button from "./Button";

const NotFoundPage = () => {
    return (
        <main className="screen-section bg-paper px-4 py-12">
            <div className="max-w-lg w-full mx-auto bg-surface rounded-2xl border-2 border-line border-b-[5px] border-b-line-strong p-8 sm:p-10 animate-fade-in">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-3">
                    404: Page not found
                </h1>

                <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty mb-7">
                    The page you requested does not exist or has moved. Return to the home page or jump straight into the converter.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button to="/" variant="primary" size="md">
                        <Home className="w-4 h-4" />
                        <span>Back to Home</span>
                    </Button>

                    <Button to="/convert" variant="secondary" size="md">
                        <RefreshCw className="w-4 h-4" />
                        <span>Open Converter</span>
                    </Button>
                </div>

                <div className="mt-6 pt-5 border-t border-line">
                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink transition-colors no-underline"
                    >
                        <span>Explore all 73 supported file formats</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default NotFoundPage;
