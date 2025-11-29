
import React from 'react';
import TabContentWrapper from './TabContentWrapper';
import AnalysisGenerator from './AnalysisGenerator';

interface AnalysisTabProps {
  initialData?: any;
}

const AnalysisTab: React.FC<AnalysisTabProps> = ({ initialData }) => {
  return (
    <TabContentWrapper>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Atelier de conception
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Finalisez l'ingénierie pédagogique, concevez les modules et générez le cahier des charges.
            </p>
        </div>
      </div>

      <div className="animate-fade-in">
          {initialData && (
            <div className="mb-6 p-4 bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-800/50 rounded-lg flex items-start gap-3 text-teal-900 dark:text-teal-200">
               <span className="text-xl">✨</span>
               <div>
                  <strong className="text-sm block mb-1 font-bold">Analyse IA effectuée</strong>
                  <p className="text-xs opacity-90 leading-relaxed">
                    Vos données ont été structurées. Vous êtes maintenant dans la phase d'ingénierie : affinez les objectifs, concevez les modules et validez le cahier des charges ci-contre.
                  </p>
               </div>
            </div>
          )}
          <AnalysisGenerator initialData={initialData} />
      </div>
    </TabContentWrapper>
  );
};

export default AnalysisTab;