
import React from 'react';
import type { TabId, Tab } from '../types';

interface TabsProps {
  tabs: Tab[]; 
  activeTab: TabId;
  setActiveTab: (id: TabId) => void;
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <div className="flex justify-center w-full mb-8">
      <nav className="bg-slate-100/80 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-2xl flex space-x-1 shadow-inner border border-white/20 dark:border-slate-700">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative px-6 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ease-out
                ${isActive 
                  ? 'bg-white dark:bg-slate-700 text-emerald-900 dark:text-emerald-100 shadow-[0_4px_15px_rgba(20,184,166,0.2)] dark:shadow-[0_4px_15px_rgba(20,184,166,0.1)] scale-[1.02] ring-1 ring-black/5 dark:ring-white/10' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-700/40'
                }
              `}
            >
              {isActive && (
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-700 dark:to-slate-750 opacity-100 -z-10"></span>
              )}
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Tabs;
