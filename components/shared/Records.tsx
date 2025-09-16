
import React, { useState, useContext, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { PersonalRecord, Role } from '../../types';
import { BarChart3, Plus, User, Users } from 'lucide-react';

// Helper function to convert time string (e.g., "1:05.32", "55.42s") to seconds
const timeToSeconds = (time: string): number => {
    const parts = time.replace(/s/g, '').split(':').map(Number);
    let seconds = 0;
    if (parts.length === 2) { // Minutes and seconds
        seconds = parts[0] * 60 + parts[1];
    } else if (parts.length === 1) { // Just seconds
        seconds = parts[0];
    }
    return seconds;
};

// FIX: Assign motion components to capitalized variables to help with type inference.
const MotionButton = motion.button;
const MotionForm = motion.form;
const MotionDiv = motion.div;

export const Records: React.FC = () => {
  const { records, addRecord, currentUser, swimmers } = useContext(AppContext);
  const [isAdding, setIsAdding] = useState(false);
  const [recordView, setRecordView] = useState<'team' | 'personal'>('team');
  const [newEvent, setNewEvent] = useState({ swimmerId: '', event: '', time: '', date: new Date().toISOString().split('T')[0] });
  
  const handleAddRecord = (e: FormEvent) => {
    e.preventDefault();
    if(newEvent.event.trim() && newEvent.time.trim() && newEvent.swimmerId) {
        addRecord(newEvent);
        setNewEvent({ swimmerId: '', event: '', time: '', date: new Date().toISOString().split('T')[0] });
        setIsAdding(false);
    }
  };
  
  const isCaptain = currentUser?.role === Role.CAPTAIN;
  
  const filteredRecords = recordView === 'personal'
    ? records.filter(r => r.swimmerId === currentUser?.id)
    : records;

  // Sort by event name, then by time (fastest first)
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    if (a.event.toLowerCase() < b.event.toLowerCase()) return -1;
    if (a.event.toLowerCase() > b.event.toLowerCase()) return 1;
    return timeToSeconds(a.time) - timeToSeconds(b.time);
  });

  return (
    <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><BarChart3/> Team Records</h2>
        <div className="flex items-center gap-2">
            {!isCaptain && (
                 <div className="flex items-center bg-gray-800 p-1 rounded-lg">
                    <MotionButton 
                        onClick={() => setRecordView('team')}
                        className={`px-3 py-1 text-sm rounded-md flex items-center gap-1 ${recordView === 'team' ? 'bg-emerald-600' : ''}`}
                    >
                        <Users size={16}/> Team
                    </MotionButton>
                     <MotionButton 
                        onClick={() => setRecordView('personal')}
                        className={`px-3 py-1 text-sm rounded-md flex items-center gap-1 ${recordView === 'personal' ? 'bg-emerald-600' : ''}`}
                    >
                        <User size={16}/> My Records
                    </MotionButton>
                 </div>
            )}
            {isCaptain && (
                <MotionButton onClick={() => setIsAdding(!isAdding)} whileHover={{scale:1.1}} whileTap={{scale:0.9}} className="p-2 bg-emerald-500 rounded-lg" aria-label="Add new record">
                    <Plus/>
                </MotionButton>
            )}
        </div>
      </div>

      {isAdding && (
          <MotionForm 
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            onSubmit={handleAddRecord} 
            className="p-4 bg-gray-800 rounded-lg space-y-3 overflow-hidden">
                <select 
                    value={newEvent.swimmerId} 
                    onChange={e => setNewEvent({...newEvent, swimmerId: e.target.value})} 
                    required
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                    <option value="">-- Select Swimmer --</option>
                    {swimmers.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input 
                  value={newEvent.event} 
                  onChange={e => setNewEvent({...newEvent, event: e.target.value})} 
                  placeholder="Event (e.g., 100m Freestyle)" 
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                />
                <div className="flex gap-2">
                    <input 
                      value={newEvent.time}
                      onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                      placeholder="Time (e.g., 55.42s or 1:02.15)"
                      required
                      className="flex-grow px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <input 
                      type="date" 
                      value={newEvent.date} 
                      onChange={e => setNewEvent({...newEvent, date: e.target.value})} 
                      required
                      className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                    />
                </div>
                <MotionButton type="submit" whileHover={{scale:1.05}} whileTap={{scale:0.95}} className="w-full py-2 font-semibold text-white rounded-lg bg-emerald-600">Add Record</MotionButton>
            </MotionForm>
      )}

      <div className="space-y-3">
        {sortedRecords.length > 0 ? sortedRecords.map((record: PersonalRecord, index: number) => (
          <MotionDiv
            key={record.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center p-3 bg-gray-800 rounded-lg justify-between"
          >
            <div>
                <p className="font-bold">{record.event}</p>
                {(isCaptain || recordView === 'team') && <p className="text-sm text-gray-400 flex items-center gap-1"><User size={12}/> {record.swimmerName}</p>}
            </div>
            <div className='text-right'>
                <p className="font-bold text-emerald-400 text-lg">{record.time}</p>
                <p className="text-xs text-gray-500">{record.date}</p>
            </div>
          </MotionDiv>
        )) : (
            <p className="text-center text-gray-400 py-4">No records found for this view.</p>
        )}
      </div>
    </div>
  );
};