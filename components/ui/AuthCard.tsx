
import React from 'react';
import { motion } from 'framer-motion';

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
}

// FIX: Assign motion component to a capitalized variable to help with type inference.
const MotionDiv = motion.div;

export const AuthCard: React.FC<AuthCardProps> = ({ children, title }) => (
  <MotionDiv
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, type: 'spring' }}
    className="w-full max-w-sm p-8 space-y-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-emerald-500/10"
  >
    <h2 className="text-3xl font-bold text-center storm-gradient-text">{title}</h2>
    {children}
  </MotionDiv>
);