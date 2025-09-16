
import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { Send } from 'lucide-react';

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionButton = motion.button;

export const StormAlert: React.FC = () => {
    const { sendStormAlert } = useContext(AppContext);
    const [stormMessage, setStormMessage] = useState('');

    const handleSendStorm = (e: React.FormEvent) => {
        e.preventDefault();
        if(stormMessage.trim()){
          sendStormAlert(stormMessage);
          setStormMessage('');
        }
    };

    return (
        <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800">
             <form onSubmit={handleSendStorm} className="space-y-4 p-4 bg-gray-800/50 rounded-lg">
                <h3 className="text-2xl font-bold text-center storm-gradient-text">Send Storm Alert</h3>
                <p className="text-center text-gray-400 text-sm">Send an urgent, high-priority message to all team members.</p>
                <textarea 
                    value={stormMessage} 
                    onChange={e => setStormMessage(e.target.value)} 
                    placeholder="Type your urgent message..." 
                    required
                    className="w-full h-24 p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
                <MotionButton 
                    type="submit"
                    whileHover={{scale:1.05}} 
                    whileTap={{scale:0.95}} 
                    className="w-full flex items-center justify-center gap-2 py-3 font-semibold text-white rounded-lg bg-red-600"
                >
                    <Send size={18}/> Send Alert
                </MotionButton>
            </form>
        </div>
    );
};