"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define the User Profile Shape
export interface UserProfile {
    name: string;
    healthCondition: 'diabetes' | 'kidney_failure' | 'none';
    budgetPref: 'economic' | 'open';
    dailyCalories: number;
    burnedCalories: number; // Session-based workout log
    consumedCalories: number; // Food log
    addBurnedToBudget: boolean;
}

// Insight Shape
export interface DailyInsight {
    type: 'sugar_warning' | 'none';
    active: boolean;
}

// Context Shape
interface UserContextType {
    userProfile: UserProfile;
    updateProfile: (updates: Partial<UserProfile>) => void;
    logWorkout: (calories: number) => void;
    logFood: (calories: number) => void;
    dailyInsight: DailyInsight;
    isLoading: boolean;
}

// Default Values
const DEFAULT_PROFILE: UserProfile = {
    name: 'Guest',
    healthCondition: 'none',
    budgetPref: 'open',
    dailyCalories: 2000,
    burnedCalories: 0,
    consumedCalories: 0,
    addBurnedToBudget: false,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
    const [isLoading, setIsLoading] = useState(true);

    // MOCKED INSIGHT STATE
    // In a real app this would come from analysis logic
    const dailyInsight: DailyInsight = { type: 'sugar_warning', active: true };

    // Load from LocalStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('coach_ai_user');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                // Ensure fields exist if loading legacy data
                setUserProfile({
                    ...DEFAULT_PROFILE,
                    ...parsed,
                    burnedCalories: parsed.burnedCalories || 0,
                    consumedCalories: parsed.consumedCalories || 0
                });
            } catch (e) {
                console.error("Failed to parse user profile", e);
            }
        }
        setIsLoading(false);
    }, []);

    // Save to LocalStorage whenever profile changes
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('coach_ai_user', JSON.stringify(userProfile));
        }
    }, [userProfile, isLoading]);

    const updateProfile = (updates: Partial<UserProfile>) => {
        setUserProfile(prev => ({ ...prev, ...updates }));
    };

    const logWorkout = (calories: number) => {
        setUserProfile(prev => ({
            ...prev,
            burnedCalories: (prev.burnedCalories || 0) + calories
        }));
    };

    const logFood = (calories: number) => {
        setUserProfile(prev => ({
            ...prev,
            consumedCalories: (prev.consumedCalories || 0) + calories
        }));
    };

    return (
        <UserContext.Provider value={{ userProfile, updateProfile, logWorkout, logFood, dailyInsight, isLoading }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
