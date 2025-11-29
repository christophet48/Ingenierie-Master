
import React from 'react';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';

interface HeaderProps {
    isDarkMode?: boolean;
    toggleDarkMode?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 bg-white/80 dark:bg-[#0B1120]/80 border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm overflow-hidden">
      
      {/* IMAGE DE FOND SUBTILE POUR L'AMBIANCE */}
      <div className="absolute inset-0 z-0 opacity-[0.08] dark:opacity-[0.15] pointer-events-none mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" 
            alt="Analyse Formation" 
            className="w-full h-full object-cover filter grayscale contrast-125"
          />
      </div>

      <div className="container mx-auto max-w-[96%] px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between relative z-10">
        
        {/* SECTION MARQUE */}
        <div className="flex items-center gap-3 md:gap-4 group/logo">
          {/* Logo Gradient - Forme "App Icon" moderne */}
          <div className="relative cursor-default">
             <div className="absolute -inset-1 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl blur-sm opacity-0 group-hover/logo:opacity-100 transition duration-500"></div>
             <div className="relative w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-black/5 dark:ring-white/10 overflow-hidden">
                {/* Subtle sheen effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover/logo:opacity-100 transition-opacity"></div>
                
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-500 dark:text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
             </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="font-display text-lg md:text-xl tracking-tight leading-none text-slate-900 dark:text-white flex items-baseline gap-1 transition-colors">
                <span className="font-bold text-slate-800 dark:text-slate-100 tracking-tight">Ingénierie</span>
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-400">Master</span>
            </h1>
            <div className="flex items-center gap-2 mt-1">
                <span className="h-px w-6 bg-gradient-to-r from-teal-500/50 to-emerald-500/50"></span>
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Diagnostic & Ingénierie</p>
            </div>
          </div>
        </div>
        
        {/* SECTION CONTRÔLES */}
        <div className="flex items-center gap-3 md:gap-6">
            
            {/* Badge Qualiopi - Style "System Status" */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 rounded-full border border-slate-200 dark:border-slate-700/50 shadow-sm backdrop-blur-sm">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <span className="text-[10px] font-mono font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wider">Qualiopi Ready</span>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden md:block"></div>

            {toggleDarkMode && (
                <button 
                    onClick={toggleDarkMode}
                    className="group relative p-2.5 rounded-full bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 transition-all duration-300 focus:outline-none"
                    aria-label="Toggle Dark Mode"
                >
                    <div className="relative z-10 transform transition-transform group-hover:rotate-12">
                        {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                    </div>
                </button>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
