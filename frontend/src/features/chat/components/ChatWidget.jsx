import React, { useState, useRef, useEffect } from 'react';
import { useFlexiChat } from '../hooks/useFlexiChat';

const ChatWidget = () => {
    const { isOpen, toggleChat, resetChat, messages, sendMessage, isLoading, messagesEndRef } = useFlexiChat();
    const [input, setInput] = useState('');
    const inputRef = useRef(null);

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
        <div className="fixed z-50 bottom-4 right-4 sm:bottom-8 sm:right-8 font-sans flex flex-col items-end gap-4">
            
            {/* Main Chat Window */}
            {isOpen && (
                <div className="animate-fade-in-up bg-white/90 backdrop-blur-2xl rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] w-[calc(100vw-2rem)] sm:w-[400px] h-[calc(100vh-8rem)] max-h-[650px] flex flex-col border border-white/60 overflow-hidden ring-1 ring-black/5 origin-bottom-right">
                    
                    {/* Header */}
                    <div className="px-5 py-4 flex justify-between items-center shrink-0 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100/50">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-sm">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">Flexi Teammate</h3>
                                <p className="text-[11px] sm:text-xs text-gray-500 font-medium">Instant conversion support</p>
                            </div>
                        </div>
                        {/* Reset Chat Button */}
                        <button 
                            onClick={resetChat} 
                            title="Reset Conversation"
                            className="w-8 h-8 rounded-full flex items-center justify-center text-indigo-400 hover:text-indigo-700 hover:bg-indigo-100/50 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </button>
                    </div>

                    {/* Message Log */}
                    <div className="flex-1 px-4 py-4 overflow-y-auto flex flex-col gap-6 scrollbar-hide bg-gray-50/50">
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === 'user';
                            return (
                                <div key={idx} className={`flex gap-3 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className="shrink-0 mt-auto mb-1">
                                        {isUser ? (
                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center border border-white shadow-sm overflow-hidden">
                                                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                                            </div>
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center border border-white shadow-sm">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                            </div>
                                        )}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[75%]`}>
                                        <div className="flex items-center gap-2 mb-1 px-1">
                                            <span className="text-[11px] font-bold text-gray-700">{isUser ? 'You' : 'Flexi'}</span>
                                            <span className="text-[10px] text-gray-400 font-medium">{msg.timestamp}</span>
                                        </div>
                                        <div className={`px-4 py-2.5 text-[14px] sm:text-[15px] leading-relaxed shadow-sm ${
                                            isUser 
                                            ? 'bg-indigo-600 text-white rounded-2xl rounded-br-sm' 
                                            : 'bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-bl-sm'
                                        }`}>
                                            {msg.content || (msg.role === 'assistant' && isLoading ? (
                                                <div className="flex space-x-1.5 items-center h-5">
                                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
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
                        <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full p-1.5 shadow-inner focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100/50 transition-all">
                            
                            <input 
                                ref={inputRef}
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type message..." 
                                className="flex-1 px-4 py-2 bg-transparent border-none focus:outline-none text-gray-800 text-[14px] sm:text-[15px] placeholder-gray-400 disabled:opacity-50"
                                disabled={isLoading}
                                autoComplete="off"
                            />
                            
                            <button 
                                type="submit" 
                                disabled={!input.trim() || isLoading}
                                className={`rounded-full w-9 h-9 flex items-center justify-center shadow-md transition-all shrink-0 ${
                                    !input.trim() || isLoading 
                                    ? 'bg-gray-300 text-gray-500 scale-95 cursor-not-allowed opacity-70' 
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white scale-100 hover:scale-105 active:scale-95'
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
                className="bg-black text-white w-14 h-14 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center relative z-50 shrink-0"
            >
                {isOpen ? (
                    <svg className="w-6 h-6 animate-fade-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-7 h-7 animate-fade-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default ChatWidget;