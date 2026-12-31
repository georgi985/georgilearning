/* PMP (PMI) : cours complet FR + EN, parcours débutant FR + EN. Examen en vigueur depuis le 9 juillet 2026.
   Contenu original rédigé pour la révision ; il ne reproduit pas les supports du PMI. Entreprises fictives. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Bases", title:"Le projet, la valeur et les approches de gestion", html:`
<p class="lead">Le PMP est la certification internationale de gestion de projet du PMI. Ce premier module pose les bases : ce qu'est un projet, pourquoi on le mène, et comment choisir entre une approche prédictive, agile ou hybride.</p>
<h2>Qu'est-ce qu'un projet ?</h2>
<p>Un projet est un effort <b>temporaire</b> (il a un début et une fin) entrepris pour créer un produit, un service ou un résultat <b>unique</b>. Un processus répétitif, comme la paie mensuelle, n'est pas un projet : c'est de l'exploitation.</p>
${T(["Notion","Définition"],[
["Projet","Effort temporaire, résultat unique."],
["Programme","Groupe de projets liés gérés ensemble pour obtenir des bénéfices qu'ils n'apporteraient pas séparément."],
["Portefeuille","Ensemble de projets et programmes choisis pour atteindre les objectifs stratégiques."],
["Exploitation","Activités continues et répétitives de l'entreprise."]])}
<h2>La valeur avant tout</h2>
<p>Un projet n'est pas réussi parce qu'il respecte le délai et le budget : il doit <b>apporter la valeur attendue</b> (bénéfices pour l'entreprise et ses clients). Le chef de projet garde toujours en tête le « pourquoi » du projet, écrit dans l'étude d'opportunité.</p>
<h2>Les trois approches</h2>
${T(["Approche","Quand l'utiliser","Caractéristiques"],[
["Prédictive (en cascade)","Exigences stables et bien connues, par exemple la construction d'un bâtiment.","Planification détaillée au départ, phases successives, changements maîtrisés par un processus formel."],
["Agile","Exigences incertaines ou changeantes, par exemple une application mobile.","Livraisons courtes et fréquentes, retour des utilisateurs, équipe autonome."],
["Hybride","Projet mêlant les deux, par exemple un nouveau système bancaire.","Partie prédictive (infrastructure, contrat) et partie agile (développement)."]])}
<h2>Les principes de la gestion de projet</h2>
<p>Le PMBOK décrit des principes qui guident le comportement : être un gardien responsable, créer un environnement d'équipe collaboratif, s'engager avec les parties prenantes, se concentrer sur la valeur, penser en système, faire preuve de leadership, adapter l'approche au contexte, intégrer la qualité, gérer la complexité, traiter les risques, être capable de s'adapter, accompagner le changement.</p>
<h2>Les rôles</h2>
<ul><li><b>Sponsor</b> : finance le projet, défend sa valeur, arbitre les décisions qui dépassent le chef de projet.</li><li><b>Chef de projet</b> : dirige l'équipe pour atteindre les objectifs.</li><li><b>Propriétaire du produit</b> (agile) : priorise le carnet de produit selon la valeur.</li><li><b>Facilitateur agile</b> (scrum master) : aide l'équipe, lève les obstacles.</li><li><b>PMO</b> : bureau qui fixe les standards et soutient les projets.</li></ul>
<div class="box"><h4>Exemple : Banque Diambar (fictive)</h4><p>La banque veut lancer un service de paiement mobile. Le cœur bancaire et le contrat avec l'opérateur sont gérés en prédictif ; l'application est développée en agile, avec une version testée par des clients toutes les deux semaines. C'est une approche hybride.</p></div>
`},
{ id:"m2", day:"Domaine Personnes (1/2)", title:"Diriger et développer l'équipe", html:`
<p class="lead">Le domaine Personnes représente 33 % de l'examen. Il porte sur la façon de construire, diriger et faire progresser une équipe, présente ou à distance.</p>
<h2>Constituer l'équipe</h2>
<p>Identifier les compétences nécessaires, recruter ou obtenir les ressources, définir les rôles et responsabilités (par exemple avec une matrice RACI), établir une charte d'équipe (règles de fonctionnement, horaires, outils, prise de décision).</p>
<h2>Les étapes de développement d'une équipe</h2>
${T(["Étape","Ce qui se passe","Rôle du chef de projet"],[
["Formation","Les membres se découvrent, ils sont polis et prudents.","Clarifier les objectifs et les rôles."],
["Tension","Désaccords sur les méthodes et les priorités.","Faciliter, gérer les conflits."],
["Normalisation","Les règles sont acceptées, la confiance s'installe.","Encourager la collaboration."],
["Performance","L'équipe est autonome et efficace.","Déléguer, soutenir."],
["Dissolution","Fin du projet, l'équipe se sépare.","Reconnaître le travail, capitaliser."]])}
<h2>Le leadership</h2>
<p>Le PMP privilégie le <b>leadership serviteur</b> : le chef de projet est au service de l'équipe, il lève les obstacles, protège l'équipe des perturbations et l'aide à grandir. Il adapte son style (directif, participatif, délégatif) au niveau de maturité de l'équipe.</p>
<h2>Motiver et reconnaître</h2>
<p>Reconnaître les réussites, donner du sens, offrir de l'autonomie et des occasions d'apprendre. La reconnaissance doit être juste et adaptée à la culture de chacun.</p>
<h2>Équipes virtuelles et diversité</h2>
<p>Pour une équipe répartie : outils de collaboration, horaires communs, règles de communication écrites, attention aux fuseaux horaires et aux différences culturelles.</p>
<h2>Former et accompagner</h2>
<p>Évaluer les compétences, organiser formation et mentorat, encourager le partage de connaissances. Le chef de projet développe aussi sa propre intelligence émotionnelle.</p>
<div class="box key"><h4>À retenir pour l'examen</h4><p>Face à un problème d'équipe, la meilleure réponse est souvent de <b>parler directement et en privé avec la personne concernée</b> pour comprendre, avant d'escalader.</p></div>
`},
{ id:"m3", day:"Domaine Personnes (2/2)", title:"Parties prenantes, communication et conflits", html:`
<p class="lead">Un projet réussit quand les bonnes personnes sont informées et impliquées au bon moment. Ce module couvre les parties prenantes, la communication, les conflits et la négociation.</p>
<h2>Identifier et analyser les parties prenantes</h2>
<p>Une partie prenante est toute personne ou organisation qui influence le projet ou est touchée par lui. On les recense dès le début dans un <b>registre des parties prenantes</b>, puis on les analyse, par exemple avec une grille pouvoir / intérêt.</p>
${T(["Pouvoir / intérêt","Stratégie"],[
["Pouvoir fort, intérêt fort","Gérer de près, impliquer dans les décisions."],
["Pouvoir fort, intérêt faible","Tenir satisfait."],
["Pouvoir faible, intérêt fort","Tenir informé."],
["Pouvoir faible, intérêt faible","Surveiller."]])}
<h2>Engager les parties prenantes</h2>
<p>Le programme 2026 renforce ce thème. On compare le niveau d'engagement actuel (ignorant, réticent, neutre, favorable, moteur) au niveau souhaité, puis on agit pour réduire l'écart : rencontres, démonstrations, implication dans les tests.</p>
<h2>Communiquer</h2>
<p>Le plan de communication précise qui reçoit quelle information, sous quelle forme, à quelle fréquence et par qui. Le nombre de canaux de communication augmente vite avec la taille de l'équipe : n × (n − 1) / 2. Avec 10 personnes, il y a 45 canaux.</p>
<h2>Gérer les conflits</h2>
${T(["Technique","Effet"],[
["Collaborer / résoudre le problème","Chercher une solution gagnant-gagnant ; souvent la meilleure."],
["Compromis","Chacun cède une partie ; solution acceptable mais partielle."],
["Lisser","Insister sur les points d'accord ; apaise temporairement."],
["Forcer","Imposer une décision ; rapide mais abîme les relations."],
["Se retirer / éviter","Reporter ; utile seulement pour laisser retomber les tensions."]])}
<h2>Négocier et prendre des décisions</h2>
<p>Préparer la négociation (intérêts de chacun, solution de repli), viser un accord durable. Pour décider en groupe : unanimité, majorité, vote pondéré, ou décision par le responsable après consultation.</p>
<div class="box"><h4>Exemple</h4><p>Chez Banque Diambar, la directrice de la conformité (pouvoir fort) n'a pas été consultée et bloque le lancement. Le chef de projet la rencontre, comprend ses exigences et les ajoute au carnet de produit : elle devient favorable au projet.</p></div>
`},
{ id:"m4", day:"Domaine Processus (1/2)", title:"Périmètre, planning, coûts et valeur acquise", html:`
<p class="lead">Le domaine Processus pèse 41 % de l'examen. Ce module couvre la planification du contenu, des délais et des coûts, et leur suivi avec la méthode de la valeur acquise.</p>
<h2>Le périmètre</h2>
<p>Recueillir les exigences (entretiens, ateliers, prototypes), rédiger l'énoncé du contenu, découper le travail dans une <b>WBS</b> jusqu'aux lots de travail. En agile, le périmètre vit dans le carnet de produit, priorisé par valeur (par exemple avec MoSCoW).</p>
<h2>Le planning</h2>
<ul><li>Définir les activités et leurs dépendances (fin-début le plus souvent).</li><li>Estimer les durées : par analogie, paramétrique, à trois points (PERT : (optimiste + 4 × probable + pessimiste) / 6).</li><li>Trouver le <b>chemin critique</b> : la suite d'activités la plus longue, sans marge. Tout retard sur ce chemin retarde le projet.</li><li>Compresser si nécessaire : <b>renforcement</b> (ajouter des ressources, coûte plus cher) ou <b>chevauchement</b> (faire en parallèle, plus risqué).</li></ul>
<h2>Les coûts</h2>
<p>Estimer, agréger en budget, ajouter les réserves : réserve pour aléas (risques identifiés, gérée par le chef de projet) et réserve de management (inconnus, gérée par la direction). Le budget total à l'achèvement s'appelle le <b>BAC</b>.</p>
<h2>La valeur acquise (EVM)</h2>
${T(["Mesure","Formule","Lecture"],[
["Valeur planifiée","Budget du travail prévu à date",""],
["Valeur acquise","Budget du travail réellement fait",""],
["Coût réel","Ce qui a été dépensé",""],
["CPI","Valeur acquise / coût réel","< 1 : dépassement de coût"],
["SPI","Valeur acquise / valeur planifiée","< 1 : retard"],
["EAC","BAC / CPI (si la tendance continue)","Coût final prévu"]])}
<div class="box"><h4>Exemple chiffré</h4><p>BAC = 100 M FCFA. À mi-parcours, la valeur planifiée est de 50 M, la valeur acquise de 40 M et le coût réel de 50 M. CPI = 40 / 50 = 0,8 (dépassement). SPI = 40 / 50 = 0,8 (retard). EAC = 100 / 0,8 = 125 M FCFA.</p></div>
<h2>Les changements</h2>
<p>En prédictif, toute modification du périmètre, du délai ou du budget passe par une demande de changement, analysée puis acceptée ou refusée par l'instance prévue (comité de contrôle des changements). En agile, le propriétaire du produit réordonne le carnet.</p>
`},
{ id:"m5", day:"Domaine Processus (2/2)", title:"Risques, qualité, achats et pratiques agiles", html:`
<p class="lead">Suite du domaine Processus : gérer l'incertitude, garantir la qualité, acheter auprès de fournisseurs et mener les cérémonies agiles.</p>
<h2>Les risques</h2>
<p>Un risque est un événement incertain qui aurait un effet <b>négatif (menace) ou positif (opportunité)</b> sur les objectifs. On les identifie, on les évalue (probabilité × impact), on choisit une réponse et on les suit dans le registre des risques.</p>
${T(["Menace","Opportunité"],[
["Éviter : changer le plan pour supprimer le risque","Exploiter : faire en sorte qu'elle se réalise"],
["Transférer : assurance, contrat","Partager : avec un partenaire mieux placé"],
["Atténuer : réduire probabilité ou impact","Améliorer : augmenter probabilité ou impact"],
["Accepter : actif (réserve) ou passif","Accepter"],
["Escalader : si hors de l'autorité du projet","Escalader"]])}
<h2>La qualité</h2>
<p>Planifier la qualité (critères d'acceptation, définition de « terminé » en agile), l'assurer (processus, audits), la contrôler (inspections, tests). Mieux vaut prévenir qu'inspecter : le coût des défauts découverts tard est élevé.</p>
<h2>Les achats</h2>
${T(["Type de contrat","Risque pour l'acheteur"],[
["Prix forfaitaire","Faible : le prix est fixé, le fournisseur porte le risque de coût."],
["Remboursement des coûts","Élevé : l'acheteur paie les coûts réels plus une marge."],
["Temps passé et matériel","Moyen : adapté aux petits travaux au périmètre flou."]])}
<p>Étapes : définir le besoin, choisir le type de contrat, sélectionner le fournisseur (critères écrits), suivre l'exécution, clôturer le contrat.</p>
<h2>Les pratiques agiles</h2>
<ul><li><b>Itérations</b> (sprints) de 1 à 4 semaines.</li><li>Planification d'itération, mêlée quotidienne de 15 minutes, revue (démonstration aux parties prenantes), rétrospective (amélioration de l'équipe).</li><li>Le <b>MVP</b> permet de tester une idée rapidement avec de vrais utilisateurs.</li><li>Kanban : visualiser le flux, limiter le travail en cours.</li></ul>
<h2>Clôturer</h2>
<p>Obtenir l'acceptation formelle des livrables, transférer au métier, clôturer les contrats, archiver, recueillir les leçons apprises et libérer l'équipe.</p>
`},
{ id:"m6", day:"Domaine Environnement de l'entreprise", title:"Gouvernance, conformité, bénéfices, IA et durabilité", html:`
<p class="lead">Le domaine Environnement de l'entreprise pèse 26 % de l'examen 2026, contre 8 % auparavant. Il relie le projet à la stratégie, aux règles et à son impact sur l'organisation et la société.</p>
<h2>Gouvernance du projet</h2>
<p>Qui décide quoi : comité de pilotage, sponsor, seuils d'escalade, revues de phase. Le chef de projet respecte le cadre fixé par l'organisation et le PMO.</p>
<h2>Conformité</h2>
<p>Identifier les exigences légales et réglementaires (protection des données, règles de la banque centrale, normes de sécurité), évaluer les écarts, intégrer les contrôles dans le plan et suivre leur respect. Un projet non conforme peut créer de la valeur à court terme et un risque grave ensuite.</p>
<h2>Livrer et mesurer les bénéfices</h2>
<p>Les bénéfices sont décrits dans l'étude d'opportunité et suivis dans un plan de gestion des bénéfices : qui en est responsable, quand ils apparaîtront, comment les mesurer (par exemple avec des KPI). Certains bénéfices arrivent après la clôture du projet.</p>
<h2>Accompagner le changement dans l'organisation</h2>
<p>Un nouveau système ne sert à rien si personne ne l'utilise. Il faut évaluer la culture, préparer les utilisateurs (communication, formation, relais), mesurer l'adoption.</p>
<h2>L'intelligence artificielle (nouveau en 2026)</h2>
<p>L'IA peut aider à planifier, estimer, rédiger des rapports ou analyser des risques. Le chef de projet doit l'utiliser de manière responsable : vérifier les résultats, protéger les données confidentielles, respecter les règles de l'entreprise et garder la décision humaine.</p>
<h2>Durabilité (nouveau en 2026)</h2>
<p>Prendre en compte l'impact environnemental et social du projet (critères ESG) : consommation d'énergie, déchets, effets sur les communautés. C'est aussi une exigence croissante des régulateurs et des investisseurs.</p>
<h2>Éthique</h2>
<p>Le code d'éthique du PMI repose sur quatre valeurs : responsabilité, respect, équité et honnêteté. En cas de conflit d'intérêts, on le déclare.</p>
<div class="box"><h4>Exemple</h4><p>Le projet de paiement mobile de Banque Diambar doit respecter la réglementation de la banque centrale sur la monnaie électronique. Le chef de projet ajoute au planning la revue de conformité et suit, après le lancement, le nombre de clients actifs, bénéfice principal attendu.</p></div>
`}
];

const exam = `
<p class="lead">Résumé des informations publiées par le PMI pour l'examen en vigueur depuis le 9 juillet 2026. Vérifiez toujours les règles à jour sur pmi.org.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">180</span><span class="t">questions</span><span class="d">Choix unique, choix multiple, glisser-déposer, zones cliquables…</span></div>
<div class="card"><span class="stat">240 min</span><span class="t">de durée</span><span class="d">Avec deux pauses de 10 minutes</span></div>
<div class="card"><span class="stat">3</span><span class="t">domaines</span><span class="d">Personnes, Processus, Environnement</span></div>
</div>
<h2>Les domaines</h2>
${T(["Domaine","Poids","Modules du site"],[
["Personnes","33 %","2 et 3"],
["Processus","41 %","4 et 5"],
["Environnement de l'entreprise","26 %","6"]])}
<p>Environ la moitié des questions porte sur des approches agiles ou hybrides. Le module 1 pose les bases utiles à tous les domaines.</p>
<h2>Conditions pour se présenter</h2>
<ul><li>Avec un diplôme de niveau licence ou plus : 36 mois d'expérience en direction de projets.</li><li>Avec un diplôme de niveau secondaire : 60 mois.</li><li>Dans les deux cas : 35 heures de formation en gestion de projet (ou la certification CAPM).</li><li>Depuis 2026, l'expérience peut être acquise dans les 10 dernières années et des formes comme l'apprentissage sont reconnues.</li><li>Depuis le 1er décembre 2026, les cours en direct comptant pour les 35 heures doivent être donnés par un partenaire de formation autorisé par le PMI ; les cours à son rythme peuvent venir de tout organisme.</li></ul>
<h2>Maintien</h2>
<p>Le titre est valable 3 ans ; il faut 60 unités de formation continue par cycle.</p>
<h2>Méthode</h2>
<ol><li>Pensez comme un chef de projet « idéal » selon le PMI : il analyse avant d'agir, ne fuit pas les problèmes et n'escalade qu'après avoir essayé de résoudre lui-même.</li><li>Repérez d'abord l'approche du scénario (prédictive, agile, hybride).</li><li>Privilégiez la collaboration, la valeur et le leadership serviteur.</li></ol>
<h2>Plan de révision sur 8 semaines</h2>
${T(["Semaine","Travail"],[["1","Module 1"],["2","Module 2"],["3","Module 3"],["4","Module 4"],["5","Module 5"],["6","Module 6"],["7","Révision des formules et des pièges"],["8","Examens blancs complets"]])}
`;

CERTS.push({
  id:"pmp", title:"PMP", org:"PMI",
  intro:"La certification internationale de gestion de projet : diriger une équipe, mener un projet prédictif, agile ou hybride, et livrer de la valeur. Programme 2026, avec l'IA et la durabilité.",
  examMinutes:240, examQuestions:180, passMark:70,
  modules, exam, questions:[]
});

const modulesEn = [
{ day:"Foundations", title:"Projects, value and delivery approaches", html:`
<p class="lead">PMP is PMI's international project management certification. This first module sets the foundations: what a project is, why it is undertaken, and how to choose between a predictive, agile or hybrid approach.</p>
<h2>What is a project?</h2>
<p>A project is a <b>temporary</b> endeavour (it has a start and an end) undertaken to create a <b>unique</b> product, service or result. A repetitive process, such as monthly payroll, is not a project: it is operations.</p>
${T(["Notion","Definition"],[
["Project","Temporary endeavour, unique result."],
["Programme","Group of related projects managed together to obtain benefits they would not deliver separately."],
["Portfolio","Set of projects and programmes selected to achieve strategic objectives."],
["Operations","Ongoing, repetitive business activities."]])}
<h2>Value first</h2>
<p>A project does not succeed just because it is on time and on budget: it must <b>deliver the expected value</b> (benefits for the business and its customers). The project manager always keeps the project's \"why\", written in the business case, in mind.</p>
<h2>The three approaches</h2>
${T(["Approach","When to use it","Characteristics"],[
["Predictive (waterfall)","Stable, well-known requirements, for example constructing a building.","Detailed upfront planning, successive phases, changes handled through a formal process."],
["Agile","Uncertain or changing requirements, for example a mobile app.","Short, frequent deliveries, user feedback, self-organizing team."],
["Hybrid","A project mixing both, for example a new banking system.","Predictive part (infrastructure, contract) and agile part (development)."]])}
<h2>Project management principles</h2>
<p>The PMBOK describes principles guiding behaviour: be a diligent steward, create a collaborative team environment, engage stakeholders, focus on value, recognize system interactions, demonstrate leadership, tailor to context, build in quality, navigate complexity, address risk, embrace adaptability, enable change.</p>
<h2>Roles</h2>
<ul><li><b>Sponsor</b>: funds the project, champions its value, decides on matters beyond the project manager.</li><li><b>Project manager</b>: leads the team to achieve objectives.</li><li><b>Product owner</b> (agile): prioritizes the product backlog by value.</li><li><b>Agile facilitator</b> (scrum master): helps the team, removes impediments.</li><li><b>PMO</b>: office setting standards and supporting projects.</li></ul>
<div class="box"><h4>Example: Banque Diambar (fictitious)</h4><p>The bank wants to launch a mobile payment service. The core banking system and the operator contract are managed predictively; the app is developed in agile, with a version tested by customers every two weeks. This is a hybrid approach.</p></div>
`},
{ day:"People domain (1/2)", title:"Leading and developing the team", html:`
<p class="lead">The People domain is 33% of the exam. It covers how to build, lead and grow a team, co-located or remote.</p>
<h2>Building the team</h2>
<p>Identify required skills, recruit or acquire resources, define roles and responsibilities (for example with a RACI matrix), set up a team charter (working rules, hours, tools, decision-making).</p>
<h2>Team development stages</h2>
${T(["Stage","What happens","Project manager's role"],[
["Forming","Members get to know each other, polite and cautious.","Clarify goals and roles."],
["Storming","Disagreements on methods and priorities.","Facilitate, manage conflicts."],
["Norming","Rules accepted, trust grows.","Encourage collaboration."],
["Performing","The team is autonomous and effective.","Delegate, support."],
["Adjourning","Project ends, the team disbands.","Recognize work, capture knowledge."]])}
<h2>Leadership</h2>
<p>PMP favours <b>servant leadership</b>: the project manager serves the team, removes impediments, shields it from disruption and helps it grow. They adapt their style (directing, participative, delegating) to the team's maturity.</p>
<h2>Motivating and recognizing</h2>
<p>Recognize successes, give meaning, offer autonomy and learning opportunities. Recognition must be fair and suited to each person's culture.</p>
<h2>Virtual teams and diversity</h2>
<p>For a distributed team: collaboration tools, overlapping hours, written communication rules, attention to time zones and cultural differences.</p>
<h2>Training and coaching</h2>
<p>Assess skills, organize training and mentoring, encourage knowledge sharing. The project manager also develops their own emotional intelligence.</p>
<div class="box key"><h4>Exam tip</h4><p>Facing a team issue, the best answer is often to <b>talk directly and privately with the person concerned</b> to understand, before escalating.</p></div>
`},
{ day:"People domain (2/2)", title:"Stakeholders, communication and conflict", html:`
<p class="lead">A project succeeds when the right people are informed and involved at the right time. This module covers stakeholders, communication, conflict and negotiation.</p>
<h2>Identifying and analysing stakeholders</h2>
<p>A stakeholder is anyone who influences or is affected by the project. They are listed from the start in a <b>stakeholder register</b>, then analysed, for example with a power / interest grid.</p>
${T(["Power / interest","Strategy"],[
["High power, high interest","Manage closely, involve in decisions."],
["High power, low interest","Keep satisfied."],
["Low power, high interest","Keep informed."],
["Low power, low interest","Monitor."]])}
<h2>Engaging stakeholders</h2>
<p>The 2026 outline strengthens this topic. Compare the current engagement level (unaware, resistant, neutral, supportive, leading) with the desired level, then act to close the gap: meetings, demos, involvement in testing.</p>
<h2>Communicating</h2>
<p>The communication plan states who receives what information, in which form, how often and from whom. The number of communication channels grows fast with team size: n × (n − 1) / 2. With 10 people, there are 45 channels.</p>
<h2>Managing conflict</h2>
${T(["Technique","Effect"],[
["Collaborate / problem solve","Seek a win-win solution; often the best."],
["Compromise","Each side gives up something; acceptable but partial."],
["Smooth","Stress points of agreement; calms things temporarily."],
["Force","Impose a decision; fast but damages relationships."],
["Withdraw / avoid","Postpone; useful only to let tensions cool."]])}
<h2>Negotiating and deciding</h2>
<p>Prepare the negotiation (each side's interests, fallback option), aim for a lasting agreement. For group decisions: unanimity, majority, weighted voting, or decision by the accountable person after consultation.</p>
<div class="box"><h4>Example</h4><p>At Banque Diambar, the head of compliance (high power) was not consulted and blocks the launch. The project manager meets her, understands her requirements and adds them to the product backlog: she becomes supportive.</p></div>
`},
{ day:"Process domain (1/2)", title:"Scope, schedule, cost and earned value", html:`
<p class="lead">The Process domain is 41% of the exam. This module covers planning scope, schedule and cost, and tracking them with earned value management.</p>
<h2>Scope</h2>
<p>Collect requirements (interviews, workshops, prototypes), write the scope statement, break down the work into a <b>WBS</b> down to work packages. In agile, scope lives in the product backlog, prioritized by value (for example with MoSCoW).</p>
<h2>Schedule</h2>
<ul><li>Define activities and their dependencies (finish-to-start most often).</li><li>Estimate durations: analogous, parametric, three-point (PERT: (optimistic + 4 × most likely + pessimistic) / 6).</li><li>Find the <b>critical path</b>: the longest sequence of activities, with no float. Any delay on it delays the project.</li><li>Compress if needed: <b>crashing</b> (add resources, costs more) or <b>fast tracking</b> (do in parallel, riskier).</li></ul>
<h2>Cost</h2>
<p>Estimate, aggregate into a budget, add reserves: contingency reserve (identified risks, managed by the project manager) and management reserve (unknowns, managed by management). The total budget at completion is called <b>BAC</b>.</p>
<h2>Earned value (EVM)</h2>
${T(["Measure","Formula","Reading"],[
["Planned value","Budget of work scheduled to date",""],
["Earned value","Budget of work actually done",""],
["Actual cost","What has been spent",""],
["CPI","Earned value / actual cost","< 1: over budget"],
["SPI","Earned value / planned value","< 1: behind schedule"],
["EAC","BAC / CPI (if the trend continues)","Forecast final cost"]])}
<div class="box"><h4>Worked example</h4><p>BAC = 100 M FCFA. At mid-point, planned value is 50 M, earned value 40 M and actual cost 50 M. CPI = 40 / 50 = 0.8 (over budget). SPI = 40 / 50 = 0.8 (behind). EAC = 100 / 0.8 = 125 M FCFA.</p></div>
<h2>Changes</h2>
<p>In predictive projects, any change to scope, schedule or budget goes through a change request, analysed then approved or rejected by the designated body (change control board). In agile, the product owner reorders the backlog.</p>
`},
{ day:"Process domain (2/2)", title:"Risk, quality, procurement and agile practices", html:`
<p class="lead">Continuation of the Process domain: managing uncertainty, ensuring quality, buying from suppliers and running agile ceremonies.</p>
<h2>Risk</h2>
<p>A risk is an uncertain event that would have a <b>negative (threat) or positive (opportunity)</b> effect on objectives. Risks are identified, assessed (probability × impact), given a response and tracked in the risk register.</p>
${T(["Threat","Opportunity"],[
["Avoid: change the plan to remove the risk","Exploit: make sure it happens"],
["Transfer: insurance, contract","Share: with a better-placed partner"],
["Mitigate: reduce probability or impact","Enhance: increase probability or impact"],
["Accept: active (reserve) or passive","Accept"],
["Escalate: if beyond the project's authority","Escalate"]])}
<h2>Quality</h2>
<p>Plan quality (acceptance criteria, definition of done in agile), assure it (processes, audits), control it (inspections, tests). Prevention beats inspection: defects found late are expensive.</p>
<h2>Procurement</h2>
${T(["Contract type","Risk for the buyer"],[
["Fixed price","Low: the price is fixed, the seller bears cost risk."],
["Cost-reimbursable","High: the buyer pays actual costs plus a fee."],
["Time and materials","Medium: suited to small jobs with unclear scope."]])}
<p>Steps: define the need, choose the contract type, select the seller (written criteria), monitor performance, close the contract.</p>
<h2>Agile practices</h2>
<ul><li><b>Iterations</b> (sprints) of 1 to 4 weeks.</li><li>Iteration planning, 15-minute daily standup, review (demo to stakeholders), retrospective (team improvement).</li><li>An <b>MVP</b> tests an idea quickly with real users.</li><li>Kanban: visualize flow, limit work in progress.</li></ul>
<h2>Closing</h2>
<p>Obtain formal acceptance of deliverables, transfer to the business, close contracts, archive, capture lessons learned and release the team.</p>
`},
{ day:"Business Environment domain", title:"Governance, compliance, benefits, AI and sustainability", html:`
<p class="lead">The Business Environment domain is 26% of the 2026 exam, up from 8%. It links the project to strategy, rules and its impact on the organization and society.</p>
<h2>Project governance</h2>
<p>Who decides what: steering committee, sponsor, escalation thresholds, phase gate reviews. The project manager works within the framework set by the organization and the PMO.</p>
<h2>Compliance</h2>
<p>Identify legal and regulatory requirements (data protection, central bank rules, security standards), assess gaps, build controls into the plan and monitor adherence. A non-compliant project may create short-term value and serious risk later.</p>
<h2>Delivering and measuring benefits</h2>
<p>Benefits are described in the business case and tracked in a benefits management plan: who owns them, when they will appear, how to measure them (for example with KPIs). Some benefits arrive after project closure.</p>
<h2>Supporting organizational change</h2>
<p>A new system is useless if nobody uses it. Assess the culture, prepare users (communication, training, change champions), measure adoption.</p>
<h2>Artificial intelligence (new in 2026)</h2>
<p>AI can help plan, estimate, draft reports or analyse risks. The project manager must use it responsibly: check outputs, protect confidential data, follow company rules and keep the decision human.</p>
<h2>Sustainability (new in 2026)</h2>
<p>Consider the project's environmental and social impact (ESG criteria): energy use, waste, effects on communities. It is also a growing demand from regulators and investors.</p>
<h2>Ethics</h2>
<p>PMI's code of ethics rests on four values: responsibility, respect, fairness and honesty. A conflict of interest must be disclosed.</p>
<div class="box"><h4>Example</h4><p>Banque Diambar's mobile payment project must comply with central bank e-money regulation. The project manager adds the compliance review to the schedule and, after launch, tracks the number of active customers, the main expected benefit.</p></div>
`}
];

const examEn = `
<p class="lead">Summary of information published by PMI for the exam in force since 9 July 2026. Always check current rules on pmi.org.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">180</span><span class="t">questions</span><span class="d">Single choice, multiple response, drag and drop, hotspot…</span></div>
<div class="card"><span class="stat">240 min</span><span class="t">duration</span><span class="d">With two 10-minute breaks</span></div>
<div class="card"><span class="stat">3</span><span class="t">domains</span><span class="d">People, Process, Business Environment</span></div>
</div>
<h2>Domains</h2>
${T(["Domain","Weight","Site modules"],[
["People","33%","2 and 3"],
["Process","41%","4 and 5"],
["Business Environment","26%","6"]])}
<p>About half of the questions cover agile or hybrid approaches. Module 1 lays foundations useful for all domains.</p>
<h2>Eligibility</h2>
<ul><li>With a bachelor's degree or higher: 36 months of experience leading projects.</li><li>With a secondary diploma: 60 months.</li><li>In both cases: 35 hours of project management education (or the CAPM certification).</li><li>Since 2026, experience can be gained within the last 10 years and forms such as apprenticeships are recognized.</li><li>Since 1 December 2026, live courses counting toward the 35 hours must be delivered by a PMI Authorized Training Partner; self-paced courses may come from any provider.</li></ul>
<h2>Maintenance</h2>
<p>The credential is valid for 3 years; 60 continuing education units are needed per cycle.</p>
<h2>Method</h2>
<ol><li>Think like PMI's \"ideal\" project manager: analyse before acting, never ignore problems, escalate only after trying to solve them yourself.</li><li>First spot the scenario's approach (predictive, agile, hybrid).</li><li>Favour collaboration, value and servant leadership.</li></ol>
<h2>8-week revision plan</h2>
${T(["Week","Work"],[["1","Module 1"],["2","Module 2"],["3","Module 3"],["4","Module 4"],["5","Module 5"],["6","Module 6"],["7","Review formulas and traps"],["8","Full mock exams"]])}
`;

const c = CERTS.find(x => x.id === "pmp");
c.en = { title:"PMP", intro:"The international project management certification: lead a team, run a predictive, agile or hybrid project, and deliver value. 2026 outline, including AI and sustainability.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

PAS("pmp", [
{voc:[["Projet","Effort temporaire qui crée un résultat unique."],["Étude d'opportunité","Document qui justifie le projet : problème, options, bénéfices, coûts."],["Sponsor","Dirigeant qui finance et soutient le projet."],["Hybride","Mélange d'approche prédictive et agile dans un même projet."]],
ex:`<p><b>Mutuelle Sopi</b> (fictive) veut remplacer son logiciel de remboursement. Le choix du fournisseur et la migration des données suivent un plan prédictif ; les écrans pour les adhérents sont construits en agile avec leurs retours.</p>`,
steps:["Vérifier qu'il s'agit bien d'un projet (temporaire, unique).","Lire l'étude d'opportunité : quelle valeur est attendue ?","Évaluer la stabilité des exigences.","Choisir l'approche : prédictive, agile ou hybride.","Identifier les rôles : sponsor, chef de projet, propriétaire du produit."],
exo:[["La clôture comptable mensuelle est-elle un projet ?","<p>Non. Elle se répète chaque mois avec le même résultat attendu : c'est de l'exploitation.</p>"]],
piege:["Croire qu'un projet dans les délais et le budget est forcément réussi.","Choisir l'agile pour tout, même quand les exigences sont fixes et réglementées."]},
{voc:[["Leadership serviteur","Le chef de projet sert l'équipe et lève ses obstacles."],["Charte d'équipe","Règles de fonctionnement décidées avec l'équipe."],["RACI","Matrice qui dit qui réalise, qui approuve, qui est consulté, qui est informé."],["Intelligence émotionnelle","Capacité à comprendre et gérer ses émotions et celles des autres."]],
ex:`<p>Dans l'équipe de Mutuelle Sopi, un développeur arrive souvent en retard aux réunions quotidiennes. Le chef de projet lui parle en privé : il garde ses enfants le matin. L'équipe décale la réunion de 30 minutes.</p>`,
steps:["Définir rôles et responsabilités.","Écrire la charte d'équipe avec l'équipe.","Reconnaître l'étape de développement de l'équipe.","Adapter son style de leadership.","Traiter les problèmes en parlant d'abord à la personne."],
exo:[["Deux membres se disputent sur la méthode de test. Que faire en premier ?","<p>Les réunir pour comprendre les positions et chercher ensemble une solution (collaborer), plutôt qu'imposer ou escalader.</p>"]],
piege:["Escalader au sponsor avant d'avoir essayé de résoudre soi-même.","Critiquer un membre de l'équipe en public."]},
{voc:[["Partie prenante","Personne ou organisation qui influence le projet ou est touchée par lui."],["Registre des parties prenantes","Liste avec rôle, intérêt, influence et attentes."],["Canal de communication","Lien entre deux personnes ; il y en a n × (n − 1) / 2."],["Compromis","Chacun cède une partie pour trouver un accord."]],
ex:`<p>L'équipe de Mutuelle Sopi passe de 6 à 9 personnes. Les canaux passent de 15 à 36 : le chef de projet met à jour son plan de communication.</p>`,
steps:["Identifier les parties prenantes dès le début.","Les classer (pouvoir / intérêt).","Comparer engagement actuel et souhaité.","Écrire le plan de communication.","Gérer les conflits en privilégiant la collaboration."],
exo:[["Combien de canaux de communication y a-t-il avec 12 personnes ?","<p>12 × 11 / 2 = 66 canaux.</p>"]],
piege:["Oublier une partie prenante influente, comme la conformité ou la sécurité.","Croire que « forcer » est la bonne réponse parce qu'elle est rapide."]},
{voc:[["WBS","Découpage hiérarchique de tout le travail du projet."],["Chemin critique","Suite d'activités la plus longue, sans marge."],["CPI","Indice de performance des coûts : valeur acquise / coût réel."],["SPI","Indice de performance des délais : valeur acquise / valeur planifiée."]],
ex:`<p>Le projet de Mutuelle Sopi a un budget de 80 M FCFA. À date, valeur planifiée 40 M, valeur acquise 30 M, coût réel 25 M. CPI = 30 / 25 = 1,2 (économie) ; SPI = 30 / 40 = 0,75 (retard).</p>`,
steps:["Recueillir les exigences.","Construire la WBS.","Ordonner les activités et estimer les durées.","Trouver le chemin critique.","Établir le budget et les réserves.","Suivre avec la valeur acquise."],
exo:[["Optimiste 4 jours, probable 6, pessimiste 14. Quelle est l'estimation PERT ?","<p>(4 + 4 × 6 + 14) / 6 = 42 / 6 = 7 jours.</p>"]],
piege:["Confondre CPI (coûts) et SPI (délais).","Croire qu'ajouter des ressources (renforcement) ne coûte rien."]},
{voc:[["Opportunité","Risque positif, à exploiter ou améliorer."],["Réserve pour aléas","Budget prévu pour les risques identifiés."],["Prix forfaitaire","Contrat où le prix est fixé à l'avance."],["Rétrospective","Réunion où l'équipe agile cherche comment s'améliorer."]],
ex:`<p>Le fournisseur de Mutuelle Sopi risque de livrer en retard. Le chef de projet ajoute une pénalité au contrat (transfert partiel) et prépare un plan B (atténuation).</p>`,
steps:["Identifier menaces et opportunités.","Évaluer probabilité et impact.","Choisir une réponse et un responsable.","Planifier et contrôler la qualité.","Choisir le bon type de contrat.","Animer les cérémonies agiles et clôturer proprement."],
exo:[["Un risque dépasse l'autorité du chef de projet (il touche toute l'entreprise). Quelle réponse ?","<p>L'escalader au niveau approprié (programme, portefeuille ou direction), qui en devient responsable.</p>"]],
piege:["Penser qu'un risque est toujours négatif.","Croire que le prix forfaitaire est risqué pour l'acheteur : c'est le fournisseur qui porte le risque de coût."]},
{voc:[["Gouvernance","Cadre qui fixe qui décide et comment."],["Plan de gestion des bénéfices","Document qui suit quand et comment les bénéfices seront obtenus."],["ESG","Critères environnementaux, sociaux et de gouvernance."],["Conflit d'intérêts","Situation où un intérêt personnel peut influencer une décision."]],
ex:`<p>Mutuelle Sopi utilise un outil d'IA pour rédiger ses rapports d'avancement. Le chef de projet interdit d'y copier des données d'adhérents et relit chaque rapport avant envoi.</p>`,
steps:["Respecter la gouvernance et les seuils d'escalade.","Recenser les exigences de conformité.","Définir et suivre les bénéfices.","Préparer l'organisation au changement.","Utiliser l'IA de façon responsable.","Tenir compte de la durabilité et de l'éthique."],
exo:[["Un fournisseur offre un cadeau de valeur au chef de projet pendant l'appel d'offres. Que faire ?","<p>Refuser le cadeau et le signaler selon les règles de l'entreprise : c'est un conflit d'intérêts qui contredit les valeurs d'équité et d'honnêteté.</p>"]],
piege:["Considérer le projet terminé à la livraison sans suivre les bénéfices.","Faire confiance sans vérification au résultat d'un outil d'IA."]}
]);

PAS("pmp", [
{voc:[["Project","Temporary endeavour creating a unique result."],["Business case","Document justifying the project: problem, options, benefits, costs."],["Sponsor","Executive who funds and supports the project."],["Hybrid","Mix of predictive and agile approaches in one project."]],
ex:`<p><b>Mutuelle Sopi</b> (fictitious) wants to replace its claims reimbursement software. Vendor selection and data migration follow a predictive plan; member-facing screens are built in agile with their feedback.</p>`,
steps:["Check it really is a project (temporary, unique).","Read the business case: what value is expected?","Assess how stable the requirements are.","Choose the approach: predictive, agile or hybrid.","Identify roles: sponsor, project manager, product owner."],
exo:[["Is the monthly accounting close a project?","<p>No. It repeats every month with the same expected result: it is operations.</p>"]],
piege:["Believing a project on time and on budget is necessarily successful.","Choosing agile for everything, even when requirements are fixed and regulated."]},
{voc:[["Servant leadership","The project manager serves the team and removes its impediments."],["Team charter","Working rules agreed with the team."],["RACI","Matrix stating who is responsible, accountable, consulted and informed."],["Emotional intelligence","Ability to understand and manage one's own and others' emotions."]],
ex:`<p>In Mutuelle Sopi's team, a developer often arrives late to the daily standup. The project manager talks to them privately: they look after their children in the morning. The team moves the meeting 30 minutes later.</p>`,
steps:["Define roles and responsibilities.","Write the team charter with the team.","Recognize the team's development stage.","Adapt your leadership style.","Handle issues by first talking to the person."],
exo:[["Two members argue about the testing method. What should be done first?","<p>Bring them together to understand positions and look for a solution together (collaborate), rather than imposing or escalating.</p>"]],
piege:["Escalating to the sponsor before trying to solve it yourself.","Criticizing a team member in public."]},
{voc:[["Stakeholder","Person or organization influencing or affected by the project."],["Stakeholder register","List with role, interest, influence and expectations."],["Communication channel","Link between two people; there are n × (n − 1) / 2."],["Compromise","Each side gives up something to reach agreement."]],
ex:`<p>Mutuelle Sopi's team grows from 6 to 9 people. Channels go from 15 to 36: the project manager updates the communication plan.</p>`,
steps:["Identify stakeholders from the start.","Classify them (power / interest).","Compare current and desired engagement.","Write the communication plan.","Manage conflicts favouring collaboration."],
exo:[["How many communication channels are there with 12 people?","<p>12 × 11 / 2 = 66 channels.</p>"]],
piege:["Forgetting an influential stakeholder, such as compliance or security.","Believing \"force\" is the right answer because it is fast."]},
{voc:[["WBS","Hierarchical breakdown of all project work."],["Critical path","Longest sequence of activities, with no float."],["CPI","Cost performance index: earned value / actual cost."],["SPI","Schedule performance index: earned value / planned value."]],
ex:`<p>Mutuelle Sopi's project has a budget of 80 M FCFA. To date, planned value 40 M, earned value 30 M, actual cost 25 M. CPI = 30 / 25 = 1.2 (under budget); SPI = 30 / 40 = 0.75 (behind).</p>`,
steps:["Collect requirements.","Build the WBS.","Sequence activities and estimate durations.","Find the critical path.","Set the budget and reserves.","Track with earned value."],
exo:[["Optimistic 4 days, most likely 6, pessimistic 14. What is the PERT estimate?","<p>(4 + 4 × 6 + 14) / 6 = 42 / 6 = 7 days.</p>"]],
piege:["Confusing CPI (cost) and SPI (schedule).","Believing adding resources (crashing) costs nothing."]},
{voc:[["Opportunity","Positive risk, to exploit or enhance."],["Contingency reserve","Budget set aside for identified risks."],["Fixed price","Contract where the price is set upfront."],["Retrospective","Meeting where the agile team looks for ways to improve."]],
ex:`<p>Mutuelle Sopi's supplier may deliver late. The project manager adds a penalty to the contract (partial transfer) and prepares a plan B (mitigation).</p>`,
steps:["Identify threats and opportunities.","Assess probability and impact.","Choose a response and an owner.","Plan and control quality.","Choose the right contract type.","Run agile ceremonies and close properly."],
exo:[["A risk exceeds the project manager's authority (it affects the whole company). Which response?","<p>Escalate it to the appropriate level (programme, portfolio or management), which then owns it.</p>"]],
piege:["Thinking a risk is always negative.","Believing fixed price is risky for the buyer: the seller bears the cost risk."]},
{voc:[["Governance","Framework setting who decides and how."],["Benefits management plan","Document tracking when and how benefits will be achieved."],["ESG","Environmental, social and governance criteria."],["Conflict of interest","Situation where a personal interest may influence a decision."]],
ex:`<p>Mutuelle Sopi uses an AI tool to draft status reports. The project manager forbids pasting member data into it and reviews each report before sending.</p>`,
steps:["Respect governance and escalation thresholds.","List compliance requirements.","Define and track benefits.","Prepare the organization for change.","Use AI responsibly.","Consider sustainability and ethics."],
exo:[["A supplier offers the project manager a valuable gift during the tender. What should they do?","<p>Decline the gift and report it under company rules: it is a conflict of interest contradicting the values of fairness and honesty.</p>"]],
piege:["Considering the project done at delivery without tracking benefits.","Trusting an AI tool's output without checking."]}
], true);
})();
