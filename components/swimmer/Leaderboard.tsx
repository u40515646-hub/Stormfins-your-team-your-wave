
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { Swimmer } from '../../types';
import { Trophy } from 'lucide-react';

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionDiv = motion.div;

export const Leaderboard: React.FC = () => {
  const { swimmers } = useContext(AppContext);

  const sortedSwimmers = [...swimmers].sort((a, b) => b.points - a.points);

  return (
    <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
      <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><Trophy/> Leaderboard</h2>
      <div className="space-y-3">
        {sortedSwimmers.map((swimmer: Swimmer, index: number) => (
          <MotionDiv
            key={swimmer.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center p-3 bg-gray-800 rounded-lg justify-between"
          >
            <div className="flex items-center gap-4">
                <span className={`font-bold text-lg w-8 text-center ${index < 3 ? 'text-yellow-400' : 'text-gray-400'}`}>
                    {index + 1}
                </span>
              <p className="font-semibold">{swimmer.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-400 text-lg">{swimmer.points}</span>
              <span className="text-gray-400">points</span>
            </div>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
};