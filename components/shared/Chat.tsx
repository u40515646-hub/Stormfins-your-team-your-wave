
import React, { useState, useContext, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { AppContext } from '../../contexts/AppContext';
import { Role } from '../../types';

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionDiv = motion.div;
const MotionButton = motion.button;

export const Chat: React.FC = () => {
    const { currentUser, captains, swimmers, messages, sendMessage } = useContext(AppContext);
    const [activeChat, setActiveChat] = useState<string | null>(null);
    const [messageText, setMessageText] = useState('');
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const chatPartners = currentUser?.role === Role.CAPTAIN
        ? [...captains.filter(c => c.id !== currentUser.id), ...swimmers.filter(s => s.isActive)]
        : captains;

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, activeChat]);

    const handleSendMessage = () => {
        if (messageText.trim() && activeChat && currentUser) {
            sendMessage(currentUser.id, activeChat, messageText.trim());
            setMessageText('');
        }
    };
    
    const getChatMessages = () => {
        if (!activeChat || !currentUser) return [];
        return messages.filter(msg =>
            (msg.senderId === currentUser.id && msg.recipientId === activeChat) ||
            (msg.senderId === activeChat && msg.recipientId === currentUser.id)
        );
    };

    return (
        <div className="flex h-[70vh] bg-gray-900/70 rounded-2xl border border-gray-800 overflow-hidden">
            <aside className="w-1/3 border-r border-gray-800 flex flex-col">
                <h3 className="p-4 font-bold border-b border-gray-800">Contacts</h3>
                <ul className="overflow-y-auto">
                    {chatPartners.map(partner => (
                        <li key={partner.id}>
                            <button
                                onClick={() => setActiveChat(partner.id)}
                                className={`w-full text-left p-4 hover:bg-gray-800 transition-colors ${activeChat === partner.id ? 'bg-emerald-500/20' : ''}`}
                            >
                                <p className="font-semibold">{partner.name}</p>
                                <p className="text-xs text-gray-400">{partner.role}</p>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>
            <main className="w-2/3 flex flex-col">
                {activeChat ? (
                    <>
                        <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-4">
                            <AnimatePresence>
                                {getChatMessages().map(msg => (
                                    <MotionDiv
                                        key={msg.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex flex-col ${msg.senderId === currentUser?.id ? 'items-end' : 'items-start'}`}
                                    >
                                        <div className={`max-w-xs p-3 rounded-2xl ${msg.senderId === currentUser?.id ? 'bg-emerald-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`}>
                                            <p>{msg.text}</p>
                                        </div>
                                        <span className="text-xs text-gray-500 mt-1">{msg.senderName}</span>
                                    </MotionDiv>
                                ))}
                            </AnimatePresence>
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-4 border-t border-gray-800 flex gap-2">
                            <input
                                value={messageText}
                                onChange={e => setMessageText(e.target.value)}
                                onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Type a message..."
                                className="flex-grow px-4 py-2 bg-gray-800 border border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                            <MotionButton onClick={handleSendMessage} whileHover={{scale:1.1}} whileTap={{scale:0.9}} className="p-3 bg-emerald-500 rounded-full"><Send/></MotionButton>
                        </div>
                    </>
                ) : (
                    <div className="flex-grow flex items-center justify-center">
                        <p className="text-gray-400">Select a contact to start chatting.</p>
                    </div>
                )}
            </main>
        </div>
    );
};