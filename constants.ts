
import type { Tab } from './types';

export const TABS: Tab[] = [
  { id: 'tab-method', label: "Mode d'emploi" },
  { id: 'tab-questionnaire', label: "1. Collecte de la Demande" },
  { id: 'tab-analysis', label: "2. Analyse & Cahier des Charges" },
];

export const QUESTIONNAIRE_TEXT = `Titre : Construisons ensemble le projet de formation de vos équipes

Introduction :
Bonjour,
Ce questionnaire est conçu pour nous aider à bien comprendre la réalité de votre établissement et les besoins de vos équipes.
Vos réponses nous permettront de construire une formation réellement utile et adaptée au quotidien de vos collaborateurs.
Merci pour votre collaboration !

---

SECTION 1 : QUELLE EST LA SITUATION ACTUELLE ?

1. Quel est l'événement ou le constat qui vous amène à envisager une formation ?
(Exemple : une nouvelle recommandation de la HAS, des difficultés dans l'équipe, l'arrivée d'un nouveau logiciel de suivi, des tensions avec les familles...)

2. Quel est le changement positif principal que vous aimeriez voir dans votre établissement grâce à cette formation ?
(Exemple : "Je veux que les transmissions soient plus fluides", "J'aimerais que l'équipe soit plus sereine face aux comportements difficiles".)

3. Qui sont les professionnels qui participeront à la formation ?
(Précisez la fonction : aides-soignants, éducateurs spécialisés, moniteurs d'atelier, équipe mixte...)

4. Combien de personnes cela concerne-t-il ?

---

SECTION 2 : COMMENT CELA SE PASSERA "APRÈS" LA FORMATION ?

5. Après la formation, si vous observez un de vos collaborateurs, que fera-t-il différemment dans son travail de tous les jours ?
(Décrivez une action ou une situation concrète. Exemple : "Je vois une aide-soignante utiliser la tablette pour noter une observation directement dans le dossier de la résidente.")

6. Dans 3 mois, à quoi verrez-vous que la formation a été un succès ?
(Exemple : "Il y aura moins d'erreurs dans les dossiers", "L'équipe me remontera moins de conflits".)

7. Quelles sont vos contraintes pour organiser cette formation ?
(Budget, planning, continuité de service...)

---

SECTION 3 : QUELLES COMPÉTENCES FAUT-IL DÉVELOPPER ?

8. Pour réussir ce que vous avez décrit, quelles sont les 3 compétences les plus importantes que vos équipes doivent acquérir ?
(Aide : Pensez à des actions concrètes. Exemple : "Savoir rédiger une note de synthèse dans le dossier usager" plutôt que "Mieux écrire".)

9. Aujourd'hui, comment décririez-vous le niveau de vos équipes sur ces compétences ?
(Débutant, Intermédiaire, Confirmé)

10. Y a-t-il des outils ou des documents spécifiques que vos équipes doivent utiliser ?
(Exemple : un logiciel de dossier usager, un protocole interne, une tablette...)

---

SECTION 4 : INFORMATIONS PRATIQUES

11. Qui pouvons-nous contacter pour échanger sur ce projet ?
(Nom, fonction, email, téléphone)

12. Avez-vous autre chose à nous dire pour bien comprendre votre besoin ?`;

export const ANALYSIS_TEXT = `[Titre du document] : Analyse de la Demande de formation - [Nom de l'établissement]

Date : [Date de l'analyse]
Demande initiale : [Ex: "Formation sur la gestion de l'agressivité"]

---

1. Résumé de la situation de départ (La Demande)
L'établissement fait face à [décrire le déclencheur de la Q1]. La direction souhaite initier une formation pour [décrire l'intention générale].

2. Analyse du Besoin Réel (Ingénierie)
*   Besoin opérationnel (le "Pourquoi") : L'objectif est d'améliorer [décrire l'objectif de la Q2]. Concrètement, les équipes devront être capables de [décrire la scène de travail de la Q5]. L'impact sera mesuré via [décrire les indicateurs de succès de la Q6].
*   Besoin de compétences (le "Quoi") : Le projet vise à développer les compétences pratiques suivantes :
    *   Compétence 1 : [Compétence de la Q8] - Niveau visé : [Niveau de la Q9].
    *   Compétence 2 : [Compétence de la Q8] - Niveau visé : [Niveau de la Q9].
*   Contexte et contraintes (le "Comment") :
    *   Public : [Nombre de la Q4] [Fonction du public de la Q3].
    *   Outils : La formation devra intégrer l'utilisation de [Outils de la Q10].
    *   Contraintes : [Synthétiser les contraintes de la Q7].

3. Écart entre la Demande et le Besoin
La demande initiale, formulée comme "[reprendre la demande floue]", a été précisée. L'analyse révèle un besoin centré sur l'acquisition de gestes professionnels précis dans le contexte de [décrire le contexte de l'établissement].

4. Points à clarifier avec le commanditaire
*   [Lister ici les points qui restent flous ou les informations manquantes.]
*   [Exemple : "Serait-il possible d'avoir un accès de test au logiciel [Nom du logiciel] ?"]

5. Proposition d'objectifs pédagogiques
*Formule : "À l'issue de la formation, le participant sera capable de [Verbe d'action de la Q8] en utilisant [Outil de la Q10] dans une situation de [contexte de la Q5]."*
*   Objectif 1 : À l'issue de la formation, le participant sera capable de...
*   Objectif 2 : À l'issue de la formation, le participant sera capable de...

6. Recommandations pédagogiques préliminaires
*   Modalités : [Ex: Compte tenu des contraintes, nous préconisons un format en X groupes.]
*   Approche : [Ex: Pour un public peu à l'aise avec le numérique, une approche basée sur des manipulations répétées sera privilégiée.]`;
