
import React from 'react';

interface AnalysisData {
  etablissement: string;
  date: string;
  demandeInitiale: string;
  declencheur: string;
  objectifGeneral: string;
  objectifsOperationnels: string;
  objectifsPedagogiques: string;
  programme: string;
  sceneTravail: string;
  indicateurs: string;
  publicCible: string;
  duree: string;
  outils: string;
  contraintes: string;
  contact?: string;
}

interface ProfessionalDocumentProps {
  data: AnalysisData;
  onSectionClick?: (section: any) => void;
}

interface SectionWrapperProps {
    sectionId: string;
    children?: React.ReactNode;
    title?: string;
    onSectionClick?: (section: any) => void;
}

// Wrapper interactif pour rendre les sections cliquables
const SectionWrapper: React.FC<SectionWrapperProps> = ({ sectionId, children, title, onSectionClick }) => {
    if (!onSectionClick) return <>{children}</>;
    
    return (
        <div 
          onClick={(e) => { e.stopPropagation(); onSectionClick(sectionId); }}
          className="group relative rounded-lg -m-2 p-2 hover:bg-teal-50/50 hover:ring-2 hover:ring-teal-400 cursor-pointer transition-all duration-200"
          title={`Modifier ${title || 'cette section'}`}
        >
            {/* Indicateur visuel au survol */}
            <div className="absolute -right-2 top-0 opacity-0 group-hover:opacity-100 bg-teal-500 text-white text-[10px] px-2 py-0.5 rounded-l shadow-sm transition-opacity pointer-events-none">
                Modifier ✎
            </div>
            {children}
        </div>
    )
}

const ProfessionalDocument: React.FC<ProfessionalDocumentProps> = ({ data, onSectionClick }) => {
  const formatDate = (dateString: string) => {
    try {
      return dateString;
    } catch (e) {
      return dateString;
    }
  };

  // Helper pour transformer les listes textes simples en éléments visuels
  const renderList = (text: string) => {
    if (!text) return <p className="text-slate-400 italic text-sm">Non renseigné</p>;
    
    // Pré-traitement : on s'assure qu'il y a un saut de ligne avant chaque tiret
    const formattedText = text.replace(/([^\n])\s*-\s/g, '$1\n- ');

    return formattedText.split('\n').map((line, i) => {
      const cleanLine = line.trim().replace(/^[-*•]\s*/, '');
      if (!cleanLine) return null;
      return (
        <li key={i} className="flex items-start gap-3 mb-3 text-slate-700 leading-relaxed text-sm group">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 group-hover:bg-teal-600 transition-colors"></span>
          <span className="flex-1">{cleanLine}</span>
        </li>
      );
    });
  };

  // Helper spécifique pour les Objectifs Pédagogiques (Savoirs)
  const renderPedagogicalList = (text: string) => {
    if (!text) return <p className="text-slate-400 italic text-sm">Non renseigné</p>;
    
    const formattedText = text.replace(/([^\n])\s*-\s/g, '$1\n- ');

    return formattedText.split('\n').map((line, i) => {
      const cleanLine = line.trim().replace(/^[-*•]\s*/, '');
      if (!cleanLine) return null;
      return (
        <li key={i} className="flex items-start gap-4 mb-3 p-2 rounded-lg hover:bg-slate-50 transition-colors break-inside-avoid">
          <div className="mt-0.5 bg-teal-50 p-1.5 rounded-md text-teal-600 shrink-0 border border-teal-100">
             {/* Icône Livre/Savoir */}
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
               <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
             </svg>
          </div>
          <span className="text-slate-700 text-sm leading-relaxed flex-1 pt-0.5">{cleanLine}</span>
        </li>
      );
    });
  };

  // Helper AVANCÉ pour les Objectifs Opérationnels avec Icônes Intelligentes
  const renderObjectivesList = (text: string) => {
    if (!text) return <p className="text-slate-400 italic text-sm">Non renseigné</p>;

    const formattedText = text.replace(/([^\n])\s*-\s/g, '$1\n- ');

    const getIconForVerb = (line: string) => {
      const lower = line.toLowerCase();
      // On utilise une palette plus sobre (Slate/Teal/Blue)
      if (lower.includes('analy') || lower.includes('repér') || lower.includes('identif') || lower.includes('diagnost')) 
        return (
          <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        );
      if (lower.includes('appli') || lower.includes('utilis') || lower.includes('mettr') || lower.includes('réalis')) 
        return (
           <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
           </svg>
        );
      
      // Défaut
      return (
         <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
         </svg>
      ); 
    }

    return formattedText.split('\n').map((line, i) => {
      const cleanLine = line.trim().replace(/^[-*•]\s*/, '');
      if (!cleanLine) return null;
      
      const firstWord = cleanLine.split(' ')[0];
      const rest = cleanLine.substring(firstWord.length);

      return (
        <li key={i} className="flex items-start gap-4 mb-3 bg-slate-50 p-3 rounded-lg border border-slate-100 break-inside-avoid hover:bg-slate-100 transition-colors">
          <div className="mt-0.5 bg-white p-2 rounded-full border border-slate-100 shadow-sm shrink-0 flex items-center justify-center w-10 h-10">
            {getIconForVerb(cleanLine)}
          </div>
          <span className="text-slate-700 text-sm leading-relaxed pt-1 flex-1">
             <strong className="font-bold text-slate-900">{firstWord}</strong>{rest}
          </span>
        </li>
      );
    });
  };

  // Helper pour le programme
  const renderProgramme = (text: string) => {
    if (!text) return <p className="text-slate-400 italic text-sm">Architecture pédagogique à définir</p>;

    const formattedText = text.replace(/([^\n])\s*-\s/g, '$1\n- ');

    return formattedText.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-2"></div>;

      // Détection plus souple des modules pour séparer le label du titre
      const moduleMatch = trimmed.match(/^(Module\s+\d+|Séquence\s+\d+|Jour\s+\d+)\s*[:.-]?\s*(.*)$/i);

      if (moduleMatch) {
        const label = moduleMatch[1];
        const title = moduleMatch[2];

        return (
          <div key={i} className="mt-8 mb-4 break-after-avoid bg-gradient-to-r from-teal-50 to-transparent p-3 rounded-l-lg border-l-4 border-teal-600 shadow-sm">
             <div className="pl-1">
                <span className="block text-teal-700 font-extrabold text-xs uppercase tracking-widest mb-1">{label}</span>
                {title && <span className="block text-slate-900 font-bold text-sm leading-snug">{title}</span>}
             </div>
          </div>
        );
      }

      const isSubHeader = /^(Matin|Après-midi|Aprés-midi|Soirée)/i.test(trimmed);
      if (isSubHeader) {
          return <h6 key={i} className="font-semibold text-teal-600 text-xs uppercase mt-4 mb-2 ml-4 border-b border-teal-100 w-fit pb-0.5 tracking-wide">{trimmed}</h6>
      }

      if (trimmed.startsWith('-') || trimmed.startsWith('*') || trimmed.startsWith('•')) {
         return (
            <div key={i} className="flex items-start gap-3 mb-2 pl-5 text-sm text-slate-700 leading-relaxed group/item hover:bg-slate-50 rounded-r py-0.5 transition-colors">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 group-hover/item:bg-teal-600 transition-colors"></span>
                <span className="text-slate-600 group-hover/item:text-slate-900 transition-colors flex-1">{trimmed.replace(/^[-*•]\s*/, '')}</span>
            </div>
         );
      }

      return <p key={i} className="text-sm text-slate-500 mb-2 pl-5 italic leading-relaxed">{trimmed}</p>;
    });
  };

  return (
    <div className="bg-white w-full max-w-[21cm] mx-auto min-h-[29.7cm] h-auto shadow-2xl p-[2cm] text-slate-800 font-sans relative overflow-hidden">
      
      {/* Texture Papier subtile (Bruit SVG) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0 mix-blend-multiply">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
      </div>

      {/* En-tête du document - Sobre & Corporate */}
      <header className="border-b-2 border-slate-800 pb-6 mb-8 flex justify-between items-end relative z-10">
        <div>
            <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest">Cahier des charges</h1>
            </div>
            <p className="text-slate-500 font-medium text-xs mt-1 uppercase tracking-wide pl-11">Ingénierie de formation</p>
        </div>
        <div className="text-right">
            <div className="text-xl font-bold text-slate-200">2025</div>
        </div>
      </header>

      {/* Titre du projet */}
      <div className="mb-10 relative z-10">
        <SectionWrapper sectionId="etablissement" title="Etablissement" onSectionClick={onSectionClick}>
            <h2 className="text-3xl font-bold text-teal-800 mb-2">
                {data.etablissement || "Nom de l'établissement"}
            </h2>
        </SectionWrapper>
        <div className="text-sm font-semibold text-slate-500 mb-1">
             Contact : <span className="text-slate-800">{data.contact || "..."}</span>
        </div>
        <SectionWrapper sectionId="demandeInitiale" title="Demande Initiale" onSectionClick={onSectionClick}>
            <p className="text-slate-600 font-medium text-lg border-l-2 border-slate-200 pl-4 py-1">
                {data.demandeInitiale || "Projet de formation"}
            </p>
        </SectionWrapper>
        <div className="flex items-center gap-4 mt-4 text-xs text-slate-400 font-bold uppercase tracking-wider">
             <span className="flex items-center gap-1">
                DATE: {formatDate(data.date)}
             </span>
             <SectionWrapper sectionId="contraintes" title="Durée" onSectionClick={onSectionClick}>
                {data.duree && (
                    <span className="flex items-center gap-1 text-white bg-slate-800 px-2 py-0.5 rounded">
                        DURÉE: {data.duree}
                    </span>
                )}
             </SectionWrapper>
        </div>
      </div>

      {/* 1. Contexte */}
      <section className="mb-10 relative z-10">
        <SectionWrapper sectionId="declencheur" title="Contexte" onSectionClick={onSectionClick}>
            <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <span className="text-teal-600 text-lg">✦</span> Contexte & enjeux
            </h3>
            <div className="grid grid-cols-1 gap-4 text-sm leading-relaxed">
                <p className="text-slate-600 text-justify whitespace-pre-wrap">
                    <strong className="text-slate-900 block mb-1">Le constat :</strong>
                    {data.declencheur || "..."}
                </p>
            </div>
        </SectionWrapper>
        <div className="mt-4">
            <SectionWrapper sectionId="objectifGeneral" title="Objectif Stratégique" onSectionClick={onSectionClick}>
                <div className="bg-slate-50 p-4 rounded-r-lg border-l-4 border-teal-600">
                    <strong className="text-slate-900 block mb-1">Objectif stratégique :</strong>
                    <span className="text-slate-700 italic">{data.objectifGeneral || "..."}</span>
                </div>
            </SectionWrapper>
        </div>
      </section>

      {/* 2. Public */}
      <section className="mb-10 relative z-10">
        <SectionWrapper sectionId="publicCible" title="Public Cible" onSectionClick={onSectionClick}>
            <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <span className="text-teal-600 text-lg">✦</span> Public cible
            </h3>
            <div className="bg-white p-0 text-sm text-slate-700">
                {data.publicCible || "..."}
            </div>
        </SectionWrapper>
      </section>

      {/* 3. Compétences */}
      <section className="mb-10 relative z-10">
        <SectionWrapper sectionId="objectifsOperationnels" title="Objectifs Opérationnels" onSectionClick={onSectionClick}>
            <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <span className="text-teal-600 text-lg">✦</span> Objectifs opérationnels (savoir-faire)
            </h3>
            <p className="text-xs text-slate-400 mb-3 uppercase tracking-wide font-semibold">À l'issue de la formation, le stagiaire sera capable de :</p>
            <ul className="grid gap-1">
                {renderObjectivesList(data.objectifsOperationnels)}
            </ul>
        </SectionWrapper>
      </section>

      {/* 4. Savoirs */}
      <section className="mb-10 relative z-10">
        <SectionWrapper sectionId="objectifsPedagogiques" title="Objectifs Pédagogiques" onSectionClick={onSectionClick}>
            <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <span className="text-teal-600 text-lg">✦</span> Objectifs pédagogiques (savoirs associés)
            </h3>
            <ul className="grid gap-1 pl-2 columns-1">
                {renderList(data.objectifsPedagogiques)}
            </ul>
        </SectionWrapper>
      </section>

      {/* 5. Architecture */}
      <section className="mb-10 relative z-10 break-inside-avoid">
        <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-6 border-b border-slate-200 pb-2">
            <span className="text-teal-600 text-lg">✦</span> Architecture pédagogique & déroulé
        </h3>
        
        <div className="grid grid-cols-2 gap-6 mb-8">
             <SectionWrapper sectionId="sceneTravail" title="Situation de travail" onSectionClick={onSectionClick}>
                <div className="bg-slate-50 p-4 rounded border border-slate-100 h-full">
                    <h4 className="font-bold text-slate-800 text-xs uppercase mb-2">Situation de travail</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                        {data.sceneTravail || "..."}
                    </p>
                </div>
             </SectionWrapper>
             <SectionWrapper sectionId="indicateurs" title="KPI" onSectionClick={onSectionClick}>
                <div className="bg-slate-50 p-4 rounded border border-slate-100 h-full">
                    <h4 className="font-bold text-slate-800 text-xs uppercase mb-2">Évaluation & KPI</h4>
                    <div className="text-xs text-slate-600 leading-relaxed">
                    <ul className="list-disc list-inside space-y-1">
                        {renderList(data.indicateurs)}
                    </ul>
                    </div>
                </div>
             </SectionWrapper>
        </div>

        <SectionWrapper sectionId="programme" title="Programme" onSectionClick={onSectionClick}>
            <div className="mt-4">
                {renderProgramme(data.programme)}
            </div>
        </SectionWrapper>
      </section>

      {/* 6. Moyens & Contraintes */}
      <section className="mb-10 relative z-10">
        <SectionWrapper sectionId="outils" title="Moyens & Contraintes" onSectionClick={onSectionClick}>
             <h3 className="flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <span className="text-teal-600 text-lg">✦</span> Moyens & contraintes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-slate-50 p-4 rounded border border-slate-100">
                    <strong className="block text-slate-800 text-xs uppercase mb-2">Outils & Moyens</strong>
                    <p className="text-sm text-slate-600 leading-relaxed">{data.outils || "..."}</p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded border border-slate-100">
                    <strong className="block text-slate-800 text-xs uppercase mb-2">Contraintes</strong>
                    <p className="text-sm text-slate-600 leading-relaxed">{data.contraintes || "..."}</p>
                 </div>
            </div>
        </SectionWrapper>
      </section>

      {/* Footer */}
      <div className="mt-auto pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-300">
        <span>Généré par Ingénierie Master</span>
        <span>Conforme Qualiopi</span>
      </div>
    </div>
  );
};

export default ProfessionalDocument;
