
import React, { createContext, ReactNode } from 'react';
import { useProgress } from '../hooks/useProgress';
import { ProgressData, Language, Difficulty } from '../types';
import AchievementToast from '../components/AchievementToast';

interface ProgressContextType {
    progress: ProgressData;
    completeExercise: (language: Language, exerciseId: string, difficulty: Difficulty) => void;
    getOverallProgress: (language: Language) => number;
    getLevelProgress: (language: Language, difficulty: Difficulty) => number;
    getCurrentLevel: () => { level: number; name: string; progress: number; nextLevelXp: number | null, currentLevelXp: number };
}

export const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { progress, completeExercise, getOverallProgress, getLevelProgress, newAchievements, clearNewAchievements, getCurrentLevel } = useProgress();
    
    return (
        <ProgressContext.Provider value={{ progress, completeExercise, getOverallProgress, getLevelProgress, getCurrentLevel }}>
            {children}
            {newAchievements.length > 0 && (
                <div className="fixed bottom-4 right-4 z-50 space-y-2">
                    {newAchievements.map((badge) => (
                        <AchievementToast key={badge.id} badge={badge} onDismiss={() => clearNewAchievements()} />
                    ))}
                </div>
            )}
        </ProgressContext.Provider>
    );
};
