// src/context/AppContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  name: string;
  avatar: string;
  language: 'oromo' | 'amharic' | null;
  level: string;
  goals: string[];
  xp: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: string[];
  totalSpeakingMinutes: number;
  badges: string[];
}

interface AppState {
  isOnboarded: boolean;
  user: UserProfile;
  isOfflineMode: boolean;
  downloadedPacks: string[];
  dailyGoalMinutes: number;
  todayMinutes: number;
  theme: 'dark' | 'light';
}

interface AppContextType {
  state: AppState;
  setLanguage: (lang: 'oromo' | 'amharic') => void;
  setUserName: (name: string) => void;
  setLevel: (level: string) => void;
  setGoals: (goals: string[]) => void;
  completeOnboarding: () => void;
  addXP: (amount: number) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  downloadPack: (packId: string) => void;
  toggleTheme: () => void;
  updateStreak: () => void;
}

const defaultUser: UserProfile = {
  name: '',
  avatar: '😊',
  language: null,
  level: 'beginner',
  goals: [],
  xp: 0,
  streak: 0,
  lastActiveDate: '',
  completedLessons: [],
  totalSpeakingMinutes: 0,
  badges: [],
};

const defaultState: AppState = {
  isOnboarded: false,
  user: defaultUser,
  isOfflineMode: false,
  downloadedPacks: ['pack_greetings'],
  dailyGoalMinutes: 10,
  todayMinutes: 0,
  theme: 'dark',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = '@speakrise_state';

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

  useEffect(() => {
    loadState();
  }, []);

  const loadState = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState(JSON.parse(stored));
      }
    } catch (e) {
      console.log('Failed to load state', e);
    }
  };

  const saveState = async (newState: AppState) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch (e) {
      console.log('Failed to save state', e);
    }
  };

  const updateState = (updates: Partial<AppState>) => {
    const newState = { ...state, ...updates };
    setState(newState);
    saveState(newState);
  };

  const setLanguage = (lang: 'oromo' | 'amharic') => {
    updateState({ user: { ...state.user, language: lang } });
  };

  const setUserName = (name: string) => {
    updateState({ user: { ...state.user, name } });
  };

  const setLevel = (level: string) => {
    updateState({ user: { ...state.user, level } });
  };

  const setGoals = (goals: string[]) => {
    updateState({ user: { ...state.user, goals } });
  };

  const completeOnboarding = () => {
    updateState({ isOnboarded: true });
  };

  const addXP = (amount: number) => {
    const newXP = state.user.xp + amount;
    updateState({ user: { ...state.user, xp: newXP } });
  };

  const completeLesson = (lessonId: string, xp: number) => {
    const completed = [...state.user.completedLessons, lessonId];
    const newXP = state.user.xp + xp;
    updateState({
      user: { ...state.user, completedLessons: completed, xp: newXP },
      todayMinutes: state.todayMinutes + 5,
    });
  };

  const downloadPack = (packId: string) => {
    if (!state.downloadedPacks.includes(packId)) {
      updateState({ downloadedPacks: [...state.downloadedPacks, packId] });
    }
  };

  const toggleTheme = () => {
    updateState({ theme: state.theme === 'dark' ? 'light' : 'dark' });
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    if (state.user.lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = state.user.lastActiveDate === yesterday.toDateString();
      const newStreak = isConsecutive ? state.user.streak + 1 : 1;
      updateState({
        user: { ...state.user, streak: newStreak, lastActiveDate: today },
      });
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        setLanguage,
        setUserName,
        setLevel,
        setGoals,
        completeOnboarding,
        addXP,
        completeLesson,
        downloadPack,
        toggleTheme,
        updateStreak,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
