import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from './LegalLayout';

const terms = [
    {
        title: "Acceptance of Terms",
        content: "By using FlexiFile, you agree to these terms. The service is provided as-is and free of charge."
    },
    {
        title: "Usage Limits",
        content: "To keep conversions reliable for everyone, FlexiFile limits uploads to 100 MB per file. Do not attempt to bypass size limits, run abusive automated scripts, or overload the public API."
    },
    {
        title: "Content Restrictions",
        content: "Do not upload illegal files or payloads crafted to exploit or crash the server. While we do not inspect normal uploads, we may block IP addresses that repeatedly send malicious requests."
    },
    {
        title: "Conversion Accuracy",
        content: "FlexiFile uses open-source conversion libraries and cannot guarantee exact layout fidelity on complex documents (such as heavily styled PDFs converted to DOCX). Always check your converted output before sharing it."
    }
];

const TermsPage = () => (
    <LegalLayout
        title="Terms of Service"
        intro="The basic rules and limits for using FlexiFile."
        meta={["Version 1.0", "Effective Dec 1, 2025"]}
        items={terms}
        footer={
            <div className="bg-surface rounded-xl border border-line px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-sm text-muted">
                    Questions about these terms or found a bug?
                </p>
                <Link
                    to="/help"
                    className="text-sm font-semibold text-accent hover:text-accent-dark hover:underline no-underline shrink-0"
                >
                    Visit Help &amp; Support →
                </Link>
            </div>
        }
    />
);

export default TermsPage;
