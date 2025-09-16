import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { TrainingPlan } from '../../types';
import { ClipboardList, Plus, Trash2 } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionButton = motion.button;
const MotionDiv = motion.div;

export const TrainingPlans: React.FC = () => {
  const { trainingPlans, addTrainingPlan, removeTrainingPlan } = useContext(AppContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [focus, setFocus] = useState(''); // Textarea for focus points, one per line
  const [modalOpen, setModalOpen] = useState(false);
  const [planToRemove, setPlanToRemove] = useState<TrainingPlan | null>(null);

  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && description.trim() && focus.trim()) {
      const focusAreas = focus.trim().split('\n').filter(f => f.trim() !== '');
      if (focusAreas.length === 0) return;
      
      const newPlan: Omit<TrainingPlan, 'id'> = {
        title,
        description,
        focus: focusAreas,
      };
      addTrainingPlan(newPlan);
      // Reset form
      setTitle('');
      setDescription('');
      setFocus('');
    }
  };

  const handleConfirmRemove = () => {
    if (planToRemove) {
        removeTrainingPlan(planToRemove.id);
        setModalOpen(false);
        setPlanToRemove(null);
    }
  };


  return (
    <>
    <ConfirmationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmRemove}
        title="Delete Training Plan"
        message={<>Are you sure you want to delete the training plan: <strong className="text-white">{planToRemove?.title}</strong>?</>}
        confirmText="Delete"
    />
    <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
      <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><ClipboardList/> Training Plans</h2>
      
      <form onSubmit={handleAddPlan} className="p-4 bg-gray-800 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Create New Team Plan</h3>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Plan Title (e.g., Week 5: Endurance)"
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          required
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Plan Description"
          className="w-full h-24 p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          required
        />
        <textarea
          value={focus}
          onChange={e => setFocus(e.target.value)}
          placeholder="Focus Areas (one per line)"
          className="w-full h-24 p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          required
        />
        <MotionButton
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-2 font-semibold text-white rounded-lg storm-gradient-bg flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add Plan
        </MotionButton>
      </form>

      <div className="space-y-3">
        <h3 className="text-xl font-bold mt-4">Existing Plans</h3>
        {trainingPlans.length > 0 ? trainingPlans.map((plan: TrainingPlan, index: number) => (
          <MotionDiv
            key={plan.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-3 bg-gray-800 rounded-lg"
          >
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-bold">{plan.title}</p>
                    <p className="text-sm text-gray-300 my-1">{plan.description}</p>
                </div>
                <MotionButton
                    onClick={() => { setPlanToRemove(plan); setModalOpen(true); }}
                    whileHover={{ scale: 1.1, color: '#ef4444' }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-gray-400 flex-shrink-0"
                    aria-label={`Delete training plan ${plan.title}`}
                >
                    <Trash2 size={18} />
                </MotionButton>
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
                {plan.focus.map((f, i) => <span key={i} className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full">{f}</span>)}
            </div>
          </MotionDiv>
        )) : (
          <p className="text-center text-gray-400 py-4">No training plans created yet.</p>
        )}
      </div>
    </div>
    </>
  );
};