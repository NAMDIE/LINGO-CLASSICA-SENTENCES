import React, { useState, useCallback } from 'react';
import { Language, View } from './types';
import LanguageSelection from './components/LanguageSelection';
import Dashboard from './components/Dashboard';
import ExerciseList from './components/ExerciseList';
import ExerciseView from './components/ExerciseView';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import { ProgressProvider } from './context/ProgressContext';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>(View.LANGUAGE_SELECTION);
    const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
    const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
    const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);

    const handleSelectLanguage = useCallback((language: Language) => {
        setSelectedLanguage(language);
        setCurrentView(View.DASHBOARD);
    }, []);

    const handleNavigate = useCallback((view: View) => {
        setCurrentView(view);
    }, []);
    
    const handleResetLanguage = useCallback(() => {
        setCurrentView(View.LANGUAGE_SELECTION);
    }, []);

    const handleSelectDifficulty = useCallback((difficulty: string) => {
        setSelectedDifficulty(difficulty);
        setCurrentView(View.EXERCISE_LIST);
    }, []);

    const handleSelectExercise = useCallback((exerciseId: string) => {
        setSelectedExerciseId(exerciseId);
        setCurrentView(View.EXERCISE_VIEW);
    }, []);
    
    const handleBack = useCallback(() => {
        if (currentView === View.EXERCISE_VIEW) {
            setCurrentView(View.EXERCISE_LIST);
        } else if (currentView === View.EXERCISE_LIST) {
            setCurrentView(View.DASHBOARD);
        }
    }, [currentView]);

    const renderContent = () => {
        if (!selectedLanguage) {
             return <LanguageSelection onSelectLanguage={handleSelectLanguage} />;
        }

        switch (currentView) {
            case View.DASHBOARD:
                return <Dashboard language={selectedLanguage} onSelectDifficulty={handleSelectDifficulty} />;
            case View.EXERCISE_LIST:
                if (selectedDifficulty) {
                    return <ExerciseList language={selectedLanguage} difficulty={selectedDifficulty} onSelectExercise={handleSelectExercise} />;
                }
                // Fallback to dashboard if no difficulty is selected
                setCurrentView(View.DASHBOARD);
                return null;
            case View.EXERCISE_VIEW:
                if (selectedExerciseId) {
                    return <ExerciseView language={selectedLanguage} exerciseId={selectedExerciseId} onComplete={() => setCurrentView(View.EXERCISE_LIST)} />;
                }
                 // Fallback to exercise list if no exercise is selected
                setCurrentView(View.EXERCISE_LIST);
                return null;
            case View.LANGUAGE_SELECTION:
            default:
                setSelectedLanguage(null);
                setSelectedDifficulty(null);
                setSelectedExerciseId(null);
                return <LanguageSelection onSelectLanguage={handleSelectLanguage} />;
        }
    };
    
    return (
        <ThemeProvider>
            <ProgressProvider>
                <div className="bg-parchment dark:bg-stone-900 bg-parchment-texture min-h-screen font-sans text-ink dark:text-gray-200 transition-colors duration-300">
                    <Header 
                        currentView={currentView} 
                        onNavigate={handleNavigate} 
                        onResetLanguage={handleResetLanguage}
                        onBack={handleBack}
                    />
                    <main className="container mx-auto p-4 md:p-8 pb-24 md:pb-8">
                        {renderContent()}
                    </main>
                    <BottomNavBar 
                        currentView={currentView}
                        onNavigate={handleNavigate}
                        onResetLanguage={handleResetLanguage}
                    />
                </div>
            </ProgressProvider>
        </ThemeProvider>
    );
};

export default App;