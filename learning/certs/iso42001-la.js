/* ISO/IEC 42001 Lead Auditor (PECB) : cours complet FR + EN, parcours débutant FR + EN.
   Contenu original ; il ne reproduit ni le texte des normes (ISO/IEC 42001, ISO 19011, ISO/IEC 17021-1, ISO/IEC 42006) ni les supports PECB.
   Les exigences sont reformulées et citées par numéro de clause. Entreprises fictives. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Jour 1", title:"Principes et concepts d'un système de management de l'IA", html:`
<p class="lead">L'ISO/IEC 42001:2023 est la première norme certifiable pour un système de management de l'intelligence artificielle (SMIA). Elle aide un organisme à développer, fournir ou utiliser l'IA de façon responsable. L'auditeur doit d'abord en comprendre la logique.</p>
<h2>Qu'est-ce qu'un SMIA ?</h2>
<p>C'est l'ensemble des politiques, objectifs, processus, rôles et contrôles qu'un organisme met en place pour maîtriser ses systèmes d'IA tout au long de leur cycle de vie. Comme l'ISO/IEC 27001 pour la sécurité, l'ISO/IEC 42001 suit la <b>structure harmonisée</b> des normes de systèmes de management (clauses 4 à 10) et le cycle PDCA.</p>
<h2>Les rôles d'un organisme vis-à-vis de l'IA</h2>
${T(["Rôle","Exemple"],[
["Fournisseur d'IA","Une jeune entreprise qui développe un modèle de détection de fraude et le vend aux banques."],
["Producteur ou développeur","L'équipe interne qui entraîne le modèle."],
["Client ou utilisateur","Une banque qui utilise ce modèle dans ses opérations."],
["Partenaire","Le fournisseur de données ou d'infrastructure en ligne."],
["Personne concernée","Le client de la banque dont la transaction est bloquée."]])}
<p>Le rôle de l'organisme oriente les exigences qui s'appliquent le plus. Un utilisateur d'IA n'a pas les mêmes responsabilités qu'un développeur.</p>
<h2>Les notions propres à l'IA</h2>
<ul><li><b>Système d'IA</b> : système qui produit des résultats (prédictions, contenus, recommandations, décisions) pour des objectifs définis.</li><li><b>Analyse d'impact du système d'IA</b> : évaluation des conséquences possibles pour les personnes, les groupes et la société.</li><li><b>Transparence, explicabilité, équité, robustesse, responsabilité</b> : objectifs typiques d'une IA digne de confiance.</li></ul>
<h2>Les normes de la famille</h2>
${T(["Norme","Rôle"],[
["<b>ISO/IEC 42001:2023</b>","Exigences du SMIA : le référentiel d'audit."],
["ISO/IEC 22989","Concepts et vocabulaire de l'IA."],
["ISO/IEC 23894","Lignes directrices pour le management du risque lié à l'IA."],
["ISO/IEC 42005","Lignes directrices pour l'analyse d'impact des systèmes d'IA."],
["ISO 19011","Lignes directrices pour l'audit des systèmes de management."],
["ISO/IEC 17021-1 et ISO/IEC 42006","Exigences pour les organismes qui certifient (42006 est spécifique au SMIA)."]])}
<div class="box"><h4>Fil rouge : Dakar Santé Numérique (fictive)</h4><p>Cette entreprise développe un outil d'IA qui aide les infirmiers à trier les patients aux urgences. Elle vise la certification ISO/IEC 42001. Nous suivrons son audit tout au long du cours.</p></div>
`},
{ id:"m2", day:"Jour 1", title:"Les exigences de l'ISO/IEC 42001 (clauses 4 à 10 et Annexe A)", html:`
<p class="lead">Ce module parcourt les exigences comme le fait un auditeur : pour chaque clause, quelle preuve demander ?</p>
<h2>Clauses 4 à 10</h2>
${T(["Clause","Ce qui est exigé (reformulé)","Preuve typique"],[
["4 Contexte","Enjeux internes et externes, rôle vis-à-vis de l'IA, parties intéressées et leurs attentes, périmètre du SMIA.","Analyse de contexte, document de périmètre."],
["5 Leadership","Engagement de la direction, politique IA, rôles et responsabilités attribués.","Politique IA signée, organigramme, comptes rendus."],
["6 Planification","Risques et opportunités ; appréciation et traitement des risques liés à l'IA ; <b>analyse d'impact des systèmes d'IA (6.1.4)</b> ; déclaration d'applicabilité ; objectifs IA mesurables.","Méthode de risque, registre, analyses d'impact, DdA, objectifs."],
["7 Support","Ressources, compétences, sensibilisation, communication, information documentée.","Plans de formation, preuves de compétence."],
["8 Fonctionnement","Mise en œuvre des processus, appréciation et traitement des risques à intervalles planifiés, analyses d'impact réalisées.","Dossiers de projets IA, résultats d'analyses."],
["9 Évaluation des performances","Surveillance et mesure, audit interne, revue de direction.","Indicateurs, rapports d'audit interne, compte rendu de revue."],
["10 Amélioration","Amélioration continue, non-conformités et actions correctives.","Registre des NC, analyses de cause."]])}
<div class="box key"><h4>Comme en ISO/IEC 27001</h4><p>Les clauses 4 à 10 sont <b>toutes obligatoires</b>. Seules les mesures de l'Annexe A peuvent être exclues, avec justification dans la déclaration d'applicabilité.</p></div>
<h2>L'Annexe A : 38 mesures en 9 thèmes</h2>
${T(["Thème","Exemples de mesures (reformulés)"],[
["A.2 Politiques relatives à l'IA","Politique IA, alignement avec les autres politiques, revue."],
["A.3 Organisation interne","Rôles et responsabilités, signalement des préoccupations."],
["A.4 Ressources des systèmes d'IA","Inventaire des données, outils, infrastructures et compétences."],
["A.5 Évaluation des impacts","Processus d'analyse d'impact, documentation, impacts sur les personnes et la société."],
["A.6 Cycle de vie du système d'IA","Objectifs de développement responsable, conception, vérification et validation, déploiement, exploitation et surveillance, documentation technique, journaux."],
["A.7 Données pour les systèmes d'IA","Acquisition, qualité, provenance, préparation des données."],
["A.8 Information des parties intéressées","Documentation pour les utilisateurs, signalement des incidents, communication."],
["A.9 Utilisation des systèmes d'IA","Processus d'usage responsable, objectifs, usage prévu."],
["A.10 Relations avec les tiers","Répartition des responsabilités, fournisseurs, clients."]])}
<p>L'<b>Annexe B</b> donne des conseils de mise en œuvre, l'<b>Annexe C</b> des objectifs et sources de risque possibles, l'<b>Annexe D</b> l'usage du SMIA selon les secteurs.</p>
<h2>Exemple</h2>
<p>Chez Dakar Santé Numérique, l'auditeur demande l'analyse d'impact de l'outil de tri : effets possibles d'une erreur de priorité sur un patient, sur des groupes (personnes âgées, enfants), mesures prévues (validation par l'infirmier, journalisation, alertes).</p>
`},
{ id:"m3", day:"Jour 2", title:"Concepts et principes fondamentaux de l'audit", html:`
<p class="lead">Auditer, c'est comparer des preuves objectives à des critères pour en tirer des constats et une conclusion. Les principes de l'ISO 19011 s'appliquent à tout audit de système de management, y compris le SMIA.</p>
<h2>Types d'audit</h2>
${T(["Type","Qui audite","Exemple"],[
["Première partie","L'organisme lui-même (audit interne)","Dakar Santé Numérique audite son SMIA avant la certification."],
["Deuxième partie","Un client audite son fournisseur","Un hôpital audite l'éditeur de l'outil de tri."],
["Tierce partie","Un organisme de certification indépendant","Audit de certification ISO/IEC 42001."]])}
<h2>Les sept principes de l'audit (ISO 19011)</h2>
<ol><li><b>Intégrité</b> : honnêteté, diligence, impartialité.</li><li><b>Présentation impartiale</b> : rapporter fidèlement, y compris les divergences.</li><li><b>Conscience professionnelle</b> : diligence et jugement.</li><li><b>Confidentialité</b> : protéger l'information obtenue.</li><li><b>Indépendance</b> : pas d'auto-évaluation, pas de conflit d'intérêts.</li><li><b>Approche fondée sur la preuve</b> : conclusions vérifiables, échantillonnage raisonné.</li><li><b>Approche par les risques</b> : concentrer l'effort sur ce qui compte.</li></ol>
<h2>Preuves et constats</h2>
${T(["Notion","Définition simple"],[
["Critère d'audit","Exigence de référence (clause, politique, loi)."],
["Preuve d'audit","Enregistrement, déclaration de fait ou information vérifiable."],
["Constat","Résultat de la comparaison preuve / critère : conformité, non-conformité, opportunité d'amélioration."],
["Conclusion","Synthèse de l'équipe après examen de tous les constats."]])}
<h2>Les règles de l'organisme de certification</h2>
<p>L'ISO/IEC 17021-1 fixe les règles générales (impartialité, compétence, cycle de certification). L'<b>ISO/IEC 42006</b> les complète pour le SMIA : compétences exigées des auditeurs en IA, calcul du temps d'audit, points spécifiques à vérifier.</p>
<div class="box key"><h4>Retenir</h4><p>On audite <b>contre</b> l'ISO/IEC 42001, <b>selon</b> l'ISO 19011, et l'organisme travaille <b>sous</b> l'ISO/IEC 17021-1 et l'ISO/IEC 42006.</p></div>
`},
{ id:"m4", day:"Jour 2", title:"Préparer un audit ISO/IEC 42001", html:`
<p class="lead">Un audit bien préparé est à moitié réussi. La préparation couvre l'accord avec l'audité, l'étude documentaire, l'étape 1 et le plan d'audit.</p>
<h2>Déclencher l'audit</h2>
<ul><li>Confirmer objectifs, champ, critères et faisabilité avec l'audité.</li><li>Désigner l'équipe : responsable d'équipe, auditeurs, éventuellement un expert technique en IA.</li><li>Vérifier les compétences (IA, domaine d'application, ISO/IEC 42001) et l'absence de conflit d'intérêts.</li></ul>
<h2>L'étape 1 de la certification</h2>
<p>Elle vérifie que le SMIA est prêt à être audité : périmètre, politique IA, méthode de risque, analyses d'impact, déclaration d'applicabilité, audit interne et revue de direction réalisés. Elle se conclut par un rapport qui signale les points pouvant devenir des non-conformités à l'étape 2.</p>
<h2>Le plan d'audit</h2>
${T(["Élément","Exemple"],[
["Objectifs et champ","Certification initiale du SMIA couvrant le développement et l'exploitation de l'outil de tri."],
["Critères","ISO/IEC 42001:2023, politique IA interne, obligations légales en santé et en données personnelles."],
["Programme horaire","Jour 1 : direction, risques et impacts. Jour 2 : cycle de vie et données. Jour 3 : exploitation, incidents, audit interne."],
["Ressources et rôles","Responsable d'équipe, auditeur, expert IA."],
["Méthodes","Entretiens, revue de documents, observation, échantillonnage de dossiers et de journaux."]])}
<h2>Les documents de travail</h2>
<p>Listes de contrôle, plans d'échantillonnage, formulaires de constat. Ils guident sans enfermer : l'auditeur suit les preuves là où elles mènent.</p>
<div class="box"><h4>Exemple de questions préparées</h4><ul><li>6.1.4 : montrez-moi l'analyse d'impact de l'outil de tri et sa dernière revue.</li><li>A.7 : comment vérifiez-vous la provenance et la qualité des données d'entraînement ?</li><li>A.6 : qui approuve une nouvelle version du modèle, sur quels tests ?</li></ul></div>
`},
{ id:"m5", day:"Jour 3", title:"Réaliser un audit ISO/IEC 42001", html:`
<p class="lead">Sur site (ou à distance), l'équipe collecte des preuves, les vérifie, rédige les constats et partage les résultats avec l'audité au fil de l'audit.</p>
<h2>Le déroulement</h2>
<ol><li><b>Réunion d'ouverture</b> : présenter l'équipe, le plan, les méthodes, la confidentialité, la façon de communiquer.</li><li><b>Collecte des preuves</b> : entretiens, documents, observation, échantillonnage.</li><li><b>Points quotidiens</b> de l'équipe et avec l'audité.</li><li><b>Rédaction des constats</b>.</li><li><b>Préparation des conclusions</b>.</li></ol>
<h2>Collecter des preuves sur un SMIA</h2>
${T(["Méthode","Exemple chez Dakar Santé Numérique"],[
["Entretien","Interroger la responsable du produit sur l'usage prévu et les limites de l'outil."],
["Revue de documents","Analyse d'impact, fiche technique du modèle, procédure de mise en production."],
["Observation","Voir un infirmier utiliser l'outil et vérifier qu'il peut modifier la priorité proposée."],
["Échantillonnage","Prendre 10 versions du modèle et vérifier tests et approbation pour chacune."],
["Réexécution","Refaire une requête sur les journaux pour compter les alertes de dérive traitées."]])}
<h2>Rédiger une non-conformité</h2>
<p>Une NC bien rédigée contient : l'<b>exigence</b> (clause ou mesure), la <b>preuve</b> objective, l'<b>énoncé</b> de l'écart. Elle est factuelle, vérifiable, reconnue par l'audité si possible.</p>
<div class="box"><h4>Exemple</h4><p><b>Exigence</b> : clause 8 et mesure A.6 (vérification et validation), procédure interne de mise en production § 3. <b>Preuve</b> : sur 10 versions du modèle déployées en 2026, 3 n'ont aucun rapport de validation. <b>Énoncé</b> : des versions du modèle ont été mises en production sans la validation exigée par l'organisme.</p></div>
<h2>Majeure ou mineure ?</h2>
${T(["Classement","Critère habituel"],[
["Majeure","Absence ou défaillance d'une exigence qui remet en cause la capacité du SMIA à atteindre ses résultats (par exemple aucune analyse d'impact, aucun audit interne)."],
["Mineure","Défaillance ponctuelle qui ne remet pas en cause le système."],
["Opportunité d'amélioration","Pas d'écart, mais une piste utile."]])}
`},
{ id:"m6", day:"Jour 4", title:"Clôturer un audit ISO/IEC 42001", html:`
<p class="lead">La clôture transforme les constats en conclusion, en rapport et en recommandation de certification, puis organise le suivi des actions.</p>
<h2>Préparer les conclusions</h2>
<p>L'équipe revoit tous les constats, confirme les classements, vérifie que les objectifs de l'audit sont atteints et prépare sa recommandation : certification, certification après vérification des actions, ou refus.</p>
<h2>La réunion de clôture</h2>
<ul><li>Rappeler le champ et les critères.</li><li>Présenter les constats, en commençant par les points forts.</li><li>Expliquer le classement des NC et les délais de réponse.</li><li>Noter les divergences non résolues.</li><li>Rappeler que la décision de certification appartient à l'organisme, pas à l'équipe.</li></ul>
<h2>Le rapport d'audit</h2>
${T(["Rubrique","Contenu"],[
["Identification","Audité, dates, équipe, champ, critères."],
["Synthèse","Conclusion sur la conformité et l'efficacité du SMIA."],
["Constats","NC (avec exigence, preuve, énoncé), points forts, opportunités."],
["Recommandation","Proposition à l'organisme de certification."],
["Suite","Délais pour les plans d'action, audit de suivi éventuel."]])}
<h2>Les actions de l'audité</h2>
<p>Pour chaque NC, l'audité propose une <b>correction</b> (réparer l'écart immédiat), une <b>analyse de cause</b> et une <b>action corrective</b> (éviter la répétition). Pour une NC majeure, l'organisme vérifie en général la mise en œuvre avant de certifier, parfois par un audit complémentaire.</p>
<div class="box key"><h4>À retenir</h4><p>L'auditeur évalue le plan d'action ; il ne le rédige pas à la place de l'audité, sinon il perd son indépendance.</p></div>
`},
{ id:"m7", day:"Jour 4", title:"Gérer un programme d'audit ISO/IEC 42001", html:`
<p class="lead">Un programme d'audit organise l'ensemble des audits sur une période : audits internes d'un organisme, ou cycle de certification d'un organisme certificateur.</p>
<h2>Le cycle de certification</h2>
${T(["Année","Audit"],[
["Année 0","Audit initial : étape 1 puis étape 2 ; décision de certification."],
["Année 1","Audit de surveillance (échantillon d'exigences, actions des NC précédentes)."],
["Année 2","Audit de surveillance."],
["Année 3","Audit de renouvellement avant l'échéance du certificat."]])}
<h2>Gérer le programme (ISO 19011, clause 5)</h2>
<ol><li>Fixer les objectifs du programme.</li><li>Identifier et évaluer les risques et opportunités du programme (compétences, disponibilité, nouveautés réglementaires).</li><li>Établir le programme : étendue, ressources, calendrier.</li><li>Le mettre en œuvre : désigner les équipes, gérer les résultats.</li><li>Le surveiller et l'améliorer.</li></ol>
<h2>Les compétences des auditeurs de SMIA</h2>
<p>Connaissance de l'ISO/IEC 42001 et des principes d'audit, compréhension de l'IA (cycle de vie, données, risques propres), connaissance du secteur et du cadre légal. L'ISO/IEC 42006 précise ces attentes pour les organismes de certification.</p>
<h2>Particularités du SMIA</h2>
<ul><li>Les systèmes d'IA évoluent vite : surveiller les nouvelles versions et les changements de fournisseurs entre deux audits.</li><li>Les réglementations sur l'IA évoluent : mettre à jour les critères.</li><li>Les impacts touchent des personnes extérieures : vérifier la communication et le traitement des réclamations.</li></ul>
<div class="box"><h4>Niveaux de certification PECB</h4><p>Le même examen ouvre plusieurs titres selon l'expérience : Provisional Auditor, Auditor, Lead Auditor, Senior Lead Auditor (voir la page Examen).</p></div>
`}
];

const exam = `
<p class="lead">Ces informations résument ce que PECB publie sur la certification. Vérifiez toujours la version à jour sur pecb.com avant de vous inscrire.</p>
<h2>Pourquoi le Lead Auditor ?</h2>
<p>PECB propose aussi un ISO/IEC 42001 Lead Implementer. Pour un auditeur SI, le <b>Lead Auditor</b> est le plus utile : il valorise la capacité à auditer un SMIA, en continuité avec le cours ISO/IEC 27001 Lead Auditor de ce site.</p>
<h2>La formation PECB</h2>
<p>5 jours : jour 1 SMIA et ISO/IEC 42001 ; jour 2 principes de l'audit, préparation et déclenchement ; jour 3 activités d'audit sur site ; jour 4 clôture ; jour 5 examen.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">3 h</span><span class="t">de durée</span><span class="d">Format publié par PECB</span></div>
<div class="card"><span class="stat">QCM</span><span class="t">sur scénarios</span><span class="d">Nombre exact de questions : voir pecb.com</span></div>
<div class="card"><span class="stat">70 %</span><span class="t">pour réussir</span><span class="d">Seuil habituel PECB</span></div>
</div>
<h2>Les 7 domaines de compétence</h2>
${T(["Domaine","Module du site"],[
["1. Principes et concepts fondamentaux d'un SMIA","1"],
["2. Exigences du SMIA","2"],
["3. Concepts et principes fondamentaux de l'audit","3"],
["4. Préparation d'un audit ISO/IEC 42001","4"],
["5. Réalisation d'un audit ISO/IEC 42001","5"],
["6. Clôture d'un audit ISO/IEC 42001","6"],
["7. Gestion d'un programme d'audit ISO/IEC 42001","7"]])}
<h2>Les niveaux de certification</h2>
${T(["Titre","Expérience professionnelle","Expérience d'audit"],[
["Provisional Auditor","Aucune","Aucune"],
["Auditor","2 ans (dont 1 en IA)","200 heures"],
["<b>Lead Auditor</b>","5 ans (dont 2 en IA)","300 heures"],
["Senior Lead Auditor","10 ans (dont 7 en IA)","1 000 heures"]])}
<h2>Méthode</h2>
<ol><li>Identifiez l'étape de l'audit concernée par la question.</li><li>Demandez-vous qui décide : équipe, responsable d'équipe, organisme, audité.</li><li>Préférez la réponse fondée sur une preuve et une exigence.</li><li>Placez des onglets dans votre norme : 4.3, 6.1.2 à 6.1.4, 9.2, 9.3, 10.2, Annexe A.</li></ol>
`;

CERTS.push({
  id:"iso42001-la", title:"ISO/IEC 42001 Lead Auditor", org:"PECB",
  intro:"Préparation à la certification PECB ISO/IEC 42001 Lead Auditor : comprendre un système de management de l'IA et l'auditer selon l'ISO 19011 et l'ISO/IEC 17021-1, de la préparation au suivi.",
  examMinutes:180, examQuestions:80, passMark:70,
  modules, exam, questions:[]
});

const modulesEn = [
{ day:"Day 1", title:"Principles and concepts of an AI management system", html:`
<p class="lead">ISO/IEC 42001:2023 is the first certifiable standard for an artificial intelligence management system (AIMS). It helps an organization develop, provide or use AI responsibly. The auditor must first understand its logic.</p>
<h2>What is an AIMS?</h2>
<p>It is the set of policies, objectives, processes, roles and controls an organization puts in place to manage its AI systems throughout their lifecycle. Like ISO/IEC 27001 for security, ISO/IEC 42001 follows the <b>harmonized structure</b> of management system standards (clauses 4 to 10) and the PDCA cycle.</p>
<h2>An organization's roles regarding AI</h2>
${T(["Role","Example"],[
["AI provider","A start-up that develops a fraud detection model and sells it to banks."],
["Producer or developer","The internal team that trains the model."],
["Customer or user","A bank that uses this model in its operations."],
["Partner","The data or cloud infrastructure provider."],
["Affected person","The bank customer whose transaction is blocked."]])}
<p>The organization's role drives which requirements matter most. An AI user does not have the same responsibilities as a developer.</p>
<h2>AI-specific notions</h2>
<ul><li><b>AI system</b>: system that produces outputs (predictions, content, recommendations, decisions) for defined objectives.</li><li><b>AI system impact assessment</b>: assessment of possible consequences for individuals, groups and society.</li><li><b>Transparency, explainability, fairness, robustness, accountability</b>: typical objectives of trustworthy AI.</li></ul>
<h2>The family of standards</h2>
${T(["Standard","Role"],[
["<b>ISO/IEC 42001:2023</b>","AIMS requirements: the audit criteria."],
["ISO/IEC 22989","AI concepts and terminology."],
["ISO/IEC 23894","Guidance on AI risk management."],
["ISO/IEC 42005","Guidance on AI system impact assessment."],
["ISO 19011","Guidelines for auditing management systems."],
["ISO/IEC 17021-1 and ISO/IEC 42006","Requirements for certification bodies (42006 is AIMS-specific)."]])}
<div class="box"><h4>Running example: Dakar Santé Numérique (fictitious)</h4><p>This company develops an AI tool that helps nurses triage patients in emergency departments. It is seeking ISO/IEC 42001 certification. We will follow its audit throughout the course.</p></div>
`},
{ day:"Day 1", title:"ISO/IEC 42001 requirements (clauses 4 to 10 and Annex A)", html:`
<p class="lead">This module walks through the requirements as an auditor does: for each clause, what evidence to ask for?</p>
<h2>Clauses 4 to 10</h2>
${T(["Clause","What is required (reworded)","Typical evidence"],[
["4 Context","Internal and external issues, role regarding AI, interested parties and their expectations, AIMS scope.","Context analysis, scope document."],
["5 Leadership","Top management commitment, AI policy, assigned roles and responsibilities.","Signed AI policy, organization chart, minutes."],
["6 Planning","Risks and opportunities; AI risk assessment and treatment; <b>AI system impact assessment (6.1.4)</b>; statement of applicability; measurable AI objectives.","Risk method, register, impact assessments, SoA, objectives."],
["7 Support","Resources, competence, awareness, communication, documented information.","Training plans, evidence of competence."],
["8 Operation","Process implementation, risk assessment and treatment at planned intervals, impact assessments performed.","AI project files, assessment results."],
["9 Performance evaluation","Monitoring and measurement, internal audit, management review.","Indicators, internal audit reports, review minutes."],
["10 Improvement","Continual improvement, nonconformities and corrective actions.","NC register, root cause analyses."]])}
<div class="box key"><h4>As in ISO/IEC 27001</h4><p>Clauses 4 to 10 are <b>all mandatory</b>. Only Annex A controls can be excluded, with justification in the statement of applicability.</p></div>
<h2>Annex A: 38 controls in 9 themes</h2>
${T(["Theme","Example controls (reworded)"],[
["A.2 Policies related to AI","AI policy, alignment with other policies, review."],
["A.3 Internal organization","Roles and responsibilities, reporting of concerns."],
["A.4 Resources for AI systems","Inventory of data, tools, infrastructure and skills."],
["A.5 Assessing impacts","Impact assessment process, documentation, impacts on individuals and society."],
["A.6 AI system lifecycle","Responsible development objectives, design, verification and validation, deployment, operation and monitoring, technical documentation, logs."],
["A.7 Data for AI systems","Acquisition, quality, provenance, data preparation."],
["A.8 Information for interested parties","User documentation, incident reporting, communication."],
["A.9 Use of AI systems","Responsible use process, objectives, intended use."],
["A.10 Third-party relationships","Allocation of responsibilities, suppliers, customers."]])}
<p><b>Annex B</b> gives implementation guidance, <b>Annex C</b> possible objectives and risk sources, <b>Annex D</b> use of the AIMS across sectors.</p>
<h2>Example</h2>
<p>At Dakar Santé Numérique, the auditor asks for the impact assessment of the triage tool: possible effects of a wrong priority on a patient, on groups (elderly people, children), planned measures (nurse validation, logging, alerts).</p>
`},
{ day:"Day 2", title:"Fundamental audit concepts and principles", html:`
<p class="lead">Auditing means comparing objective evidence with criteria to draw findings and a conclusion. ISO 19011 principles apply to any management system audit, including an AIMS.</p>
<h2>Audit types</h2>
${T(["Type","Who audits","Example"],[
["First party","The organization itself (internal audit)","Dakar Santé Numérique audits its AIMS before certification."],
["Second party","A customer audits its supplier","A hospital audits the triage tool vendor."],
["Third party","An independent certification body","ISO/IEC 42001 certification audit."]])}
<h2>The seven audit principles (ISO 19011)</h2>
<ol><li><b>Integrity</b>: honesty, diligence, impartiality.</li><li><b>Fair presentation</b>: report truthfully, including disagreements.</li><li><b>Due professional care</b>: diligence and judgement.</li><li><b>Confidentiality</b>: protect information obtained.</li><li><b>Independence</b>: no self-review, no conflict of interest.</li><li><b>Evidence-based approach</b>: verifiable conclusions, reasoned sampling.</li><li><b>Risk-based approach</b>: focus effort on what matters.</li></ol>
<h2>Evidence and findings</h2>
${T(["Notion","Simple definition"],[
["Audit criterion","Reference requirement (clause, policy, law)."],
["Audit evidence","Records, statements of fact or verifiable information."],
["Finding","Result of comparing evidence with criteria: conformity, nonconformity, opportunity for improvement."],
["Conclusion","The team's summary after reviewing all findings."]])}
<h2>Certification body rules</h2>
<p>ISO/IEC 17021-1 sets the general rules (impartiality, competence, certification cycle). <b>ISO/IEC 42006</b> adds AIMS-specific requirements: auditor competence in AI, audit time calculation, specific points to check.</p>
<div class="box key"><h4>Remember</h4><p>You audit <b>against</b> ISO/IEC 42001, <b>following</b> ISO 19011, and the body works <b>under</b> ISO/IEC 17021-1 and ISO/IEC 42006.</p></div>
`},
{ day:"Day 2", title:"Preparing an ISO/IEC 42001 audit", html:`
<p class="lead">A well-prepared audit is half done. Preparation covers agreement with the auditee, document review, stage 1 and the audit plan.</p>
<h2>Initiating the audit</h2>
<ul><li>Confirm objectives, scope, criteria and feasibility with the auditee.</li><li>Appoint the team: team leader, auditors, possibly an AI technical expert.</li><li>Check competence (AI, application domain, ISO/IEC 42001) and absence of conflicts of interest.</li></ul>
<h2>Certification stage 1</h2>
<p>It checks that the AIMS is ready to be audited: scope, AI policy, risk method, impact assessments, statement of applicability, internal audit and management review performed. It ends with a report flagging points that could become nonconformities at stage 2.</p>
<h2>The audit plan</h2>
${T(["Element","Example"],[
["Objectives and scope","Initial certification of the AIMS covering development and operation of the triage tool."],
["Criteria","ISO/IEC 42001:2023, internal AI policy, legal obligations in health and personal data."],
["Schedule","Day 1: management, risks and impacts. Day 2: lifecycle and data. Day 3: operation, incidents, internal audit."],
["Resources and roles","Team leader, auditor, AI expert."],
["Methods","Interviews, document review, observation, sampling of files and logs."]])}
<h2>Work documents</h2>
<p>Checklists, sampling plans, finding forms. They guide without confining: the auditor follows the evidence where it leads.</p>
<div class="box"><h4>Sample prepared questions</h4><ul><li>6.1.4: show me the triage tool's impact assessment and its last review.</li><li>A.7: how do you check the provenance and quality of training data?</li><li>A.6: who approves a new model version, based on which tests?</li></ul></div>
`},
{ day:"Day 3", title:"Conducting an ISO/IEC 42001 audit", html:`
<p class="lead">On site (or remotely), the team collects evidence, verifies it, writes findings and shares results with the auditee as the audit progresses.</p>
<h2>The sequence</h2>
<ol><li><b>Opening meeting</b>: introduce the team, plan, methods, confidentiality, communication arrangements.</li><li><b>Evidence collection</b>: interviews, documents, observation, sampling.</li><li><b>Daily briefings</b> within the team and with the auditee.</li><li><b>Writing findings</b>.</li><li><b>Preparing conclusions</b>.</li></ol>
<h2>Collecting evidence on an AIMS</h2>
${T(["Method","Example at Dakar Santé Numérique"],[
["Interview","Ask the product manager about the tool's intended use and limits."],
["Document review","Impact assessment, model technical sheet, release procedure."],
["Observation","Watch a nurse use the tool and check they can change the proposed priority."],
["Sampling","Take 10 model versions and check testing and approval for each."],
["Re-performance","Re-run a log query to count drift alerts handled."]])}
<h2>Writing a nonconformity</h2>
<p>A well-written NC contains: the <b>requirement</b> (clause or control), the objective <b>evidence</b>, the <b>statement</b> of the gap. It is factual, verifiable and, where possible, acknowledged by the auditee.</p>
<div class="box"><h4>Example</h4><p><b>Requirement</b>: clause 8 and control A.6 (verification and validation), internal release procedure § 3. <b>Evidence</b>: of 10 model versions deployed in 2026, 3 have no validation report. <b>Statement</b>: model versions were released without the validation required by the organization.</p></div>
<h2>Major or minor?</h2>
${T(["Grade","Usual criterion"],[
["Major","Absence or failure of a requirement that calls into question the AIMS's ability to achieve its outcomes (for example no impact assessment, no internal audit)."],
["Minor","Isolated failure that does not call the system into question."],
["Opportunity for improvement","No gap, but a useful suggestion."]])}
`},
{ day:"Day 4", title:"Closing an ISO/IEC 42001 audit", html:`
<p class="lead">Closing turns findings into a conclusion, a report and a certification recommendation, then organizes follow-up of actions.</p>
<h2>Preparing conclusions</h2>
<p>The team reviews all findings, confirms grades, checks that audit objectives are met and prepares its recommendation: certification, certification after verifying actions, or refusal.</p>
<h2>The closing meeting</h2>
<ul><li>Recall scope and criteria.</li><li>Present findings, starting with strengths.</li><li>Explain NC grading and response deadlines.</li><li>Record unresolved disagreements.</li><li>Remind that the certification decision belongs to the body, not the team.</li></ul>
<h2>The audit report</h2>
${T(["Section","Content"],[
["Identification","Auditee, dates, team, scope, criteria."],
["Summary","Conclusion on AIMS conformity and effectiveness."],
["Findings","NCs (with requirement, evidence, statement), strengths, opportunities."],
["Recommendation","Proposal to the certification body."],
["Next steps","Deadlines for action plans, possible follow-up audit."]])}
<h2>The auditee's actions</h2>
<p>For each NC, the auditee proposes a <b>correction</b> (fix the immediate gap), a <b>root cause analysis</b> and a <b>corrective action</b> (prevent recurrence). For a major NC, the body usually verifies implementation before certifying, sometimes through a special audit.</p>
<div class="box key"><h4>Remember</h4><p>The auditor evaluates the action plan; they do not write it for the auditee, or they lose independence.</p></div>
`},
{ day:"Day 4", title:"Managing an ISO/IEC 42001 audit programme", html:`
<p class="lead">An audit programme organizes all audits over a period: an organization's internal audits, or a certification body's certification cycle.</p>
<h2>The certification cycle</h2>
${T(["Year","Audit"],[
["Year 0","Initial audit: stage 1 then stage 2; certification decision."],
["Year 1","Surveillance audit (sample of requirements, previous NC actions)."],
["Year 2","Surveillance audit."],
["Year 3","Recertification audit before the certificate expires."]])}
<h2>Managing the programme (ISO 19011, clause 5)</h2>
<ol><li>Set programme objectives.</li><li>Identify and assess programme risks and opportunities (skills, availability, regulatory changes).</li><li>Establish the programme: extent, resources, schedule.</li><li>Implement it: appoint teams, manage results.</li><li>Monitor and improve it.</li></ol>
<h2>AIMS auditor competence</h2>
<p>Knowledge of ISO/IEC 42001 and audit principles, understanding of AI (lifecycle, data, specific risks), knowledge of the sector and legal framework. ISO/IEC 42006 details these expectations for certification bodies.</p>
<h2>AIMS specifics</h2>
<ul><li>AI systems change fast: watch new versions and supplier changes between audits.</li><li>AI regulations change: update criteria.</li><li>Impacts reach outside people: check communication and complaint handling.</li></ul>
<div class="box"><h4>PECB certification levels</h4><p>The same exam leads to several titles depending on experience: Provisional Auditor, Auditor, Lead Auditor, Senior Lead Auditor (see the Exam page).</p></div>
`}
];

const examEn = `
<p class="lead">This summarizes what PECB publishes about the certification. Always check the current version on pecb.com before registering.</p>
<h2>Why Lead Auditor?</h2>
<p>PECB also offers an ISO/IEC 42001 Lead Implementer. For an IS auditor, the <b>Lead Auditor</b> is most useful: it shows the ability to audit an AIMS, in continuity with this site's ISO/IEC 27001 Lead Auditor course.</p>
<h2>The PECB training</h2>
<p>5 days: day 1 AIMS and ISO/IEC 42001; day 2 audit principles, preparation and initiation; day 3 on-site audit activities; day 4 closing; day 5 exam.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">3 h</span><span class="t">duration</span><span class="d">Format published by PECB</span></div>
<div class="card"><span class="stat">MCQ</span><span class="t">scenario-based</span><span class="d">Exact question count: see pecb.com</span></div>
<div class="card"><span class="stat">70%</span><span class="t">to pass</span><span class="d">Usual PECB threshold</span></div>
</div>
<h2>The 7 competency domains</h2>
${T(["Domain","Site module"],[
["1. Fundamental principles and concepts of an AIMS","1"],
["2. AIMS requirements","2"],
["3. Fundamental audit concepts and principles","3"],
["4. Preparing an ISO/IEC 42001 audit","4"],
["5. Conducting an ISO/IEC 42001 audit","5"],
["6. Closing an ISO/IEC 42001 audit","6"],
["7. Managing an ISO/IEC 42001 audit programme","7"]])}
<h2>Certification levels</h2>
${T(["Title","Professional experience","Audit experience"],[
["Provisional Auditor","None","None"],
["Auditor","2 years (1 in AI)","200 hours"],
["<b>Lead Auditor</b>","5 years (2 in AI)","300 hours"],
["Senior Lead Auditor","10 years (7 in AI)","1,000 hours"]])}
<h2>Method</h2>
<ol><li>Identify the audit stage the question is about.</li><li>Ask who decides: team, team leader, body, auditee.</li><li>Prefer the answer based on evidence and a requirement.</li><li>Tab your standard: 4.3, 6.1.2 to 6.1.4, 9.2, 9.3, 10.2, Annex A.</li></ol>
`;

const c = CERTS.find(x => x.id === "iso42001-la");
c.en = { title:"ISO/IEC 42001 Lead Auditor", intro:"Preparation for the PECB ISO/IEC 42001 Lead Auditor certification: understanding an AI management system and auditing it following ISO 19011 and ISO/IEC 17021-1, from preparation to follow-up.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

PAS("iso42001-la", [
{voc:[["SMIA","Système de management de l'IA : règles, rôles et processus pour maîtriser l'IA."],["Système d'IA","Système qui produit prédictions, contenus ou décisions."],["Partie intéressée","Personne ou organisation concernée : patients, régulateur, clients."],["Structure harmonisée","Plan commun des normes de management (clauses 4 à 10)."]],
ex:`<p>Une banque fictive, <b>Banque Kaïra</b>, achète un modèle de détection de fraude à un éditeur. Pour l'ISO/IEC 42001, elle est <b>utilisatrice</b> d'IA ; l'éditeur est <b>fournisseur</b>. Leurs responsabilités diffèrent : la banque doit surtout encadrer l'usage, l'éditeur le développement.</p>`,
steps:["Identifier le rôle de l'organisme (fournisseur, développeur, utilisateur).","Lister les systèmes d'IA du périmètre.","Repérer les parties intéressées, y compris les personnes touchées par les décisions.","Situer l'ISO/IEC 42001 dans sa famille de normes."],
exo:[["une entreprise qui utilise seulement un outil d'IA acheté peut-elle être certifiée ISO/IEC 42001 ?","<p>Oui. La norme s'applique aux organismes qui développent, fournissent <b>ou utilisent</b> l'IA. Les exigences sont appliquées selon son rôle.</p>"]],
piege:["Croire que la norme ne concerne que les développeurs d'IA.","Confondre l'ISO/IEC 42001 (exigences) et l'ISO/IEC 23894 (lignes directrices sur le risque)."]},
{voc:[["Analyse d'impact (6.1.4)","Évaluation des conséquences possibles d'un système d'IA pour les personnes et la société."],["DdA","Déclaration d'applicabilité : liste des mesures de l'Annexe A retenues ou exclues, avec justification."],["Annexe A","38 mesures de référence en 9 thèmes."],["Information documentée","Document ou enregistrement à tenir à jour."]],
ex:`<p>Banque Kaïra exclut la mesure sur la documentation technique du développement, car elle ne développe pas de modèle. L'auditeur accepte si la justification est cohérente avec son rôle d'utilisatrice, mais vérifie qu'elle exige cette documentation de l'éditeur (A.10).</p>`,
steps:["Parcourir les clauses 4 à 10 : toutes obligatoires.","Repérer l'analyse d'impact (6.1.4), spécifique à l'IA.","Lire la DdA et vérifier les justifications d'exclusion.","Pour chaque mesure retenue, chercher la preuve de mise en œuvre."],
exo:[["L'organisme n'a fait aucune analyse d'impact. Est-ce grave ?","<p>Oui. C'est une exigence centrale (6.1.4 et clause 8). Son absence totale est en général une NC majeure.</p>"]],
piege:["Croire qu'on peut exclure une clause 4 à 10.","Oublier les relations avec les tiers (A.10) quand l'IA est achetée."]},
{voc:[["Audit de tierce partie","Audit par un organisme de certification indépendant."],["Preuve objective","Information vérifiable : enregistrement, observation, fait."],["Indépendance","Ne pas auditer son propre travail."],["Constat","Résultat de la comparaison entre preuve et exigence."]],
ex:`<p>Un auditeur de l'organisme de certification a conseillé Banque Kaïra l'an dernier pour rédiger sa politique IA. Il ne doit pas faire partie de l'équipe d'audit : ce serait auditer son propre travail.</p>`,
steps:["Identifier le type d'audit (1re, 2e, tierce partie).","Appliquer les 7 principes de l'ISO 19011.","Distinguer critère, preuve, constat, conclusion.","Savoir quelle norme régit l'organisme (17021-1, 42006)."],
exo:[["Un responsable affirme oralement que les modèles sont validés. Est-ce une preuve suffisante ?","<p>Une déclaration est une preuve faible. L'auditeur la corrobore par des enregistrements (rapports de validation) ou l'observation.</p>"]],
piege:["Confondre l'ISO 19011 (méthode) et l'ISO/IEC 17021-1 (règles de l'organisme).","Accepter des déclarations sans les vérifier."]},
{voc:[["Étape 1","Revue de préparation : le SMIA est-il prêt pour l'audit complet ?"],["Plan d'audit","Document qui fixe objectifs, champ, critères, horaires et rôles."],["Expert technique","Spécialiste qui aide l'équipe sans être auditeur."],["Liste de contrôle","Aide-mémoire des questions et preuves attendues."]],
ex:`<p>À l'étape 1 chez Banque Kaïra, l'équipe constate que l'audit interne du SMIA n'a pas encore eu lieu. Elle le signale dans son rapport : sans audit interne réalisé avant l'étape 2, ce point deviendra une NC.</p>`,
steps:["Confirmer objectifs, champ et critères.","Composer l'équipe et vérifier compétences et indépendance.","Réaliser l'étape 1 et en rédiger le rapport.","Construire le plan d'audit et les documents de travail."],
exo:[["Pourquoi intégrer un expert en IA à l'équipe ?","<p>Pour comprendre les aspects techniques (modèles, données, tests). Il conseille l'équipe ; les constats restent sous la responsabilité des auditeurs.</p>"]],
piege:["Sauter l'étape 1 dans un audit initial.","Rédiger une liste de contrôle si rigide qu'on ne suit plus les preuves."]},
{voc:[["Réunion d'ouverture","Lancement de l'audit avec l'audité."],["Échantillonnage","Sélection d'éléments à examiner quand on ne peut pas tout voir."],["NC majeure","Écart qui remet en cause le système."],["NC mineure","Écart ponctuel qui ne remet pas en cause le système."]],
ex:`<p>L'auditeur prend 8 alertes de dérive du modèle de fraude. 2 n'ont jamais été analysées. Il rédige une NC mineure sur la mesure A.6 (exploitation et surveillance), avec l'exigence, la preuve (numéros des alertes) et l'énoncé.</p>`,
steps:["Tenir la réunion d'ouverture.","Collecter des preuves par plusieurs méthodes.","Vérifier et recouper les preuves.","Rédiger les constats : exigence, preuve, énoncé.","Classer chaque NC."],
exo:[["Aucun audit interne n'a été réalisé sur le cycle. Majeure ou mineure ?","<p>Majeure : l'absence complète d'un processus exigé (9.2) remet en cause la capacité du système à s'évaluer.</p>"]],
piege:["Rédiger une NC sans preuve précise.","Classer en majeure un cas isolé."]},
{voc:[["Réunion de clôture","Présentation des résultats à l'audité."],["Correction","Action qui répare l'écart immédiat."],["Action corrective","Action qui supprime la cause pour éviter la répétition."],["Recommandation","Proposition de l'équipe à l'organisme sur la certification."]],
ex:`<p>Banque Kaïra demande à l'auditeur de rédiger lui-même son plan d'action. L'auditeur refuse poliment : il évaluera le plan, mais c'est à l'audité de le concevoir.</p>`,
steps:["Revoir tous les constats en équipe.","Préparer la recommandation.","Tenir la réunion de clôture.","Rédiger le rapport.","Évaluer les plans d'action de l'audité."],
exo:[["Qui décide de délivrer le certificat ?","<p>L'organisme de certification, sur la base du rapport et de la recommandation de l'équipe, par une personne qui n'a pas participé à l'audit.</p>"]],
piege:["Annoncer en réunion de clôture que le certificat est accordé.","Confondre correction et action corrective."]},
{voc:[["Programme d'audit","Ensemble des audits planifiés sur une période."],["Audit de surveillance","Audit annuel entre deux renouvellements."],["Renouvellement","Audit qui reconduit le certificat pour un nouveau cycle."],["ISO/IEC 42006","Exigences pour les organismes qui certifient les SMIA."]],
ex:`<p>Entre deux audits, Banque Kaïra change d'éditeur pour son modèle de fraude. Lors de la surveillance, l'auditeur vérifie en priorité l'analyse d'impact du nouveau modèle et les clauses du nouveau contrat.</p>`,
steps:["Fixer les objectifs du programme.","Évaluer les risques du programme.","Planifier ressources et calendrier.","Mettre en œuvre et suivre les résultats.","Améliorer le programme."],
exo:[["Quelle est la durée habituelle d'un cycle de certification ?","<p>Trois ans : audit initial, deux audits de surveillance, puis renouvellement.</p>"]],
piege:["Oublier de mettre à jour les critères quand la réglementation sur l'IA change.","Croire que la surveillance réexamine tout le système à chaque fois."]}
]);

PAS("iso42001-la", [
{voc:[["AIMS","AI management system: rules, roles and processes to manage AI."],["AI system","System producing predictions, content or decisions."],["Interested party","Person or organization concerned: patients, regulator, customers."],["Harmonized structure","Common outline of management system standards (clauses 4 to 10)."]],
ex:`<p>A fictitious bank, <b>Banque Kaïra</b>, buys a fraud detection model from a vendor. Under ISO/IEC 42001, it is an AI <b>user</b>; the vendor is a <b>provider</b>. Their responsibilities differ: the bank mainly frames use, the vendor development.</p>`,
steps:["Identify the organization's role (provider, developer, user).","List AI systems in scope.","Identify interested parties, including people affected by decisions.","Place ISO/IEC 42001 within its family of standards."],
exo:[["can a company that only uses a purchased AI tool be ISO/IEC 42001 certified?","<p>Yes. The standard applies to organizations that develop, provide <b>or use</b> AI. Requirements apply according to its role.</p>"]],
piege:["Believing the standard only concerns AI developers.","Confusing ISO/IEC 42001 (requirements) and ISO/IEC 23894 (risk guidance)."]},
{voc:[["Impact assessment (6.1.4)","Assessment of an AI system's possible consequences for people and society."],["SoA","Statement of applicability: Annex A controls included or excluded, with justification."],["Annex A","38 reference controls in 9 themes."],["Documented information","Document or record to be kept up to date."]],
ex:`<p>Banque Kaïra excludes the control on development technical documentation, since it does not develop models. The auditor accepts if the justification fits its user role, but checks that it requires this documentation from the vendor (A.10).</p>`,
steps:["Go through clauses 4 to 10: all mandatory.","Spot the impact assessment (6.1.4), specific to AI.","Read the SoA and check exclusion justifications.","For each included control, look for evidence of implementation."],
exo:[["The organization has done no impact assessment. Is that serious?","<p>Yes. It is a central requirement (6.1.4 and clause 8). Its complete absence is usually a major NC.</p>"]],
piege:["Believing a clause 4 to 10 can be excluded.","Forgetting third-party relationships (A.10) when AI is purchased."]},
{voc:[["Third-party audit","Audit by an independent certification body."],["Objective evidence","Verifiable information: record, observation, fact."],["Independence","Not auditing your own work."],["Finding","Result of comparing evidence with a requirement."]],
ex:`<p>A certification body auditor advised Banque Kaïra last year on writing its AI policy. They must not be on the audit team: that would mean auditing their own work.</p>`,
steps:["Identify the audit type (1st, 2nd, third party).","Apply the 7 ISO 19011 principles.","Distinguish criterion, evidence, finding, conclusion.","Know which standard governs the body (17021-1, 42006)."],
exo:[["A manager states orally that models are validated. Is that sufficient evidence?","<p>A statement is weak evidence. The auditor corroborates it with records (validation reports) or observation.</p>"]],
piege:["Confusing ISO 19011 (method) and ISO/IEC 17021-1 (body rules).","Accepting statements without verifying them."]},
{voc:[["Stage 1","Readiness review: is the AIMS ready for the full audit?"],["Audit plan","Document setting objectives, scope, criteria, schedule and roles."],["Technical expert","Specialist who helps the team without being an auditor."],["Checklist","Reminder of questions and expected evidence."]],
ex:`<p>At stage 1 at Banque Kaïra, the team finds that the AIMS internal audit has not yet taken place. It flags it in its report: without an internal audit before stage 2, this will become an NC.</p>`,
steps:["Confirm objectives, scope and criteria.","Form the team and check competence and independence.","Perform stage 1 and write its report.","Build the audit plan and work documents."],
exo:[["Why include an AI expert in the team?","<p>To understand technical aspects (models, data, tests). They advise the team; findings remain the auditors' responsibility.</p>"]],
piege:["Skipping stage 1 in an initial audit.","Writing a checklist so rigid that evidence is no longer followed."]},
{voc:[["Opening meeting","Start of the audit with the auditee."],["Sampling","Selecting items to examine when you cannot see everything."],["Major NC","Gap that calls the system into question."],["Minor NC","Isolated gap that does not call the system into question."]],
ex:`<p>The auditor takes 8 drift alerts from the fraud model. 2 were never analysed. They write a minor NC on control A.6 (operation and monitoring), with the requirement, evidence (alert numbers) and statement.</p>`,
steps:["Hold the opening meeting.","Collect evidence by several methods.","Verify and cross-check evidence.","Write findings: requirement, evidence, statement.","Grade each NC."],
exo:[["No internal audit was carried out during the cycle. Major or minor?","<p>Major: the complete absence of a required process (9.2) undermines the system's ability to evaluate itself.</p>"]],
piege:["Writing an NC without precise evidence.","Grading an isolated case as major."]},
{voc:[["Closing meeting","Presentation of results to the auditee."],["Correction","Action that fixes the immediate gap."],["Corrective action","Action that removes the cause to prevent recurrence."],["Recommendation","The team's proposal to the body on certification."]],
ex:`<p>Banque Kaïra asks the auditor to write its action plan. The auditor politely declines: they will evaluate the plan, but the auditee must design it.</p>`,
steps:["Review all findings as a team.","Prepare the recommendation.","Hold the closing meeting.","Write the report.","Evaluate the auditee's action plans."],
exo:[["Who decides to grant the certificate?","<p>The certification body, based on the team's report and recommendation, by a person who did not take part in the audit.</p>"]],
piege:["Announcing at the closing meeting that the certificate is granted.","Confusing correction and corrective action."]},
{voc:[["Audit programme","All audits planned over a period."],["Surveillance audit","Annual audit between recertifications."],["Recertification","Audit that renews the certificate for a new cycle."],["ISO/IEC 42006","Requirements for bodies certifying AIMS."]],
ex:`<p>Between two audits, Banque Kaïra changes vendor for its fraud model. During surveillance, the auditor checks the new model's impact assessment and the new contract clauses first.</p>`,
steps:["Set programme objectives.","Assess programme risks.","Plan resources and schedule.","Implement and track results.","Improve the programme."],
exo:[["What is the usual length of a certification cycle?","<p>Three years: initial audit, two surveillance audits, then recertification.</p>"]],
piege:["Forgetting to update criteria when AI regulation changes.","Believing surveillance re-examines the whole system each time."]}
], true);
})();
