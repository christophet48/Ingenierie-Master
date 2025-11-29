import React from 'react';

interface TabContentWrapperProps {
  children: React.ReactNode;
}

const TabContentWrapper: React.FC<TabContentWrapperProps> = ({ children }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/40 border border-slate-200 dark:border-slate-800 p-6 md:p-10 animate-fade-in transition-all duration-300">
      {children}
    </div>
  );
};

export default TabContentWrapper;