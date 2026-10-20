import React, { useState, useRef, useEffect } from 'react';
import { useFlexiChat } from '../hooks/useFlexiChat';

const AVATAR_SRC = '/Flexi.png';
const USER_AVATAR_SRC = '/User-Avatar.png'; 

const THEME = {
    '--ff-blue': '#0b8fd1',
    '--ff-blue-dark': '#0877b0',
    '--ff-green': '#7cc000',
    '--ff-orange': '#ffa400',
    '--ff-charcoal': '#3c3c3c',
};

const BrandAvatar = ({ size = 'w-8 h-8', ring = true }) => (
    <div
        className={`${size} rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm ${
            ring ? 'ring-2 ring-[var(--ff-blue)]/20' : ''
        }`}
    >
        <img src={AVATAR_SRC} alt="Flexi" className="w-[82%] h-[82%] object-contain" draggable={false} />
    </div>
);

const UserAvatar = ({ size = 'w-8 h-8' }) => {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`${size} rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm ring-2 ring-[var(--ff-charcoal)]/15`}>
            {failed ? (
                <div className="w-full h-full bg-[var(--ff-charcoal)] flex items-center justify-center">
                    <svg width="18" height="18" className="text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                </div>
            ) : (
                <img
                    src={USER_AVATAR_SRC}
                    alt="You"
                    className="w-[82%] h-[82%] object-contain"
                    draggable={false}
                    onError={() => setFailed(true)}
                />
            )}
        </div>
    );
};

const ChatWidget = () => {
    const { isOpen, toggleChat, resetChat, messages, sendMessage, isLoading, messagesEndRef } = useFlexiChat();
    const [input, setInput] = useState('');
    const inputRef = useRef(null);
    const containerRef = useRef(null);

    // Close the chat when clicking/tapping outside the widget, or pressing Escape
    useEffect(() => {
        if (!isOpen) return;
 
        const handlePointerDown = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                toggleChat();
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') toggleChat();
        };
 
        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('touchstart', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('touchstart', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, toggleChat]);

    // Auto-focus the input field when the chat opens or when the AI finishes loading
    useEffect(() => {
        if (isOpen && !isLoading && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen, isLoading]);

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(input);
        setInput(''); // Instantly clear input after submission
    };

    return (
        <div
            ref={containerRef}
            style={THEME}
            className="fixed z-50 bottom-4 right-4 sm:bottom-8 sm:right-8 font-sans flex flex-col items-end gap-4"
        >
            {/* Main Chat Window */}
            {isOpen && (
                <div className="animate-fade-in-up bg-white rounded-3xl shadow-[0_16px_48px_rgba(60,60,60,0.22)] w-[calc(100vw-2rem)] sm:w-[400px] h-[calc(100vh-8rem)] max-h-[650px] flex flex-col border border-gray-200/80 overflow-hidden origin-bottom-right">

                    {/* Brand accent strip (logo colors) */}
                    <div className="h-1 shrink-0 bg-gradient-to-r from-[var(--ff-blue)] via-[var(--ff-green)] to-[var(--ff-orange)]" />

                    {/* Header */}
                    <div className="px-5 py-3.5 flex justify-between items-center shrink-0 bg-white border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <BrandAvatar size="w-11 h-11" />
                                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[var(--ff-green)] border-2 border-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[var(--ff-charcoal)] text-sm sm:text-base leading-tight">
                                    Flexi <span className="text-[var(--ff-blue)]">Teammate</span>
                                </h3>
                                <p className="text-[11px] sm:text-xs text-gray-500 font-medium">
                                    Online · Instant conversion support
                                </p>
                            </div>
                        </div>
                        {/* Reset Chat Button */}
                        <button
                            onClick={resetChat}
                            title="Reset Conversation"
                            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[var(--ff-orange)] hover:bg-orange-50 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </button>
                    </div>

                    {/* Message Log */}
                    <div className="flex-1 px-4 py-4 overflow-y-auto flex flex-col gap-5 overflow-x-hidden scrollbar-hide bg-[radial-gradient(circle_at_top_right,rgba(11,143,209,0.07),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(124,192,0,0.07),transparent_55%)] bg-slate-50">
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === 'user';
                            const cleanContent = msg.content ? msg.content.replace(/[-–—;]/g, ' ') : '';
                            return (
                                <div key={idx} className={`flex gap-2.5 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className="shrink-0 mt-auto mb-1">
                                        {isUser ? <UserAvatar /> : <BrandAvatar />}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`flex flex-col min-w-0 ${isUser ? 'items-end' : 'items-start'} max-w-[75%]`}>
                                        <div className="flex items-center gap-2 mb-1 px-1">
                                            <span className="text-[11px] font-bold text-[var(--ff-charcoal)]">{isUser ? 'You' : 'Flexi'}</span>
                                            <span className="text-[10px] text-gray-400 font-medium">{msg.timestamp}</span>
                                        </div>
                                        <div className={`px-4 py-2.5 text-[14px] sm:text-[15px] leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere] max-w-full ${
                                            isUser
                                                ? 'bg-gradient-to-br from-[var(--ff-blue)] to-[var(--ff-blue-dark)] text-white rounded-2xl rounded-br-sm shadow-[0_4px_12px_rgba(11,143,209,0.3)]'
                                                : 'bg-white border border-gray-100 border-l-[3px] border-l-[var(--ff-green)] text-[var(--ff-charcoal)] rounded-2xl rounded-bl-sm shadow-sm'
                                        }`}>
                                            {cleanContent || (msg.role === 'assistant' && isLoading ? (
                                                <div className="flex space-x-1.5 items-center h-5">
                                                    <div className="w-2 h-2 bg-[var(--ff-blue)] rounded-full animate-bounce"></div>
                                                    <div className="w-2 h-2 bg-[var(--ff-green)] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                                                    <div className="w-2 h-2 bg-[var(--ff-orange)] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                                                </div>
                                            ) : '')}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={messagesEndRef} className="h-1" />
                    </div>

                    {/* Input Form Area */}
                    <div className="p-4 bg-white shrink-0 border-t border-gray-100 pb-safe">
                        <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full p-1.5 shadow-inner focus-within:border-[var(--ff-blue)] focus-within:ring-2 focus-within:ring-[var(--ff-blue)]/20 transition-all">

                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type message..."
                                className="flex-1 min-w-0 px-4 py-2 bg-transparent border-none focus:outline-none text-[var(--ff-charcoal)] text-[14px] sm:text-[15px] placeholder-gray-400 disabled:opacity-50"
                                disabled={isLoading}
                                autoComplete="off"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className={`rounded-full w-9 h-9 flex items-center justify-center shadow-md transition-all shrink-0 ${
                                    !input.trim() || isLoading
                                        ? 'bg-gray-300 text-gray-500 scale-95 cursor-not-allowed opacity-70'
                                        : 'bg-[var(--ff-blue)] hover:bg-[var(--ff-blue-dark)] text-white scale-100 hover:scale-105 active:scale-95'
                                }`}
                            >
                                <svg className="w-4 h-4 transform rotate-45 -ml-0.5 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19V5m0 0l-7 7m7-7l7 7" /></svg>
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Persistent Chat Launcher Button */}
            <button
                onClick={toggleChat}
                aria-label={isOpen ? 'Close chat' : 'Open chat'}
                className={`w-14 h-14 rounded-full shadow-[0_8px_24px_rgba(60,60,60,0.35)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center relative z-50 shrink-0 ${
                    isOpen
                        ? 'bg-[var(--ff-charcoal)] text-white'
                        : 'bg-white ring-2 ring-[var(--ff-blue)]/30 hover:ring-[var(--ff-blue)]'
                }`}
            >
                {isOpen ? (
                    <svg className="w-6 h-6 animate-fade-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <img src={AVATAR_SRC} alt="" className="w-9 h-9 object-contain animate-fade-in" draggable={false} />
                )}
            </button>
        </div>
    );
};

export default ChatWidget;