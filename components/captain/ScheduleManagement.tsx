import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { ScheduleItem } from '../../types';
import { Trash2 } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';


// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionButton = motion.button;
const MotionDiv = motion.div;

export const ScheduleManagement: React.FC = () => {
    const { schedule, addScheduleItem, removeScheduleItem } = useContext(AppContext);
    const [newSchedule, setNewSchedule] = useState({ title: '', day: 'Monday', time: '17:00' });
    const [modalOpen, setModalOpen] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<ScheduleItem | null>(null);

    
    const handleAddSchedule = (e: React.FormEvent) => {
        e.preventDefault();
        if(newSchedule.title.trim() && newSchedule.day && newSchedule.time) {
            addScheduleItem(newSchedule.title, newSchedule.day, newSchedule.time);
            setNewSchedule({ title: '', day: 'Monday', time: '17:00' });
        }
    };

    const handleConfirmRemove = () => {
        if (itemToRemove) {
            removeScheduleItem(itemToRemove.id);
            setModalOpen(false);
            setItemToRemove(null);
        }
    };

    return (
        <>
        <ConfirmationModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onConfirm={handleConfirmRemove}
            title="Delete Schedule Item"
            message={<>Are you sure you want to delete the event: <strong className="text-white">{itemToRemove?.title}</strong> on {itemToRemove?.day} at {itemToRemove?.time}?</>}
            confirmText="Delete"
        />
        <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
          <h2 className="text-2xl font-bold storm-gradient-text">Training Schedule</h2>
            <form onSubmit={handleAddSchedule} className="p-4 bg-gray-800 rounded-lg space-y-3">
                <input 
                  value={newSchedule.title} 
                  onChange={e => setNewSchedule({...newSchedule, title: e.target.value})} 
                  placeholder="Training Title (e.g., Endurance)" 
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                />
                <div className="flex gap-2">
                    <select 
                      value={newSchedule.day} 
                      onChange={e => setNewSchedule({...newSchedule, day: e.target.value})} 
                      className="flex-grow px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => <option key={day} value={day}>{day}</option>)}
                    </select>
                    <input 
                      type="time" 
                      value={newSchedule.time} 
                      onChange={e => setNewSchedule({...newSchedule, time: e.target.value})} 
                      required
                      className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                    />
                </div>
                <MotionButton type="submit" whileHover={{scale:1.05}} whileTap={{scale:0.95}} className="w-full py-2 font-semibold text-white rounded-lg bg-emerald-600">Add Schedule</MotionButton>
            </form>
            <div className="space-y-3">
                {schedule.length > 0 ? schedule.map((item: ScheduleItem, index: number) => (
                    <MotionDiv 
                        key={item.id} 
                        layout 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
                    >
                        <div>
                            <p className="font-bold">{item.title}</p>
                            <p className="text-sm text-emerald-400">{item.day} at {item.time}</p>
                        </div>
                         <MotionButton
                            onClick={() => { setItemToRemove(item); setModalOpen(true); }}
                            whileHover={{ scale: 1.1, color: '#ef4444' }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-gray-400"
                            aria-label={`Delete schedule item ${item.title}`}
                        >
                            <Trash2 size={18} />
                        </MotionButton>
                    </MotionDiv>
                )) : (
                    <p className="text-center text-gray-400 py-4">No schedule items yet. Add one above.</p>
                )}
            </div>
        </div>
        </>
      );
};