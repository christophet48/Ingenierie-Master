
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import EditIcon from './icons/EditIcon';

interface QuestionnaireFormProps {
  onAnalysisGenerated?: (data: any) => void;
}

const questions = [
  { id: 'q_client', label: "Nom de l'établissement / Client", placeholder: "Ex: EHPAD Les Lilas, Association X..." },
  { id: 'q1', label: "1. Quel est l'événement ou le constat qui vous amène à envisager une formation ?", placeholder: "Ex: Une nouvelle recommandation HAS, des difficultés dans l'équipe, l'arrivée d'un nouveau logiciel..." },
  { id: 'q2', label: "2. Quel est le changement positif principal que vous aimeriez voir dans votre établissement grâce à cette formation ?", placeholder: "Ex: Des transmissions plus fluides, des équipes plus sereines face aux comportements difficiles..." },
  { id: 'q3', label: "3. Qui sont les professionnels qui participeront à la formation ?", placeholder: "Ex: Aides-soignants, équipe de nuit, éducateurs..." },
  { id: 'q4', label: "4. Combien de personnes cela concerne-t-il ?", placeholder: "Ex: 12 personnes" },
  { id: 'q_duree', label: "5. Quelle est la durée souhaitée ou envisagée ?", placeholder: "Ex: 2 jours (14h), 3 demi-journées..." },
  { id: 'q5', label: "6. Après la formation, si vous observez un de vos collaborateurs, que fera-t-il différemment dans son travail de tous les jours ?", placeholder: "Ex: Ils utiliseront la grille d'évaluation sans erreur, ils reformuleront les demandes agressives..." },
  { id: 'q6', label: "7. Dans 3 mois, à quoi verrez-vous que la formation a été un succès ?", placeholder: "Ex: Moins d'erreurs dans les dossiers, baisse des plaintes, cohésion d'équipe..." },
  { id: 'q7', label: "8. Quelles sont vos contraintes pour organiser cette formation ?", placeholder: "Ex: Sur site, groupes de 6, budget serré..." },
  { id: 'q8', label: "9. Pour réussir ce que vous avez décrit, quelles sont les 3 compétences les plus importantes que vos équipes doivent acquérir ?", placeholder: "Ex: Savoir rédiger une synthèse, maitriser la communication non-violente..." },
  { id: 'q9', label: "10. Aujourd'hui, comment décririez-vous le niveau de vos équipes sur ces compétences ?", placeholder: "Ex: Hétérogène, débutant, experts..." },
  { id: 'q10', label: "11. Y a-t-il des outils ou des documents spécifiques que vos équipes doivent utiliser ?", placeholder: "Ex: Logiciel NetSoins, protocole chute, tablette, projet personnalisé..." },
  { id: 'q11', label: "12. Qui pouvons-nous contacter pour échanger sur ce projet ?", placeholder: "Nom et fonction" },
  { id: 'q12', label: "13. Avez-vous autre chose à nous dire pour bien comprendre votre besoin ?", placeholder: "Contexte particulier..." },
];

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({ onAnalysisGenerated }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  // Helper pour forcer les sauts de ligne avant les tirets lors de la réception des données
  const formatStringWithBullets = (text: string) => {
    if (!text) return "";
    return text.replace(/([^\n])\s*-\s/g, '$1\n- ');
  };
  
  // Helper pour nettoyer le Markdown (astérisques, dièses...)
  const cleanMarkdown = (text: string) => {
      if (!text) return "";
      return text.replace(/(\*\*|__)/g, '').replace(/^#+\s/gm, '');
  };

  // FONCTION CRITIQUE : Nettoyage du JSON renvoyé par l'IA
  const cleanAndParseJson = (text: string) => {
    try {
        const match = text.match(/\{\s*"/);
        if (!match || match.index === undefined) {
             throw new Error("Aucun objet JSON valide trouvé");
        }
        const startIndex = match.index;
        const endIndex = text.lastIndexOf('}');
        
        if (startIndex === -1 || endIndex === -1) {
            throw new Error("Structure JSON incomplète");
        }

        let jsonString = text.substring(startIndex, endIndex + 1);

        jsonString = jsonString.replace(/[\u0000-\u001F]+/g, (match) => {
            if (match === '\n' || match === '\r' || match === '\t') return match;
            return '';
        });

        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Erreur parsing JSON brut:", text);
        throw e;
    }
  };

  // --- MODE DÉMO (Données statiques pour présentation sans API Key) ---
  const handleDemo = async () => {
      setLoading(true);
      setError(null);
      
      // Simulation d'attente pour l'effet "IA qui réfléchit"
      await new Promise(resolve => setTimeout(resolve, 1500));

      const demoData = {
        etablissement: "Résidence Le Grand Chêne",
        contact: "Mme Dubois, Directrice des Soins",
        date: new Date().toLocaleDateString('fr-FR'),
        demandeInitiale: "Professionnalisation des équipes (AS/ASH) sur la gestion des conflits avec les familles et le renforcement de la résilience émotionnelle face aux situations de crise.",
        declencheur: "Suite à des incidents critiques récents (décès, agressivité verbale) ayant provoqué une détresse psychologique (pleurs) chez le personnel, notamment de nuit, il est urgent d'outiller les équipes pour prévenir l'épuisement professionnel.",
        objectifGeneral: "Développer une posture professionnelle sécurisante pour accueillir l'agressivité des familles tout en préservant son intégrité émotionnelle et la qualité des soins.",
        objectifsOperationnels: "- Identifier les mécanismes de l'agressivité et les étapes du deuil chez les familles\n- Analyser ses propres réactions émotionnelles pour maintenir sa lucidité en situation de stress\n- Appliquer les techniques de la Communication Non-Violente (CNV) pour désamorcer une tension\n- Différencier l'empathie de la sympathie pour garantir la juste distance professionnelle\n- Reformuler les critiques pour transformer l'agressivité en dialogue constructif\n- Argumenter avec bienveillance et fermeté en s'appuyant sur le cadre institutionnel\n- Tracer factuellement les incidents dans le dossier de soins informatisé",
        objectifsPedagogiques: "- Identifier les signes avant-coureurs de la violence (verbal, para-verbal, non-verbal)\n- Définir le cycle de l'agressivité et la courbe du deuil\n- Appliquer la méthode OSBD (Observation, Sentiment, Besoin, Demande)\n- Utiliser des techniques de respiration et d'ancrage (cohérence cardiaque)\n- Distinguer les faits des interprétations dans une transmission écrite\n- Utiliser le protocole 'Gestion des plaintes' comme outil de médiation",
        programme: "JOUR 1 : COMPRENDRE ET SE PROTÉGER (13h30 - 20h30)\n- Module 1 : Mécanismes de l'agressivité et du deuil\n * Analyse des situations vécues récemment\n * La courbe du deuil et les réactions hostiles\n- Module 2 : La posture professionnelle et la gestion émotionnelle\n * La juste distance : ni hérisson, ni paillasson\n * Techniques de protection émotionnelle immédiate\n\nJOUR 2 : COMMUNIQUER ET CADRER (13h30 - 20h30)\n- Module 3 : Techniques de désamorçage de conflit\n * Entraînement à la CNV et à la reformulation\n * Gérer l'attaque personnelle sans agressivité en retour\n- Module 4 : Le cadre institutionnel comme ressource\n * Le protocole 'Gestion des plaintes' : savoir passer le relais\n * Atelier pratique : Traçabilité dans le dossier de soins informatisé",
        sceneTravail: "Lors d'une interaction nocturne tendue avec une famille endeuillée, l'aide-soignante parvient à écouter la plainte sans se sentir personnellement agressée (régulation émotionnelle). Elle utilise la reformulation pour valider la douleur de la famille tout en rappelant fermement mais calmement les règles de la résidence (posture). Après l'échange, elle rédige un rapport factuel précis dans le logiciel de soins (traçabilité), permettant à la direction de prendre le relais, et termine son service sans charge mentale résiduelle.",
        indicateurs: "- Évaluation à chaud : Quiz de validation des acquis et questionnaire de satisfaction.\n- Évaluation à froid (Impact) : Analyse de l'évolution du taux d'arrêts maladie (baisse du stress) et du nombre de plaintes familles formelles à M+3.\n- Indicateur Qualité : Audit de la qualité des transmissions écrites post-incidents.",
        publicCible: "- Aides-Soignantes (AS) et Agents de Service (ASH).\n- Focus : Équipe de nuit (groupe hétérogène en expérience et âge).\n- Prérequis : Aucun, être en poste dans l'établissement.",
        duree: "2 jours (14 heures).",
        outils: "- Protocole interne 'Gestion des plaintes'.\n- Dossier de soins informatisé (accès test).\n- Scénarios de jeux de rôle basés sur les cas réels.",
        contraintes: "- Formation intra-établissement obligatoirement.\n- Horaires adaptés aux équipes de nuit : sessions débutant à 13h30."
      };

      if (onAnalysisGenerated) {
        onAnalysisGenerated(demoData);
      }
      setLoading(false);
  };

  const handleGenerate = async () => {
    const hasContent = Object.values(answers).some((val) => (val as string).trim().length > 0);
    if (!hasContent) {
        setError("Veuillez remplir au moins quelques champs du questionnaire avant de lancer l'analyse.");
        return;
    }

    setLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `
        RÔLE : Tu es un Consultant Expert en Ingénierie de Formation. Tu appliques strictement la méthodologie ADDIE (Phase 1 : Analyse).

        MISSION : Réaliser un Diagnostic de Formation (Gap Analysis) à partir des notes brutes et produire un cahier des charges JSON.

        INPUT (Notes client) :
        ${JSON.stringify(answers, null, 2)}
        
        MÉTHODOLOGIE D'ANALYSE (ADDIE - PHASE A) :
        1. GAP ANALYSIS (L'ÉCART) : Identifie la différence entre la "Situation Actuelle" (Problème/Déclencheur) et la "Situation Désirée" (Objectif).
           -> Le champ 'demandeInitiale' doit synthétiser cet écart.
        2. ANALYSE DES APPRENANTS (TARGET AUDIENCE) : Analyse le profil du public (niveau, hétérogénéité, contexte) pour adapter le ton et la complexité.
        3. ANALYSE DES TÂCHES : Déduis les compétences réelles nécessaires sur le terrain (Savoir-Agir) à partir des plaintes ou souhaits du client.
        4. ALIGNEMENT CONSTRUCTIF : Assure-toi que les Objectifs (Bloom) répondent directement au problème identifié.

        RÈGLES D'OR DE RÉDACTION :
        1. Utilise le champ "Nom de l'établissement / Client" pour remplir le champ "etablissement".
        2. TAXONOMIE DE BLOOM : Utilise UNIQUEMENT des verbes d'action (Identifier, Analyser, Construire...). Bannis "Comprendre" et "Savoir".
        3. FORMATAGE : Utilise des LISTES À PUCES avec tirets (-) pour structurer les objectifs et le programme.
        4. STRUCTURE : Génère un programme modulaire (Module 1, Module 2...) séquencé logiquement.
        5. CONTACT : Extrais le nom du responsable (Question 11) et mets-le dans le champ "contact". NE LE METS PAS dans "contraintes".
        
        FORMAT DE SORTIE JSON STRICT :
        {
          "etablissement": "Nom du client",
          "contact": "Nom du responsable projet",
          "demandeInitiale": "Synthèse du Gap : Situation Actuelle vs Situation Désirée",
          "declencheur": "Contexte détaillé et diagnostic des causes racines (Manque de savoir ? Problème d'organisation ?)",
          "objectifGeneral": "Finalité stratégique pour l'établissement",
          "objectifsOperationnels": "Liste à puces des compétences visées (Verbes Bloom)",
          "objectifsPedagogiques": "Liste à puces des savoirs associés (Transposition didactique)",
          "programme": "Déroulé détaillé en modules (Scénarisation)",
          "sceneTravail": "Description de la situation de travail future (Transfert des acquis)",
          "indicateurs": "KPI (Niveau 4 Kirkpatrick) et modalités d'évaluation",
          "publicCible": "Profil, prérequis et analyse des freins éventuels",
          "duree": "Durée (ex: 2 jours)",
          "outils": "Moyens techniques",
          "contraintes": "Organisation (sans le contact)"
        }
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
      });

      const generatedData = cleanAndParseJson(response.text || '{}');
      
      generatedData.date = new Date().toLocaleDateString('fr-FR');

      generatedData.objectifsOperationnels = cleanMarkdown(formatStringWithBullets(generatedData.objectifsOperationnels));
      generatedData.objectifsPedagogiques = cleanMarkdown(formatStringWithBullets(generatedData.objectifsPedagogiques));
      generatedData.programme = cleanMarkdown(formatStringWithBullets(generatedData.programme));
      generatedData.indicateurs = cleanMarkdown(formatStringWithBullets(generatedData.indicateurs));
      generatedData.declencheur = cleanMarkdown(generatedData.declencheur);
      generatedData.objectifGeneral = cleanMarkdown(generatedData.objectifGeneral);

      if (onAnalysisGenerated) {
        onAnalysisGenerated(generatedData);
      }

    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'analyse : " + (err instanceof Error ? err.message : "Réponse IA invalide"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      
      {/* --- BANDEAU ASSISTANT (Style plus sobre et moderne) --- */}
      <div className="flex flex-col md:flex-row items-center gap-6 bg-white dark:bg-slate-900 border-l-4 border-teal-500 p-6 rounded-r-xl rounded-l-sm mb-10 shadow-sm relative overflow-hidden group">
         <div className="shrink-0 relative z-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-50 to-emerald-100 dark:from-teal-900 dark:to-emerald-900 flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-inner">
                <span className="text-3xl">✨</span>
            </div>
         </div>
         <div className="relative z-10">
            <strong className="block mb-1 text-lg font-bold text-slate-800 dark:text-slate-100">
                Assistant ingénierie pédagogique
            </strong>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-2xl">
                Remplissez ce formulaire avec vos notes. Je vais générer pour vous un Cahier des charges conforme <strong>Qualiopi</strong> et structuré selon la <strong>Méthode ADDIE</strong>.
            </p>
         </div>
      </div>

      <div className="grid md:grid-cols-2 gap-x-8 gap-y-8">
        {questions.map((q) => (
          <div key={q.id} className="flex flex-col h-full group relative">
            <div className="md:min-h-[3rem] flex items-end mb-2">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-full group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                {q.label}
                </label>
            </div>
            <div className="relative">
                {/* INPUT AVEC FOND BLANC PUR POUR CONTRASTER AVEC LE GRIS DE PAGE */}
                <textarea
                className="w-full flex-grow rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm p-4 min-h-[100px] bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all duration-300 ease-out resize-none outline-none caret-teal-500 hover:border-teal-300 dark:hover:border-teal-700"
                placeholder={q.placeholder}
                value={answers[q.id] || ''}
                onChange={(e) => handleChange(q.id, e.target.value)}
                />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center pb-8">
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-200 rounded-lg text-sm border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}
        
        <div className="flex gap-4">
            {/* BOUTON DÉMO SANS CLÉ API */}
            <button
                onClick={handleDemo}
                disabled={loading}
                className="px-6 py-4 rounded-2xl font-bold text-sm bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-teal-600 transition-all shadow-sm"
            >
                Démonstration (Sans IA)
            </button>

            {/* BOUTON OFFICIEL AVEC CLÉ API */}
            <div className="relative group overflow-hidden rounded-2xl">
            {!loading && (
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            )}

            <button
                onClick={handleGenerate}
                disabled={loading}
                className={`
                relative flex items-center gap-4 px-10 py-5 rounded-2xl text-white font-bold text-lg shadow-xl transition-all duration-300 overflow-hidden
                ${loading 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 transform hover:-translate-y-1'
                }
                `}
            >
                {loading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="font-medium tracking-wide">Analyse en cours...</span>
                </>
                ) : (
                <>
                    <span className="text-2xl filter drop-shadow-md">🚀</span>
                    <div className="flex flex-col items-start">
                        <span className="leading-tight">Lancer l'analyse</span>
                        <span className="text-[10px] font-medium text-emerald-100 uppercase tracking-widest opacity-90">Génération par IA</span>
                    </div>
                </>
                )}
            </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionnaireForm;
