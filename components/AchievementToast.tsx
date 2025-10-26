
import React, { useEffect, useState } from 'react';
import { Badge } from '../types';
import { Award } from 'lucide-react';

interface AchievementToastProps {
    badge: Badge;
    onDismiss: () => void;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ badge, onDismiss }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            const dismissTimer = setTimeout(onDismiss, 500); // Wait for exit animation
            return () => clearTimeout(dismissTimer);
        }, 4000); // Display for 4 seconds before starting exit animation
        
        return () => clearTimeout(timer);
    }, [onDismiss]);

    const Icon = badge.icon;

    return (
        <div className={`w-full max-w-sm rounded-lg shadow-2xl bg-gradient-to-br from-gold to-gold-dark text-white overflow-hidden ${isExiting ? 'animate-toast-out' : 'animate-toast-in'}`}>
            <div className="relative p-4 flex items-center space-x-4">
                 <div className="absolute top-0 left-0 h-full w-full bg-black/20"></div>
                 <div className="absolute top-0 left-0 h-full w-1/2 bg-white/20 animate-shine opacity-50"></div>
                 <div className="relative z-10">
                    <Icon size={32} />
                 </div>
                 <div className="relative z-10">
                    <p className="font-bold text-sm">Achievement Unlocked!</p>
                    <p className="text-lg font-serif">{badge.name}</p>
                 </div>
            </div>
        </div>
    );
};

export default AchievementToast;
