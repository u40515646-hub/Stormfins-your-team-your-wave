
import React from 'react';
import { motion } from 'framer-motion';
import { WaveIcon } from '../icons/WaveIcon';

interface StartScreenProps {
  onStart: () => void;
}

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionDiv = motion.div;
const MotionButton = motion.button;

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-950">
      <MotionDiv
        initial={{ opacity: 0, y: -50, scale: 0.5 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        className="flex flex-col items-center space-y-4"
      >
        <WaveIcon className="w-24 h-24 text-emerald-400" />
        <h1 className="text-6xl font-extrabold storm-gradient-text">
          StormFins
        </h1>
        <p className="text-gray-400 text-lg">Your team, your wave.</p>
      </MotionDiv>

      <MotionButton
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="absolute bottom-20 px-12 py-4 text-xl font-bold text-white rounded-full shadow-lg storm-gradient-bg"
      >
        Start
      </MotionButton>
    </div>
  );
};