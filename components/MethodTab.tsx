
import React from 'react';
import CheckIcon from './icons/CheckIcon';

// Sous-composant pour les étapes (Timeline)
const StepCard = ({ number, title, badge, badgeColor = "slate", children }: any) => {
  
  const badgeStyles: Record<string, string> = {
      blue: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
      teal: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-300 dark:border-teal-800",
      slate: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600",
      // Définition Emerald avec les codes HEX précis demandés : #047857 (Clair) et #10B981 (Sombre)
      emerald: "bg-[#047857]/10 text-[#047857] border-[#047857]/20 dark:bg-[#10B981]/10 dark:text-[#10B981] dark:border-[#10B981]/30"
  };

  const currentStyle = badgeStyles[badgeColor] || badgeStyles.slate;

  return (
    <div className="flex group relative pb-12 last:pb-0">
        {/* Ligne verticale de timeline : Connecte les numéros entre eux */}
        {/* En mode clair : Gris subtil. En mode sombre : Gris très foncé (pour ne pas éblouir). */}
        <div className="absolute top-0 left-6 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-800 group-last:hidden z-0" aria-hidden="true"></div>
        
        <div className="relative flex items-start space-x-8 w-full z-10">
        {/* Numéro */}
        <div className="relative flex-shrink-0">
            <div className={`h-12 w-12 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-md z-10 relative group-hover:border-teal-500 transition-colors`}>
            <span className={`text-lg font-bold text-slate-700 dark:text-slate-200`}>{number}</span>
            </div>
        </div>
        
        {/* Contenu de la carte - Sobre avec Ombre Colorée au Survol */}
        <div className="flex-1 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-teal-200/50 dark:hover:shadow-teal-900/30 transition-all duration-300 p-6 sm:p-8 hover:border-teal-100 dark:hover:border-teal-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-display">{title}</h4>
            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full w-fit border ${currentStyle}`}>
                {badge}
            </span>
            </div>
            <div className="text-slate-600 dark:text-slate-300 text-sm space-y-4 leading-relaxed font-sans">
            {children}
            </div>
        </div>
        </div>
    </div>
  );
};

interface MethodTabProps {
  onNavigateToQuestionnaire: () => void;
}

const MethodTab: React.FC<MethodTabProps> = ({ onNavigateToQuestionnaire }) => {
  return (
    <div className="space-y-16 animate-fade-in pb-12">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-[#1e293b] dark:bg-[#0f172a] rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-900/10 group border border-slate-700/50">
        {/* Image de fond avec Overlay Sombre pour lisibilité */}
        <div className="absolute inset-0 w-full h-full">
             <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=2532" 
                alt="Réunion Stratégique" 
                className="w-full h-full object-cover opacity-20 dark:opacity-30 group-hover:scale-105 transition-transform duration-1000 saturate-0 group-hover:saturate-50"
            />
            {/* Dégradé sombre indispensable pour le texte blanc */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#1e293b]/90 to-[#1e293b]/40"></div>
        </div>

        <div className="relative z-10 px-8 py-20 md:p-20 max-w-4xl">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                Méthodologie pro
             </div>
             <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight font-display">
              De la demande de formation <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-teal-400">au cahier des charges</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-xl font-medium leading-relaxed mb-12">
              Transformez une demande incomplète en objectifs clairs. Générez un dispositif pédagogique structuré, conforme et prêt à signer.
            </p>
            
            <button
              onClick={onNavigateToQuestionnaire}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 font-display text-lg">Démarrer la collecte</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
        </div>
      </div>

      {/* --- TIMELINE --- */}
      <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 font-display">Le processus en 3 étapes</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                Une approche structurée pour garantir la qualité Qualiopi de vos formations, de la prise de note au document final.
            </p>
          </div>

          <div className="relative">
            <StepCard 
                number="1" 
                title="Collecte de la demande" 
                badge="QUESTIONNAIRE"
                badgeColor="emerald"
            >
                <p>
                    Tout commence par une bonne écoute. Utilisez le questionnaire structuré pour interroger votre client ou les opérationnels. 
                    L'objectif est de dépasser la demande "catalogue" pour toucher le besoin réel.
                </p>
                <ul className="space-y-2 mt-4">
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Identification du déclencheur et du contexte</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Définition de la situation de travail visée</span>
                    </li>
                </ul>
            </StepCard>

            <StepCard 
                number="2" 
                title="Analyse & ingénierie" 
                badge="ATELIER"
                badgeColor="emerald"
            >
                <p>
                    C'est ici que la magie opère. L'IA analyse vos notes pour structurer le projet. 
                    Vous disposez ensuite d'un atelier pour affiner les objectifs, construire le séquençage et vérifier la cohérence pédagogique.
                </p>
                <ul className="space-y-2 mt-4">
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Traduction en objectifs opérationnels (Bloom)</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Construction modulaire du programme</span>
                    </li>
                </ul>
            </StepCard>

            <StepCard 
                number="3" 
                title="Livrable professionnel" 
                badge="CAHIER DES CHARGES"
                badgeColor="emerald"
            >
                <p>
                    Générez instantanément un cahier des charges complet, design et prêt à signer. 
                    Ce document sert de référence contractuelle et de base pour votre ingénierie détaillée ultérieure.
                </p>
                <ul className="space-y-2 mt-4">
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Export PDF professionnel</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-teal-500 shrink-0" />
                        <span>Sections claires : Contexte, Objectifs, Programme, Moyens</span>
                    </li>
                </ul>
            </StepCard>
          </div>
      </div>
    </div>
  );
};

export default MethodTab;
