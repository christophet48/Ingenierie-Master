
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import MethodTab from './components/MethodTab';
import QuestionnaireTab from './components/QuestionnaireTab';
import AnalysisTab from './components/AnalysisTab';
import type { TabId } from './types';
import { TABS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('tab-method');
  // État pour stocker les données générées par l'IA depuis le questionnaire
  const [aiGeneratedData, setAiGeneratedData] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or system preference on initial load
    if (typeof window !== 'undefined') {
        return localStorage.getItem('theme') === 'dark' || 
               (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAnalysisGenerated = (data: any) => {
    setAiGeneratedData(data);
    setActiveTab('tab-analysis');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tab-method':
        return <MethodTab onNavigateToQuestionnaire={() => setActiveTab('tab-questionnaire')} />;
      case 'tab-questionnaire':
        return <QuestionnaireTab onAnalysisGenerated={handleAnalysisGenerated} />;
      case 'tab-analysis':
        return <AnalysisTab initialData={aiGeneratedData} />;
      default:
        return null;
    }
  };

  // Largeur harmonisée pour tous les onglets : 96% de la largeur écran
  const containerClass = "container mx-auto max-w-[96%] px-4 sm:px-6 lg:px-8 py-8 relative z-10";

  return (
    <div className="min-h-screen text-slate-700 dark:text-slate-300 font-sans selection:bg-teal-100 dark:selection:bg-teal-900 selection:text-teal-900 dark:selection:text-teal-100 transition-colors duration-500 relative overflow-x-hidden bg-[#EEF2F6] dark:bg-[#0B1120]">
      
      {/* BACKGROUND LAYER - MODERNE & CONTRASTÉ */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Light Mode : Gris-Bleuté (Cool Gray) pour réduire l'éblouissement du blanc pur */}
        <div className="absolute inset-0 bg-[#EEF2F6] dark:hidden"></div>
        
        {/* Dark Mode : Profondeur Minérale (Bleu Nuit + Touche Emerald) */}
        <div className="absolute inset-0 bg-[#0B1120] hidden dark:block"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1e293b] via-[#0B1120] to-[#0B1120] hidden dark:block"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-teal-900/10 blur-[120px] rounded-full hidden dark:block pointer-events-none"></div>
      </div>

      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className={containerClass}>
        {/* Navigation des Onglets */}
        <div className="mb-8">
          <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Zone de contenu avec transition douce */}
        <div className="transition-all duration-500 ease-out">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
