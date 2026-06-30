/* ============================================================
   L'Atelier du Formateur — V2 — Données de référence
   ============================================================ */

const METHODS = {
  expo:  {name:"Expositive",          color:"--m-expo",  trainer:90, who:"Le formateur transmet, l'apprenant reçoit", desc:"Le formateur expose un contenu structuré. Pour apporter un cadre, des notions, un contexte rapidement — l'attention décroche au-delà de 15-20 min sans interaction."},
  demo:  {name:"Démonstrative",       color:"--m-demo",  trainer:65, who:"Montrer, puis faire reproduire", desc:"Le formateur montre un geste ou une procédure, l'apprenant reproduit. La logique : montrer → faire faire → faire reformuler. Pour les savoir-faire."},
  inter: {name:"Interrogative",       color:"--m-inter", trainer:50, who:"Questionner pour faire émerger", desc:"On fait formuler par le groupe plutôt que de donner la réponse. Issue de la maïeutique socratique. Fait émerger les représentations, valorise l'expérience."},
  actif: {name:"Active / Participative",color:"--m-actif",trainer:25, who:"L'apprenant cherche, manipule, produit", desc:"L'apprenant construit son savoir par l'action et la réflexion sur cette action. La méthode reine pour appliquer, analyser, ancrer un changement de pratique."},
  exp:   {name:"Expérientielle",      color:"--m-exp",   trainer:15, who:"Faire vivre, puis débriefer", desc:"On fait vivre une situation puis on la débriefe (cycle de Kolb). Pour la posture, la relation, le savoir-être. Le débrief fait l'apprentissage, pas le vécu seul."}
};

const FLUX = {
  diverge:  {label:"Diverger",  ico:"◄ ►", cls:"div", desc:"on ouvre le champ des possibles"},
  converge: {label:"Converger", ico:"► ◄", cls:"con", desc:"on referme vers une synthèse, une décision"},
  neutre:   {label:"Apport",    ico:"———", cls:"neu", desc:"transmission linéaire"}
};

const BLOOM = {
  1:{name:"Connaître",  verbs:"restituer, nommer, lister, définir"},
  2:{name:"Comprendre", verbs:"expliquer, reformuler, distinguer, illustrer"},
  3:{name:"Appliquer",  verbs:"réaliser, exécuter, mettre en œuvre, utiliser"},
  4:{name:"Analyser / Adapter", verbs:"diagnostiquer, comparer, choisir, ajuster"}
};

/* Techniques.
   m = méthode principale ; also = méthodes secondaires (classement multiple)
   dur, grp, flux[], what, how
   variants = variantes rattachées (ex. brainstorming) */
const TECHNIQUES = [
  /* ---- Expositive (3) ---- */
  {n:"Exposé / cours magistral", m:"expo", dur:"5–20 min", grp:"tout groupe", flux:["neutre"],
   what:"Présentation orale structurée d'un contenu, courte et illustrée d'exemples.",
   how:"Annoncez le plan, tenez-vous à 3 idées-clés, terminez par une question qui relance. Au-delà de 20 min, fractionnez avec une autre méthode."},
  {n:"Diaporama commenté", m:"expo", dur:"10–25 min", grp:"tout groupe", flux:["neutre"],
   what:"Support visuel projeté qui appuie le propos sans le dupliquer (images, schémas, mots-clés).",
   how:"Une idée par diapo, peu de texte. Le diaporama soutient votre parole, il ne la remplace pas. Évitez de lire vos diapositives."},
  {n:"Vidéo / support audiovisuel", m:"expo", dur:"5–15 min", grp:"tout groupe", flux:["neutre","converge"],
   what:"Diffusion d'une courte vidéo ou d'un documentaire pour illustrer ou amorcer.",
   how:"Donnez une consigne d'observation AVANT de lancer, sinon la vidéo est regardée passivement. Débriefez à chaud ce qu'ils ont repéré."},

  /* ---- Démonstrative (5) ---- */
  {n:"Démonstration commentée pas-à-pas", m:"demo", dur:"10–20 min", grp:"≤ 12", flux:["neutre"],
   what:"Exécuter une tâche devant le groupe en verbalisant chaque étape.",
   how:"Allez lentement, nommez chaque geste, puis faites refaire immédiatement par un participant pendant que vous guidez."},
  {n:"Tutoriel / screencast", m:"demo", dur:"5–15 min", grp:"tout groupe", flux:["neutre"],
   what:"Capture d'écran commentée pour montrer une manipulation logicielle ou numérique.",
   how:"Prévoyez un temps de pratique sur poste juste après, sinon ça reste théorique et s'oublie vite."},
  {n:"Atelier guidé", m:"demo", dur:"20–45 min", grp:"≤ 12", flux:["neutre","converge"],
   what:"Les apprenants réalisent une tâche en suivant le formateur étape par étape, en parallèle.",
   how:"Chacun fait en même temps que vous. Circulez, repérez les décrochages, ne passez à l'étape suivante que quand tout le monde suit."},
  {n:"Simulation guidée", m:"demo", dur:"30–60 min", grp:"petit groupe", flux:["converge"],
   what:"Reproduire une situation professionnelle dans un cadre sécurisé, avec accompagnement rapproché.",
   how:"Scénario réaliste, laissez faire, intervenez par petites touches. Le débrief vaut autant que la simulation elle-même."},
  {n:"Travaux pratiques supervisés", m:"demo", dur:"30–90 min", grp:"≤ 15", flux:["neutre","converge"],
   what:"Exercices d'application réalisés en autonomie avec correction immédiate du formateur.",
   how:"Préparez une gradation du simple au complexe. Passez de poste en poste, corrigez sur le moment plutôt qu'en différé."},

  /* ---- Interrogative (5) ---- */
  {n:"Questionnement maïeutique", m:"inter", dur:"10–25 min", grp:"≤ 15", flux:["diverge","converge"],
   what:"Une série de questions qui amène le groupe à découvrir lui-même la notion.",
   how:"Préparez vos questions du plus ouvert au plus précis. Accueillez les réponses fausses sans corriger frontalement — rebondissez par une autre question."},
  {n:"Cours dialogué", m:"inter", dur:"15–30 min", grp:"≤ 20", flux:["neutre","diverge"],
   what:"Un exposé entrecoupé de questions adressées au groupe pour maintenir l'attention et vérifier la compréhension.",
   how:"Alternez 5 min d'apport et une question ouverte. Évitez les questions fermées qui n'appellent qu'un oui/non."},
  {n:"Quiz / QCM interactif", m:"inter", dur:"5–15 min", grp:"tout groupe", flux:["converge"],
   what:"Questions à choix avec restitution immédiate, pour réviser ou amorcer un sujet.",
   how:"En amont pour tester les acquis, en aval pour ancrer. Le débrief de chaque réponse compte plus que le score."},
  {n:"Photolangage", m:"inter", dur:"30–45 min", grp:"6–16", flux:["diverge"],
   what:"Chacun choisit une image qui représente sa réponse à une question, puis l'explique au groupe.",
   how:"Étalez 30-40 photos variées, posez UNE question. Le détour par l'image libère une parole qu'un tour de table direct n'obtient pas."},
  {n:"Débat mouvant", m:"inter", dur:"15–30 min", grp:"8–25", flux:["diverge"],
   what:"Les participants se déplacent physiquement (d'accord / pas d'accord) selon une affirmation lancée.",
   how:"Affirmation clivante, chacun se positionne dans l'espace, puis invitez à argumenter. Autorisez à changer de camp en cours de débat."},

  /* ---- Active / Participative (15) ---- */
  {n:"Brainstorming", m:"actif", also:["inter"], dur:"20–40 min", grp:"4–12", flux:["diverge","converge"],
   what:"Production collective d'idées sans jugement, puis tri. Existe en plusieurs variantes (voir ci-dessous).",
   how:"Règle d'or : séparez strictement la phase de production (tout est permis) de la phase de tri (on évalue). Ne mélangez jamais les deux.",
   variants:[
     {n:"Brainstorming classique (pop-corn)", d:"Oral et libre, les idées fusent sans ordre, on rebondit sur celles des autres. Posture de facilitation basse : le formateur pose le cadre puis laisse le groupe s'exprimer."},
     {n:"Brainwriting / méthode 6-3-5", d:"Écrit : 6 personnes, 3 idées, 5 minutes, puis on fait tourner les feuilles pour enrichir. Neutralise la domination des plus bavards et libère les réservés. Posture directive et cadrée."},
     {n:"Brainstorming inversé", d:"On retourne la question (« comment aggraver le problème ? ») puis on inverse chaque réponse en solution. Débloque un groupe qui patine et désinhibe."},
     {n:"Tour de table (round-robin)", d:"Chacun s'exprime à tour de rôle, sans se faire couper ni sauter son tour. Version intermédiaire : orale mais structurée, garantit la parole de tous."}
   ]},
  {n:"Étude de cas", m:"actif", dur:"45–90 min", grp:"sous-groupes 3–5", flux:["diverge","converge"],
   what:"Analyser une situation concrète issue du terrain et proposer une réponse argumentée.",
   how:"Choisissez un cas proche de leur quotidien. Laissez chercher, puis confrontez les analyses en plénière — c'est la confrontation qui fait apprendre."},
  {n:"Travail en sous-groupes", m:"actif", dur:"20–60 min", grp:"sous-groupes 3–5", flux:["diverge","converge"],
   what:"Répartir une tâche ou une réflexion entre petits groupes qui restituent ensuite.",
   how:"Consigne écrite et claire, temps annoncé, livrable précis (une affiche, 3 propositions). Sans livrable, ça part en discussion floue."},
  {n:"World Café", m:"actif", dur:"45–90 min", grp:"12 et +", flux:["diverge","converge"],
   what:"Discussions tournantes en petits groupes autour de tables thématiques, avec un hôte par table.",
   how:"3-4 tables, 3-4 rotations de 15 min. Un hôte reste et résume aux nouveaux venus. On termine par une restitution plénière des idées-clés."},
  {n:"Jeu de rôle", m:"actif", also:["exp"], dur:"60–90 min", grp:"2–4 acteurs + observateurs", flux:["converge"],
   what:"Jouer une situation relationnelle (entretien, conflit, annonce) avec des rôles attribués.",
   how:"Cadrez bien les rôles, donnez des grilles aux observateurs, débriefez d'abord les acteurs (ressenti) puis les observateurs (faits)."},
  {n:"Carte mentale collective", m:"actif", dur:"20–40 min", grp:"≤ 12", flux:["diverge"],
   what:"Construire ensemble une représentation visuelle ramifiée d'un sujet.",
   how:"Notion centrale au milieu, on ramifie les idées. Excellent pour structurer un sujet foisonnant ou ouvrir un thème."},
  {n:"Classe puzzle (jigsaw)", m:"actif", dur:"45–75 min", grp:"groupes de 4–6", flux:["diverge","converge"],
   what:"Chacun devient « expert » d'une partie, puis l'enseigne aux autres de son groupe.",
   how:"Phase 1 : groupes d'experts sur des morceaux différents. Phase 2 : retour au groupe de base, chacun transmet sa pièce. Chacun devient indispensable."},
  {n:"Chapeaux de De Bono", m:"actif", dur:"40–70 min", grp:"6–15", flux:["diverge","converge"],
   what:"Examiner un sujet sous six angles successifs (faits, émotions, risques, bénéfices, créativité, organisation), un par « chapeau ».",
   how:"Tout le monde porte le même chapeau en même temps. Annoncez clairement chaque changement d'angle. Structure la pensée et dépassionne les débats."},
  {n:"Méthode boule de neige", m:"actif", dur:"20–40 min", grp:"8–24", flux:["diverge","converge"],
   what:"Réflexion individuelle, puis en binôme, puis en quatuor, en consolidant les idées à chaque étape.",
   how:"Chacun réfléchit seul d'abord (2 min), puis confronte et fusionne par paliers. Tout le monde contribue, y compris les plus discrets."},
  {n:"Groupe d'Interview Mutuelle (GIM)", m:"actif", dur:"30–50 min", grp:"sous-groupes 4–6", flux:["diverge"],
   what:"Les participants s'interviewent mutuellement sur leurs pratiques pour faire émerger l'expérience du groupe.",
   how:"Donnez une trame de questions. Chacun est tour à tour interviewé et interviewer. Capitalise sur l'expérience déjà présente dans la salle."},
  {n:"Codéveloppement professionnel", m:"actif", also:["exp"], dur:"60–120 min", grp:"6–8", flux:["diverge","converge"],
   what:"Un participant expose une situation-problème, le groupe l'aide par des questions puis des pistes. 6 étapes (Payette & Champagne).",
   how:"Étapes fixes : exposé, clarification, contrat, consultation, synthèse, bilan. Le groupe aide, il ne juge pas. Idéal pour ancrer un changement de pratique."},
  {n:"Quiz par équipes", m:"actif", dur:"15–30 min", grp:"2–6 équipes", flux:["converge"],
   what:"Révision sous forme de défi entre équipes, avec points et classement.",
   how:"Le jeu motive, mais gardez le débrief de chaque question. Évitez que la compétition écrase l'apprentissage : valorisez le raisonnement, pas que la vitesse."},
  {n:"Résolution de problème", m:"actif", dur:"30–60 min", grp:"sous-groupes", flux:["diverge","converge"],
   what:"Confronter le groupe à un problème ouvert sans solution donnée d'avance.",
   how:"Le problème doit être juste assez difficile. Résistez à l'envie de donner la réponse : c'est la recherche, même tâtonnante, qui fait apprendre."},
  {n:"Projet de groupe", m:"actif", dur:"plusieurs séances", grp:"sous-groupes 3–6", flux:["diverge","converge"],
   what:"Produire collectivement un livrable concret sur la durée, mobilisant plusieurs compétences.",
   how:"Cadrez les rôles, jalonnez avec des points d'étape. Le livrable final donne du sens et un objectif tangible à toute la formation."},
  {n:"Débat structuré", m:"actif", dur:"30–50 min", grp:"8–20", flux:["diverge","converge"],
   what:"Confrontation organisée de deux positions argumentées, avec temps de parole cadrés.",
   how:"Attribuez les camps (même à contre-avis, c'est formateur). Temps égal pour chaque côté, puis synthèse des arguments. Développe l'esprit critique."},

  /* ---- Expérientielle (7) ---- */
  {n:"Mise en situation professionnelle", m:"exp", dur:"45–90 min", grp:"individuel ou binôme", flux:["converge"],
   what:"Reproduire une tâche réelle du métier dans des conditions proches du terrain.",
   how:"Plus c'est proche de leur réel (accompagnement, transmission à un collègue), plus le transfert est fort. Débrief structuré ensuite, sans jugement."},
  {n:"Simulation immersive", m:"exp", dur:"60–120 min", grp:"variable", flux:["converge"],
   what:"Plonger les apprenants dans un environnement reconstitué riche, mobilisant émotions et décisions.",
   how:"Soignez le réalisme du décor et des contraintes. Prévoyez un sas de sortie de rôle avant le débrief. Le ressenti est une donnée d'apprentissage."},
  {n:"Jeu pédagogique / serious game", m:"exp", dur:"30–90 min", grp:"variable", flux:["diverge","converge"],
   what:"Apprendre à travers un jeu structuré avec règles, objectif et débrief.",
   how:"Le jeu engage, mais c'est le débrief qui fait le lien avec les objectifs. Ne sautez jamais le « qu'a-t-on appris ? »."},
  {n:"AFEST (formation en situation de travail)", m:"exp", dur:"sur le poste", grp:"individuel", flux:["converge"],
   what:"Apprendre en réalisant une activité professionnelle réelle, alternée avec des phases réflexives.",
   how:"Désignez un référent, aménagez la situation de travail, et surtout ménagez des temps d'analyse après l'action. C'est la réflexion qui transforme l'expérience en compétence."},
  {n:"Retour d'expérience structuré (REX)", m:"exp", dur:"20–45 min", grp:"≤ 15", flux:["converge"],
   what:"Analyser collectivement une expérience vécue pour en extraire des enseignements.",
   how:"Qu'est-ce qui s'est passé ? Pourquoi ? Qu'en retient-on ? Cadrez les étapes pour éviter que ça tourne au simple récit ou au règlement de comptes."},
  {n:"Analyse de pratiques", m:"exp", dur:"60–90 min", grp:"6–12", flux:["diverge","converge"],
   what:"Le groupe analyse une situation professionnelle réelle apportée par un participant, pour comprendre et progresser.",
   how:"Posture non-jugeante essentielle. On cherche à comprendre, pas à évaluer. Proche du codéveloppement mais centré sur la compréhension plus que sur la solution."},
  {n:"Immersion / observation terrain", m:"exp", dur:"variable", grp:"individuel ou binôme", flux:["diverge"],
   what:"Observer une situation réelle sur le terrain pour en tirer des apprentissages concrets.",
   how:"Donnez une grille d'observation pour structurer le regard. Le débrief au retour transforme ce qui a été vu en enseignement transférable."}
];

/* ====== Ressources : andragogie ====== */
const ANDRAGOGIE = [
  {h:"Le besoin de savoir pourquoi", q:"L'adulte veut comprendre l'utilité avant d'apprendre.",
   change:"S'il ne voit pas le bénéfice concret, son engagement reste superficiel. Expliciter le « pourquoi » en amont transforme l'attention.",
   how:"Annoncez l'utilité professionnelle de chaque séquence. Reliez la notion à un problème qu'ils rencontrent. Répondez à « qu'est-ce que ça m'apporte ? » avant le contenu."},
  {h:"Le concept de soi — autonomie", q:"L'adulte se vit comme responsable de ses décisions, pas comme un élève dirigé.",
   change:"Un parcours imposé sans marge de manœuvre le braque ou le fait décrocher. Lui laisser des choix le remobilise.",
   how:"Proposez des options dans le déroulé, recueillez les attentes en début de session, associez-le à la définition de ses propres objectifs."},
  {h:"Le rôle de l'expérience", q:"L'adulte arrive avec un vécu mobilisable, ce n'est pas une page blanche.",
   change:"Ignorer son expérience le frustre et prive la formation d'une matière première. S'appuyer dessus accélère l'ancrage.",
   how:"Démarrez par « qu'avez-vous déjà essayé ? », utilisez leurs cas réels plutôt que des exemples génériques, faites reformuler par les pairs."},
  {h:"La disponibilité à apprendre", q:"L'adulte est prêt quand l'apprentissage répond à un rôle ou un problème réel qu'il vit.",
   change:"Le timing et l'angle comptent autant que le contenu. Un savoir « hors moment » ne s'accroche pas.",
   how:"Reliez chaque notion à une situation professionnelle qu'ils vivent déjà, plutôt qu'à un référentiel abstrait ou un programme arbitraire."},
  {h:"L'orientation vers le problème", q:"L'adulte veut résoudre une situation concrète, pas accumuler un savoir académique.",
   change:"Structurer autour de « savoirs à transmettre » est moins efficace que structurer autour de « problèmes à résoudre ».",
   how:"Partez d'un cas réel et suspendez-y les notions au fur et à mesure du besoin, plutôt que de dérouler un plan théorique suivi d'exemples."},
  {h:"La motivation interne", q:"L'adulte se motive surtout par la satisfaction personnelle et l'estime de soi, pas par la contrainte.",
   change:"Les leviers externes (contrôle, sanction) sont peu efficaces, voire contre-productifs avec un adulte.",
   how:"Valorisez les progrès, donnez du sens plutôt que des obligations, laissez l'autonomie d'application plutôt qu'imposer une seule bonne méthode."}
];
