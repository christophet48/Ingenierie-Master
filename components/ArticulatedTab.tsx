import React, { Fragment } from 'react';
import TabContentWrapper from './TabContentWrapper';
import ArticulatedCard from './ArticulatedCard';

const articulatedData = [
    {
        qTitle: "Question 1 : Déclencheur",
        qText: "Quel est le constat ?",
        qExample: `"Mes moniteurs perdent un temps fou à remplir leurs rapports à la main."`,
        aTitle: "1. Résumé de la situation",
        aText: "Donne le point de départ :",
        aHighlight: `"L'établissement fait face à des difficultés dans la rédaction des rapports d'activité, qui sont chronophages et peu exploitables."`
    },
    {
        qTitle: "Question 2 : Objectif",
        qText: "Quel changement positif ?",
        qExample: `"Que les rapports soient saisis sur ordinateur, propres, et en deux fois moins de temps."`,
        aTitle: "2. Analyse : Besoin Opérationnel",
        aText: "Définit l'enjeu métier :",
        aHighlight: `"Informatiser la saisie pour améliorer la lisibilité et réduire le temps de 50%."`
    },
    {
        qTitle: "Questions 3 & 4 : Public",
        qText: "Qui et combien ?",
        qExample: `"Les 6 moniteurs d'atelier de l'équipe A."`,
        aTitle: "2. Analyse : Contexte",
        aText: "Définit le périmètre :",
        aHighlight: `"Le projet concerne 6 moniteurs d'atelier."`
    },
    {
        qTitle: "Question 5 : Scène de travail",
        qText: "Que fera-t-il différemment ?",
        qExample: `"Il allume son PC, ouvre un modèle Word, le remplit, l'enregistre et l'envoie par email."`,
        aTitle: "5. Objectifs Pédagogiques (Contexte)",
        aText: "Donne le scénario d'usage :",
        aHighlight: `"...dans le cadre de la rédaction de son rapport hebdomadaire."`
    },
    {
        qTitle: "Question 6 : Indicateurs de succès",
        qText: "À quoi verrez-vous le succès ?",
        qExample: `"Tous les rapports seront numériques et sans retard."`,
        aTitle: "2. Analyse & 5. Objectifs (Critères)",
        aText: "Quantifie la réussite :",
        aHighlight: `"...avec 0 erreur de saisie et dans les délais impartis."`
    },
    {
        qTitle: "Question 8 : Compétences",
        qText: "Quelles compétences ?",
        qExample: `"Savoir utiliser Word et envoyer un mail."`,
        aTitle: "5. Objectifs Pédagogiques (Verbe)",
        aText: "Fournit le verbe d'action :",
        aHighlight: `"Être capable de rédiger et diffuser..."`
    },
     {
        qTitle: "Question 10 : Outils",
        qText: "Quels outils ?",
        qExample: `"PC Windows, Word 2019, Outlook."`,
        aTitle: "5. Objectifs Pédagogiques (Moyens)",
        aText: "Précise les conditions de réalisation :",
        aHighlight: `"...en utilisant le logiciel Word 2019 et la messagerie Outlook."`
    }
];

const ArticulatedTab: React.FC = () => {
  return (
    <TabContentWrapper>
      <div className="space-y-8">
        <div className="pb-6 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-3xl font-extrabold text-emerald-950 dark:text-emerald-100">Vue par l'exemple</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Comprendre la mécanique de traduction : comment une réponse client brute devient une brique de l'ingénierie pédagogique.
          </p>
        </div>

        <div className="space-y-12">
          {articulatedData.map((item, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index !== articulatedData.length - 1 && (
                <div className="absolute left-1/2 top-[100%] h-12 w-0.5 bg-slate-200 dark:bg-slate-700 -translate-x-1/2 z-0 hidden md:block" />
              )}
              
              <div className="grid md:grid-cols-2 gap-4 md:gap-12 items-stretch relative z-10">
                {/* Arrow Icon in middle */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full items-center justify-center text-slate-400 dark:text-slate-300 z-20 shadow-sm transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

                {/* Left: Question (Input) */}
                <ArticulatedCard 
                  variant="question"
                  title={item.qTitle}
                  text={item.qText}
                  example={item.qExample}
                />

                {/* Right: Analysis (Output) */}
                <ArticulatedCard 
                  variant="analysis"
                  title={item.aTitle}
                  text={item.aText}
                  highlight={item.aHighlight}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 text-center">
          <p className="text-emerald-900 dark:text-emerald-200 font-medium">
            C'est cette rigueur de traduction qui garantit la cohérence entre le besoin réel et la réponse de formation.
          </p>
        </div>
      </div>
    </TabContentWrapper>
  );
};

export default ArticulatedTab;