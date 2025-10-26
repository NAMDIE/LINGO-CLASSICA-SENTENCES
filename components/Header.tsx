import React, { useContext } from 'react';
import { View } from '../types';
import { Home, BookCopy, Sun, Moon, ArrowLeft } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { cn } from '../lib/utils';

interface HeaderProps {
    currentView: View;
    onNavigate: (view: View) => void;
    onResetLanguage: () => void;
    onBack: () => void;
}

const NavButton: React.FC<{ onClick: () => void, children: React.ReactNode, isActive?: boolean }> = ({ onClick, children, isActive }) => (
    <button onClick={onClick} className={cn("flex items-center gap-2 p-2 rounded-md transition-colors", isActive ? "text-gold bg-gold/10" : "hover:bg-stone-light/20 dark:hover:bg-stone-dark/30")}>
        {children}
    </button>
);

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate, onResetLanguage, onBack }) => {
    const themeContext = useContext(ThemeContext);

    if (!themeContext) return null;
    const { isDarkMode, toggleDarkMode } = themeContext;
    
    const showNav = currentView !== View.LANGUAGE_SELECTION;
    const showBack = currentView === View.EXERCISE_LIST || currentView === View.EXERCISE_VIEW;

    return (
        <header className="sticky top-0 z-40 w-full border-b border-gold/20 bg-parchment/80 dark:bg-stone-900/80 backdrop-blur-sm transition-colors duration-300">
            <div className="container mx-auto flex items-center justify-between p-4 h-16">
                <div className="flex items-center gap-2">
                    {showBack && (
                         <NavButton onClick={onBack}>
                            <ArrowLeft size={20} />
                        </NavButton>
                    )}
                    <div className="font-serif text-xl font-bold cursor-pointer" onClick={onResetLanguage}>
                        Classical Scholar
                    </div>
                </div>

                <nav className="flex items-center gap-4">
                    {showNav && (
                        <div className="hidden md:flex items-center gap-4">
                             <NavButton onClick={() => onNavigate(View.DASHBOARD)} isActive={currentView === View.DASHBOARD}>
                                <Home size={20} /> <span>Dashboard</span>
                            </NavButton>
                            <NavButton onClick={onResetLanguage}>
                                <BookCopy size={20} /> <span>Languages</span>
                            </NavButton>
                        </div>
                    )}
                    <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-stone-light/20 dark:hover:bg-stone-dark/30 transition-colors">
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;