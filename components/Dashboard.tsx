
import React, { useContext } from 'react';
import { Language, Difficulty } from '../types';
import { ProgressContext } from '../context/ProgressContext';
import { BADGES, DIFFICULTY_LEVELS } from '../constants';
import ProgressBar from './ProgressBar';
import Badge from './Badge';
import { Calendar, Flame, Star, Award, TrendingUp, BookOpen } from 'lucide-react';

interface DashboardProps {
    language: Language;
    onSelectDifficulty: (difficulty: string) => void;
}

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string | number }> = ({ icon, title, value }) => (
    <div className="bg-parchment/50 dark:bg-stone-800/50 p-4 rounded-lg shadow-md border border-gold/20 flex items-center space-x-4">
        <div className="text-gold">{icon}</div>
        <div>
            <p className="text-sm text-stone-dark dark:text-stone-light">{title}</p>
            <p className="text-xl font-bold text-ink dark:text-parchment">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ language, onSelectDifficulty }) => {
    const progressContext = useContext(ProgressContext);

    if (!progressContext) return <div>Loading progress...</div>;

    const { progress, getLevelProgress, getCurrentLevel } = progressContext;
    const langProgress = progress[language];
    const userLevel = getCurrentLevel();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Salvete / χαῖρε';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div className="space-y-8">
            <h1 className="font-serif text-4xl font-bold text-ink dark:text-parchment">
                {getGreeting()}, Scholar!
            </h1>
            
            {/* User Level and Stats */}
            <div className="bg-white/20 dark:bg-stone-900/30 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gold/20">
                <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                    <div>
                        <p className="text-sm text-gold-dark">Current Level</p>
                        <h2 className="font-serif text-2xl font-bold text-ink dark:text-parchment">{userLevel.name} (Level {userLevel.level})</h2>
                    </div>
                    <div className="w-full md:w-1/3 mt-4 md:mt-0">
                        <ProgressBar progress={userLevel.progress} />
                        <p className="text-xs text-right text-stone-dark dark:text-stone-light mt-1">
                          {Math.round((userLevel.progress/100) * (userLevel.nextLevelXp - userLevel.currentLevelXp)) + userLevel.currentLevelXp} / {userLevel.nextLevelXp} XP to next level
                        </p>
                    </div>
                </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <StatCard icon={<Flame size={24} />} title="Streak" value={`${progress.streak} days`} />
                    <StatCard icon={<Star size={24} />} title="Total XP" value={progress.latin.xp + progress.greek.xp} />
                    <StatCard icon={<Award size={24} />} title={`${language === 'latin' ? 'Latin' : 'Greek'} Points`} value={langProgress.points} />
                    <StatCard icon={<TrendingUp size={24} />} title="Exercises Done" value={langProgress.completedExercises.length} />
                </div>
            </div>

            {/* Difficulty Levels */}
            <div>
                <h2 className="font-serif text-3xl font-bold mb-4 flex items-center gap-2"><BookOpen/> Practice Levels</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DIFFICULTY_LEVELS.map(level => (
                        <div key={level} onClick={() => onSelectDifficulty(level)} className="bg-parchment/50 dark:bg-stone-800/50 p-6 rounded-lg shadow-lg cursor-pointer transform transition-transform hover:scale-105 border border-gold/20 hover:border-gold">
                            <h3 className="font-serif text-xl font-bold text-gold-dark mb-2">{level}</h3>
                            <ProgressBar progress={getLevelProgress(language, level as Difficulty)} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Achievements */}
            <div>
                <h2 className="font-serif text-3xl font-bold mb-4 flex items-center gap-2"><Award/> Achievements</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {BADGES.map(badge => (
                        <Badge key={badge.id} badge={badge} isUnlocked={progress.unlockedBadges.includes(badge.id)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
