import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';

/**
 * Window-wide drag-and-drop overlay ("Universal Drop").
 * Dragging a file onto any page opens a crisp full-screen target and routes straight into /convert.
 */
const UniversalDropOverlay = () => {
    const [isDraggingFiles, setIsDraggingFiles] = useState(false);
    const dragDepthRef = useRef(0);
    const navigate = useNavigate();

    useEffect(() => {
        const hasFiles = (e) => {
            const types = e.dataTransfer?.types;
            return Boolean(types && Array.from(types).includes('Files'));
        };

        const handleDragEnter = (e) => {
            if (!hasFiles(e)) return;
            e.preventDefault();
            dragDepthRef.current += 1;
            setIsDraggingFiles(true);
        };

        const handleDragOver = (e) => {
            if (!hasFiles(e)) return;
            e.preventDefault();
        };

        const handleDragLeave = (e) => {
            if (!hasFiles(e)) return;
            e.preventDefault();
            dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
            if (dragDepthRef.current === 0) {
                setIsDraggingFiles(false);
            }
        };

        const handleDrop = (e) => {
            if (!hasFiles(e)) return;
            e.preventDefault();
            dragDepthRef.current = 0;
            setIsDraggingFiles(false);

            const droppedFiles = e.dataTransfer?.files ? Array.from(e.dataTransfer.files) : [];
            if (droppedFiles.length > 0) {
                navigate('/convert', {
                    state: {
                        initialFiles: droppedFiles,
                        initialFile: droppedFiles[0],
                        droppedAt: Date.now()
                    }
                });
            }
        };

        window.addEventListener('dragenter', handleDragEnter);
        window.addEventListener('dragover', handleDragOver);
        window.addEventListener('dragleave', handleDragLeave);
        window.addEventListener('drop', handleDrop);

        return () => {
            window.removeEventListener('dragenter', handleDragEnter);
            window.removeEventListener('dragover', handleDragOver);
            window.removeEventListener('dragleave', handleDragLeave);
            window.removeEventListener('drop', handleDrop);
        };
    }, [navigate]);

    if (!isDraggingFiles) return null;

    return (
        <div
            aria-live="polite"
            className="fixed inset-0 z-[70] bg-chassis/85 backdrop-blur-xs p-6 flex items-center justify-center pointer-events-none animate-fade-in"
        >
            <div className="w-full max-w-lg border-2 border-dashed border-accent-bright rounded-xl bg-chassis-raised px-8 py-12 text-center chassis-elevated">
                <p className="inline-flex items-center justify-center gap-2.5 font-display text-2xl font-bold text-white mb-2">
                    <Upload className="w-6 h-6 text-accent-bright" />
                    <span>Drop file anywhere to convert</span>
                </p>
                <p className="font-mono text-xs text-chassis-muted">
                    73 supported formats · up to 100 MB · auto-deleted after 30 minutes
                </p>
            </div>
        </div>
    );
};

export default UniversalDropOverlay;
