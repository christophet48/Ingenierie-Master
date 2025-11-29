
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import ToolSection from './ToolSection';
import ProfessionalDocument from './ProfessionalDocument';
import EyeIcon from './icons/EyeIcon';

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
  competences?: string; 
  contact?: string;
}

interface AnalysisGeneratorProps {
  initialData?: Partial<AnalysisData>;
}

type DetailLevel = 'summary' | 'standard' | 'detailed';

const AnalysisGenerator: React.FC<AnalysisGeneratorProps> = ({ initialData }) => {
  const [data, setData] = useState<AnalysisData>({
    etablissement: '',
    date: new Date().toLocaleDateString('fr-FR'),
    demandeInitiale: '',
    declencheur: '',
    objectifGeneral: '',
    objectifsOperationnels: '',
    objectifsPedagogiques: '',
    programme: '',
    sceneTravail: '',
    indicateurs: '',
    publicCible: '',
    duree: '',
    outils: '',
    contraintes: '',
    contact: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isGeneratingProgram, setIsGeneratingProgram] = useState(false);
  const [detailLevel, setDetailLevel] = useState<DetailLevel>('standard');
  const [isFullScreen, setIsFullScreen] = useState(false);
  
  const [showRevisionInput, setShowRevisionInput] = useState(false);
  const [revisionFeedback, setRevisionFeedback] = useState("");

  const [isRefiningObjectives, setIsRefiningObjectives] = useState(false);
  const [showObjectivesRevisionInput, setShowObjectivesRevisionInput] = useState(false);
  const [objectivesRevisionFeedback, setObjectivesRevisionFeedback] = useState("");

  const [isGeneratingPedagogical, setIsGeneratingPedagogical] = useState(false);

  // Refs pour le scroll automatique (Click-to-Edit)
  const refs = {
    etablissement: useRef<HTMLInputElement>(null),
    contact: useRef<HTMLInputElement>(null),
    declencheur: useRef<HTMLTextAreaElement>(null),
    objectifGeneral: useRef<HTMLTextAreaElement>(null),
    publicCible: useRef<HTMLTextAreaElement>(null),
    objectifsOperationnels: useRef<HTMLTextAreaElement>(null),
    objectifsPedagogiques: useRef<HTMLTextAreaElement>(null),
    programme: useRef<HTMLTextAreaElement>(null),
    sceneTravail: useRef<HTMLTextAreaElement>(null),
    indicateurs: useRef<HTMLTextAreaElement>(null),
    outils: useRef<HTMLTextAreaElement>(null),
    contraintes: useRef<HTMLTextAreaElement>(null)
  };

  const feedbackOptions = [
    "Trop théorique",
    "Manque d'exercices pratiques",
    "Trop dense / Trop long",
    "Pas assez détaillé",
    "Niveau trop élevé",
    "Durée non respectée",
    "Reformuler les titres"
  ];

  const requiredFields = ['etablissement', 'declencheur', 'objectifGeneral', 'objectifsOperationnels', 'publicCible', 'duree'];

  const formatBulletPoints = (text: string) => {
    if (!text) return "";
    return text.replace(/([^\n])\s*-\s/g, '$1\n- ');
  };
  
  const cleanMarkdown = (text: string) => {
      if (!text) return "";
      // Retire les **, __, ##, etc.
      return text.replace(/(\*\*|__)/g, '').replace(/^#+\s/gm, '');
  };

  useEffect(() => {
    if (initialData) {
      // Merge intelligent pour éviter les champs vides si l'IA utilise des synonymes
      setData(prev => ({
        ...prev,
        etablissement: initialData.etablissement || prev.etablissement,
        contact: initialData.contact || prev.contact,
        demandeInitiale: cleanMarkdown(initialData.demandeInitiale || prev.demandeInitiale),
        declencheur: cleanMarkdown(initialData.declencheur || prev.declencheur),
        objectifGeneral: cleanMarkdown(initialData.objectifGeneral || prev.objectifGeneral),
        objectifsOperationnels: cleanMarkdown(formatBulletPoints(initialData.objectifsOperationnels || initialData.competences || '')),
        objectifsPedagogiques: cleanMarkdown(formatBulletPoints(initialData.objectifsPedagogiques || '')),
        programme: cleanMarkdown(formatBulletPoints(initialData.programme || '')),
        sceneTravail: cleanMarkdown(initialData.sceneTravail || prev.sceneTravail),
        indicateurs: cleanMarkdown(formatBulletPoints(initialData.indicateurs || '')),
        publicCible: cleanMarkdown(initialData.publicCible || prev.publicCible),
        duree: cleanMarkdown(initialData.duree || prev.duree),
        outils: cleanMarkdown(initialData.outils || prev.outils),
        contraintes: cleanMarkdown(initialData.contraintes || prev.contraintes)
      }));
    }
  }, [initialData]);

  const validate = (name: string, value: string) => {
    if (requiredFields.includes(name) && !value.trim()) {
      return "Ce champ est essentiel.";
    }
    if (name === 'duree') {
        const lowerValue = value.toLowerCase();
        const hasNumber = /\d/.test(lowerValue) || /(un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze)/.test(lowerValue);
        const hasUnit = /(h|heure|j|jour|demi|semaine|min|mois)/.test(lowerValue);
        
        if (!hasNumber || !hasUnit) {
            return "Format invalide. Précisez l'unité (ex: '2 jours', '14h').";
        }
    }
    return "";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    if (touched[name] || errors[name]) {
        const error = validate(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const addFeedbackOption = (option: string) => {
    setRevisionFeedback(prev => {
        const trimmed = prev.trim();
        if (trimmed.includes(option)) return prev;
        return trimmed ? `${trimmed}. ${option}` : option;
    });
  };

  // Click-to-Edit Logic
  const handleSectionClick = (sectionName: keyof typeof refs) => {
      const ref = refs[sectionName];
      if (ref && ref.current) {
          // Fermer le mode plein écran si ouvert
          if (isFullScreen) setIsFullScreen(false);
          
          // Scroll doux vers l'élément
          ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Focus et Highlight temporaire
          ref.current.focus();
          ref.current.classList.add('ring-4', 'ring-teal-200');
          setTimeout(() => ref.current?.classList.remove('ring-4', 'ring-teal-200'), 1000);
      }
  };

  const handleDetailLevelChange = (level: DetailLevel) => {
    setDetailLevel(level);
    if (data.objectifsOperationnels && !isGeneratingProgram) {
        setTimeout(() => handleGenerateProgram(level), 100);
    }
  };

  const handleGenerateProgram = async (specificLevel?: DetailLevel) => {
    const levelToUse = specificLevel || detailLevel;

    if (!data.objectifsOperationnels) {
        alert("Veuillez d'abord remplir les Objectifs Opérationnels.");
        return;
    }
    setIsGeneratingProgram(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        let granularityInstruction = "";
        switch (levelToUse) {
            case 'summary': granularityInstruction = "Format : MODULES SYNTHÉTIQUES (Juste les titres)."; break;
            case 'detailed': granularityInstruction = "Format : MODULES DÉTAILLÉS. Titre, Objectif spécifique, 3 à 5 points de contenu, Méthode pédagogique."; break;
            case 'standard': default: granularityInstruction = "Format : MODULES STANDARD. Titre + 2-3 points clés."; break;
        }

        const prompt = `
            RÔLE : Ingénieur pédagogique expert.
            CONTEXTE : Public ${data.publicCible}. Problème: ${data.declencheur}. Objectifs: ${data.objectifsOperationnels}. DURÉE: ${data.duree}.
            TÂCHE : Construire une liste d'OBJECTIFS PÉDAGOGIQUES séquencés (Modules).
            FORMAT OBLIGATOIRE : LISTE À PUCES avec tirets (-). Chaque item doit être sur une nouvelle ligne. NE PAS utiliser de Markdown (pas de gras **).
            CONSIGNES : ${granularityInstruction}. Ne donne pas d'horaires, mais des modules logiques (Module 1, Module 2...).
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt,
        });
        
        if (response.text) {
            setData(prev => ({ 
                ...prev, 
                programme: cleanMarkdown(formatBulletPoints(response.text || '')),
            }));
            setShowRevisionInput(false);
        }
    } catch (error) {
        console.error("Erreur génération programme:", error);
    } finally {
        setIsGeneratingProgram(false);
    }
  };

  const handleReviseProgram = async () => {
    if (!revisionFeedback.trim()) return;
    setIsGeneratingProgram(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `
            RÔLE : Ingénieur pédagogique. TÂCHE : Réécrire le PROGRAMME (Modules) selon feedback: "${revisionFeedback}".
            PROGRAMME ACTUEL: ${data.programme}.
            FORMAT : Liste à puces avec tirets (-). Sauts de ligne obligatoires. PAS DE MARKDOWN.
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt,
        });
        if (response.text) {
            setData(prev => ({ ...prev, programme: cleanMarkdown(formatBulletPoints(response.text || '')) }));
            setRevisionFeedback(""); 
            setShowRevisionInput(false); 
        }
    } catch (error) {
        console.error("Erreur révision:", error);
    } finally {
        setIsGeneratingProgram(false);
    }
  };

  const handleRefineObjectives = async () => {
    setIsRefiningObjectives(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `RÔLE : Expert pédagogique. TÂCHE : Réécrire en verbes d'action BLOOM sous forme de LISTE À PUCES (-) : "${data.objectifsOperationnels}". Feedback: "${objectivesRevisionFeedback}". Chaque objectif sur une nouvelle ligne. PAS DE MARKDOWN.`;
        const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: prompt });
        if (response.text) {
            setData(prev => ({ ...prev, objectifsOperationnels: cleanMarkdown(formatBulletPoints(response.text || '')) }));
            setObjectivesRevisionFeedback("");
            setShowObjectivesRevisionInput(false);
        }
    } catch (error) {
        console.error("Erreur objectifs:", error);
    } finally {
        setIsRefiningObjectives(false);
    }
  };

  const handleGeneratePedagogicalObjectives = async () => {
    if (!data.objectifsOperationnels) { alert("Définissez les objectifs opérationnels."); return; }
    setIsGeneratingPedagogical(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `RÔLE : Expert. TÂCHE : Déduire les SAVOIRS (Théoriques/Méthodo) nécessaires pour ces compétences: "${data.objectifsOperationnels}". FORMAT : Liste à puces avec tirets (-). Chaque savoir sur une nouvelle ligne. PAS DE MARKDOWN.`;
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt,
            config: { thinkingConfig: { thinkingBudget: 32768 } }
        });
        if (response.text) {
            setData(prev => ({ ...prev, objectifsPedagogiques: cleanMarkdown(formatBulletPoints(response.text || '')) }));
        }
    } catch (error) {
        console.error("Erreur savoirs:", error);
    } finally {
        setIsGeneratingPedagogical(false);
    }
  };

  const getInputClassName = (name: string) => {
    const base = "w-full rounded-xl shadow-sm text-sm p-4 border-0 ring-1 transition-all duration-300 outline-none leading-relaxed dark:bg-slate-800/60 dark:text-white";
    const hasError = touched[name] && errors[name];
    const isValid = touched[name] && !errors[name] && (data[name as keyof AnalysisData] || '').length > 0;

    if (hasError) {
        return `${base} ring-red-200 bg-red-50 text-red-900 focus:ring-2 focus:ring-red-400 focus:bg-white`;
    }
    if (isValid) {
        return `${base} ring-teal-100 bg-white text-slate-800 focus:ring-2 focus:ring-teal-500 focus:shadow-md`;
    }
    return `${base} ring-slate-200 bg-white text-slate-700 focus:ring-2 focus:ring-teal-500 focus:bg-white focus:shadow-md focus:text-slate-900 placeholder:text-slate-400`;
  };

  const ErrorMessage = ({ name }: { name: string }) => {
    if (touched[name] && errors[name]) {
      return <p className="text-xs text-red-500 mt-1.5 font-medium flex items-center gap-1 ml-1">
        <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span> {errors[name]}
      </p>;
    }
    return null;
  };

  const generateTextContent = () => {
      return `
[Titre du document] : Cahier des charges - ${data.etablissement}
Date : ${data.date}
Client : ${data.etablissement}
Contact : ${data.contact}

---
SECTION 1 : CONTEXTE & ENJEUX
Établissement : ${data.etablissement}
Demande Initiale : ${data.demandeInitiale}
Déclencheur :
${data.declencheur}

Objectif Stratégique :
${data.objectifGeneral}

---
SECTION 2 : PUBLIC & PRÉREQUIS
${data.publicCible}

---
SECTION 3 : OBJECTIFS OPÉRATIONNELS (Savoir-Faire)
(À l'issue de la formation, le stagiaire sera capable de :)
${formatBulletPoints(data.objectifsOperationnels)}

---
SECTION 4 : OBJECTIFS PÉDAGOGIQUES (Savoirs Associés)
(Acquisitions théoriques et méthodologiques)
${formatBulletPoints(data.objectifsPedagogiques)}

---
SECTION 5 : ARCHITECTURE PÉDAGOGIQUE & DÉROULÉ
Durée : ${data.duree}

Programme Prévisionnel :
${formatBulletPoints(data.programme)}

Situation de Travail visée :
${data.sceneTravail}

Évaluation & Indicateurs de Succès :
${formatBulletPoints(data.indicateurs)}

---
SECTION 6 : MOYENS & CONTRAINTES
Outils : ${data.outils}
Contraintes : ${data.contraintes}
      `.trim();
  };

  return (
    <div className="flex flex-col xl:flex-row gap-8 min-h-full items-start">
      
      {/* --- COLONNE GAUCHE : ATELIER --- */}
      <div className="flex-1 space-y-8 pb-24 w-full">
        
        {/* BLOC 1 : Cadrage */}
        <div className="bg-white/90 dark:bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-sm font-bold text-teal-700 dark:text-teal-400">1</span>
            Cadrage du projet
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Établissement <span className="text-red-400">*</span></label>
              <input ref={refs.etablissement} type="text" name="etablissement" value={data.etablissement} onChange={handleChange} onBlur={handleBlur} className={getInputClassName('etablissement')} placeholder="Nom du client..." />
              <ErrorMessage name="etablissement" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Contact projet</label>
              <input ref={refs.contact} type="text" name="contact" value={data.contact} onChange={handleChange} onBlur={handleBlur} className={getInputClassName('contact')} placeholder="Nom du responsable..." />
            </div>
            <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Durée <span className="text-red-400">*</span></label>
                <input ref={refs.contraintes} type="text" name="duree" value={data.duree} onChange={handleChange} onBlur={handleBlur} className={getInputClassName('duree')} placeholder="Ex: 2 jours (14h)" />
                <ErrorMessage name="duree" />
            </div>
          </div>

          <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Public & prérequis <span className="text-red-400">*</span></label>
              <textarea ref={refs.publicCible} name="publicCible" value={data.publicCible} onChange={handleChange} onBlur={handleBlur} rows={2} className={getInputClassName('publicCible')} placeholder="Qui sont les apprenants ? Prérequis ?" />
              <ErrorMessage name="publicCible" />
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Déclencheur & contexte</label>
            <textarea ref={refs.declencheur} name="declencheur" value={data.declencheur} onChange={handleChange} onBlur={handleBlur} rows={3} className={getInputClassName('declencheur')} placeholder="Pourquoi cette formation maintenant ?" />
            <ErrorMessage name="declencheur" />
          </div>

           <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Objectif général (stratégique)</label>
            <textarea ref={refs.objectifGeneral} name="objectifGeneral" value={data.objectifGeneral} onChange={handleChange} onBlur={handleBlur} rows={2} className={getInputClassName('objectifGeneral')} placeholder="Finalité du projet pour l'établissement..." />
            <ErrorMessage name="objectifGeneral" />
          </div>
        </div>

        {/* BLOC 2 : Objectifs */}
        <div className="bg-white/90 dark:bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800">
             <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-sm font-bold text-teal-700 dark:text-teal-400">2</span>
                Objectifs & compétences
             </h3>
             
             {/* Objectifs Operationnels */}
             <div className="mb-8 relative group">
                <div className="flex justify-between items-end mb-2">
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Objectifs opérationnels <span className="text-teal-600 text-[10px]">(Verbes d'action)</span></label>
                    <button onClick={() => setShowObjectivesRevisionInput(!showObjectivesRevisionInput)} className="text-[10px] font-bold text-teal-700 hover:text-teal-800 bg-teal-50 px-3 py-1.5 rounded-full transition-colors border border-teal-100 shadow-sm hover:shadow">
                        {isRefiningObjectives ? (
                            <div className="flex items-center gap-1">
                                <span className="animate-spin text-teal-600">↻</span> <span>IA en réflexion...</span>
                            </div>
                        ) : (
                            <span>✨ Améliorer avec IA</span>
                        )}
                    </button>
                </div>
                
                {showObjectivesRevisionInput && (
                    <div className="mb-3 p-3 bg-teal-50/50 rounded-2xl border border-teal-100 animate-fade-in">
                        <input 
                            type="text" 
                            value={objectivesRevisionFeedback}
                            onChange={(e) => setObjectivesRevisionFeedback(e.target.value)}
                            placeholder="Ex: Reformule avec des verbes Bloom plus précis..."
                            className="w-full text-sm p-3 rounded-xl border border-teal-200 mb-2 focus:ring-2 focus:ring-teal-400 outline-none"
                        />
                         <div className="flex justify-end gap-2">
                            <button onClick={() => setShowObjectivesRevisionInput(false)} className="text-xs text-slate-500 hover:text-slate-700 px-3 py-1.5">Annuler</button>
                            <button onClick={handleRefineObjectives} disabled={isRefiningObjectives} className="text-xs bg-teal-600 text-white px-4 py-1.5 rounded-lg font-bold hover:bg-teal-700 transition-colors">
                                {isRefiningObjectives ? 'Réflexion...' : 'Appliquer'}
                            </button>
                        </div>
                    </div>
                )}

                <textarea ref={refs.objectifsOperationnels} name="objectifsOperationnels" value={data.objectifsOperationnels} onChange={handleChange} onBlur={handleBlur} rows={6} className={getInputClassName('objectifsOperationnels')} placeholder="- Être capable de..." />
                <ErrorMessage name="objectifsOperationnels" />
             </div>

             {/* Objectifs Pedagogiques */}
             <div className="mb-6">
                <div className="flex justify-between items-end mb-2">
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Savoirs associés (pédagogiques)</label>
                     <button onClick={handleGeneratePedagogicalObjectives} disabled={isGeneratingPedagogical} className="text-[10px] font-bold text-teal-700 hover:text-teal-800 bg-teal-50 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 border border-teal-100 shadow-sm hover:shadow">
                        {isGeneratingPedagogical ? (
                            <div className="flex items-center gap-1">
                                <span className="animate-spin text-teal-600">↻</span> <span>IA en réflexion...</span>
                            </div>
                        ) : (
                            <span>⚡ Déduire les savoirs</span>
                        )}
                    </button>
                </div>
                <textarea ref={refs.objectifsPedagogiques} name="objectifsPedagogiques" value={data.objectifsPedagogiques} onChange={handleChange} onBlur={handleBlur} rows={5} className={getInputClassName('objectifsPedagogiques')} placeholder="- Connaitre la règle X..." />
             </div>
        </div>

         {/* BLOC 3 : Programme */}
         <div className="bg-white/90 dark:bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800">
             <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-sm font-bold text-emerald-700 dark:text-emerald-400">3</span>
                    Architecture pédagogique & déroulé
                </h3>
                
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl">
                    {(['summary', 'standard', 'detailed'] as DetailLevel[]).map((level) => (
                        <button 
                            key={level}
                            onClick={() => handleDetailLevelChange(level)}
                            className={`px-3 py-1 text-[10px] font-bold uppercase rounded-lg transition-all ${detailLevel === level ? 'bg-white dark:bg-slate-600 shadow-sm text-emerald-700 dark:text-emerald-300' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            {level === 'summary' ? 'Synthèse' : level === 'detailed' ? 'Détaillé' : 'Standard'}
                        </button>
                    ))}
                </div>
             </div>
             
             <div className="mb-4">
                 {!data.programme && (
                    <div className="p-8 bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-700 rounded-2xl flex flex-col items-center justify-center text-center mb-4">
                        <p className="text-teal-950 dark:text-teal-50 text-base mb-4 font-semibold">Le programme est vide. L'IA peut le construire à partir de vos objectifs.</p>
                        <button 
                            onClick={() => handleGenerateProgram()}
                            disabled={isGeneratingProgram}
                            className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-100/50 transition-all hover:-translate-y-0.5 flex items-center gap-2"
                        >
                             {isGeneratingProgram ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Construction...
                                </>
                             ) : '✨ Générer le programme'}
                        </button>
                    </div>
                 )}
                 
                 {data.programme && (
                     <div className="mb-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        <span className="text-[10px] font-bold text-emerald-400 self-center uppercase mr-2 shrink-0">Ajuster le programme :</span>
                        {feedbackOptions.map(opt => (
                            <button key={opt} onClick={() => addFeedbackOption(opt)} className="whitespace-nowrap px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                {opt}
                            </button>
                        ))}
                     </div>
                 )}

                 <div className="relative">
                    <textarea 
                        ref={refs.programme}
                        name="programme" 
                        value={data.programme} 
                        onChange={handleChange} 
                        onBlur={handleBlur} 
                        rows={12} 
                        className={`${getInputClassName('programme')} font-mono text-xs`} 
                        placeholder="Module 1 : ..." 
                    />
                     
                    {data.programme && (
                        <div className="absolute bottom-4 right-4">
                            <button 
                                onClick={() => setShowRevisionInput(!showRevisionInput)}
                                className="w-10 h-10 bg-teal-600 text-white rounded-full shadow-lg shadow-teal-200/50 flex items-center justify-center hover:scale-110 transition-transform hover:bg-teal-500"
                                title="Réviser avec IA"
                            >
                                {isGeneratingProgram ? <span className="animate-spin text-xs">↻</span> : <span className="text-lg">✨</span>}
                            </button>
                        </div>
                    )}
                 </div>
                 
                 {showRevisionInput && (
                     <div className="mt-4 p-4 bg-teal-50 rounded-2xl border border-teal-100 animate-fade-in">
                        <label className="text-xs font-bold text-teal-800 mb-2 block">Instruction de révision :</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={revisionFeedback}
                                onChange={(e) => setRevisionFeedback(e.target.value)}
                                className="flex-1 rounded-xl border-teal-200 text-sm px-4 focus:ring-2 focus:ring-teal-400 outline-none"
                                placeholder="Ex: Ajoute plus d'exercices pratiques..."
                            />
                            <button 
                                onClick={handleReviseProgram}
                                disabled={isGeneratingProgram}
                                className="bg-teal-600 hover:bg-teal-700 text-white px-6 rounded-xl text-sm font-bold transition-colors"
                            >
                                {isGeneratingProgram ? '...' : 'Go'}
                            </button>
                        </div>
                     </div>
                 )}
             </div>
         </div>
         
         {/* BLOC 4 : Modalités */}
         <div className="bg-white/90 dark:bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-600 dark:text-slate-400">4</span>
                Modalités & évaluation
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Situation de travail</label>
                    <textarea ref={refs.sceneTravail} name="sceneTravail" value={data.sceneTravail} onChange={handleChange} onBlur={handleBlur} rows={3} className={getInputClassName('sceneTravail')} placeholder="Contexte d'application..." />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Indicateurs de réussite</label>
                    <textarea ref={refs.indicateurs} name="indicateurs" value={data.indicateurs} onChange={handleChange} onBlur={handleBlur} rows={3} className={getInputClassName('indicateurs')} placeholder="Comment évaluer ?" />
                </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Outils & moyens</label>
                    <textarea ref={refs.outils} name="outils" value={data.outils} onChange={handleChange} onBlur={handleBlur} rows={2} className={getInputClassName('outils')} placeholder="Vidéoprojecteur, PC..." />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">Contraintes</label>
                    <textarea ref={refs.contraintes} name="contraintes" value={data.contraintes} onChange={handleChange} onBlur={handleBlur} rows={2} className={getInputClassName('contraintes')} placeholder="Salle, Horaires..." />
                </div>
            </div>
         </div>

      </div>

      {/* --- COLONNE DROITE : PRÉVISUALISATION --- */}
      <div className="xl:w-[500px] 2xl:w-[600px] xl:sticky xl:top-24 h-fit space-y-6">
        
        {/* Actions Rapides */}
        <div className="bg-white/90 dark:bg-slate-800/90 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-between backdrop-blur-sm sticky top-24 z-20">
            <h4 className="font-bold text-slate-800 dark:text-slate-100 pl-2">Aperçu document</h4>
            <div className="flex items-center gap-2">
                 <button
                    onClick={() => setIsFullScreen(true)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-full text-xs font-bold transition-colors border border-teal-200 shadow-sm"
                 >
                    <EyeIcon className="w-4 h-4" /> <span>Plein écran</span>
                 </button>
                 <div className="scale-90 origin-right">
                    <ToolSection 
                        content={generateTextContent()} 
                        filename={`Cahier_Charges_${data.etablissement.replace(/\s+/g, '_')}.txt`}
                        pdfFilename={`Cahier_Charges_${data.etablissement.replace(/\s+/g, '_')}.pdf`}
                        hideViewer={true}
                        disableResponseLines={true}
                    />
                </div>
            </div>
        </div>

        {/* Info Cliquable */}
        <div className="text-center text-xs text-slate-400 bg-slate-100 dark:bg-slate-900/50 py-2 rounded-lg border border-slate-200 dark:border-slate-800">
           💡 Astuce : Cliquez sur une section du document pour la modifier à gauche.
        </div>

        {/* Aperçu A4 - Effet Bureau Premium */}
        <div className="relative rounded-xl bg-slate-200 dark:bg-slate-900/50 p-8 flex justify-center shadow-inner border border-black/5 dark:border-white/5 overflow-hidden">
             {/* Échelle augmentée à 0.8 pour une meilleure lisibilité sur desktop */}
             <div className="rounded-sm shadow-2xl shadow-slate-400/50 dark:shadow-black/80 ring-1 ring-slate-900/5 mx-auto bg-white origin-top transform scale-[0.4] sm:scale-[0.6] xl:scale-[0.8] 2xl:scale-[0.9] h-auto min-h-[29.7cm] w-[21cm] -mb-[15cm] sm:-mb-[10cm] xl:-mb-[6cm]">
                <ProfessionalDocument data={data} onSectionClick={handleSectionClick} />
            </div>
        </div>
        
      </div>

      {/* --- MODAL PLEIN ÉCRAN (Fixé pour 100% de hauteur) --- */}
      {isFullScreen && (
          <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex flex-col overflow-hidden animate-fade-in">
              {/* Header Modal - Fixe en haut */}
              <div className="flex-none flex justify-between items-center p-4 text-white border-b border-white/10 bg-slate-900">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="text-teal-400">❖</span> Mode lecture & édition
                  </h3>
                  <button 
                    onClick={() => setIsFullScreen(false)}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-sm font-medium"
                  >
                      <span>Fermer</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                  </button>
              </div>
              
              {/* Document Area - Scrollable, Full Height */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8 flex justify-center bg-slate-800/50">
                  {/* Document Container - Centré, Blanc, Shadow */}
                  <div className="bg-white shadow-2xl h-auto w-[21cm] origin-top scale-100 mb-10">
                      <ProfessionalDocument 
                        data={data} 
                        onSectionClick={(section) => {
                            handleSectionClick(section);
                        }} 
                      />
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default AnalysisGenerator;
