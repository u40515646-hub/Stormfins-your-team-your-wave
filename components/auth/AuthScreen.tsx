
import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { CAPTAIN_PIN } from '../../constants';
import { AuthCard } from '../ui/AuthCard';

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionButton = motion.button;
const MotionDiv = motion.div;

export const AuthScreen: React.FC = () => {
  const { createCaptain, activateSwimmer, loginCaptain, loginSwimmer } = useContext(AppContext);
  const [mode, setMode] = useState<'LOGIN' | 'CREATE_CAPTAIN' | 'ACTIVATE_SWIMMER'>('LOGIN');
  
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    let success = false;
    if (pin) { // Captain login attempt
      success = loginCaptain(name, password, pin);
      if (!success) {
        setError("Invalid captain credentials. Check name, password, or PIN.");
      }
    } else { // Swimmer login attempt
      success = loginSwimmer(name, password);
      if (!success) {
        setError("Invalid swimmer credentials. Check name or password.");
      }
    }
  };

  const handleCreateCaptain = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (pin !== CAPTAIN_PIN) {
      setError("Invalid secret PIN for Captain.");
      return;
    }
    const success = createCaptain(name, password);
    if (!success) {
      setError("A captain with this name already exists.");
    }
  };

  const handleActivateSwimmer = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const success = activateSwimmer(name, password);
    if (!success) {
      setError("Activation failed. Check your name or account status.");
    }
  };

  const clearForm = () => {
    setName('');
    setPin('');
    setPassword('');
    setConfirmPassword('');
    setError(null);
  };

  const renderForm = () => {
    switch(mode) {
      case 'LOGIN':
        return (
          <AuthCard title="Log In">
            <form onSubmit={handleLogin} className="space-y-4">
              <input value={name} onChange={e => setName(e.target.value)} required placeholder="Your Name" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={password} onChange={e => setPassword(e.target.value)} required type="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={pin} onChange={e => setPin(e.target.value)} type="password" placeholder="Secret PIN (Captains only)" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 font-semibold text-white rounded-lg storm-gradient-bg">Enter the Waters</MotionButton>
            </form>
          </AuthCard>
        );
      case 'CREATE_CAPTAIN':
        return (
          <AuthCard title="New Captain">
            <form onSubmit={handleCreateCaptain} className="space-y-4">
              <input value={name} onChange={e => setName(e.target.value)} required placeholder="Captain Name" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={password} onChange={e => setPassword(e.target.value)} required type="password" placeholder="Create Password" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required type="password" placeholder="Confirm Password" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={pin} onChange={e => setPin(e.target.value)} required type="password" placeholder="Secret PIN" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 font-semibold text-white rounded-lg storm-gradient-bg">Lead the Team</MotionButton>
            </form>
          </AuthCard>
        );
      case 'ACTIVATE_SWIMMER':
        return (
          <AuthCard title="Activate Account">
            <form onSubmit={handleActivateSwimmer} className="space-y-4">
               <input value={name} onChange={e => setName(e.target.value)} required placeholder="Your Name (as added by Captain)" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input value={password} onChange={e => setPassword(e.target.value)} required type="password" placeholder="Create a New Password" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 font-semibold text-white rounded-lg storm-gradient-bg">Join the Swim</MotionButton>
            </form>
          </AuthCard>
        );
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-950">
      <AnimatePresence mode="wait">
        <MotionDiv key={mode}>
          {renderForm()}
        </MotionDiv>
      </AnimatePresence>

      {error && <p className="mt-4 text-red-400 text-center">{error}</p>}
      
      <div className="mt-8 flex flex-col items-center space-y-4">
        <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setMode('LOGIN'); clearForm(); }} className={`font-semibold ${mode === 'LOGIN' ? 'storm-gradient-text' : 'text-gray-400'}`}>Log In</MotionButton>
        <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setMode('CREATE_CAPTAIN'); clearForm(); }} className={`font-semibold ${mode === 'CREATE_CAPTAIN' ? 'storm-gradient-text' : 'text-gray-400'}`}>Create Captain</MotionButton>
        <MotionButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setMode('ACTIVATE_SWIMMER'); clearForm(); }} className={`font-semibold ${mode === 'ACTIVATE_SWIMMER' ? 'storm-gradient-text' : 'text-gray-400'}`}>Activate Swimmer</MotionButton>
      </div>
    </div>
  );
};