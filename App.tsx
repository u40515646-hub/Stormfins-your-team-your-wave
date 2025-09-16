import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './contexts/AppContext';
import { StartScreen } from './components/auth/StartScreen';
import { AuthScreen } from './components/auth/AuthScreen';
import { Dashboard } from './components/shared/Dashboard';
import { AnimatePresence } from 'framer-motion';

const AppContent: React.FC = () => {
    const { currentUser, authFlowStarted, startAuthFlow } = useContext(AppContext);

    return (
        <AnimatePresence mode="wait">
            {currentUser ? (
                // If a user is already logged in, go straight to the dashboard.
                <Dashboard key="dashboard" />
            ) : !authFlowStarted ? (
                // If there's no user and they haven't started the login process, show the start screen.
                <StartScreen key="start" onStart={startAuthFlow} />
            ) : (
                // After the start screen, show the authentication screen.
                <AuthScreen key="auth" />
            )}
        </AnimatePresence>
    );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;