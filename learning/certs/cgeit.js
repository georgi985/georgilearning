/* CGEIT (ISACA) : cours complet FR + EN, parcours débutant FR + EN.
   Contenu original rédigé pour la révision ; il ne reproduit pas les supports ISACA. Entreprises fictives. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Domaine 1 · Gouvernance des SI", title:"Le cadre de gouvernance des SI de l'entreprise", html:`
<p class="lead">La gouvernance des SI répond à une question simple : l'informatique sert-elle vraiment la stratégie de l'entreprise, à un coût et à un niveau de risque acceptables ? Le CGEIT s'adresse à ceux qui organisent cette réponse au niveau de la direction.</p>
<h2>Gouvernance et management : ne pas confondre</h2>
${T(["","Gouvernance","Management"],[
["Qui","Conseil d'administration, comité de direction","Direction générale, DSI, responsables métier"],
["Rôle","Évaluer, orienter, surveiller (cycle EDM)","Planifier, construire, exécuter, surveiller"],
["Question type","Faisons-nous les bonnes choses ?","Faisons-nous les choses correctement ?"]])}
<div class="box key"><h4>L'idée centrale</h4><p>La gouvernance part toujours des <b>besoins des parties prenantes</b> (actionnaires, clients, régulateur, employés) pour fixer des objectifs. L'informatique est un moyen au service de ces objectifs, jamais une fin.</p></div>
<h2>Les composants d'un cadre de gouvernance</h2>
${T(["Composant","Exemple"],[
["Principes et politiques","Charte de gouvernance des SI approuvée par le conseil."],
["Structures","Comité stratégique SI, comité d'investissement, comité d'architecture."],
["Processus","Planification stratégique, gestion du portefeuille, gestion des risques."],
["Rôles et responsabilités","Matrice RACI : qui décide, qui exécute, qui est consulté."],
["Culture et comportements","La direction parle de valeur et de risque, pas seulement de technique."],
["Information","Tableaux de bord pour le conseil."],
["Compétences","Administrateurs formés aux enjeux numériques."]])}
<h2>Les cadres de référence</h2>
<p><b>COBIT</b> (ISACA) est le cadre de gouvernance et de management des SI le plus utilisé : il distingue les objectifs de gouvernance (domaine EDM) et de management (APO, BAI, DSS, MEA), et adapte le système de gouvernance à chaque entreprise par des facteurs de conception (stratégie, taille, menaces, conformité). <b>ISO/IEC 38500</b> donne des principes de gouvernance des SI pour le conseil. <b>ITIL</b> sert la gestion des services, <b>TOGAF</b> l'architecture.</p>
<h2>Stratégie SI et alignement</h2>
<p>La stratégie SI découle de la stratégie de l'entreprise. Elle décrit la situation actuelle, la cible, l'écart et la feuille de route. L'<b>alignement</b> se vérifie par la cascade des objectifs : besoins des parties prenantes → objectifs d'entreprise → objectifs d'alignement des SI → objectifs de gouvernance et de management.</p>
<div class="box"><h4>Exemple : Groupe Baobab (fictif)</h4><p>Ce groupe de distribution veut ouvrir la vente en ligne au Sénégal et en Côte d'Ivoire. Le conseil crée un comité stratégique SI, fait réviser la stratégie SI pour placer le commerce en ligne en priorité, et demande un tableau de bord trimestriel sur la valeur et le risque des projets numériques.</p></div>
`},
{ id:"m2", day:"Domaine 1 · Gouvernance des SI", title:"Gouvernance de la technologie et de l'information", html:`
<p class="lead">Au-delà du cadre général, le conseil doit gouverner deux actifs : la technologie (architecture, cloud, sécurité, technologies émergentes) et l'information (données, qualité, protection).</p>
<h2>Gouvernance de la technologie</h2>
${T(["Sujet","Question de gouvernance"],[
["Architecture d'entreprise","Notre architecture cible soutient-elle la stratégie ? Qui valide les écarts ?"],
["Cloud et externalisation","Quels services peut-on confier à des tiers, avec quelles garanties ?"],
["Sécurité de l'information","La sécurité est-elle pilotée au niveau du conseil avec une appétence claire ?"],
["Technologies émergentes","Comment évaluer l'IA, l'automatisation, les chaînes de blocs avant de les adopter ?"],
["Conformité","Respectons-nous les lois et règlements applicables (données, secteur) ?"]])}
<h2>Gouvernance de l'information</h2>
<p>L'information est un actif. Sa gouvernance définit :</p>
<ul><li>des <b>propriétaires de données</b> (métier) et des <b>dépositaires</b> (informatique) ;</li><li>une politique de classification et de conservation ;</li><li>des règles de qualité (exactitude, complétude, actualité) ;</li><li>la protection des données personnelles ;</li><li>la gestion du cycle de vie, jusqu'à la destruction.</li></ul>
<div class="box key"><h4>À retenir</h4><p>Le <b>propriétaire de la donnée</b> est un responsable métier : il décide qui y accède et comment elle est classée. L'informatique la stocke et la protège selon ces décisions.</p></div>
<h2>Exemple</h2>
<p>Chez Groupe Baobab, les données clients du site marchand sont dispersées dans trois applications. Le conseil nomme la directrice marketing propriétaire des données clients, crée un comité des données et demande un indicateur trimestriel de qualité (doublons, champs vides).</p>
`},
{ id:"m3", day:"Domaine 2 · Ressources SI", title:"Planifier et optimiser les ressources SI", html:`
<p class="lead">Les ressources SI sont les personnes, les applications, l'infrastructure, l'information et les fournisseurs. La gouvernance veille à ce qu'elles soient suffisantes, bien réparties et utilisées au mieux.</p>
<h2>Planifier les ressources</h2>
${T(["Ressource","Questions de planification"],[
["Personnes et compétences","Avons-nous les compétences pour la stratégie (données, cloud, sécurité) ? Faut-il recruter, former, sous-traiter ?"],
["Applications et infrastructure","Quelle capacité, quelle obsolescence, quel coût total de possession ?"],
["Fournisseurs","Quels services acheter, à qui, avec quelle dépendance ?"],
["Budget","Quelle part pour faire fonctionner l'existant, quelle part pour transformer ?"]])}
<h2>Optimiser les ressources</h2>
<ul><li><b>Gestion des fournisseurs</b> : sélection, contrat, niveaux de service, revues de performance, plan de sortie.</li><li><b>Gestion des compétences</b> : cartographie, plans de formation, succession pour les postes clés.</li><li><b>Gestion des capacités et des actifs</b> : éviter le surdimensionnement et les licences inutilisées.</li><li><b>Achat ou fabrication</b> : comparer le développement interne, le progiciel et le service en ligne.</li></ul>
<div class="box key"><h4>Piège classique</h4><p>Externaliser un service ne transfère pas la responsabilité : la gouvernance doit garder la compétence pour piloter le fournisseur.</p></div>
<h2>Exemple</h2>
<p>Groupe Baobab dépend d'un seul développeur pour son logiciel de caisse. Le comité SI identifie ce risque de personne clé, fait documenter le code, forme un second développeur et négocie un contrat de maintenance avec un prestataire.</p>
`},
{ id:"m4", day:"Domaine 3 · Réalisation des bénéfices", title:"Performance des SI et supervision", html:`
<p class="lead">Le conseil doit savoir si l'informatique tient ses promesses. Cela suppose des objectifs mesurables, des indicateurs et un dispositif de supervision.</p>
<h2>Mesurer la performance</h2>
${T(["Outil","Utilité"],[
["Tableau de bord prospectif SI","Quatre axes : contribution à l'entreprise, orientation utilisateurs, excellence opérationnelle, orientation future."],
["KGI","Indique si un objectif a été atteint (résultat)."],
["KPI","Indique si le processus avance bien vers l'objectif (moteur)."],
["Niveaux de service (SLA)","Engagements chiffrés de disponibilité et de délai."],
["Modèles de capacité","Mesurent la maturité des processus (niveaux 0 à 5 dans COBIT)."]])}
<h2>La supervision</h2>
<p>Le cycle de gouvernance <b>évaluer, orienter, surveiller</b> s'applique ici : le conseil évalue les résultats, réoriente les priorités et surveille les écarts. L'assurance vient de l'audit interne et, si besoin, de revues externes.</p>
<h2>Un bon rapport au conseil</h2>
<ul><li>Peu d'indicateurs, reliés aux objectifs d'entreprise.</li><li>Tendances et écarts, pas de jargon.</li><li>Décisions demandées clairement.</li></ul>
<div class="box"><h4>Exemple</h4><p>Pour la vente en ligne, Groupe Baobab suit un KGI (part du chiffre d'affaires en ligne) et des KPI (disponibilité du site, taux de commandes abandonnées, délai de mise en production).</p></div>
`},
{ id:"m5", day:"Domaine 3 · Réalisation des bénéfices", title:"Gérer les investissements SI et la création de valeur", html:`
<p class="lead">Un projet SI n'a de valeur que s'il produit des bénéfices pour l'entreprise. La gouvernance des investissements choisit les bons projets, suit leurs bénéfices et arrête ceux qui n'en produiront pas.</p>
<h2>Le dossier d'investissement (business case)</h2>
<p>Il décrit le problème, les options, les coûts complets (y compris le fonctionnement), les bénéfices attendus et leur mesure, les risques, les hypothèses et le propriétaire des bénéfices. C'est un document <b>vivant</b>, revu à chaque étape.</p>
${T(["Indicateur financier","Lecture"],[
["ROI","Gain net rapporté à l'investissement."],
["VAN","Valeur actuelle des flux futurs moins l'investissement ; positive = crée de la valeur."],
["TRI","Taux qui annule la VAN ; à comparer au coût du capital."],
["Délai de récupération","Temps pour récupérer la mise ; simple mais ignore la suite."],
["TCO","Coût total de possession sur toute la durée de vie."]])}
<h2>Programme, projet, portefeuille</h2>
${T(["Niveau","Objet"],[
["Projet","Livrer un résultat précis (une application)."],
["Programme","Ensemble de projets liés qui produisent ensemble un bénéfice (transformation de la vente)."],
["Portefeuille","Ensemble des investissements, choisis et équilibrés selon la stratégie, le risque et les ressources."]])}
<div class="box key"><h4>Les bénéfices appartiennent au métier</h4><p>Le propriétaire des bénéfices est un responsable métier, pas le chef de projet. Le suivi continue <b>après</b> la mise en service, jusqu'à la réalisation des bénéfices.</p></div>
<h2>Arrêter un projet</h2>
<p>Si le dossier n'est plus valable (marché changé, coûts doublés, bénéfices impossibles), la bonne gouvernance arrête ou réoriente le projet, même si beaucoup a déjà été dépensé : les coûts passés ne doivent pas guider la décision.</p>
`},
{ id:"m6", day:"Domaine 4 · Optimisation des risques", title:"Optimiser les risques : stratégie et management", html:`
<p class="lead">Optimiser le risque, ce n'est pas le supprimer : c'est prendre le bon niveau de risque pour créer de la valeur, en restant dans l'appétence fixée par le conseil.</p>
<h2>La stratégie de risque</h2>
<ul><li>Le conseil fixe l'<b>appétence</b> et la <b>tolérance</b> au risque lié aux SI.</li><li>Le risque SI est intégré à l'ERM et exprimé en termes métier.</li><li>Les rôles sont clairs : propriétaires des risques (métier), fonction risques, audit.</li><li>Une culture où l'on remonte les incidents sans crainte.</li></ul>
<h2>Le management des risques</h2>
${T(["Étape","Contenu"],[
["Identifier","Scénarios de risque liés aux objectifs."],
["Analyser","Vraisemblance et impact, comparaison à l'appétence."],
["Répondre","Accepter, atténuer, transférer, éviter."],
["Surveiller et rendre compte","KRI, profil de risque, rapport au conseil."]])}
<div class="box key"><h4>Risque et opportunité</h4><p>Ne rien faire est aussi un risque : refuser tout projet numérique peut faire perdre des clients. Le CGEIT attend une vision équilibrée valeur-risque.</p></div>
<h2>Exemple</h2>
<p>Groupe Baobab hésite à confier son site marchand à un service en ligne. Le comité compare le risque (dépendance, données hors du pays) au bénéfice (rapidité, coût), fixe des exigences contractuelles et accepte formellement le risque résiduel.</p>
`}
];

const exam = `
<p class="lead">Résumé des informations publiées par ISACA. Vérifiez toujours la version à jour sur isaca.org avant de vous inscrire.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">150</span><span class="t">questions</span><span class="d">À choix multiple</span></div>
<div class="card"><span class="stat">4 h</span><span class="t">de durée</span><span class="d">240 minutes</span></div>
<div class="card"><span class="stat">450</span><span class="t">sur 800</span><span class="d">Score échelonné minimal</span></div>
</div>
<h2>Les 4 domaines</h2>
${T(["Domaine","Poids","Modules du site"],[
["1. Gouvernance des SI de l'entreprise","40 %","1, 2"],
["2. Ressources SI","15 %","3"],
["3. Réalisation des bénéfices","26 %","4, 5"],
["4. Optimisation des risques","19 %","6"]])}
<h2>Obtenir le titre</h2>
<p>Le CGEIT vise des professionnels expérimentés : ISACA demande en général <b>5 ans d'expérience</b> dans un rôle de gouvernance ou de conseil sur les SI, dont une partie dans le domaine 1 (vérifiez le détail sur isaca.org). Formation continue : 20 heures par an, 120 sur 3 ans.</p>
<h2>Méthode pour les questions</h2>
<ol><li>Placez-vous au niveau du conseil ou de la direction, pas au niveau technique.</li><li>Cherchez la réponse qui part des objectifs de l'entreprise et des parties prenantes.</li><li>Distinguez gouvernance (orienter, surveiller) et management (exécuter).</li><li>Les bénéfices appartiennent au métier.</li></ol>
<h2>Plan de révision sur 5 semaines</h2>
${T(["Semaine","Travail"],[["1","Modules 1 et 2"],["2","Module 3"],["3","Modules 4 et 5, calculs VAN et ROI"],["4","Module 6"],["5","Examens blancs et révision des erreurs"]])}
`;

CERTS.push({
  id:"cgeit", title:"CGEIT", org:"ISACA",
  intro:"La certification de la gouvernance des SI au niveau de la direction : cadre de gouvernance, ressources, création de valeur et optimisation des risques.",
  examMinutes:240, examQuestions:150, passMark:75,
  modules, exam, questions:[]
});

const modulesEn = [
{ day:"Domain 1 · Governance of enterprise IT", title:"The enterprise IT governance framework", html:`
<p class="lead">IT governance answers a simple question: does IT really serve the enterprise strategy, at an acceptable cost and risk level? CGEIT is for those who organize that answer at leadership level.</p>
<h2>Governance and management: do not confuse them</h2>
${T(["","Governance","Management"],[
["Who","Board of directors, executive committee","Executive management, CIO, business managers"],
["Role","Evaluate, direct, monitor (EDM cycle)","Plan, build, run, monitor"],
["Typical question","Are we doing the right things?","Are we doing things right?"]])}
<div class="box key"><h4>The central idea</h4><p>Governance always starts from <b>stakeholder needs</b> (shareholders, customers, regulator, employees) to set objectives. IT is a means to serve those objectives, never an end.</p></div>
<h2>Components of a governance framework</h2>
${T(["Component","Example"],[
["Principles and policies","IT governance charter approved by the board."],
["Structures","IT strategy committee, investment committee, architecture board."],
["Processes","Strategic planning, portfolio management, risk management."],
["Roles and responsibilities","RACI matrix: who decides, who executes, who is consulted."],
["Culture and behaviour","Leadership talks about value and risk, not only technology."],
["Information","Dashboards for the board."],
["Skills","Directors trained in digital issues."]])}
<h2>Reference frameworks</h2>
<p><b>COBIT</b> (ISACA) is the most widely used framework for governance and management of enterprise IT: it separates governance objectives (EDM domain) from management objectives (APO, BAI, DSS, MEA), and tailors the governance system to each enterprise through design factors (strategy, size, threats, compliance). <b>ISO/IEC 38500</b> gives IT governance principles for the board. <b>ITIL</b> serves service management, <b>TOGAF</b> architecture.</p>
<h2>IT strategy and alignment</h2>
<p>IT strategy derives from enterprise strategy. It describes the current state, the target, the gap and the roadmap. <b>Alignment</b> is checked through the goals cascade: stakeholder needs → enterprise goals → alignment goals → governance and management objectives.</p>
<div class="box"><h4>Example: Groupe Baobab (fictitious)</h4><p>This retail group wants to launch online sales in Senegal and Côte d'Ivoire. The board creates an IT strategy committee, has the IT strategy revised to prioritize e-commerce, and asks for a quarterly dashboard on the value and risk of digital projects.</p></div>
`},
{ day:"Domain 1 · Governance of enterprise IT", title:"Governance of technology and information", html:`
<p class="lead">Beyond the general framework, the board must govern two assets: technology (architecture, cloud, security, emerging technology) and information (data, quality, protection).</p>
<h2>Technology governance</h2>
${T(["Topic","Governance question"],[
["Enterprise architecture","Does our target architecture support the strategy? Who approves deviations?"],
["Cloud and outsourcing","Which services can be entrusted to third parties, with what guarantees?"],
["Information security","Is security steered at board level with a clear appetite?"],
["Emerging technology","How do we assess AI, automation, blockchain before adopting them?"],
["Compliance","Do we comply with applicable laws and regulations (data, sector)?"]])}
<h2>Information governance</h2>
<p>Information is an asset. Its governance defines:</p>
<ul><li><b>data owners</b> (business) and <b>custodians</b> (IT);</li><li>a classification and retention policy;</li><li>quality rules (accuracy, completeness, timeliness);</li><li>personal data protection;</li><li>lifecycle management, through to destruction.</li></ul>
<div class="box key"><h4>Remember</h4><p>The <b>data owner</b> is a business manager: they decide who accesses the data and how it is classified. IT stores and protects it according to those decisions.</p></div>
<h2>Example</h2>
<p>At Groupe Baobab, customer data from the online shop is spread over three applications. The board appoints the marketing director as owner of customer data, creates a data committee and asks for a quarterly quality indicator (duplicates, empty fields).</p>
`},
{ day:"Domain 2 · IT resources", title:"Planning and optimizing IT resources", html:`
<p class="lead">IT resources are people, applications, infrastructure, information and suppliers. Governance ensures they are sufficient, well allocated and used optimally.</p>
<h2>Planning resources</h2>
${T(["Resource","Planning questions"],[
["People and skills","Do we have the skills for the strategy (data, cloud, security)? Hire, train or outsource?"],
["Applications and infrastructure","What capacity, obsolescence, total cost of ownership?"],
["Suppliers","Which services to buy, from whom, with what dependency?"],
["Budget","What share to run the existing, what share to transform?"]])}
<h2>Optimizing resources</h2>
<ul><li><b>Supplier management</b>: selection, contract, service levels, performance reviews, exit plan.</li><li><b>Skills management</b>: mapping, training plans, succession for key roles.</li><li><b>Capacity and asset management</b>: avoid oversizing and unused licences.</li><li><b>Buy or build</b>: compare in-house development, packages and online services.</li></ul>
<div class="box key"><h4>Classic trap</h4><p>Outsourcing a service does not transfer accountability: governance must keep the competence to steer the supplier.</p></div>
<h2>Example</h2>
<p>Groupe Baobab depends on a single developer for its till software. The IT committee identifies this key-person risk, has the code documented, trains a second developer and negotiates a maintenance contract with a provider.</p>
`},
{ day:"Domain 3 · Benefits realization", title:"IT performance and oversight", html:`
<p class="lead">The board must know whether IT delivers on its promises. That requires measurable objectives, indicators and an oversight mechanism.</p>
<h2>Measuring performance</h2>
${T(["Tool","Use"],[
["IT balanced scorecard","Four perspectives: corporate contribution, user orientation, operational excellence, future orientation."],
["KGI","Shows whether a goal was achieved (outcome)."],
["KPI","Shows whether the process is progressing well towards the goal (driver)."],
["Service levels (SLA)","Quantified availability and time commitments."],
["Capability models","Measure process maturity (levels 0 to 5 in COBIT)."]])}
<h2>Oversight</h2>
<p>The governance cycle <b>evaluate, direct, monitor</b> applies here: the board evaluates results, redirects priorities and monitors deviations. Assurance comes from internal audit and, where needed, external reviews.</p>
<h2>A good board report</h2>
<ul><li>Few indicators, linked to enterprise goals.</li><li>Trends and deviations, no jargon.</li><li>Clearly stated decisions requested.</li></ul>
<div class="box"><h4>Example</h4><p>For online sales, Groupe Baobab tracks a KGI (share of revenue online) and KPIs (site availability, abandoned order rate, time to production).</p></div>
`},
{ day:"Domain 3 · Benefits realization", title:"Managing IT investments and value creation", html:`
<p class="lead">An IT project only has value if it produces benefits for the enterprise. Investment governance picks the right projects, tracks their benefits and stops those that will not deliver.</p>
<h2>The business case</h2>
<p>It describes the problem, options, full costs (including running costs), expected benefits and how they are measured, risks, assumptions and the benefits owner. It is a <b>living</b> document, reviewed at each stage.</p>
${T(["Financial indicator","Reading"],[
["ROI","Net gain relative to the investment."],
["NPV","Present value of future flows minus the investment; positive = creates value."],
["IRR","Rate that makes NPV zero; compare with the cost of capital."],
["Payback period","Time to recover the outlay; simple but ignores what comes after."],
["TCO","Total cost of ownership over the whole life."]])}
<h2>Project, programme, portfolio</h2>
${T(["Level","Purpose"],[
["Project","Deliver a specific output (an application)."],
["Programme","Set of related projects that together deliver a benefit (sales transformation)."],
["Portfolio","All investments, selected and balanced by strategy, risk and resources."]])}
<div class="box key"><h4>Benefits belong to the business</h4><p>The benefits owner is a business manager, not the project manager. Tracking continues <b>after</b> go-live, until benefits are realized.</p></div>
<h2>Stopping a project</h2>
<p>If the business case is no longer valid (market changed, costs doubled, benefits impossible), good governance stops or redirects the project, even if a lot has already been spent: sunk costs must not drive the decision.</p>
`},
{ day:"Domain 4 · Risk optimization", title:"Optimizing risk: strategy and management", html:`
<p class="lead">Optimizing risk does not mean removing it: it means taking the right level of risk to create value, within the appetite set by the board.</p>
<h2>Risk strategy</h2>
<ul><li>The board sets IT-related risk <b>appetite</b> and <b>tolerance</b>.</li><li>IT risk is integrated into ERM and expressed in business terms.</li><li>Roles are clear: risk owners (business), risk function, audit.</li><li>A culture where incidents are reported without fear.</li></ul>
<h2>Risk management</h2>
${T(["Step","Content"],[
["Identify","Risk scenarios linked to objectives."],
["Analyse","Likelihood and impact, comparison with appetite."],
["Respond","Accept, mitigate, transfer, avoid."],
["Monitor and report","KRIs, risk profile, board report."]])}
<div class="box key"><h4>Risk and opportunity</h4><p>Doing nothing is also a risk: refusing every digital project can lose customers. CGEIT expects a balanced value-risk view.</p></div>
<h2>Example</h2>
<p>Groupe Baobab is considering moving its online shop to an online service. The committee compares the risk (dependency, data outside the country) with the benefit (speed, cost), sets contractual requirements and formally accepts the residual risk.</p>
`}
];

const examEn = `
<p class="lead">Summary of information published by ISACA. Always check the current version on isaca.org before registering.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">150</span><span class="t">questions</span><span class="d">Multiple choice</span></div>
<div class="card"><span class="stat">4 h</span><span class="t">duration</span><span class="d">240 minutes</span></div>
<div class="card"><span class="stat">450</span><span class="t">out of 800</span><span class="d">Minimum scaled score</span></div>
</div>
<h2>The 4 domains</h2>
${T(["Domain","Weight","Site modules"],[
["1. Governance of enterprise IT","40%","1, 2"],
["2. IT resources","15%","3"],
["3. Benefits realization","26%","4, 5"],
["4. Risk optimization","19%","6"]])}
<h2>Earning the credential</h2>
<p>CGEIT targets experienced professionals: ISACA generally requires <b>5 years of experience</b> in an IT governance or advisory role, part of it in domain 1 (check the detail on isaca.org). Continuing education: 20 hours a year, 120 over 3 years.</p>
<h2>Question method</h2>
<ol><li>Think at board or executive level, not technical level.</li><li>Look for the answer that starts from enterprise goals and stakeholders.</li><li>Distinguish governance (direct, monitor) from management (execute).</li><li>Benefits belong to the business.</li></ol>
<h2>5-week revision plan</h2>
${T(["Week","Work"],[["1","Modules 1 and 2"],["2","Module 3"],["3","Modules 4 and 5, NPV and ROI calculations"],["4","Module 6"],["5","Mock exams and review of mistakes"]])}
`;

const c = CERTS.find(x => x.id === "cgeit");
c.en = { title:"CGEIT", intro:"The certification for IT governance at leadership level: governance framework, resources, value creation and risk optimization.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

PAS("cgeit", [
{voc:[["Gouvernance","Évaluer, orienter et surveiller : le rôle du conseil."],["Management","Planifier, construire, exécuter : le rôle de la direction et des équipes."],["Partie prenante","Personne ou groupe concerné par l'entreprise : actionnaires, clients, régulateur, employés."],["Alignement","Le fait que les SI servent la stratégie de l'entreprise."]],
ex:`<p>Une mutuelle de santé fictive, <b>Mutuelle Jappo</b>, veut digitaliser les remboursements. Le conseil ne choisit pas le logiciel : il fixe l'objectif (rembourser en 5 jours), demande une stratégie SI alignée et un rapport trimestriel.</p>`,
steps:["Recenser les besoins des parties prenantes.","Fixer les objectifs d'entreprise.","En déduire les objectifs SI (cascade COBIT).","Mettre en place structures, rôles et rapports.","Surveiller et réorienter."],
exo:[["le conseil d'administration doit-il choisir lui-même le fournisseur de cloud ?","<p>Non. C'est une décision de management. Le conseil fixe l'orientation, l'appétence au risque et surveille les résultats.</p>"]],
piege:["Confondre gouvernance (orienter) et management (exécuter).","Partir de la technique au lieu des besoins des parties prenantes."]},
{voc:[["Propriétaire de donnée","Responsable métier qui décide de l'accès et de la classification."],["Dépositaire","Équipe qui stocke et protège la donnée (souvent la DSI)."],["Classification","Niveau de sensibilité d'une information (publique, interne, confidentielle)."],["Architecture d'entreprise","Plan d'ensemble des processus, données, applications et technologies."]],
ex:`<p>Mutuelle Jappo constate des doublons dans le fichier des adhérents. Le conseil nomme le directeur des adhésions propriétaire des données adhérents et lui demande un plan de qualité.</p>`,
steps:["Désigner les propriétaires de données côté métier.","Classer l'information.","Fixer des règles de qualité et de conservation.","Vérifier la conformité légale.","Suivre des indicateurs de qualité."],
exo:[["Qui doit décider qu'un prestataire externe peut accéder aux données de santé des adhérents ?","<p>Le propriétaire de la donnée (métier), dans le respect de la loi et des politiques. La DSI met en œuvre la décision.</p>"]],
piege:["Croire que la DSI est propriétaire des données.","Oublier la destruction dans le cycle de vie."]},
{voc:[["TCO","Coût total de possession, de l'achat à la fin de vie."],["Personne clé","Employé dont le départ bloquerait une activité."],["Plan de sortie","Prévoir comment quitter un fournisseur sans interruption."],["Faire ou acheter","Choisir entre développer en interne ou acheter un produit ou un service."]],
ex:`<p>La mutuelle compare : développer son outil de remboursement (12 mois, 2 développeurs) ou souscrire un service en ligne (2 mois, abonnement). Elle calcule le TCO sur 5 ans et évalue la dépendance au fournisseur.</p>`,
steps:["Inventorier les ressources et les compétences.","Comparer besoins et capacités.","Décider faire, acheter ou externaliser.","Encadrer les fournisseurs par contrat et indicateurs.","Prévoir la succession et le plan de sortie."],
exo:[["Pourquoi garder des compétences internes après avoir tout externalisé ?","<p>Pour piloter le fournisseur, vérifier la qualité du service et pouvoir changer de fournisseur. La responsabilité reste à l'entreprise.</p>"]],
piege:["Comparer seulement le prix d'achat sans le TCO.","Oublier le risque de personne clé."]},
{voc:[["KGI","Indicateur de résultat : l'objectif est-il atteint ?"],["KPI","Indicateur de moteur : le processus avance-t-il bien ?"],["Tableau de bord prospectif","Vue équilibrée de la performance sur plusieurs axes."],["SLA","Accord de niveau de service chiffré."]],
ex:`<p>KGI de la mutuelle : 90 % des remboursements en moins de 5 jours. KPI : délai moyen de saisie, taux de dossiers incomplets, disponibilité de l'application.</p>`,
steps:["Partir des objectifs d'entreprise.","Choisir quelques KGI de résultat.","Choisir des KPI qui les expliquent.","Fixer des cibles et une fréquence.","Présenter tendances et décisions au conseil."],
exo:[["« Disponibilité du serveur : 99,9 % » est-il un bon indicateur pour le conseil ?","<p>Il est utile mais trop technique seul. Le conseil a besoin de l'effet métier : par exemple le délai de remboursement ou la satisfaction des adhérents.</p>"]],
piege:["Inverser KGI et KPI.","Noyer le conseil sous des indicateurs techniques."]},
{voc:[["Dossier d'investissement","Document qui justifie un investissement : coûts, bénéfices, risques."],["VAN","Valeur actuelle nette : positive, le projet crée de la valeur."],["Portefeuille","Ensemble des investissements choisis selon la stratégie."],["Coûts irrécupérables","Sommes déjà dépensées, qui ne doivent pas guider la décision."]],
ex:`<p>Le projet de remboursement en ligne a déjà coûté 80 millions FCFA. Un audit montre que les bénéfices attendus sont impossibles à cause d'une nouvelle loi. Le comité d'investissement arrête le projet malgré les sommes dépensées.</p>`,
steps:["Rédiger le dossier avec un propriétaire des bénéfices métier.","Comparer les options (VAN, ROI, TCO, risques).","Classer le projet dans le portefeuille.","Revoir le dossier à chaque étape.","Mesurer les bénéfices après la mise en service."],
exo:[["Investissement 100, flux actualisés 30 par an pendant 4 ans. VAN ?","<p>VAN = 4 × 30 − 100 = <b>+20</b> : le projet crée de la valeur (si les flux sont déjà actualisés).</p>"]],
piege:["Continuer un projet à cause des sommes déjà dépensées.","Confier les bénéfices au chef de projet au lieu du métier."]},
{voc:[["Optimisation du risque","Prendre le bon niveau de risque pour créer de la valeur."],["Appétence","Niveau de risque accepté par le conseil."],["Profil de risque","État actuel des risques."],["Risque de ne rien faire","Perte d'opportunité quand on refuse d'innover."]],
ex:`<p>La mutuelle refuse tout service en ligne par peur des fuites. Ses concurrents remboursent en 48 heures et gagnent des adhérents. Le comité réalise que l'inaction est un risque stratégique.</p>`,
steps:["Fixer appétence et tolérance au niveau du conseil.","Intégrer le risque SI à l'ERM.","Analyser valeur et risque ensemble.","Choisir la réponse et le propriétaire.","Suivre les KRI et rendre compte."],
exo:[["Pourquoi le CGEIT parle-t-il d'« optimisation » et non de « réduction » du risque ?","<p>Parce que l'objectif est l'équilibre valeur-risque : réduire tous les risques au minimum empêcherait de créer de la valeur.</p>"]],
piege:["Chercher le risque zéro.","Laisser la DSI fixer seule l'appétence au risque."]}
]);

PAS("cgeit", [
{voc:[["Governance","Evaluate, direct and monitor: the board's role."],["Management","Plan, build, run: the role of executives and teams."],["Stakeholder","Person or group concerned by the enterprise: shareholders, customers, regulator, employees."],["Alignment","IT serving the enterprise strategy."]],
ex:`<p>A fictitious health mutual, <b>Mutuelle Jappo</b>, wants to digitize reimbursements. The board does not choose the software: it sets the objective (reimburse within 5 days), asks for an aligned IT strategy and a quarterly report.</p>`,
steps:["List stakeholder needs.","Set enterprise goals.","Derive IT goals (COBIT cascade).","Set up structures, roles and reporting.","Monitor and redirect."],
exo:[["should the board choose the cloud provider itself?","<p>No. That is a management decision. The board sets direction, risk appetite and monitors results.</p>"]],
piege:["Confusing governance (direct) and management (execute).","Starting from technology instead of stakeholder needs."]},
{voc:[["Data owner","Business manager who decides on access and classification."],["Custodian","Team that stores and protects the data (often IT)."],["Classification","Sensitivity level of information (public, internal, confidential)."],["Enterprise architecture","Overall plan of processes, data, applications and technology."]],
ex:`<p>Mutuelle Jappo finds duplicates in the member file. The board appoints the membership director as owner of member data and asks for a quality plan.</p>`,
steps:["Appoint business data owners.","Classify information.","Set quality and retention rules.","Check legal compliance.","Track quality indicators."],
exo:[["Who should decide whether an external provider may access members' health data?","<p>The (business) data owner, in line with the law and policies. IT implements the decision.</p>"]],
piege:["Believing IT owns the data.","Forgetting destruction in the lifecycle."]},
{voc:[["TCO","Total cost of ownership, from purchase to end of life."],["Key person","Employee whose departure would block an activity."],["Exit plan","Planning how to leave a supplier without disruption."],["Make or buy","Choosing between in-house development and buying a product or service."]],
ex:`<p>The mutual compares: building its reimbursement tool (12 months, 2 developers) or subscribing to an online service (2 months, subscription). It calculates 5-year TCO and assesses supplier dependency.</p>`,
steps:["Inventory resources and skills.","Compare needs and capacity.","Decide make, buy or outsource.","Frame suppliers with contracts and indicators.","Plan succession and exit."],
exo:[["Why keep in-house skills after outsourcing everything?","<p>To steer the supplier, check service quality and be able to switch. Accountability stays with the enterprise.</p>"]],
piege:["Comparing only purchase price without TCO.","Forgetting key-person risk."]},
{voc:[["KGI","Outcome indicator: is the goal achieved?"],["KPI","Driver indicator: is the process progressing well?"],["Balanced scorecard","Balanced view of performance across several perspectives."],["SLA","Quantified service level agreement."]],
ex:`<p>The mutual's KGI: 90% of reimbursements within 5 days. KPIs: average data entry time, rate of incomplete claims, application availability.</p>`,
steps:["Start from enterprise goals.","Choose a few outcome KGIs.","Choose KPIs that explain them.","Set targets and frequency.","Present trends and decisions to the board."],
exo:[["Is \"server availability: 99.9%\" a good indicator for the board?","<p>Useful but too technical on its own. The board needs the business effect: for example reimbursement time or member satisfaction.</p>"]],
piege:["Swapping KGI and KPI.","Drowning the board in technical indicators."]},
{voc:[["Business case","Document justifying an investment: costs, benefits, risks."],["NPV","Net present value: positive means the project creates value."],["Portfolio","All investments selected according to strategy."],["Sunk costs","Money already spent, which must not drive the decision."]],
ex:`<p>The online reimbursement project has already cost 80 million FCFA. An audit shows the expected benefits are impossible because of a new law. The investment committee stops the project despite the money spent.</p>`,
steps:["Write the case with a business benefits owner.","Compare options (NPV, ROI, TCO, risks).","Rank the project in the portfolio.","Review the case at each stage.","Measure benefits after go-live."],
exo:[["Investment 100, discounted flows of 30 a year for 4 years. NPV?","<p>NPV = 4 × 30 − 100 = <b>+20</b>: the project creates value (if flows are already discounted).</p>"]],
piege:["Continuing a project because of money already spent.","Giving benefits to the project manager instead of the business."]},
{voc:[["Risk optimization","Taking the right level of risk to create value."],["Appetite","Level of risk accepted by the board."],["Risk profile","Current state of risks."],["Risk of doing nothing","Lost opportunity when refusing to innovate."]],
ex:`<p>The mutual refuses all online services for fear of leaks. Its competitors reimburse within 48 hours and win members. The committee realizes that inaction is a strategic risk.</p>`,
steps:["Set appetite and tolerance at board level.","Integrate IT risk into ERM.","Analyse value and risk together.","Choose the response and owner.","Track KRIs and report."],
exo:[["Why does CGEIT speak of \"optimizing\" rather than \"reducing\" risk?","<p>Because the goal is a value-risk balance: reducing every risk to the minimum would prevent value creation.</p>"]],
piege:["Seeking zero risk.","Letting IT set risk appetite alone."]}
], true);
})();
