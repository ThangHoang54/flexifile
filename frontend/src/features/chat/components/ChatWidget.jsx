import React, { useState, useRef, useEffect } from 'react';
import {
    RotateCcw,
    X,
    ArrowUp,
    FileText,
    Image,
    FolderArchive,
    ShieldCheck,
    User,
} from 'lucide-react';
import { useFlexiChat } from '../hooks/useFlexiChat';

const AVATAR_SRC = '/Flexi.png';
const USER_AVATAR_SRC = '/User-Avatar.png';

const QUICK_PROMPTS = [
    {
        label: 'PDF to Word tips',
        prompt: 'What is the best way to convert PDF to editable Word documents?',
        Icon: FileText,
        chipClass: 'bg-blue-50/90 text-blue-700 border-blue-200/80 hover:bg-blue-100/80',
        iconClass: 'text-blue-600',
    },
    {
        label: 'PNG vs WEBP quality',
        prompt: 'Should I convert my images to PNG or WEBP for web performance?',
        Icon: Image,
        chipClass: 'bg-purple-50/90 text-purple-700 border-purple-200/80 hover:bg-purple-100/80',
        iconClass: 'text-purple-600',
    },
    {
        label: 'Compress large files',
        prompt: 'How can I compress or archive large files without losing data?',
        Icon: FolderArchive,
        chipClass: 'bg-orange-50/90 text-orange-700 border-orange-200/80 hover:bg-orange-100/80',
        iconClass: 'text-orange-600',
    },
    {
        label: 'File privacy & security',
        prompt: 'How does FlexiFile protect my file privacy and when are uploaded files deleted?',
        Icon: ShieldCheck,
        chipClass: 'bg-emerald-50/90 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/80',
        iconClass: 'text-emerald-600',
    },
];

const parseInlineMarkdown = (text, isUser = false) => {
    if (!text) return null;
    // Match **bold**, `code`, or *italic*
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
                <strong
                    key={index}
                    className={isUser ? 'font-bold text-white' : 'font-bold text-slate-900'}
                >
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return (
                <code
                    key={index}
                    className={
                        isUser
                            ? 'px-1.5 py-0.5 rounded bg-white/15 font-mono text-[11px] font-semibold text-white'
                            : 'px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 font-mono text-[11px] font-semibold text-slate-800'
                    }
                >
                    {part.slice(1, -1)}
                </code>
            );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
                <em key={index} className="italic">
                    {part.slice(1, -1)}
                </em>
            );
        }
        return part;
    });
};

const renderFormattedMessage = (rawText, isUser = false) => {
    if (!rawText) return null;
    const cleanText = rawText.replace(/[–—;]/g, ' ');
    const lines = cleanText.split('\n');

    return (
        <div className="space-y-1.5">
            {lines.map((line, idx) => {
                const trimmed = line.trim();
                if (!trimmed) {
                    return <div key={idx} className="h-1" />;
                }

                // Bullet list items (- item or * item)
                const bulletMatch = trimmed.match(/^[-*•]\s+(.*)/);
                if (bulletMatch) {
                    return (
                        <div key={idx} className="flex items-start gap-2 pl-1">
                            <span
                                className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                                    isUser ? 'bg-white/70' : 'bg-emerald-500'
                                }`}
                            />
                            <span className="flex-1 min-w-0">
                                {parseInlineMarkdown(bulletMatch[1], isUser)}
                            </span>
                        </div>
                    );
                }

                // Numbered list items (1. item)
                const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
                if (numMatch) {
                    return (
                        <div key={idx} className="flex items-start gap-1.5 pl-0.5">
                            <span
                                className={`font-bold tabular-nums shrink-0 ${
                                    isUser ? 'text-white/80' : 'text-emerald-600'
                                }`}
                            >
                                {numMatch[1]}.
                            </span>
                            <span className="flex-1 min-w-0">
                                {parseInlineMarkdown(numMatch[2], isUser)}
                            </span>
                        </div>
                    );
                }

                return (
                    <p key={idx} className="leading-relaxed">
                        {parseInlineMarkdown(line, isUser)}
                    </p>
                );
            })}
        </div>
    );
};

const BrandAvatar = ({ size = 'w-9 h-9 sm:w-10 sm:h-10', ring = true }) => (
    <div
        className={`${size} rounded-2xl bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-xs ${
            ring ? 'border border-slate-200/90' : ''
        }`}
    >
        <img src={AVATAR_SRC} alt="Flexi" className="w-[88%] h-[88%] object-contain" draggable={false} />
    </div>
);

const UserAvatar = ({ size = 'w-9 h-9 sm:w-10 sm:h-10' }) => {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`${size} rounded-2xl bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-xs border border-slate-200/90`}>
            {failed ? (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                </div>
            ) : (
                <img
                    src={USER_AVATAR_SRC}
                    alt="You"
                    className="w-[88%] h-[88%] object-contain"
                    draggable={false}
                    onError={() => setFailed(true)}
                />
            )}
        </div>
    );
};

const ChatWidget = () => {
    const { isOpen, toggleChat, resetChat, messages, sendMessage, isLoading, isOffline, messagesEndRef } = useFlexiChat();
    const [input, setInput] = useState('');
    const inputRef = useRef(null);
    const containerRef = useRef(null);

    // Close the chat when clicking/tapping outside the widget, or pressing Escape
    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (e) => {
            if (!e.target || !e.target.isConnected) return;
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                toggleChat();
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') toggleChat();
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, toggleChat]);

    // Auto-focus the input field on desktop/tablet when the chat opens or finishes loading
    useEffect(() => {
        if (isOpen && !isLoading && inputRef.current && window.innerWidth >= 640) {
            inputRef.current.focus();
        }
    }, [isOpen, isLoading]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        sendMessage(input);
        setInput('');
    };

    const handleQuickPrompt = (promptText) => {
        if (isLoading) return;
        sendMessage(promptText);
    };

    return (
        <div
            ref={containerRef}
            className={`fixed z-50 font-sans flex flex-col items-end gap-3 ${
                isOpen
                    ? 'bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-6'
                    : 'bottom-4 right-4 sm:bottom-5 sm:right-6'
            }`}
        >
            {/* Main Chat Window */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-label="Flexi AI Assistant"
                    className="animate-fade-in-up bg-white rounded-2xl shadow-[0_14px_40px_-8px_rgba(15,23,42,0.16)] w-full sm:w-[380px] h-[min(480px,calc(100dvh-5.5rem))] sm:h-[min(520px,calc(100svh-9.5rem))] flex flex-col border border-slate-200/90 overflow-hidden origin-bottom-right"
                >
                    {/* 5-Category Brand Accent Strip */}
                    <div className="h-1 shrink-0 bg-gradient-to-r from-blue-600 via-purple-600 via-orange-500 to-emerald-600" />

                    {/* Header */}
                    <div className="px-4 py-3 flex justify-between items-center shrink-0 bg-white border-b border-slate-200/80">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="relative shrink-0">
                                <BrandAvatar size="w-11 h-11" />
                                <span
                                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white transition-colors ${
                                        isOffline ? 'bg-red-500' : 'bg-emerald-500'
                                    }`}
                                />
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                    <h3 className="font-extrabold text-slate-900 text-sm tracking-tight leading-tight truncate">
                                        Flexi Assistant
                                    </h3>
                                    <span
                                        className={`inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] font-bold leading-none transition-colors ${
                                            isOffline
                                                ? 'bg-red-50 border-red-200/90 text-red-600'
                                                : 'bg-emerald-50 border-emerald-200/80 text-emerald-700'
                                        }`}
                                    >
                                        AI
                                    </span>
                                </div>
                                <p
                                    className={`text-[11px] font-medium truncate mt-0.5 transition-colors ${
                                        isOffline ? 'text-red-500' : 'text-slate-500'
                                    }`}
                                >
                                    {isOffline ? 'Under maintenance · Reconnecting' : 'Instant format & conversion help'}
                                </p>
                            </div>
                        </div>

                        {/* Header Actions: Reset & Close */}
                        <div className="flex items-center gap-1 shrink-0">
                            <button
                                type="button"
                                onClick={resetChat}
                                title="Reset conversation"
                                aria-label="Reset conversation"
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={toggleChat}
                                title="Close chat"
                                aria-label="Close chat"
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Message Log */}
                    <div className="flex-1 px-3.5 py-3.5 overflow-y-auto flex flex-col gap-3.5 overflow-x-hidden scrollbar-hide bg-slate-50/90">
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === 'user';
                            const hasContent = Boolean(msg.content && msg.content.trim());
                            return (
                                <div key={idx} className={`flex gap-2 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className="shrink-0 mt-auto mb-0.5">
                                        {isUser ? <UserAvatar /> : <BrandAvatar />}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`flex flex-col min-w-0 ${isUser ? 'items-end' : 'items-start'} max-w-[78%]`}>
                                        <div className="flex items-center gap-1.5 mb-1 px-0.5">
                                            <span className="text-[11px] font-bold text-slate-700">{isUser ? 'You' : 'Flexi'}</span>
                                            <span className="text-[10px] text-slate-400 font-medium">{msg.timestamp}</span>
                                        </div>
                                        <div
                                            className={`px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed break-words [overflow-wrap:anywhere] max-w-full ${
                                                isUser
                                                    ? 'bg-slate-900 text-white rounded-2xl rounded-br-xs shadow-2xs'
                                                    : `bg-white border border-slate-200/90 border-l-[3px] ${
                                                          msg.isError ? 'border-l-red-500' : 'border-l-emerald-500'
                                                      } text-slate-800 rounded-2xl rounded-bl-xs shadow-2xs`
                                            }`}
                                        >
                                            {hasContent ? (
                                                renderFormattedMessage(msg.content, isUser)
                                            ) : msg.role === 'assistant' && isLoading ? (
                                                <div className="flex space-x-1.5 items-center h-4 px-1">
                                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" />
                                                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                                                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Quick-Starter Category Chips (shown on initial greeting) */}
                        {messages.length === 1 && !isLoading && (
                            <div className="pt-1 pl-11 sm:pl-12 pr-1">
                                <p className="text-[11px] font-semibold text-slate-400 mb-2">
                                    Suggested topics
                                </p>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {QUICK_PROMPTS.map((item) => {
                                        const ChipIcon = item.Icon;
                                        return (
                                            <button
                                                key={item.label}
                                                type="button"
                                                onClick={() => handleQuickPrompt(item.prompt)}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${item.chipClass}`}
                                            >
                                                <ChipIcon className={`w-3.5 h-3.5 shrink-0 ${item.iconClass}`} />
                                                <span className="truncate">{item.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} className="h-0.5" />
                    </div>

                    {/* Input Form Area */}
                    <div className="p-3 bg-white shrink-0 border-t border-slate-200/80">
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/90 rounded-xl p-1 focus-within:bg-white focus-within:border-slate-400 transition-colors"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask Flexi about formats or conversions..."
                                className="flex-1 min-w-0 px-3 py-1.5 bg-transparent border-none focus:outline-none text-slate-900 text-[13px] placeholder-slate-400 disabled:opacity-50"
                                disabled={isLoading}
                                autoComplete="off"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                aria-label="Send message"
                                className={`rounded-lg w-8 h-8 flex items-center justify-center transition-colors shrink-0 ${
                                    !input.trim() || isLoading
                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        : 'bg-slate-900 hover:bg-emerald-600 text-white shadow-2xs cursor-pointer'
                                }`}
                            >
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Persistent Chat Launcher Button (hidden on mobile while chat window is open) */}
            <button
                type="button"
                onClick={toggleChat}
                aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
                className={`h-13 sm:h-14 rounded-2xl shadow-[0_8px_24px_-4px_rgba(15,23,42,0.18)] transition-all items-center justify-center relative z-50 shrink-0 cursor-pointer ${
                    isOpen
                        ? 'hidden sm:flex w-14 bg-slate-900 hover:bg-emerald-600 text-white border border-slate-800'
                        : 'flex px-3.5 sm:px-4 gap-2.5 sm:gap-3 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 hover:border-slate-300'
                }`}
            >
                {isOpen ? (
                    <X className="w-5 h-5 animate-fade-in" />
                ) : (
                    <>
                        <div className="relative flex items-center justify-center">
                            <img src={AVATAR_SRC} alt="" className="w-9 h-9 object-contain" draggable={false} />
                            <span
                                className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white transition-colors ${
                                    isOffline ? 'bg-red-500' : 'bg-emerald-500'
                                }`}
                            />
                        </div>
                        <span className="hidden sm:inline text-xs font-bold tracking-tight text-slate-800 pr-0.5">
                            Ask Flexi
                        </span>
                    </>
                )}
            </button>
        </div>
    );
};

export default ChatWidget;
