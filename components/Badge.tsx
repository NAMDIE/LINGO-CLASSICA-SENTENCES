
import React from 'react';
import { Badge as BadgeType } from '../types';
import { Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface BadgeProps {
    badge: BadgeType;
    isUnlocked: boolean;
}

const Badge: React.FC<BadgeProps> = ({ badge, isUnlocked }) => {
    const Icon = badge.icon;

    return (
        <div className="group relative flex flex-col items-center text-center p-2">
            <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300",
                isUnlocked 
                    ? 'bg-gold/20 border-gold' 
                    : 'bg-stone-light/20 dark:bg-stone-dark/20 border-stone dark:border-stone-dark'
            )}>
                {isUnlocked ? (
                    <Icon className="text-gold" size={32} />
                ) : (
                    <Lock className="text-stone dark:text-stone-light" size={32} />
                )}
            </div>
            <p className={cn(
                "text-xs font-bold mt-2",
                isUnlocked ? 'text-ink dark:text-parchment' : 'text-stone dark:text-stone-light'
            )}>
                {badge.name}
            </p>
            <div className="absolute bottom-full mb-2 w-max max-w-xs bg-ink dark:bg-stone-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none shadow-lg">
                {badge.description}
            </div>
        </div>
    );
};

export default Badge;
