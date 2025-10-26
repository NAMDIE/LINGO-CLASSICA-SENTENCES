
import React, { useContext } from 'react';
import { Language } from '../types';
import ProgressBar from './ProgressBar';
import { ProgressContext } from '../context/ProgressContext';
import { Book, Building } from 'lucide-react';

interface LanguageSelectionProps {
    onSelectLanguage: (language: Language) => void;
}

const LanguageCard: React.FC<{ language: Language, name: string, icon: React.ReactNode, onSelect: () => void, progress: number }> = ({ language, name, icon, onSelect, progress }) => (
    <div 
        onClick={onSelect}
        className="group relative w-full max-w-sm cursor-pointer rounded-lg overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/10 backdrop-blur-sm border border-gold/30"
    >
        <div className="absolute inset-0 bg-gradient-to-br from-parchment/80 to-stone-light/60 dark:from-stone-800/80 dark:to-stone-900/60 opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative p-8 text-center">
            <div className="flex justify-center mb-4 text-gold group-hover:text-gold-light transition-colors duration-300">
                {icon}
            </div>
            <h2 className="font-serif text-3xl font-bold text-ink dark:text-parchment mb-4">{name}</h2>
            <div className="mt-4">
                <p className="text-sm text-stone-dark dark:text-stone-light mb-1">Progress</p>
                <ProgressBar progress={progress} />
            </div>
        </div>
    </div>
);


const LanguageSelection: React.FC<LanguageSelectionProps> = ({ onSelectLanguage }) => {
    const progressContext = useContext(ProgressContext);

    if (!progressContext) {
        return <div>Loading...</div>;
    }

    const { getOverallProgress } = progressContext;

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-center text-ink dark:text-parchment mb-4">
                Classical Scholar
            </h1>
            <p className="text-lg text-stone-dark dark:text-stone-light text-center mb-12 max-w-2xl">
                Embark on a journey through the wisdom of the ancients. Choose your path.
            </p>
            <div className="flex flex-col md:flex-row gap-8">
                <LanguageCard
                    language={Language.Latin}
                    name="Lingua Latina"
                    icon={<Building size={64} />}
                    onSelect={() => onSelectLanguage(Language.Latin)}
                    progress={getOverallProgress(Language.Latin)}
                />
                <LanguageCard
                    language={Language.Greek}
                    name="Ἑλληνικὴ Γλῶσσα"
                    icon={<Book size={64} />}
                    onSelect={() => onSelectLanguage(Language.Greek)}
                    progress={getOverallProgress(Language.Greek)}
                />
            </div>
        </div>
    );
};

export default LanguageSelection;
