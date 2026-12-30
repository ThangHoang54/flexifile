import React from 'react';
import { Server, Clock, Lock, CheckCircle2 } from 'lucide-react';
import LegalLayout from './LegalLayout';

const items = [
    {
        icon: Clock,
        title: "30-Minute Automatic Deletion",
        content: "A background cleanup job removes uploaded and converted files 30 minutes after conversion finishes. Files are not archived or backed up."
    },
    {
        icon: Server,
        title: "Temporary Server Storage",
        content: "Conversions run on ephemeral cloud instances with temporary local disk. When a server restarts or scales down, its temporary storage is wiped."
    },
    {
        icon: Lock,
        fullWidth: true,
        title: "Encrypted File Transfers",
        content: "Uploads and downloads between your browser and our conversion server are encrypted with TLS 1.3.",
        extra: (
            <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink bg-surface-subtle px-3 py-1.5 rounded-md border border-line">
                    <CheckCircle2 className="w-4 h-4 text-success" /> No Database Storage
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink bg-surface-subtle px-3 py-1.5 rounded-md border border-line">
                    <CheckCircle2 className="w-4 h-4 text-success" /> No Content Inspection
                </span>
            </div>
        )
    }
];

const SecurityPage = () => (
    <LegalLayout
        title="Security"
        intro="How FlexiFile handles file uploads, encryption in transit, and automatic deletion."
        items={items}
    />
);

export default SecurityPage;
