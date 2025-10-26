import React, { useState, useContext, useMemo } from 'react';
import { Language, Exercise, VocabularyWord } from '../types';
import { ProgressContext } from '../context/ProgressContext';
import { EXERCISES } from '../content';
import { cn } from '../lib/utils';
import { ChevronDown, Book, Lightbulb, Microscope, Check } from 'lucide-react';

interface ExerciseViewProps {
    language: Language;
    exerciseId: string;
    onComplete: () => void;
}

const Tooltip: React.FC<{ word: VocabularyWord, children: React.ReactNode }> = ({ word, children }) => {
    return (
        <span className="relative group inline-block">
            {children}
            <div className="absolute bottom-full mb-2 w-max max-w-xs bg-ink dark:bg-stone-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none shadow-lg">
                <p className="font-bold">{word.definition}</p>
                {word.lemma && <p className="italic text-stone-light">{word.lemma}</p>}
            </div>
        </span>
    );
};

const ExerciseView: React.FC<ExerciseViewProps> = ({ language, exerciseId, onComplete }) => {
    const progressContext = useContext(ProgressContext);
    const exercise = useMemo(() => 
        EXERCISES[language].find(ex => ex.id === exerciseId) as Exercise, 
        [language, exerciseId]
    );

    const [showTranslation, setShowTranslation] = useState(false);
    const [openPanels, setOpenPanels] = useState<string[]>([]);
    
    const isCompleted = progressContext?.progress[language].completedExercises.includes(exercise.id);

    const handleComplete = () => {
        if (progressContext && !isCompleted) {
            progressContext.completeExercise(language, exercise.id, exercise.level);
        }
        onComplete();
    };
    
    const togglePanel = (panel: string) => {
        setOpenPanels(prev => 
            prev.includes(panel) ? prev.filter(p => p !== panel) : [...prev, panel]
        );
    };

    const parsedOriginal = useMemo(() => {
        const parts = exercise.original.split(/<v>(.*?)<\/v>/g);
        let vocabIndex = 0;
        return parts.map((part, index) => {
            if (index % 2 === 1) { // It's a word to be tooltipped
                const wordData = exercise.vocabulary[vocabIndex];
                vocabIndex++;
                return (
                    <Tooltip key={index} word={wordData}>
                        <span className="text-gold-dark dark:text-gold-light font-bold border-b border-dotted border-gold-dark dark:border-gold-light cursor-pointer">
                            {part}
                        </span>
                    </Tooltip>
                );
            }
            return part;
        });
    }, [exercise]);

    if (!exercise) return <div>Exercise not found.</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white/20 dark:bg-stone-900/30 backdrop-blur-sm p-6 md:p-8 rounded-lg shadow-2xl border border-gold/20">
            <div className="text-center mb-8">
                 <h1 className="font-serif text-3xl md:text-4xl text-ink dark:text-parchment mb-4 leading-relaxed">
                    {parsedOriginal}
                </h1>
            </div>
            
            <div className="my-6 text-center">
                 <button onClick={() => setShowTranslation(!showTranslation)} className="bg-gold hover:bg-gold-dark text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
                    {showTranslation ? 'Hide' : 'Show'} Translation
                </button>
            </div>

            {showTranslation && (
                <div className="p-4 bg-parchment/50 dark:bg-stone-800/50 rounded-lg text-center my-4 border border-gold/10">
                    <p className="italic text-lg">{exercise.translation}</p>
                </div>
            )}
            
            <div className="space-y-4 mt-8">
                {exercise.context && (
                    <CollapsiblePanel title="Cultural Context" icon={<Lightbulb/>} isOpen={openPanels.includes('context')} onToggle={() => togglePanel('context')}>
                        <p>{exercise.context}</p>
                    </CollapsiblePanel>
                )}
                
                {exercise.grammarNotes.length > 0 && (
                     <CollapsiblePanel title="Grammar Notes" icon={<Book/>} isOpen={openPanels.includes('grammar')} onToggle={() => togglePanel('grammar')}>
                        <ul className="space-y-2">
                            {exercise.grammarNotes.map((note, i) => (
                                <li key={i}><strong>{note.title}:</strong> {note.explanation}</li>
                            ))}
                        </ul>
                    </CollapsiblePanel>
                )}
                
                 {exercise.wordBreakdown && (
                    <CollapsiblePanel title="Word-by-Word Breakdown" icon={<Microscope/>} isOpen={openPanels.includes('breakdown')} onToggle={() => togglePanel('breakdown')}>
                        <div className="space-y-2">
                            {exercise.wordBreakdown.map((item, i) => (
                                <div key={i} className="flex flex-col md:flex-row">
                                    <strong className="w-full md:w-1/4">{item.word}</strong>
                                    <p className="w-full md:w-3/4">{item.analysis}</p>
                                </div>
                            ))}
                        </div>
                    </CollapsiblePanel>
                )}
            </div>

            <div className="mt-12 text-center">
                 <button onClick={handleComplete} className="flex items-center gap-2 mx-auto bg-laurel hover:bg-green-800 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 text-lg disabled:bg-stone-dark disabled:cursor-not-allowed" disabled={isCompleted}>
                    {isCompleted ? <><Check/> Completed</> : 'Mark as Complete'}
                </button>
            </div>
        </div>
    );
};

const CollapsiblePanel: React.FC<{title: string, icon: React.ReactNode, isOpen: boolean, onToggle: ()=>void, children: React.ReactNode}> = ({title, icon, isOpen, onToggle, children}) => {
    return (
         <div className="border border-gold/20 rounded-lg overflow-hidden">
            <button onClick={onToggle} className="w-full flex justify-between items-center p-4 bg-parchment/30 dark:bg-stone-800/30 hover:bg-parchment/50 dark:hover:bg-stone-800/50 transition-colors">
                <h3 className="font-serif text-lg font-bold flex items-center gap-2">{icon} {title}</h3>
                <ChevronDown className={cn('transition-transform', isOpen && 'rotate-180')} />
            </button>
            {isOpen && (
                <div className="p-4 bg-parchment/20 dark:bg-stone-800/20">
                    {children}
                </div>
            )}
        </div>
    )
}

export default ExerciseView;