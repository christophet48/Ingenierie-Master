import React from 'react';

interface StyledModelViewerProps {
  content: string;
}

const StyledModelViewer: React.FC<StyledModelViewerProps> = ({ content }) => {
  const lines = content.split('\n');

  const renderLine = (line: string, index: number) => {
    if (line.trim() === '---') {
      return <hr key={index} className="my-6 border-slate-200 dark:border-slate-700" />;
    }
    if (line.startsWith('Titre :')) {
      return <h2 key={index} className="text-2xl font-bold mb-4 text-emerald-950 dark:text-emerald-300">{line.replace('Titre :', '').trim()}</h2>;
    }
    if (line.startsWith('[Titre du document] :')) {
        const parts = line.split(' - ');
        return (
            <div key={index} className="mb-4">
                <h2 className="text-2xl font-bold text-emerald-950 dark:text-emerald-300">{parts[0].replace('[Titre du document] :', '').trim()}</h2>
                {parts[1] && <p className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">{parts[1]}</p>}
            </div>
        )
    }
    if (line.startsWith('Date :') || line.startsWith('Demande initiale :')) {
        return <p key={index} className="text-sm text-slate-500 dark:text-slate-400 mb-1"><strong className="font-semibold text-slate-700 dark:text-slate-300">{line.split(':')[0]}:</strong>{line.split(':').slice(1).join(':').trim()}</p>
    }
    if (line.startsWith('Introduction :')) {
      return <p key={index} className="mt-4 mb-2 font-semibold text-lg text-slate-800 dark:text-slate-200">{line}</p>;
    }
    if (line.startsWith('SECTION')) {
      return <h3 key={index} className="text-lg font-bold uppercase tracking-wider mt-8 mb-4 pb-2 border-b-2 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">{line.replace(/SECTION \d+ :/, '').trim()}</h3>;
    }
    if (line.match(/^\d+\. /)) {
      return <p key={index} className="mb-3 ml-2"><strong className="font-bold mr-2 text-lg text-emerald-700 dark:text-emerald-400">{line.match(/^\d+\./)![0]}</strong>{line.substring(line.indexOf('.') + 1).trim()}</p>;
    }
    if (line.startsWith('*Formule :')) {
      return <p key={index} className="mt-4 p-3 border-l-4 rounded-r-md bg-amber-50 dark:bg-amber-900/20 border-amber-400 text-slate-800 dark:text-slate-200"><strong className="font-semibold text-amber-900 dark:text-amber-300">Formule :</strong> <span className="font-mono text-sm">{line.replace('*Formule :', '').trim()}</span></p>
    }
    if (line.startsWith('*')) {
        const content = line.substring(1).trim();
        const parts = content.split(':');
        const hasTitle = parts.length > 1 && parts[0].includes('(');
        return (
            <div key={index} className="mb-3 pl-6 relative text-slate-700 dark:text-slate-300">
                 <span className="absolute left-0 top-1 text-xl text-emerald-500">•</span>
                {hasTitle ? (
                    <p><strong className="font-semibold text-emerald-900 dark:text-emerald-200">{parts[0].trim()}:</strong> {parts.slice(1).join(':').trim()}</p>
                ) : (
                    <p>{content}</p>
                )}
            </div>
        );
    }
    if (line.startsWith('(Exemple:') || line.startsWith('(Aide:')) {
      return <p key={index} className="pl-4 italic text-slate-500 dark:text-slate-400 my-2 border-l-2 border-slate-300 dark:border-slate-600">{line}</p>;
    }
    if (line.trim() === '') {
        return <div key={index} className="h-2"></div>;
    }

    return <p key={index} className="mb-3 text-slate-700 dark:text-slate-300">{line}</p>;
  };

  return (
    <div className="text-base p-4 sm:p-8 max-h-[60vh] overflow-auto bg-white dark:bg-slate-800 font-sans leading-relaxed custom-scrollbar transition-colors">
      {lines.map(renderLine)}
    </div>
  );
};

export default StyledModelViewer;