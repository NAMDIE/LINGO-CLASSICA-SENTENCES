
import React from 'react';

interface ProgressBarProps {
    progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    const safeProgress = Math.max(0, Math.min(100, progress));

    return (
        <div className="w-full bg-stone-light dark:bg-stone-dark rounded-full h-2.5">
            <div 
                className="bg-gradient-to-r from-gold-light to-gold-dark h-2.5 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${safeProgress}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar;
