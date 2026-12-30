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
    },
    {
        label: 'PNG vs WEBP quality',
        prompt: 'Should I convert my images to PNG or WEBP for web performance?',
        Icon: Image,
    },
    {
        label: 'Compress large files',
        prompt: 'How can I compress or archive large files without losing data?',
        Icon: FolderArchive,
    },
    {
        label: 'File privacy & security',
        prompt: 'How does FlexiFile protect my file privacy and when are uploaded files deleted?',
        Icon: ShieldCheck,
    },
];

const parseInlineMarkdown = (text, isUser = false) => {
    if (!text) return null;
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
                <strong
                    key={index}
                    className={isUser ? 'font-bold text-white' : 'font-bold text-ink'}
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
                            ? 'px-1.5 py-0.5 rounded bg-white/15 font-mono text-xs font-semibold text-white'
                            : 'px-1.5 py-0.5 rounded bg-surface-subtle border border-line font-mono text-xs font-semibold text-ink'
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

                const bulletMatch = trimmed.match(/^[-*•]\s+(.*)/);
                if (bulletMatch) {
                    return (
                        <div key={idx} className="flex items-start gap-2 pl-1">
                            <span
                                className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                                    isUser ? 'bg-white/75' : 'bg-ink'
                                }`}
                            />
                            <span className="flex-1 min-w-0">
                                {parseInlineMarkdown(bulletMatch[1], isUser)}
                            </span>
                        </div>
                    );
                }

                const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
                if (numMatch) {
                    return (
                        <div key={idx} className="flex items-start gap-1.5 pl-0.5">
                            <span
                                className={`font-mono font-bold tabular-nums shrink-0 ${
                                    isUser ? 'text-white/80' : 'text-accent'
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

const BrandAvatar = ({ size = 'w-8 h-8' }) => (
    <div
        className={`${size} rounded-lg bg-surface border border-line flex items-center justify-center overflow-hidden shrink-0`}
    >
        <img src={AVATAR_SRC} alt="Flexi" className="w-[85%] h-[85%] object-contain" draggable={false} />
    </div>
);

const UserAvatar = ({ size = 'w-8 h-8' }) => {
    const [failed, setFailed] = useState(false);
    return (
        <div
            className={`${size} rounded-lg bg-surface border border-line flex items-center justify-center overflow-hidden shrink-0`}
        >
            {failed ? (
                <div className="w-full h-full bg-ink flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                </div>
            ) : (
                <img
                    src={USER_AVATAR_SRC}
                    alt="You"
                    className="w-[85%] h-[85%] object-contain"
                    draggable={false}
                    onError={() => setFailed(true)}
                />
            )}
        </div>
    );
};

const ChatWidget = () => {
    const {
        isOpen,
        toggleChat,
        resetChat,
        messages,
        sendMessage,
        isLoading,
        isOffline,
        messagesEndRef
    } = useFlexiChat();
    const [input, setInput] = useState('');
    const inputRef = useRef(null);
    const containerRef = useRef(null);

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
            className={`fixed z-50 flex flex-col items-end gap-3 ${
                isOpen
                    ? 'bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-6'
                    : 'bottom-4 right-4 sm:bottom-5 sm:right-6'
            }`}
        >
            {/* Main Chat Window */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-label="Flexi Assistant"
                    className="animate-fade-in bg-surface rounded-2xl shadow-[0_6px_0_#c2c8d0,0_18px_36px_-10px_rgba(22,22,21,0.22)] w-full sm:w-[380px] h-[min(480px,calc(100dvh-5.5rem))] sm:h-[min(520px,calc(100svh-9.5rem))] flex flex-col border-2 border-line-strong overflow-hidden origin-bottom-right"
                >
                    {/* Header */}
                    <div className="px-4 py-3 flex justify-between items-center shrink-0 bg-surface border-b-2 border-line">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="relative shrink-0">
                                <BrandAvatar size="w-9 h-9" />
                                <span
                                    className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-surface ${
                                        isOffline ? 'bg-danger' : 'bg-success'
                                    }`}
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="font-display font-bold text-ink text-sm tracking-tight leading-tight truncate">
                                    Flexi Assistant
                                </p>
                                <p
                                    className={`text-xs font-medium truncate mt-0.5 ${
                                        isOffline ? 'text-danger' : 'text-subtle'
                                    }`}
                                >
                                    {isOffline ? 'Offline · Reconnecting' : 'Format & conversion help'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                            <button
                                type="button"
                                onClick={resetChat}
                                title="Reset conversation"
                                aria-label="Reset conversation"
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-ink hover:bg-surface-subtle transition-colors cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={toggleChat}
                                title="Close chat"
                                aria-label="Close chat"
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-ink hover:bg-surface-subtle transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Message Log */}
                    <div className="flex-1 px-3.5 py-3.5 overflow-y-auto flex flex-col gap-3.5 overflow-x-hidden bg-paper">
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === 'user';
                            const hasContent = Boolean(msg.content && msg.content.trim());
                            return (
                                <div
                                    key={idx}
                                    className={`flex gap-2.5 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    <div className="shrink-0 mt-auto mb-0.5">
                                        {isUser ? <UserAvatar /> : <BrandAvatar />}
                                    </div>

                                    <div className={`flex flex-col min-w-0 ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
                                        <div className="flex items-center gap-1.5 mb-1 px-0.5">
                                            <span className="text-xs font-semibold text-ink">
                                                {isUser ? 'You' : 'Flexi'}
                                            </span>
                                            <span className="font-mono text-xs text-subtle">
                                                {msg.timestamp}
                                            </span>
                                        </div>
                                        <div
                                            className={`px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed break-words [overflow-wrap:anywhere] max-w-full rounded-xl ${
                                                isUser
                                                    ? 'bg-ink text-white rounded-br-xs'
                                                    : `bg-surface border ${
                                                          msg.isError ? 'border-danger/40 text-danger' : 'border-line text-ink'
                                                      } rounded-bl-xs`
                                            }`}
                                        >
                                            {hasContent ? (
                                                renderFormattedMessage(msg.content, isUser)
                                            ) : msg.role === 'assistant' && isLoading ? (
                                                <div className="flex space-x-1.5 items-center h-4 px-1">
                                                    <span className="w-1.5 h-1.5 bg-ink/60 rounded-full animate-pulse" />
                                                    <span
                                                        className="w-1.5 h-1.5 bg-ink/60 rounded-full animate-pulse"
                                                        style={{ animationDelay: '0.15s' }}
                                                    />
                                                    <span
                                                        className="w-1.5 h-1.5 bg-ink/60 rounded-full animate-pulse"
                                                        style={{ animationDelay: '0.3s' }}
                                                    />
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Quick-Starter Prompts */}
                        {messages.length === 1 && !isLoading && (
                            <div className="pt-1 pl-10 pr-1">
                                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle mb-2">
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
                                                className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-surface border-2 border-line-strong shadow-[0_3px_0_#c2c8d0] active:translate-y-[2px] active:shadow-[0_1px_0_#c2c8d0] hover:bg-paper text-left text-xs font-bold text-ink transition-all cursor-pointer"
                                            >
                                                <ChipIcon className="w-3.5 h-3.5 shrink-0 text-muted" />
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
                    <div className="p-3 bg-surface shrink-0 border-t-2 border-line">
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-1.5 bg-paper border-2 border-line-strong rounded-2xl p-1.5 focus-within:bg-surface focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 transition-all"
                        >
                            <label htmlFor="flexi-chat-input" className="sr-only">
                                Ask Flexi about formats or conversions
                            </label>
                            <input
                                id="flexi-chat-input"
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about formats or conversions..."
                                className="flex-1 min-w-0 px-3 py-1 bg-transparent border-none outline-none focus:outline-none focus-visible:outline-none text-ink text-sm font-semibold placeholder:text-subtle disabled:opacity-50"
                                disabled={isLoading}
                                autoComplete="off"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                aria-label="Send message"
                                className={`rounded-xl w-9 h-9 flex items-center justify-center transition-all shrink-0 ${
                                    !input.trim() || isLoading
                                        ? 'bg-surface-subtle text-subtle cursor-not-allowed'
                                        : 'bg-accent text-white shadow-[0_3px_0_#8c2d08] active:translate-y-[2px] active:shadow-[0_1px_0_#8c2d08] cursor-pointer'
                                }`}
                            >
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Persistent Chat Launcher Button */}
            <button
                type="button"
                onClick={toggleChat}
                aria-label={isOpen ? 'Close Flexi Assistant' : 'Open Flexi Assistant'}
                className={`h-13 rounded-2xl border-2 transition-all duration-100 items-center justify-center relative z-50 shrink-0 cursor-pointer ${
                    isOpen
                        ? 'hidden sm:flex w-13 bg-chassis border-chassis text-white shadow-[0_4px_0_#000000] active:translate-y-[3px] active:shadow-[0_1px_0_#000000]'
                        : 'flex px-4 gap-2.5 bg-surface hover:bg-paper text-ink border-line-strong shadow-[0_4px_0_#c2c8d0] active:translate-y-[3px] active:shadow-[0_1px_0_#c2c8d0]'
                }`}
            >
                {isOpen ? (
                    <X className="w-5 h-5" />
                ) : (
                    <>
                        <div className="relative flex items-center justify-center">
                            <img src={AVATAR_SRC} alt="" className="w-7 h-7 object-contain" draggable={false} />
                            <span
                                className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-surface ${
                                    isOffline ? 'bg-danger' : 'bg-success'
                                }`}
                            />
                        </div>
                        <span className="hidden sm:inline text-xs font-bold tracking-tight text-ink">
                            Ask Flexi
                        </span>
                    </>
                )}
            </button>
        </div>
    );
};

export default ChatWidget;
