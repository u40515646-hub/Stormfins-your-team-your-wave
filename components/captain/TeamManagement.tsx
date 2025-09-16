import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { Swimmer } from '../../types';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionButton = motion.button;
const MotionDiv = motion.div;

export const TeamManagement: React.FC = () => {
  const { swimmers, addSwimmer, updateSwimmerPoints, removeSwimmer } = useContext(AppContext);
  const [newSwimmerName, setNewSwimmerName] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [swimmerToRemove, setSwimmerToRemove] = useState<Swimmer | null>(null);

  const handleAddSwimmer = () => {
    if (newSwimmerName.trim()) {
      addSwimmer(newSwimmerName.trim());
      setNewSwimmerName('');
    }
  };

  const handleConfirmRemove = (pin?: string) => {
    if (swimmerToRemove && pin) {
        const success = removeSwimmer(swimmerToRemove.id, pin);
        if (success) {
            setModalOpen(false);
            setSwimmerToRemove(null);
        }
    }
  };

  return (
    <>
    <ConfirmationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmRemove}
        title="Remove Swimmer"
        message={<>Are you sure you want to remove <strong className="text-white">{swimmerToRemove?.name}</strong>? This will permanently delete their account and all associated data. This action cannot be undone.</>}
        requiresPin={true}
        confirmText="Remove"
        confirmColor="bg-red-600"
    />
    <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
      <h2 className="text-2xl font-bold storm-gradient-text">Team Roster</h2>
      <div className="flex gap-2">
        <input 
          value={newSwimmerName} 
          onChange={e => setNewSwimmerName(e.target.value)} 
          placeholder="New swimmer name" 
          className="flex-grow px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
        />
        <MotionButton 
          onClick={handleAddSwimmer} 
          whileHover={{scale:1.1}} 
          whileTap={{scale:0.9}} 
          className="p-3 bg-emerald-500 rounded-lg"
          aria-label="Add New Swimmer"
        >
          <Plus/>
        </MotionButton>
      </div>
      <div className="space-y-3">
        {swimmers.map((swimmer: Swimmer) => (
          <MotionDiv 
            key={swimmer.id} 
            layout 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center p-3 bg-gray-800 rounded-lg justify-between"
          >
            <div className="flex items-center gap-3">
              <div 
                className={`w-3 h-3 rounded-full ${swimmer.isActive ? 'bg-green-400' : 'bg-yellow-400'}`}
                title={swimmer.isActive ? 'Active' : 'Inactive'}
              ></div>
              <p className="font-semibold">{swimmer.name}</p>
              <p className="text-xs text-gray-400">{swimmer.isActive ? 'Active' : 'Inactive'}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-400 w-8 text-center">{swimmer.points}</span>
              <MotionButton 
                onClick={() => updateSwimmerPoints(swimmer.id, 1)} 
                whileHover={{scale:1.2}} 
                whileTap={{scale:0.9}} 
                className="p-1.5 bg-gray-700 rounded-md"
                aria-label={`Add point to ${swimmer.name}`}
              >
                <Plus size={16}/>
              </MotionButton>
              <MotionButton 
                onClick={() => updateSwimmerPoints(swimmer.id, -1)} 
                whileHover={{scale:1.2}} 
                whileTap={{scale:0.9}} 
                className="p-1.5 bg-gray-700 rounded-md"
                aria-label={`Remove point from ${swimmer.name}`}
              >
                <Minus size={16}/>
              </MotionButton>
               <MotionButton 
                onClick={() => { setSwimmerToRemove(swimmer); setModalOpen(true); }} 
                whileHover={{scale:1.2, color: '#ef4444'}} 
                whileTap={{scale:0.9}} 
                className="p-1.5 text-gray-400 rounded-md"
                aria-label={`Remove ${swimmer.name}`}
              >
                <Trash2 size={16}/>
              </MotionButton>
            </div>
          </MotionDiv>
        ))}
      </div>
    </div>
    </>
  );
};