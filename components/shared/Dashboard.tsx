
import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Role } from '../../types';
import { CaptainDashboard } from '../captain/CaptainDashboard';
import { SwimmerDashboard } from '../swimmer/SwimmerDashboard';
import { AnimatedPage } from '../ui/AnimatedPage';

export const Dashboard: React.FC = () => {
    const { currentUser } = useContext(AppContext);

    return (
        <AnimatedPage>
            {currentUser?.role === Role.CAPTAIN ? <CaptainDashboard /> : <SwimmerDashboard />}
        </AnimatedPage>
    );
};
