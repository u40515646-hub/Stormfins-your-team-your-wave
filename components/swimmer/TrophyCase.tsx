import React, { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { AwardedPrize } from '../../types';
import { Shield, Star, Award } from 'lucide-react';

const MotionDiv = motion.div;

export const TrophyCase: React.FC = () => {
    const { currentUser, awardedPrizes } = useContext(AppContext);

    const myPrizes = useMemo(() => {
        if (!currentUser) return [];
        return awardedPrizes
            .filter(p => p.swimmerId === currentUser.id)
            .sort((a, b) => new Date(b.dateAwarded).getTime() - new Date(a.dateAwarded).getTime());
    }, [currentUser, awardedPrizes]);

    const totalPointsFromAwards = useMemo(() => {
        return myPrizes.reduce((sum, prize) => sum + prize.awardPoints, 0);
    }, [myPrizes]);
    
    return (
        <div className="p-4 bg-gray-900/70 rounded-2xl border border-gray-800 space-y-4">
            <h2 className="text-2xl font-bold storm-gradient-text flex items-center gap-2"><Shield /> My Trophy Case</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-gray-800 rounded-lg">
                    <p className="text-3xl font-bold text-emerald-400">{myPrizes.length}</p>
                    <p className="text-gray-400">Total Awards</p>
                </div>
                <div className="p-4 bg-gray-800 rounded-lg">
                    <p className="text-3xl font-bold text-emerald-400">{totalPointsFromAwards}</p>
                    <p className="text-gray-400">Points from Awards</p>
                </div>
            </div>

            <div className="space-y-3">
                {myPrizes.length > 0 ? myPrizes.map((prize: AwardedPrize, index: number) => (
                    <MotionDiv
                        key={prize.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 bg-gray-800 rounded-lg flex items-start gap-4"
                    >
                        <div className="p-2 bg-yellow-500/20 text-yellow-400 rounded-full mt-1">
                            <Award size={24} />
                        </div>
                        <div className="flex-grow">
                             <div className="flex justify-between items-center">
                                <p className="font-bold text-lg">{prize.awardName}</p>
                                <p className="font-bold text-emerald-400 text-lg flex items-center gap-1">
                                    +{prize.awardPoints} <Star size={16} className="fill-current text-yellow-400"/>
                                </p>
                             </div>
                             <p className="text-sm text-gray-400">Awarded on: {prize.dateAwarded}</p>
                        </div>
                    </MotionDiv>
                )) : (
                    <div className="text-center py-10">
                         <p className="text-gray-400">Your trophy case is empty.</p>
                         <p className="text-gray-500 text-sm">Keep training to earn awards from your captain!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
