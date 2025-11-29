
import React, { useState } from 'react';
import TabContentWrapper from './TabContentWrapper';
import ToolSection from './ToolSection';
import QuestionnaireForm from './QuestionnaireForm';
import EditIcon from './icons/EditIcon';
import EyeIcon from './icons/EyeIcon';
import { QUESTIONNAIRE_TEXT } from '../constants';

interface QuestionnaireTabProps {
  onAnalysisGenerated?: (data: any) => void;
}

const QuestionnaireTab: React.FC<QuestionnaireTabProps> = ({ onAnalysisGenerated }) => {
  const [mode, setMode] = useState<'view' | 'interactive'>('interactive');

  return (
    <TabContentWrapper>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Questionnaire client</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {mode === 'interactive' 
              ? "Remplissez les réponses pour générer une analyse automatique."
              : "Consultez le modèle de questionnaire vierge."}
          </p>
        </div>

        <button
          onClick={() => setMode(mode === 'view' ? 'interactive' : 'view')}
          className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm border
              ${mode === 'interactive'
                  ? 'bg-teal-600 text-white border-teal-600 hover:bg-teal-700 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600 dark:hover:bg-slate-700'
              }
          `}
        >
          {mode === 'interactive' ? (
            <>
              <EyeIcon className="w-4 h-4" />
              <span>Voir le modèle PDF</span>
            </>
          ) : (
            <>
              <EditIcon className="w-4 h-4" />
              <span>Remplir en ligne</span>
            </>
          )}
        </button>
      </div>

      {mode === 'interactive' ? (
        <QuestionnaireForm onAnalysisGenerated={onAnalysisGenerated} />
      ) : (
        <div className="animate-fade-in">
           <div className="bg-slate-100 dark:bg-slate-800 p-4 mb-6 text-sm text-slate-600 dark:text-slate-300 rounded-lg flex items-center gap-2 border border-slate-200 dark:border-slate-700">
                <span className="font-bold bg-white dark:bg-slate-900 px-2 py-0.5 rounded text-xs border border-slate-300 dark:border-slate-600">CONSEIL</span>
                Utilisez le mode "Remplir en ligne" pour profiter de l'assistant IA.
            </div>
          <ToolSection 
            content={QUESTIONNAIRE_TEXT} 
            filename="questionnaire-client.txt" 
            pdfFilename="questionnaire-client.pdf"
          />
        </div>
      )}
    </TabContentWrapper>
  );
};

export default QuestionnaireTab;