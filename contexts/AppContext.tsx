import React, { createContext, useState, useMemo, ReactNode, useCallback } from 'react';
import { User, Swimmer, Captain, Role, Message, ScheduleItem, TrainingPlan, PersonalRecord, AppContextType, Award, AwardedPrize } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { CAPTAIN_PIN } from '../constants';

const AppContext = createContext<AppContextType>({} as AppContextType);

const DEFAULT_AWARDS: Award[] = [
    { id: 'default-1', name: 'Team Spirit', description: 'For exceptional sportsmanship and encouragement.', points: 10 },
    { id: 'default-2', name: 'Personal Best Smasher', description: 'For breaking a personal record.', points: 15 },
    { id: 'default-3', name: 'Tireless Trainer', description: 'For perfect attendance in a month.', points: 20 },
    { id: 'default-4', name: 'Early Bird', description: 'For consistently being the first in the pool.', points: 5 },
];

const useLocalStorage = <T,>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) return initialValue; // Only parse if item exists
      // Pre-fill with defaults if the key exists but is empty (e.g., old data)
      const parsedItem = JSON.parse(item);
      if (Array.isArray(parsedItem) && parsedItem.length === 0 && Array.isArray(initialValue) && initialValue.length > 0) {
        return initialValue;
      }
      return parsedItem;
    } catch (error) {
      console.error(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  });

  // Create a replacement for useState's setter that also persists to localStorage.
  // Use useCallback to ensure this function has a stable identity.
  const setValue: React.Dispatch<React.SetStateAction<T>> = useCallback(
    value => {
      try {
        // Allow value to be a function so we have the same API as useState
        setStoredValue(prevValue => {
            const valueToStore = value instanceof Function ? value(prevValue) : value;
            // Persist to localStorage
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
            return valueToStore;
        });
      } catch (error) {
        console.error(`Error setting localStorage key “${key}”:`, error);
      }
    },
    [key] // Dependency array
  );

  return [storedValue, setValue];
};

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [captains, setCaptains] = useLocalStorage<Captain[]>('captains', []);
  const [swimmers, setSwimmers] = useLocalStorage<Swimmer[]>('swimmers', []);
  const [messages, setMessages] = useLocalStorage<Message[]>('messages', []);
  const [schedule, setSchedule] = useLocalStorage<ScheduleItem[]>('schedule', []);
  const [trainingPlans, setTrainingPlans] = useLocalStorage<TrainingPlan[]>('trainingPlans', []);
  const [records, setRecords] = useLocalStorage<PersonalRecord[]>('records', []);
  const [awards, setAwards] = useLocalStorage<Award[]>('awards', DEFAULT_AWARDS);
  const [awardedPrizes, setAwardedPrizes] = useLocalStorage<AwardedPrize[]>('awardedPrizes', []);
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null);
  const [authFlowStarted, setAuthFlowStarted] = useState(false);

  const startAuthFlow = () => {
    setAuthFlowStarted(true);
  };

  const createCaptain = (name: string, password: string): boolean => {
    if (captains.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      return false;
    }
    const newCaptain: Captain = {
      id: uuidv4(),
      name,
      password,
      role: Role.CAPTAIN,
    };
    setCaptains([...captains, newCaptain]);
    setCurrentUser(newCaptain);
    setAuthFlowStarted(true);
    return true;
  };
  
  const addSwimmer = (name: string) => {
    if (swimmers.some(s => s.name.toLowerCase() === name.toLowerCase()) || captains.some(c => c.name.toLowerCase() === name.toLowerCase())) {
        alert("A user with this name already exists.");
        return;
    }
    const newSwimmer: Swimmer = {
      id: uuidv4(),
      name,
      role: Role.SWIMMER,
      points: 0,
      isActive: false, // Inactive until they set a password
    };
    setSwimmers([...swimmers, newSwimmer]);
  };
  
  const removeSwimmer = (swimmerId: string, pin: string): boolean => {
    if (pin !== CAPTAIN_PIN) {
        alert("Incorrect PIN. Swimmer not removed.");
        return false;
    }
    setSwimmers(prev => prev.filter(s => s.id !== swimmerId));
    // Also remove related data for the swimmer
    setMessages(prev => prev.filter(m => m.senderId !== swimmerId && m.recipientId !== swimmerId));
    setRecords(prev => prev.filter(r => r.swimmerId !== swimmerId));
    setAwardedPrizes(prev => prev.filter(p => p.swimmerId !== swimmerId));
    return true;
  };


  const activateSwimmer = (name: string, password: string): boolean => {
    const swimmerIndex = swimmers.findIndex(s => s.name.toLowerCase() === name.toLowerCase() && !s.isActive);
    if (swimmerIndex === -1) return false;
    
    const updatedSwimmers = [...swimmers];
    const swimmerToActivate = { ...updatedSwimmers[swimmerIndex], password: password, isActive: true };
    updatedSwimmers[swimmerIndex] = swimmerToActivate;
    
    setSwimmers(updatedSwimmers);
    setCurrentUser(swimmerToActivate);
    setAuthFlowStarted(true);
    return true;
  };

  const loginCaptain = (name: string, password: string, pin: string): boolean => {
    if(pin !== CAPTAIN_PIN) return false;
    const captain = captains.find(c => c.name.toLowerCase() === name.toLowerCase() && c.password === password);
    if(captain) {
        setCurrentUser(captain);
        setAuthFlowStarted(true);
        return true;
    }
    return false;
  }

  const loginSwimmer = (name: string, password: string): boolean => {
    const swimmer = swimmers.find(s => s.name.toLowerCase() === name.toLowerCase() && s.password === password && s.isActive);
    if(swimmer) {
        setCurrentUser(swimmer);
        setAuthFlowStarted(true);
        return true;
    }
    return false;
  }

  const logout = () => {
      setCurrentUser(null);
      setAuthFlowStarted(false);
  }

  const updateSwimmerPoints = (swimmerId: string, delta: number) => {
      setSwimmers(swimmers.map(s => s.id === swimmerId ? {...s, points: Math.max(0, s.points + delta)} : s));
  }

  const sendMessage = (senderId: string, recipientId: string, text: string) => {
    const sender = [...captains, ...swimmers].find(u => u.id === senderId);
    if(!sender) return;

    const newMessage: Message = {
        id: uuidv4(),
        senderId,
        recipientId,
        text,
        senderName: sender.name,
        timestamp: Date.now()
    }
    setMessages([...messages, newMessage]);
  }

  const addScheduleItem = (title: string, day: string, time: string) => {
    const newItem: ScheduleItem = { id: uuidv4(), title, day, time };
    setSchedule([...schedule, newItem]);
  }
  
  const removeScheduleItem = (itemId: string) => {
    setSchedule(prev => prev.filter(item => item.id !== itemId));
  };


  const sendStormAlert = (message: string) => {
    if(!currentUser || currentUser.role !== Role.CAPTAIN) return;
    // In a real app, this would send a push notification. Here we'll just add it to chat with everyone.
    const activeSwimmers = swimmers.filter(s => s.isActive);
    const newAlerts: Message[] = activeSwimmers.map(swimmer => ({
        id: uuidv4(),
        senderId: currentUser.id,
        recipientId: swimmer.id,
        text: `STORM ALERT: ${message}`,
        senderName: `${currentUser.name} (Captain)`,
        timestamp: Date.now()
    }));
    setMessages([...messages, ...newAlerts]);
    alert("Storm Alert sent to all active swimmers!");
  }

  const addTrainingPlan = (plan: Omit<TrainingPlan, 'id'>) => {
      const newPlan = { ...plan, id: uuidv4() };
      setTrainingPlans([newPlan, ...trainingPlans]);
  }
  
  const removeTrainingPlan = (planId: string) => {
    setTrainingPlans(prev => prev.filter(plan => plan.id !== planId));
  };

  const addRecord = (record: Omit<PersonalRecord, 'id' | 'swimmerName'>) => {
      const swimmer = swimmers.find(s => s.id === record.swimmerId);
      if(!swimmer) return;
      const newRecord = { ...record, id: uuidv4(), swimmerName: swimmer.name };
      setRecords(prev => [newRecord, ...prev]);
  }

  const addAward = (award: Omit<Award, 'id'>) => {
      const newAward = { ...award, id: uuidv4() };
      setAwards(prev => [newAward, ...prev]);
  };

  const removeAward = (awardId: string) => {
      setAwards(prev => prev.filter(award => award.id !== awardId));
  };
  
  const grantPrize = (awardId: string, swimmerId: string) => {
      const award = awards.find(a => a.id === awardId);
      const swimmer = swimmers.find(s => s.id === swimmerId);

      if (!award || !swimmer) {
          alert("Award or swimmer not found.");
          return;
      }
      
      const newPrize: AwardedPrize = {
          id: uuidv4(),
          awardId,
          swimmerId,
          swimmerName: swimmer.name,
          awardName: award.name,
          awardPoints: award.points,
          dateAwarded: new Date().toISOString().split('T')[0],
      };

      setAwardedPrizes(prev => [newPrize, ...prev]);
      updateSwimmerPoints(swimmerId, award.points);
  };

  const value = useMemo(() => ({
    currentUser,
    captains,
    swimmers,
    messages,
    schedule,
    trainingPlans,
    records,
    awards,
    awardedPrizes,
    authFlowStarted,
    startAuthFlow,
    loginCaptain,
    loginSwimmer,
    createCaptain,
    activateSwimmer,
    logout,
    addSwimmer,
    removeSwimmer,
    updateSwimmerPoints,
    sendMessage,
    addScheduleItem,
    removeScheduleItem,
    sendStormAlert,
    addTrainingPlan,
    removeTrainingPlan,
    addRecord,
    addAward,
    removeAward,
    grantPrize,
  }), [currentUser, captains, swimmers, messages, schedule, trainingPlans, records, awards, awardedPrizes, authFlowStarted]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export { AppContext, AppProvider };