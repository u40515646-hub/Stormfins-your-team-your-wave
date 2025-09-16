
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { LogOut } from 'lucide-react';

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionButton = motion.button;

export const Profile: React.FC = () => {
    const { currentUser, logout } = useContext(AppContext);

    return (
        <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-6 flex flex-col items-center">
            <h2 className="text-2xl font-bold storm-gradient-text">Profile</h2>
            
            <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center text-4xl font-bold storm-gradient-text border-2 border-emerald-500">
                {currentUser?.name.charAt(0).toUpperCase()}
            </div>

            <div className="text-center">
                <p className="text-2xl font-bold">{currentUser?.name}</p>
                <p className="text-emerald-400">{currentUser?.role}</p>
            </div>

            <MotionButton 
                onClick={logout} 
                whileHover={{scale:1.05}} 
                whileTap={{scale:0.95}} 
                className="w-full max-w-xs flex items-center justify-center gap-2 py-3 font-semibold text-white rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
            >
                <LogOut size={18}/> Log Out
            </MotionButton>
        </div>
    );
};