import React from 'react';
import { View } from '../types';
import { Home, BookCopy } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavBarProps {
    currentView: View;
    onNavigate: (view: View) => void;
    onResetLanguage: () => void;
}

const NavItem: React.FC<{
    icon: React.ElementType;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={cn(
            "flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors",
            isActive ? "text-gold" : "text-stone dark:text-stone-light"
        )}
    >
        <Icon size={24} />
        <span className="text-xs mt-1">{label}</span>
    </button>
);


const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentView, onNavigate, onResetLanguage }) => {
    const showNav = currentView !== View.LANGUAGE_SELECTION;

    if (!showNav) return null;

    return (
        <footer className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-gold/20 bg-parchment/90 dark:bg-stone-900/90 backdrop-blur-sm">
            <nav className="flex justify-around">
                <NavItem 
                    icon={Home} 
                    label="Dashboard" 
                    isActive={currentView === View.DASHBOARD} 
                    onClick={() => onNavigate(View.DASHBOARD)} 
                />
                <NavItem 
                    icon={BookCopy} 
                    label="Languages" 
                    isActive={false}
                    onClick={onResetLanguage} 
                />
            </nav>
        </footer>
    );
};

export default BottomNavBar;