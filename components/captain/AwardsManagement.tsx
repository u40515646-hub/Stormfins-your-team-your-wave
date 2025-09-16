import React, { useState, useContext, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { Award as AwardType } from '../../types';
import { Award, Plus, Trash2, Send } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';

const MotionButton = motion.button;
const MotionForm = motion.form;
const MotionDiv = motion.div;

export const AwardsManagement: React.FC = () => {
    const { awards, swimmers, awardedPrizes, addAward, removeAward, grantPrize } = useContext(AppContext);

    const [newAward, setNewAward] = useState({ name: '', description: '', points: '10' });
    const [grant, setGrant] = useState({ awardId: '', swimmerId: '' });
    const [modalOpen, setModalOpen] = useState(false);
    const [awardToRemove, setAwardToRemove] = useState<AwardType | null>(null);

    const handleAddAward = (e: FormEvent) => {
        e.preventDefault();
        const points = parseInt(newAward.points, 10);
        if (newAward.name.trim() && newAward.description.trim() && !isNaN(points)) {
            addAward({ name: newAward.name, description: newAward.description, points });
            setNewAward({ name: '', description: '', points: '10' });
        }
    };

    const handleGrantPrize = (e: FormEvent) => {
        e.preventDefault();
        if (grant.awardId && grant.swimmerId) {
            grantPrize(grant.awardId, grant.swimmerId);
            setGrant({ awardId: '', swimmerId: '' });
        }
    };

    const handleConfirmRemove = () => {
        if (awardToRemove) {
            removeAward(awardToRemove.id);
            setModalOpen(false);
            setAwardToRemove(null);
        }
    };
    
    const activeSwimmers = swimmers.filter(s => s.isActive);
    const recentPrizes = awardedPrizes.slice(0, 5);

    return (
        <>
            <ConfirmationModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onConfirm={handleConfirmRemove}
                title="Delete Award"
                message={<>Are you sure you want to delete the award: <strong className="text-white">{awardToRemove?.name}</strong>? This cannot be undone.</>}
                confirmText="Delete"
            />
            <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-6">
                <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><Award /> Awards & Recognition</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Grant Award Section */}
                    <div className="space-y-4">
                        <MotionForm layout onSubmit={handleGrantPrize} className="p-4 bg-gray-800 rounded-lg space-y-3">
                            <h3 className="text-lg font-semibold">Grant an Award</h3>
                            <select
                                value={grant.awardId}
                                onChange={e => setGrant({ ...grant, awardId: e.target.value })}
                                required
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="">-- Select Award --</option>
                                {awards.map(a => <option key={a.id} value={a.id}>{a.name} ({a.points} pts)</option>)}
                            </select>
                            <select
                                value={grant.swimmerId}
                                onChange={e => setGrant({ ...grant, swimmerId: e.target.value })}
                                required
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="">-- Select Swimmer --</option>
                                {activeSwimmers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                            <MotionButton type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full flex items-center justify-center gap-2 py-2 font-semibold text-white rounded-lg bg-emerald-600">
                                <Send size={16} /> Grant Prize
                            </MotionButton>
                        </MotionForm>
                        
                        <div>
                           <h3 className="text-lg font-semibold mb-2">Recent Activity</h3>
                           <div className="space-y-2">
                               {recentPrizes.length > 0 ? recentPrizes.map(p => (
                                   <MotionDiv initial={{opacity:0}} animate={{opacity:1}} key={p.id} className="text-sm p-2 bg-gray-800/50 rounded-md">
                                       <strong>{p.swimmerName}</strong> was awarded "{p.awardName}" ({p.awardPoints} pts).
                                   </MotionDiv>
                               )) : <p className="text-gray-400 text-sm">No awards granted yet.</p>}
                           </div>
                        </div>
                    </div>

                    {/* Manage Awards Section */}
                    <div className="space-y-4">
                        <MotionForm layout onSubmit={handleAddAward} className="p-4 bg-gray-800 rounded-lg space-y-3">
                             <h3 className="text-lg font-semibold">Create New Award</h3>
                             <input value={newAward.name} onChange={e => setNewAward({...newAward, name: e.target.value})} placeholder="Award Name" required className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                             <input value={newAward.description} onChange={e => setNewAward({...newAward, description: e.target.value})} placeholder="Description" required className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                             <input type="number" value={newAward.points} onChange={e => setNewAward({...newAward, points: e.target.value})} placeholder="Points" required className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                             <MotionButton type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full flex items-center justify-center gap-2 py-2 font-semibold text-white rounded-lg storm-gradient-bg">
                                <Plus size={18}/> Create Award
                            </MotionButton>
                        </MotionForm>

                        <div className="space-y-2">
                            <AnimatePresence>
                            {awards.map(a => (
                                <MotionDiv layout key={a.id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, x:-20}} className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-semibold">{a.name} - <span className="text-emerald-400 font-bold">{a.points} pts</span></p>
                                        <p className="text-xs text-gray-400">{a.description}</p>
                                    </div>
                                    <MotionButton onClick={() => { setAwardToRemove(a); setModalOpen(true); }} whileHover={{ scale: 1.1, color: '#ef4444' }} whileTap={{ scale: 0.9 }} className="p-2 text-gray-400" aria-label={`Delete award ${a.name}`}>
                                        <Trash2 size={18} />
                                    </MotionButton>
                                </MotionDiv>
                            ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
