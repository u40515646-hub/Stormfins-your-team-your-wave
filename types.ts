import { GoogleGenAI } from "@google/genai";

export enum Role {
  CAPTAIN = 'CAPTAIN',
  SWIMMER = 'SWIMMER',
}

export interface User {
  id: string;
  name: string;
  role: Role;
  password?: string;
}

export interface Swimmer extends User {
  role: Role.SWIMMER;
  points: number;
  isActive: boolean;
}

export interface Captain extends User {
  role: Role.CAPTAIN;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  day: string;
  time: string;
}

export interface TrainingPlan {
    id: string;
    title: string;
    description: string;
    focus: string[];
}

export interface PersonalRecord {
    id:string;
    swimmerId: string;
    swimmerName: string;
    event: string; // e.g., "100m Freestyle"
    time: string; // e.g., "58.34s"
    date: string;
}

export interface Award {
    id: string;
    name: string;
    description: string;
    points: number;
}

export interface AwardedPrize {
    id: string;
    awardId: string;
    swimmerId: string;
    swimmerName: string;
    awardName: string;
    awardPoints: number;
    dateAwarded: string;
}

export interface AppContextType {
    currentUser: User | Swimmer | Captain | null;
    captains: Captain[];
    swimmers: Swimmer[];
    messages: Message[];
    schedule: ScheduleItem[];
    trainingPlans: TrainingPlan[];
    records: PersonalRecord[];
    awards: Award[];
    awardedPrizes: AwardedPrize[];
    authFlowStarted: boolean;
    startAuthFlow: () => void;
    loginCaptain: (name: string, password: string, pin: string) => boolean;
    loginSwimmer: (name: string, password: string) => boolean;
    createCaptain: (name: string, password: string) => boolean;
    activateSwimmer: (name: string, password: string) => boolean;
    logout: () => void;
    addSwimmer: (name: string) => void;
    removeSwimmer: (swimmerId: string, pin: string) => boolean;
    updateSwimmerPoints: (swimmerId: string, delta: number) => void;
    sendMessage: (senderId: string, recipientId: string, text: string) => void;
    addScheduleItem: (title: string, day: string, time: string) => void;
    removeScheduleItem: (itemId: string) => void;
    sendStormAlert: (message: string) => void;
    addTrainingPlan: (plan: Omit<TrainingPlan, 'id'>) => void;
    removeTrainingPlan: (planId: string) => void;
    addRecord: (record: Omit<PersonalRecord, 'id' | 'swimmerName'>) => void;
    addAward: (award: Omit<Award, 'id'>) => void;
    removeAward: (awardId: string) => void;
    grantPrize: (awardId: string, swimmerId: string) => void;
}