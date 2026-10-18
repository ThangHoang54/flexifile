import { useState, useRef, useEffect } from 'react';
import { chatClient } from '../api/chatClient';

export function useFlexiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I am Flexi. How can I help you today?' }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendMessage = async (userText) => {
        if (!userText.trim()) return;

        const currentMessages = [...messages, { role: 'user', content: userText }];
        setMessages([...currentMessages, { role: 'assistant', content: '' }]);
        setIsLoading(true);

        try {
            // Await the httpHelper post, passing a callback to handle the incoming SSE chunks
            await chatClient.streamChat(currentMessages, (newChunk) => {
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
                                };
                                return updated;
                            });
                        } catch (err) {
                            // Safely ignore split JSON payloads bridging across buffer events
                        }
                    }
                }
            });
        } catch (error) {
            // httpHelper auto structured this error
            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { 
                    role: 'assistant', 
                    content: error.message || "Sorry, I lost connection to the server." 
                };
                return updated;
            });
        } finally {
            setIsLoading(false);
        }
    };

    return { isOpen, toggleChat, messages, sendMessage, isLoading, messagesEndRef };
}