import { useState, useRef, useEffect } from 'react';
import { chatClient } from '../api/chatClient';

const getCurrentTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const MAINTENANCE_MESSAGE =
    "I'm currently **under maintenance** and tuning up my conversion circuits! While I take a quick pit stop, our **File Converter** and **Discover Guides** are still running at full speed. Please try asking me again in a little bit!";

const getInitialMessages = () => [
    { 
        role: 'assistant', 
        content: 'Hi! I am Flexi. How can I help you today?',
        timestamp: getCurrentTime()
    }
];

export function useFlexiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(
        getInitialMessages()
    );
    const [isLoading, setIsLoading] = useState(false);
    const [isOffline, setIsOffline] = useState(false);
    
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages are added or chat is opened
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    // Allow other components (like HelpPage) to open the AI Assistant widget
    useEffect(() => {
        const handleOpenChat = () => setIsOpen(true);
        window.addEventListener('flexifile:open-chat', handleOpenChat);
        return () => window.removeEventListener('flexifile:open-chat', handleOpenChat);
    }, []);

    const toggleChat = () => setIsOpen(!isOpen);

    const resetChat = () => {
        setIsOffline(false);
        setMessages(getInitialMessages());
    };

    const sendMessage = async (userText) => {
        if (!userText.trim()) return;

        const time = getCurrentTime();
        // Filter out error metadata before sending history to the backend
        const cleanHistory = messages.map(({ role, content }) => ({ role, content }));
        const currentMessages = [...cleanHistory, { role: 'user', content: userText, timestamp: time }];

        setMessages([...messages, { role: 'user', content: userText, timestamp: time }, { role: 'assistant', content: '', timestamp: time }]);
        setIsLoading(true);

        try {
            // Await the httpHelper post, passing a callback to handle the incoming SSE chunks
            await chatClient.streamChat(
                currentMessages.map(({ role, content }) => ({ role, content })),
                (newChunk) => {
                    setIsOffline(false);
                    const lines = newChunk.split('\n\n');

                    for (const line of lines) {
                        if (line.startsWith('data: ')) {
                            const dataStr = line.replace('data: ', '');
                            try {
                                const parsed = JSON.parse(dataStr);
                                setMessages((prev) => {
                                    const updated = [...prev];
                                    const lastIndex = updated.length - 1;
                                    updated[lastIndex] = {
                                        ...updated[lastIndex],
                                        content: updated[lastIndex].content + parsed.content,
                                        isError: false,
                                    };
                                    return updated;
                                });
                            } catch {
                                // Safely ignore split JSON payloads bridging across buffer events
                            }
                        }
                    }
                }
            );
            setIsOffline(false);
        } catch {
            setIsOffline(true);
            setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { 
                    role: 'assistant', 
                    content: MAINTENANCE_MESSAGE,
                    timestamp: getCurrentTime(),
                    isError: true,
                };
                return updated;
            });
        } finally {
            setIsLoading(false);
        }
    };

    return { isOpen, toggleChat, resetChat, messages, sendMessage, isLoading, isOffline, messagesEndRef };
}
