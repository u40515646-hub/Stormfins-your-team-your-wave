import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, AlertTriangle, MessageSquare, ClipboardList, BarChart3, User as UserIcon, Award } from 'lucide-react';
import { TeamManagement } from './TeamManagement';
import { ScheduleManagement } from './ScheduleManagement';
import { StormAlert } from './StormAlert';
import { Chat } from '../shared/Chat';
import { TrainingPlans } from './TrainingPlans';
import { Records } from '../shared/Records';
import { Profile } from '../shared/Profile';
import { AwardsManagement } from './AwardsManagement';

type Tab = 'team' | 'schedule' | 'alert' | 'chat' | 'plans' | 'records' | 'awards' | 'profile';

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionButton = motion.button;

export const CaptainDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('team');

    const tabs: { id: Tab, label: string, icon: React.ReactNode }[] = [
        { id: 'team', label: 'Team', icon: <Users size={20} /> },
        { id: 'schedule', label: 'Schedule', icon: <Calendar size={20} /> },
        { id: 'plans', label: 'Training', icon: <ClipboardList size={20} /> },
        { id: 'records', label: 'Records', icon: <BarChart3 size={20} /> },
        { id: 'awards', label: 'Awards', icon: <Award size={20} /> },
        { id: 'chat', label: 'Chat', icon: <MessageSquare size={20} /> },
        { id: 'alert', label: 'Alert', icon: <AlertTriangle size={20} /> },
        { id: 'profile', label: 'Profile', icon: <UserIcon size={20} /> },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'team': return <TeamManagement />;
            case 'schedule': return <ScheduleManagement />;
            case 'alert': return <StormAlert />;
            case 'chat': return <Chat />;
            case 'plans': return <TrainingPlans />;
            case 'records': return <Records />;
            case 'awards': return <AwardsManagement />;
            case 'profile': return <Profile />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
            <h1 className="text-4xl font-bold mb-6 storm-gradient-text">Captain Dashboard</h1>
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
