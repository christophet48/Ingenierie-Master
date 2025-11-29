import React from 'react';

interface ArticulatedCardProps {
  variant: 'question' | 'analysis';
  title: string;
  text: string;
  example?: string;
  highlight?: string;
}

const ArticulatedCard: React.FC<ArticulatedCardProps> = ({ variant, title, text, example, highlight }) => {
  if (variant === 'question') {
    return (
      <div className="rounded-xl p-5 flex flex-col h-full text-white bg-emerald-900 dark:bg-emerald-950 shadow-sm transition-colors">
        <h4 className="text-lg font-bold mb-3 text-emerald-50">{title}</h4>
        <p className="flex-grow opacity-90 text-emerald-100">{text}</p>
        {example && (
          <p className="mt-4 bg-emerald-950/30 dark:bg-black/30 italic p-3 rounded-md text-emerald-200 border border-emerald-800 dark:border-emerald-900">
            {example}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl p-5 flex flex-col h-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
      <h4 className="text-lg font-bold mb-3 text-emerald-950 dark:text-emerald-300">{title}</h4>
      <p className="flex-grow text-slate-600 dark:text-slate-300">{text}</p>
      {highlight && (
        <p className="mt-4 font-semibold whitespace-pre-line">
          <span className="px-2 py-1 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 block">
            {highlight}
          </span>
        </p>
      )}
    </div>
  );
};

export default ArticulatedCard;