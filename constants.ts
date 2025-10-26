
import { Difficulty, Badge, ProgressData, Language } from './types';
import { BookOpen, Flame, Star, Award, Shield, Crown } from 'lucide-react';

export const DIFFICULTY_LEVELS = [
    Difficulty.Beginner,
    Difficulty.Intermediate,
    Difficulty.Advanced,
    Difficulty.Expert,
    Difficulty.Master
];

export const POINTS_PER_DIFFICULTY: { [key in Difficulty]: number } = {
    [Difficulty.Beginner]: 10,
    [Difficulty.Intermediate]: 20,
    [Difficulty.Advanced]: 30,
    [Difficulty.Expert]: 50,
    [Difficulty.Master]: 80,
};

export const XP_PER_DIFFICULTY: { [key in Difficulty]: number } = {
    [Difficulty.Beginner]: 15,
    [Difficulty.Intermediate]: 25,
    [Difficulty.Advanced]: 40,
    [Difficulty.Expert]: 65,
    [Difficulty.Master]: 100,
};

export const XP_THRESHOLDS = [
    { level: 1, name: "Novice Scholar", xp: 0 },
    { level: 2, name: "Apprentice Philologist", xp: 200 },
    { level: 3, name: "Classical Student", xp: 500 },
    { level: 4, name: "Adept Reader", xp: 1000 },
    { level: 5, name: "Erudite Scholar", xp: 2000 },
    { level: 6, name: "Master Philologist", xp: 5000 },
];

export const BADGES: Badge[] = [
    {
        id: 'beginner_1',
        name: 'First Steps',
        description: 'Complete your first exercise.',
        icon: Star,
        condition: (progress: ProgressData) => 
            progress.latin.completedExercises.length + progress.greek.completedExercises.length >= 1,
    },
    {
        id: 'streak_3',
        name: 'On a Roll',
        description: 'Maintain a 3-day practice streak.',
        icon: Flame,
        condition: (progress: ProgressData) => progress.streak >= 3,
    },
    {
        id: 'latin_beginner_5',
        name: 'Latin Initiate',
        description: 'Complete 5 Beginner Latin exercises.',
        icon: BookOpen,
        condition: (progress: ProgressData) => progress.latin.completedExercises.filter(id => id.startsWith('latin_beginner')).length >= 5,
    },
    {
        id: 'greek_beginner_5',
        name: 'Greek Initiate',
        description: 'Complete 5 Beginner Greek exercises.',
        icon: BookOpen,
        condition: (progress: ProgressData) => progress.greek.completedExercises.filter(id => id.startsWith('greek_beginner')).length >= 5,
    },
    {
        id: 'level_3',
        name: 'Classical Student',
        description: 'Reach user level 3.',
        icon: Award,
        condition: (progress: ProgressData) => {
             const totalXp = progress.latin.xp + progress.greek.xp;
             return totalXp >= XP_THRESHOLDS[2].xp;
        }
    },
    {
        id: 'master_1_latin',
        name: 'Vergil\'s Peer',
        description: 'Complete your first Master level Latin exercise.',
        icon: Crown,
        condition: (progress: ProgressData) => progress.latin.completedExercises.some(id => id.startsWith('latin_master')),
    },
    {
        id: 'master_1_greek',
        name: 'Homer\'s Peer',
        description: 'Complete your first Master level Greek exercise.',
        icon: Crown,
        condition: (progress: ProgressData) => progress.greek.completedExercises.some(id => id.startsWith('greek_master')),
    },
    {
        id: 'all_beginner',
        name: 'Foundation Builder',
        description: 'Complete all Beginner exercises for one language.',
        icon: Shield,
        condition: (progress: ProgressData) => {
             // This is a simplified check. A real app would need to know the total number of exercises.
             const latinBeginner = progress.latin.completedExercises.filter(id => id.startsWith('latin_beginner')).length;
             const greekBeginner = progress.greek.completedExercises.filter(id => id.startsWith('greek_beginner')).length;
             return latinBeginner >= 10 || greekBeginner >= 10;
        }
    }
];
