
export enum Language {
    Latin = 'latin',
    Greek = 'greek',
}

export enum Difficulty {
    Beginner = 'Beginner',
    Intermediate = 'Intermediate',
    Advanced = 'Advanced',
    Expert = 'Expert',
    Master = 'Master',
}

export enum View {
    LANGUAGE_SELECTION = 'LANGUAGE_SELECTION',
    DASHBOARD = 'DASHBOARD',
    EXERCISE_LIST = 'EXERCISE_LIST',
    EXERCISE_VIEW = 'EXERCISE_VIEW',
}

export interface VocabularyWord {
    word: string;
    definition: string;
    lemma?: string;
}

export interface GrammarNote {
    title: string;
    explanation: string;
}

export interface WordBreakdown {
    word: string;
    analysis: string;
}

export interface Exercise {
    id: string;
    level: Difficulty;
    original: string;
    translation: string;
    vocabulary: VocabularyWord[];
    grammarNotes: GrammarNote[];
    context?: string;
    wordBreakdown?: WordBreakdown[];
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: React.ElementType;
    condition: (progress: ProgressData) => boolean;
}

export interface LanguageProgress {
    completedExercises: string[];
    points: number;
    xp: number;
}

export interface ProgressData {
    latin: LanguageProgress;
    greek: LanguageProgress;
    streak: number;
    lastPracticed: number | null;
    unlockedBadges: string[];
}
