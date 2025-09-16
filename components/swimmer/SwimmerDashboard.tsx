import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, MessageSquare, BarChart3, User as UserIcon, Shield } from 'lucide-react';
import { Leaderboard } from './Leaderboard';
import { ScheduleView } from '../shared/ScheduleView';
import { Chat } from '../shared/Chat';
import { Records } from '../shared/Records';
import { Profile } from '../shared/Profile';
import { TrophyCase } from './TrophyCase';

type Tab = 'leaderboard' | 'schedule' | 'chat' | 'records' | 'trophy' | 'profile';

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionButton = motion.button;

export const SwimmerDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('leaderboard');

    const tabs: { id: Tab, label: string, icon: React.ReactNode }[] = [
        { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={20} /> },
        { id: 'schedule', label: 'Schedule', icon: <Calendar size={20} /> },
        { id: 'records', label: 'Records', icon: <BarChart3 size={20} /> },
        { id: 'trophy', label: 'Trophy Case', icon: <Shield size={20} /> },
        { id: 'chat', label: 'Chat', icon: <MessageSquare size={20} /> },
        { id: 'profile', label: 'Profile', icon: <UserIcon size={20} /> },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'leaderboard': return <Leaderboard />;
            case 'schedule': return <ScheduleView />;
            case 'chat': return <Chat />;
            case 'records': return <Records />;
            case 'trophy': return <TrophyCase />;
            case 'profile': return <Profile />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
            <h1 className="text-4xl font-bold mb-6 storm-gradient-text">Swimmer Dashboard</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <nav className="flex flex-row md:flex-col md:w-1/5 gap-2 overflow-x-auto pb-2">
                    {tabs.map(tab => (
                        <MotionButton
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 w-full text-left p-3 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-emerald-500/20 text-emerald-300' : 'hover:bg-gray-800'}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {tab.icon}
                            <span className="hidden md:inline">{tab.label}</span>
                        </MotionButton>
                    ))}
                </nav>
                <main className="w-full md:w-4/5">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};
