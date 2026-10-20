import React from 'react';
import { Server, Clock, Lock, CheckCircle2 } from 'lucide-react';
import LegalLayout from './LegalLayout';

const items = [
    {
        icon: Clock,
        title: "30 Minute Guaranteed Purge",
        content: "FlexiFile operates on a strict zero retention policy. An automated background task schedules the destruction of your files exactly 30 minutes after conversion. They are permanently wiped from our server buffers."
    },
    {
        icon: Server,
        title: "Ephemeral Disk Processing",
        content: "Our backend utilizes ephemeral cloud storage. Files are processed in temporary, volatile memory. If servers restart, all physical data is instantly and unrecoverably destroyed by the hypervisor."
    },
    {
        icon: Lock,
        fullWidth: true,
        title: "End to End Transit Encryption",
        content: "All file streams between your browser and our conversion engine are secured using TLS 1.3 encryption. Data is protected against interception during both the upload and download phases.",
        extra: (
            <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> No Database Storage
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> No Content Analysis
                </span>
            </div>
        )
    }
];

const SecurityPage = () => (
    <LegalLayout
        title="Enterprise Grade Security"
        intro="FlexiFile is engineered from the ground up to guarantee complete data privacy through volatile memory execution and zero retention policies."
        items={items}
    />
);

export default SecurityPage;
