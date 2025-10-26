
import { useState, useEffect, useCallback } from 'react';
import { ProgressData, Language, Difficulty, Badge } from '../types';
import { EXERCISES } from '../content';
import { POINTS_PER_DIFFICULTY, XP_PER_DIFFICULTY, BADGES, XP_THRESHOLDS } from '../constants';

const isSameDay = (d1: number, d2: number) => {
    const date1 = new Date(d1);
    const date2 = new Date(d2);
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
};

const isYesterday = (d1: number, d2: number) => {
    const yesterday = new Date(d1);
    yesterday.setDate(yesterday.getDate() - 1);
    const date2 = new Date(d2);
    return yesterday.getFullYear() === date2.getFullYear() &&
           yesterday.getMonth() === date2.getMonth() &&
           yesterday.getDate() === date2.getDate();
};


const initialProgress: ProgressData = {
    latin: { completedExercises: [], points: 0, xp: 0 },
    greek: { completedExercises: [], points: 0, xp: 0 },
    streak: 0,
    lastPracticed: null,
    unlockedBadges: [],
};

export const useProgress = () => {
    const [progress, setProgress] = useState<ProgressData>(() => {
        try {
            const savedProgress = localStorage.getItem('progress');
            return savedProgress ? JSON.parse(savedProgress) : initialProgress;
        } catch (error) {
            console.error('Error reading progress from localStorage', error);
            return initialProgress;
        }
    });

    const [newAchievements, setNewAchievements] = useState<Badge[]>([]);

    useEffect(() => {
        try {
            localStorage.setItem('progress', JSON.stringify(progress));
        } catch (error) {
            console.error('Error saving progress to localStorage', error);
        }
    }, [progress]);
    
    const clearNewAchievements = useCallback(() => {
        setTimeout(() => {
            setNewAchievements([]);
        }, 3000) // Clear after animation
    },[]);

    const completeExercise = useCallback((language: Language, exerciseId: string, difficulty: Difficulty) => {
        setProgress(prev => {
            if (prev[language].completedExercises.includes(exerciseId)) {
                return prev; // Already completed
            }

            const now = Date.now();
            let newStreak = prev.streak;

            if (prev.lastPracticed === null) {
                newStreak = 1;
            } else if (!isSameDay(now, prev.lastPracticed)) {
                if (isYesterday(now, prev.lastPracticed)) {
                    newStreak += 1;
                } else {
                    newStreak = 1;
                }
            }

            const updatedLanguageProgress = {
                ...prev[language],
                completedExercises: [...prev[language].completedExercises, exerciseId],
                points: prev[language].points + POINTS_PER_DIFFICULTY[difficulty],
                xp: prev[language].xp + XP_PER_DIFFICULTY[difficulty],
            };

            const newState: ProgressData = {
                ...prev,
                [language]: updatedLanguageProgress,
                streak: newStreak,
                lastPracticed: now,
            };
            
            // Check for new badges
            const newlyUnlocked: string[] = [];
            const newlyUnlockedBadges: Badge[] = [];

            BADGES.forEach(badge => {
                if (!newState.unlockedBadges.includes(badge.id) && badge.condition(newState)) {
                    newlyUnlocked.push(badge.id);
                    newlyUnlockedBadges.push(badge);
                }
            });
            
            if (newlyUnlocked.length > 0) {
                 setNewAchievements(newlyUnlockedBadges);
                 newState.unlockedBadges = [...newState.unlockedBadges, ...newlyUnlocked];
            }

            return newState;
        });
    }, []);

    const getOverallProgress = useCallback((language: Language) => {
        const totalExercises = EXERCISES[language].length;
        if (totalExercises === 0) return 0;
        const completedCount = progress[language].completedExercises.length;
        return (completedCount / totalExercises) * 100;
    }, [progress]);

    const getLevelProgress = useCallback((language: Language, difficulty: Difficulty) => {
        const exercisesInLevel = EXERCISES[language].filter(ex => ex.level === difficulty);
        if (exercisesInLevel.length === 0) return 0;
        const completedInLevel = progress[language].completedExercises.filter(id => {
            const exercise = EXERCISES[language].find(ex => ex.id === id);
            return exercise?.level === difficulty;
        });
        return (completedInLevel.length / exercisesInLevel.length) * 100;
    }, [progress]);

    const getCurrentLevel = useCallback(() => {
        const totalXp = progress.latin.xp + progress.greek.xp;
        let currentLevelInfo = XP_THRESHOLDS[0];
        let nextLevelInfo = XP_THRESHOLDS[1];

        for (let i = 0; i < XP_THRESHOLDS.length; i++) {
            if (totalXp >= XP_THRESHOLDS[i].xp) {
                currentLevelInfo = XP_THRESHOLDS[i];
                nextLevelInfo = XP_THRESHOLDS[i + 1];
            } else {
                break;
            }
        }
        
        const xpIntoLevel = totalXp - currentLevelInfo.xp;
        const xpForNextLevel = nextLevelInfo ? nextLevelInfo.xp - currentLevelInfo.xp : 0;
        const progressPercentage = xpForNextLevel > 0 ? (xpIntoLevel / xpForNextLevel) * 100 : 100;

        return {
            level: currentLevelInfo.level,
            name: currentLevelInfo.name,
            progress: progressPercentage,
            nextLevelXp: nextLevelInfo ? nextLevelInfo.xp : null,
            currentLevelXp: currentLevelInfo.xp,
        };
    }, [progress]);

    return { progress, completeExercise, getOverallProgress, getLevelProgress, getCurrentLevel, newAchievements, clearNewAchievements };
};
