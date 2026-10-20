import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from './LegalLayout';

const terms = [
    {
        title: "Acceptance of Terms",
        content: "By accessing and using FlexiFile, you accept and agree to be bound by the terms and provisions of this agreement. The platform is provided \"as is\" and free of charge."
    },
    {
        title: "System Usage Limitations",
        content: "To ensure system stability and fair resource allocation for all users, FlexiFile enforces a strict maximum file size limit of 100 MB per conversion. Users must not attempt to bypass these payload restrictions, automate malicious scripts, or launch denial of service attacks against the public API endpoints."
    },
    {
        title: "Content Restrictions",
        content: "You agree not to use FlexiFile to process illegal, malicious, or heavily encrypted files intended to exploit or damage backend architecture. While we do not proactively inspect file contents, we reserve the right to permanently block IP addresses that repeatedly trigger severe server faults with intentional malicious payloads."
    },
    {
        title: "Disclaimer of Warranties",
        content: "While we leverage industry leading open source libraries for formatting, we cannot guarantee 100% pixel perfect formatting retention across complex proprietary document conversions (e.g., highly stylized PDFs to DOCX). You are responsible for verifying the integrity of your converted documents."
    }
];

const TermsPage = () => (
    <LegalLayout
        title="Terms of Service"
        intro="Please read these terms carefully before utilizing the FlexiFile conversion engine."
        meta={["Version 1.0", "Effective Dec 1, 2025"]}
        items={terms}
        footer={
            <div className="bg-white rounded-2xl border border-slate-200/90 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                <p className="text-xs sm:text-sm text-slate-600">
                    Have questions about our terms or encountered a bug?
                </p>
                <Link
                    to="/help"
                    className="text-xs sm:text-sm font-semibold text-emerald-700 hover:underline no-underline shrink-0"
                >
                    Visit Help & Support →
                </Link>
            </div>
        }
    />
);

export default TermsPage;
