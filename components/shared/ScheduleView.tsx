
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { ScheduleItem } from '../../types';
import { Calendar } from 'lucide-react';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionLi = motion.li;

export const ScheduleView: React.FC = () => {
    const { schedule } = useContext(AppContext);

    const groupedSchedule = daysOfWeek.reduce((acc, day) => {
        acc[day] = schedule
            .filter(item => item.day === day)
            .sort((a, b) => a.time.localeCompare(b.time));
        return acc;
    }, {} as Record<string, ScheduleItem[]>);

    return (
        <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
          <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><Calendar/> Weekly Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {daysOfWeek.map(day => (
                <div key={day} className="bg-gray-800/50 p-3 rounded-lg">
                    <h3 className="font-bold text-emerald-400 border-b border-gray-700 pb-2 mb-2">{day}</h3>
                    {groupedSchedule[day].length > 0 ? (
                        <ul className="space-y-2">
                            {groupedSchedule[day].map((item, index) => (
                                <MotionLi 
                                    key={item.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-400">{item.time}</p>
                                </MotionLi>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500">No events.</p>
                    )}
                </div>
            ))}
          </div>
        </div>
      );
};