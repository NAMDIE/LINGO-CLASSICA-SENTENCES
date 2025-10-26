import React, { useContext } from 'react';
import { Language, Difficulty } from '../types';
import { ProgressContext } from '../context/ProgressContext';
import { EXERCISES } from '../content';
import { CheckCircle, Lock } from 'lucide-react';

interface ExerciseListProps {
    language: Language;
    difficulty: string;
    onSelectExercise: (exerciseId: string) => void;
}

const ExerciseList: React.FC<ExerciseListProps> = ({ language, difficulty, onSelectExercise }) => {
    const progressContext = useContext(ProgressContext);
    const exercisesForLevel = EXERCISES[language].filter(ex => ex.level === difficulty);

    if (!progressContext) return <div>Loading...</div>;

    const { progress } = progressContext;
    const completedExercises = progress[language].completedExercises;

    // Helper to remove vocabulary tags for preview
    const getPreviewText = (originalText: string) => {
        return originalText.replace(/<v>|<\/v>/g, '');
    };

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold text-ink dark:text-parchment mb-2 capitalize">{language}</h1>
            <h2 className="font-serif text-3xl text-gold-dark mb-8">{difficulty} Exercises</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exercisesForLevel.map((exercise, index) => {
                    const isCompleted = completedExercises.includes(exercise.id);
                    return (
                        <div
                            key={exercise.id}
                            onClick={() => onSelectExercise(exercise.id)}
                            className="bg-white/20 dark:bg-stone-900/30 backdrop-blur-sm p-6 rounded-lg shadow-lg cursor-pointer transform transition-transform hover:scale-105 border border-gold/20 hover:border-gold flex justify-between items-center"
                        >
                            <div>
                                <h3 className="font-serif text-xl font-bold text-ink dark:text-parchment">
                                    Exercise {index + 1}
                                </h3>
                                <p className="text-sm text-stone-dark dark:text-stone-light truncate max-w-xs">
                                    {getPreviewText(exercise.original)}
                                </p>
                            </div>
                            {isCompleted ? (
                                <CheckCircle className="text-laurel" size={24} />
                            ) : (
                                <div className="w-6 h-6 border-2 border-stone-light dark:border-stone-dark rounded-full"></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ExerciseList;