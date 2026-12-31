/* CRISC (ISACA) : cours complet FR + EN, parcours débutant FR + EN.
   Contenu original rédigé pour la révision ; il ne reproduit pas les supports ISACA. Programme d'examen en vigueur depuis 2025 (4 domaines).
   Entreprises fictives. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Domaine 1 · Gouvernance", title:"Gouvernance de l'organisation : le cadre dans lequel vit le risque", html:`
<p class="lead">Un risque n'existe que par rapport à des objectifs. Avant de parler de menaces ou de contrôles, le professionnel CRISC doit comprendre ce que l'organisation veut atteindre, qui décide et selon quelles règles.</p>
<h2>Le rôle du professionnel CRISC</h2>
<p>Le titulaire du CRISC aide l'organisation à <b>identifier, évaluer, traiter et suivre</b> les risques liés aux systèmes d'information, puis à concevoir et suivre les contrôles qui les maîtrisent. Il <b>conseille</b> : ce n'est pas lui qui accepte un risque, c'est le propriétaire du risque, au niveau de responsabilité adapté.</p>
<div class="box key"><h4>L'état d'esprit ISACA</h4><p>Dans les questions, la bonne réponse est presque toujours celle qui part des <b>objectifs de l'entreprise</b>, qui implique le <b>propriétaire du risque</b> et qui s'appuie sur une <b>analyse</b> avant toute action technique.</p></div>
<h2>Les éléments de gouvernance à connaître</h2>
${T(["Élément","Ce que c'est","Pourquoi il compte pour le risque"],[
["Stratégie, buts, objectifs","Où l'entreprise veut aller et comment elle mesure le succès.","Le risque se mesure par son effet sur ces objectifs."],
["Structure, rôles, responsabilités","Qui décide, qui exécute, qui contrôle (conseil, direction, métiers, DSI).","Chaque risque et chaque contrôle doivent avoir un propriétaire identifié."],
["Culture et éthique","Les comportements réellement attendus et tolérés.","Une culture qui cache les incidents rend le registre des risques faux."],
["Politiques et normes","Règles écrites approuvées par la direction, puis déclinées en normes et procédures.","Elles traduisent l'appétence au risque en règles concrètes."],
["Processus métier et résilience","Les activités qui créent la valeur et leur capacité à continuer malgré un incident.","Les processus critiques orientent les priorités d'analyse."],
["Gestion des actifs","Inventaire des actifs (données, applications, matériels, personnes) avec leurs propriétaires.","On ne protège pas ce que l'on ne connaît pas."]])}
<h2>Politique, norme, procédure, ligne directrice</h2>
${T(["Document","Niveau","Exemple"],[
["Politique","Intention de la direction, obligatoire, stable.","« Les accès sont attribués selon le besoin d'en connaître. »"],
["Norme","Règle obligatoire et mesurable.","« Mot de passe de 14 caractères minimum, MFA pour tout accès distant. »"],
["Procédure","Étapes détaillées pour appliquer la norme.","Comment créer un compte dans l'annuaire, étape par étape."],
["Ligne directrice","Conseil non obligatoire.","Astuces pour choisir une phrase de passe."]])}
<h2>Exemple : Banque Teranga (fictive)</h2>
<p>La direction de Banque Teranga veut lancer une application mobile en 6 mois. Le comité des risques demande au responsable des risques SI d'évaluer les risques du projet. Il commence par lire la stratégie (conquérir les jeunes clients), identifie les propriétaires (directeur de la banque digitale pour le risque métier, DSI pour les risques techniques) et vérifie les politiques existantes (externalisation, sécurité, protection des données). Ce n'est qu'ensuite qu'il analyse les menaces.</p>
<div class="box tip"><h4>Retenir</h4><ul><li>Le conseil d'administration fixe l'orientation et l'appétence au risque ; la direction met en œuvre.</li><li>Le propriétaire d'un risque est la personne qui a l'autorité et la responsabilité de le gérer, en général un responsable métier.</li><li>Une politique sans approbation de la direction n'a pas de force.</li></ul></div>
`},
{ id:"m2", day:"Domaine 1 · Gouvernance", title:"Gouvernance des risques : ERM, lignes de défense, appétence et cadres", html:`
<p class="lead">La gouvernance des risques organise la façon dont toute l'entreprise prend des risques en connaissance de cause. Ce module donne le vocabulaire le plus testé de l'examen.</p>
<h2>L'ERM : une vue d'ensemble des risques</h2>
<p>L'ERM traite tous les risques (stratégiques, financiers, opérationnels, conformité, SI) avec une méthode commune, pour que la direction puisse les comparer. Le risque SI est un <b>sous-ensemble</b> du risque d'entreprise : il doit être exprimé en termes métier (pertes, clients, sanctions), pas seulement en termes techniques.</p>
<h2>Le modèle des trois lignes</h2>
${T(["Ligne","Qui","Rôle"],[
["1re ligne","Métiers et opérations (y compris la DSI qui exploite)","Possèdent et gèrent les risques au quotidien, appliquent les contrôles."],
["2e ligne","Gestion des risques, conformité, sécurité de l'information","Définissent les méthodes, surveillent, conseillent et remettent en question la 1re ligne."],
["3e ligne","Audit interne","Donne une assurance indépendante au conseil sur l'efficacité de l'ensemble."]])}
<p>Le professionnel CRISC se situe le plus souvent en 2e ligne. L'audit interne ne doit pas concevoir les contrôles qu'il auditera : ce serait une atteinte à son indépendance.</p>
<h2>Profil, appétence, tolérance, capacité</h2>
${T(["Notion","Définition simple","Exemple (Banque Teranga)"],[
["Profil de risque","Photographie de l'ensemble des risques à un moment donné.","12 risques majeurs, dont 3 au-dessus de l'appétence."],
["Appétence au risque","Niveau global de risque que l'entreprise accepte de prendre pour atteindre ses objectifs. Fixée par le conseil.","« Aucune interruption des paiements de plus de 4 heures par an. »"],
["Tolérance au risque","Écart acceptable autour de l'appétence, pour un objectif précis.","Une interruption de 5 heures déclenche une alerte mais pas une crise."],
["Capacité de risque","Perte maximale que l'entreprise peut absorber sans mettre sa survie en jeu.","Au-delà, la banque ne respecte plus ses ratios prudentiels."]])}
<div class="box key"><h4>Ordre à retenir</h4><p>Capacité ≥ appétence ; la tolérance s'exprime autour de l'appétence. Un risque résiduel supérieur à l'appétence doit être traité ou formellement accepté par la bonne autorité.</p></div>
<h2>Les cadres de référence</h2>
${T(["Cadre","Apport"],[
["ISO 31000","Principes et processus génériques de management du risque."],
["COSO ERM","Lien entre stratégie, performance et risque d'entreprise."],
["COBIT","Gouvernance et management des SI ; objectifs de gouvernance et de management."],
["NIST (CSF, SP 800-30, SP 800-37 RMF)","Cybersécurité, appréciation et management des risques des systèmes."],
["ISO/IEC 27005","Appréciation et traitement des risques de sécurité de l'information."]])}
<p>Il faut aussi tenir compte des <b>exigences légales, réglementaires et contractuelles</b> (protection des données, instructions de la BCEAO pour les banques de l'UEMOA, clauses des contrats clients). Elles fixent souvent un plancher que l'appétence ne peut pas abaisser.</p>
`},
{ id:"m3", day:"Domaine 2 · Appréciation", title:"Identifier les risques : menaces, vulnérabilités et scénarios", html:`
<p class="lead">Identifier un risque, c'est décrire ce qui pourrait arriver, pourquoi, et ce que cela coûterait à l'entreprise. Le scénario de risque est l'outil central du CRISC.</p>
<h2>Les composants d'un risque</h2>
${T(["Composant","Définition","Exemple"],[
["Menace","Cause potentielle d'un incident (acteur ou événement).","Groupe criminel, panne électrique, erreur d'un employé."],
["Vulnérabilité","Faiblesse qu'une menace peut exploiter.","Serveur non corrigé, absence de second centre."],
["Actif","Ce qui a de la valeur et peut être touché.","Base clients, plateforme de paiement."],
["Événement de risque","Ce qui se produit quand la menace exploite la vulnérabilité.","Vol de données clients."],
["Conséquence","Effet sur les objectifs.","Amendes, perte de clients, atteinte à l'image."]])}
<h2>La veille sur les menaces et la gestion des vulnérabilités</h2>
<p>La <b>modélisation des menaces</b> (par exemple STRIDE pour une application) aide à imaginer comment un système peut être attaqué. La <b>veille</b> (CERT nationaux, éditeurs, bulletins sectoriels) tient le paysage à jour. La <b>gestion des vulnérabilités</b> est un cycle : inventaire, détection (scans, tests), priorisation (gravité CVSS et exposition réelle), correction, vérification.</p>
<h2>Construire un scénario de risque</h2>
<ol><li>Partir d'un objectif métier ou d'un processus critique.</li><li>Choisir l'acteur ou l'événement (menace).</li><li>Décrire l'action ou la faiblesse exploitée.</li><li>Nommer l'actif touché.</li><li>Préciser le moment ou les circonstances.</li><li>Estimer les conséquences métier.</li></ol>
<div class="box"><h4>Exemple de scénario</h4><p>« Un employé d'un prestataire de maintenance, disposant d'un compte à privilèges non revu depuis 2 ans, exporte la base clients de l'application mobile de Banque Teranga pendant un week-end, entraînant une notification à l'autorité de protection des données, une sanction et la perte estimée de 3 % des clients. »</p></div>
<p>Deux approches se complètent : <b>descendante</b> (partir des objectifs et des scénarios génériques) et <b>ascendante</b> (partir des actifs, des vulnérabilités et des incidents passés). Les ateliers avec les métiers valident le réalisme des scénarios.</p>
<div class="box tip"><h4>Pièges fréquents</h4><ul><li>Confondre la menace (l'acteur) et la vulnérabilité (la faiblesse).</li><li>Écrire « risque : absence de pare-feu » : c'est une vulnérabilité ou un contrôle manquant, pas un risque.</li><li>Oublier les risques liés aux tiers et aux technologies émergentes.</li></ul></div>
`},
{ id:"m4", day:"Domaine 2 · Appréciation", title:"Analyser les risques : BIA, méthodes, registre, inhérent et résiduel", html:`
<p class="lead">Analyser un risque, c'est estimer sa vraisemblance et son impact pour pouvoir le comparer aux autres et à l'appétence. Le résultat alimente le registre des risques.</p>
<h2>Le BIA : mesurer l'impact d'un arrêt</h2>
<p>Le BIA identifie les processus critiques et mesure l'effet d'une interruption dans le temps. Il fixe trois valeurs : le <b>MTD</b>, au-delà duquel l'arrêt devient intolérable ; le <b>RTO</b>, délai visé pour la reprise ; le <b>RPO</b>, quantité maximale de données que l'on accepte de perdre. Le RTO doit être inférieur au MTD. Le BIA est mené <b>avec les métiers</b>, qui seuls connaissent le coût réel d'un arrêt.</p>
<h2>Méthodes d'analyse</h2>
${T(["Méthode","Principe","Forces / limites"],[
["Qualitative","Échelles (faible, moyen, élevé) et matrice vraisemblance × impact.","Rapide, compréhensible ; subjective, difficile à agréger."],
["Quantitative","Valeurs monétaires : SLE = valeur de l'actif × facteur d'exposition ; ALE = SLE × ARO.","Comparable aux coûts des contrôles ; demande des données fiables."],
["Semi-quantitative","Scores chiffrés sur des échelles définies.","Compromis courant."],
["Analyse par arbre, FAIR, simulation","Décomposer le risque en fréquence et ampleur de perte, avec des fourchettes.","Plus rigoureux ; demande de la pratique."]])}
<div class="box"><h4>Calcul pas à pas</h4><p>Un serveur vaut 40 000 000 FCFA. Un incendie en détruirait 50 % (facteur d'exposition 0,5) : SLE = 20 000 000 FCFA. On estime un incendie tous les 20 ans : ARO = 0,05. ALE = 20 000 000 × 0,05 = <b>1 000 000 FCFA par an</b>. Un contrôle qui coûte plus de 1 000 000 FCFA par an pour réduire ce seul risque n'est pas justifié économiquement.</p></div>
<h2>Risque inhérent, résiduel, actuel</h2>
${T(["Notion","Définition"],[
["Risque inhérent","Niveau du risque sans tenir compte des contrôles."],
["Risque résiduel","Niveau qui reste une fois les contrôles en place et efficaces."],
["Risque actuel","Niveau constaté aujourd'hui, avec les contrôles tels qu'ils fonctionnent réellement."]])}
<p>On compare le <b>résiduel à l'appétence</b>. Si le résiduel reste trop élevé, il faut une réponse supplémentaire.</p>
<h2>Le registre des risques</h2>
<p>Pour chaque risque : identifiant, scénario, propriétaire, risque inhérent, contrôles existants, risque résiduel, réponse choisie, plan d'action, échéance, statut, indicateurs associés, date de dernière revue. C'est un document <b>vivant</b>, revu régulièrement et après chaque changement important.</p>
`},
{ id:"m5", day:"Domaine 3 · Réponse et reporting", title:"Répondre aux risques et concevoir les contrôles", html:`
<p class="lead">Une fois le risque analysé, son propriétaire choisit une réponse. Le professionnel CRISC aide à choisir, à concevoir les contrôles et à vérifier qu'ils fonctionnent.</p>
<h2>Les quatre réponses</h2>
${T(["Réponse","Principe","Exemple"],[
["Atténuer (réduire)","Mettre en place des contrôles pour baisser la vraisemblance ou l'impact.","Ajouter la MFA sur les comptes à privilèges."],
["Transférer (partager)","Faire porter une partie de l'impact par un tiers.","Assurance cyber, clause contractuelle avec un prestataire."],
["Éviter","Supprimer l'activité à l'origine du risque.","Renoncer à stocker les numéros de carte."],
["Accepter","Garder le risque en connaissance de cause, décision formelle et tracée.","Risque faible, coût du contrôle supérieur à l'ALE."]])}
<div class="box key"><h4>À retenir</h4><p>Le transfert ne transfère jamais la <b>responsabilité</b> : en cas de fuite chez un prestataire, l'entreprise reste responsable envers ses clients et le régulateur. L'acceptation doit être faite par une personne ayant l'autorité suffisante et revue périodiquement.</p></div>
<h2>Propriétaire du risque, propriétaire du contrôle</h2>
<p>Le <b>propriétaire du risque</b> décide de la réponse et rend compte du résultat. Le <b>propriétaire du contrôle</b> fait fonctionner le contrôle au quotidien. Ce peuvent être des personnes différentes : le directeur commercial possède le risque de fraude sur les remises ; l'administrateur de l'ERP possède le contrôle de séparation des tâches.</p>
<h2>Tiers et chaîne d'approvisionnement</h2>
<p>Avant le contrat : diligence raisonnable (sécurité, solidité financière, sous-traitants). Dans le contrat : droit d'audit, niveaux de service, notification des incidents, réversibilité. Pendant : suivi des indicateurs, rapports d'assurance (ISAE 3402, SOC 2), revues périodiques.</p>
<h2>Constats, exceptions et dérogations</h2>
<p>Un <b>constat</b> signale un écart (audit, test). Une <b>exception</b> est un écart ponctuel à une règle, approuvé et limité dans le temps. Une <b>dérogation</b> (exemption) dispense durablement d'une exigence, avec risque accepté formellement. Toutes doivent être enregistrées et revues.</p>
<h2>Types de contrôles</h2>
${T(["Selon la fonction","Selon la nature"],[
["Préventif : empêche (contrôle d'accès)","Administratif : politique, formation"],
["Détectif : signale (revue des journaux)","Technique (logique) : chiffrement, pare-feu"],
["Correctif : répare (restauration)","Physique : badge, serrure"],
["Dissuasif, compensatoire, de reprise",""]])}
<h2>Concevoir, mettre en œuvre, tester</h2>
<ol><li>Partir du risque et de l'objectif de contrôle.</li><li>Choisir le contrôle selon un cadre (COBIT, ISO/IEC 27002, NIST SP 800-53) et le coût-bénéfice.</li><li>Définir le propriétaire, la fréquence, la preuve attendue.</li><li>Tester la <b>conception</b> (le contrôle couvre-t-il le risque ?) puis l'<b>efficacité opérationnelle</b> (fonctionne-t-il sur la période ?).</li><li>Un contrôle compensatoire est accepté si un contrôle principal ne peut pas être mis en place.</li></ol>
`},
{ id:"m6", day:"Domaine 3 · Réponse et reporting", title:"Suivre et rendre compte : plans d'action, KRI, KCI, KPI", html:`
<p class="lead">Un risque évolue. Le suivi vérifie que les plans d'action avancent, que les contrôles fonctionnent et que le niveau de risque reste dans l'appétence ; le reporting informe ceux qui décident.</p>
<h2>Les trois familles d'indicateurs</h2>
${T(["Indicateur","Ce qu'il mesure","Exemple"],[
["KRI","L'évolution de l'exposition, si possible <b>en avance</b> sur l'incident.","Nombre de comptes à privilèges non revus depuis plus de 90 jours."],
["KCI","Le bon fonctionnement d'un contrôle.","% de revues d'accès réalisées dans les délais."],
["KPI","L'atteinte d'un objectif de processus.","Délai moyen de correction des vulnérabilités critiques."]])}
<div class="box key"><h4>Un bon KRI</h4><p>Il est lié à un risque important, mesurable de façon fiable, disponible à temps, comparable dans le temps, assorti de <b>seuils</b> (vert, orange, rouge) qui déclenchent une action. Un indicateur avancé (leading) vaut mieux qu'un indicateur retardé (lagging) pour agir avant l'incident.</p></div>
<h2>Collecte et validation des données</h2>
<p>Les indicateurs ne valent que par leurs données : source identifiée, extraction automatisée si possible, contrôles de complétude et d'exactitude, propriétaire de la donnée. Un KRI alimenté à la main par l'équipe qu'il mesure présente un risque de biais.</p>
<h2>Techniques de suivi</h2>
<ul><li>Auto-évaluations des risques et des contrôles par les métiers.</li><li>Tests de contrôles par la 2e ligne, missions de l'audit interne.</li><li>Surveillance continue (outils, tableaux de bord, SIEM).</li><li>Revue des incidents et des quasi-incidents.</li></ul>
<h2>Le reporting</h2>
${T(["Destinataire","Ce qu'il attend"],[
["Conseil, comité des risques","Profil global, risques au-delà de l'appétence, tendances, décisions à prendre."],
["Direction générale","Risques majeurs, plans d'action en retard, besoins de ressources."],
["Propriétaires de risques et de contrôles","Détail opérationnel, indicateurs de leur périmètre."]])}
<p>Un bon rapport est <b>adapté au public</b>, exprimé en impact métier, montre les tendances et met en évidence les écarts. La veille sur les <b>risques émergents</b> (IA générative, informatique quantique, nouvelles réglementations) complète le reporting.</p>
`},
{ id:"m7", day:"Domaine 4 · Technologie et sécurité", title:"Technologie et principes de sécurité pour le professionnel du risque", html:`
<p class="lead">Le CRISC n'est pas un examen technique, mais il faut comprendre les technologies pour en évaluer les risques et dialoguer avec la DSI.</p>
<h2>Technologies et architecture</h2>
${T(["Sujet","Ce qu'il faut savoir côté risque"],[
["Feuille de route et architecture d'entreprise","Aligner les choix techniques sur la stratégie ; éviter les systèmes isolés et l'obsolescence (TOGAF)."],
["Gestion de l'exploitation","Changements, incidents, problèmes, capacités, sauvegardes (ITIL)."],
["SDLC","Intégrer les exigences de sécurité dès la conception, tester avant mise en production, séparer développement et production."],
["Cycle de vie des données","Création, stockage, usage, partage, archivage, destruction : un contrôle à chaque étape."],
["Portefeuille et projets","Un projet mal piloté crée des risques (retards, contournement des contrôles)."],
["Résilience technologique","Redondance, PRA testé, RTO et RPO respectés."],
["Technologies émergentes","Cloud, IA, IoT, chaînes de blocs : nouveaux risques, contrôles encore jeunes."]])}
<h2>Principes de sécurité</h2>
<ul><li><b>CID</b> : confidentialité, intégrité, disponibilité.</li><li>Moindre privilège et besoin d'en connaître.</li><li>Séparation des tâches.</li><li>Défense en profondeur.</li><li>Sécurité dès la conception et par défaut.</li></ul>
<p>Les cadres (ISO/IEC 27001, NIST CSF, CIS Controls) aident à vérifier que les fondamentaux sont couverts.</p>
<h2>Sensibilisation et formation</h2>
<p>Les personnes sont à la fois la première vulnérabilité et le meilleur détecteur. Un programme efficace est adapté aux rôles, répété, mesuré (taux de clic aux campagnes d'hameçonnage simulé, signalements).</p>
<h2>Protection des données personnelles</h2>
<p>Principes : licéité, limitation des finalités, minimisation, exactitude, conservation limitée, sécurité, responsabilité. Au Sénégal, la loi sur les données personnelles et la CDP ; en Côte d'Ivoire, l'ARTCI ; pour les citoyens européens, le RGPD. La protection des données est à la fois un risque de conformité et un risque d'image.</p>
<div class="box tip"><h4>Retenir</h4><p>Face à une nouvelle technologie, la première étape attendue n'est pas d'acheter un outil, mais d'<b>apprécier les risques</b> en lien avec les objectifs métier et d'impliquer les propriétaires.</p></div>
`}
];

const exam = `
<p class="lead">Résumé des informations publiées par ISACA. Vérifiez toujours la version à jour sur isaca.org avant de vous inscrire.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">150</span><span class="t">questions</span><span class="d">À choix multiple, une seule meilleure réponse</span></div>
<div class="card"><span class="stat">4 h</span><span class="t">de durée</span><span class="d">240 minutes</span></div>
<div class="card"><span class="stat">450</span><span class="t">sur 800</span><span class="d">Score échelonné minimal</span></div>
</div>
<p>L'examen se passe en centre ou en ligne avec surveillance à distance. Le programme actuel (révisé en 2025) compte 4 domaines.</p>
<h2>Les 4 domaines</h2>
${T(["Domaine","Poids","Modules du site"],[
["1. Gouvernance","26 %","1, 2"],
["2. Appréciation des risques","22 %","3, 4"],
["3. Réponse aux risques et reporting","32 %","5, 6"],
["4. Technologie et sécurité","20 %","7"]])}
<h2>Obtenir le titre</h2>
<p>Après la réussite, il faut justifier d'au moins <b>3 ans d'expérience</b> en gestion des risques SI et en contrôle, couvrant au moins deux des quatre domaines (vérifiez le détail exact sur isaca.org), dans les 5 ans qui suivent l'examen. Il faut ensuite respecter le code de déontologie et suivre la formation continue (CPE : 20 heures par an, 120 sur 3 ans).</p>
<h2>Méthode pour les questions</h2>
<ol><li>Cherchez le mot clé : PREMIER, MEILLEUR, PLUS important.</li><li>Pensez « objectifs métier » avant « solution technique ».</li><li>Le propriétaire du risque décide ; le professionnel CRISC conseille et facilite.</li><li>Une analyse précède toujours une décision.</li><li>Gérez le temps : 1 minute 36 par question en moyenne.</li></ol>
<h2>Plan de révision sur 6 semaines</h2>
${T(["Semaine","Travail"],[
["1","Modules 1 et 2, séries de QCM correspondantes"],
["2","Modules 3 et 4, calculs SLE / ALE"],
["3","Module 5"],
["4","Module 6, construire 5 KRI avec seuils"],
["5","Module 7, révision de tous les pièges"],
["6","Deux examens blancs chronométrés, revoir chaque erreur"]])}
`;

CERTS.push({
  id:"crisc", title:"CRISC", org:"ISACA",
  intro:"La certification de référence pour la gestion des risques SI et des contrôles : gouvernance, appréciation, réponse, suivi et technologie, avec le regard du métier.",
  examMinutes:240, examQuestions:150, passMark:75,
  modules, exam, questions:[]
});

/* ===== English version ===== */
const modulesEn = [
{ day:"Domain 1 · Governance", title:"Organizational governance: the frame in which risk lives", html:`
<p class="lead">A risk only exists in relation to objectives. Before talking about threats or controls, the CRISC professional must understand what the organization wants to achieve, who decides and under which rules.</p>
<h2>The role of the CRISC professional</h2>
<p>The CRISC holder helps the organization <b>identify, assess, respond to and monitor</b> information system risks, then design and monitor the controls that manage them. They <b>advise</b>: they do not accept a risk themselves; the risk owner does, at the right level of authority.</p>
<div class="box key"><h4>The ISACA mindset</h4><p>In the questions, the right answer is almost always the one that starts from <b>business objectives</b>, involves the <b>risk owner</b> and relies on an <b>analysis</b> before any technical action.</p></div>
<h2>Governance elements to know</h2>
${T(["Element","What it is","Why it matters for risk"],[
["Strategy, goals, objectives","Where the enterprise wants to go and how it measures success.","Risk is measured by its effect on these objectives."],
["Structure, roles, responsibilities","Who decides, who executes, who checks (board, management, business, IT).","Every risk and every control needs an identified owner."],
["Culture and ethics","The behaviours actually expected and tolerated.","A culture that hides incidents makes the risk register wrong."],
["Policies and standards","Written rules approved by management, then broken down into standards and procedures.","They turn risk appetite into concrete rules."],
["Business processes and resilience","The activities that create value and their ability to continue despite an incident.","Critical processes drive analysis priorities."],
["Asset management","Inventory of assets (data, applications, hardware, people) with their owners.","You cannot protect what you do not know."]])}
<h2>Policy, standard, procedure, guideline</h2>
${T(["Document","Level","Example"],[
["Policy","Management intent, mandatory, stable.","\"Access is granted on a need-to-know basis.\""],
["Standard","Mandatory, measurable rule.","\"Passwords of at least 14 characters, MFA for all remote access.\""],
["Procedure","Detailed steps to apply the standard.","How to create an account in the directory, step by step."],
["Guideline","Non-mandatory advice.","Tips for choosing a passphrase."]])}
<h2>Example: Banque Teranga (fictitious)</h2>
<p>Banque Teranga's management wants to launch a mobile app within 6 months. The risk committee asks the IT risk manager to assess the project risks. He starts by reading the strategy (win young customers), identifies the owners (head of digital banking for the business risk, CIO for technical risks) and checks existing policies (outsourcing, security, data protection). Only then does he analyse threats.</p>
<div class="box tip"><h4>Remember</h4><ul><li>The board sets direction and risk appetite; management implements.</li><li>The risk owner is the person with the authority and accountability to manage it, usually a business manager.</li><li>A policy not approved by management has no force.</li></ul></div>
`},
{ day:"Domain 1 · Governance", title:"Risk governance: ERM, lines of defense, appetite and frameworks", html:`
<p class="lead">Risk governance organizes how the whole enterprise takes risks knowingly. This module gives the most tested vocabulary of the exam.</p>
<h2>ERM: an overall view of risk</h2>
<p>ERM handles all risks (strategic, financial, operational, compliance, IT) with a common method so management can compare them. IT risk is a <b>subset</b> of enterprise risk: it must be expressed in business terms (losses, customers, penalties), not only in technical terms.</p>
<h2>The three lines model</h2>
${T(["Line","Who","Role"],[
["1st line","Business and operations (including IT operations)","Own and manage risks day to day, operate controls."],
["2nd line","Risk management, compliance, information security","Define methods, monitor, advise and challenge the 1st line."],
["3rd line","Internal audit","Gives independent assurance to the board on the effectiveness of the whole."]])}
<p>The CRISC professional usually sits in the 2nd line. Internal audit must not design the controls it will audit: that would impair its independence.</p>
<h2>Profile, appetite, tolerance, capacity</h2>
${T(["Notion","Simple definition","Example (Banque Teranga)"],[
["Risk profile","Snapshot of all risks at a given time.","12 major risks, 3 of them above appetite."],
["Risk appetite","Overall level of risk the enterprise is willing to take to achieve its objectives. Set by the board.","\"No payment outage longer than 4 hours per year.\""],
["Risk tolerance","Acceptable deviation around appetite for a specific objective.","A 5-hour outage triggers an alert but not a crisis."],
["Risk capacity","Maximum loss the enterprise can absorb without threatening its survival.","Beyond it, the bank breaches its prudential ratios."]])}
<div class="box key"><h4>Order to remember</h4><p>Capacity ≥ appetite; tolerance is expressed around appetite. A residual risk above appetite must be treated or formally accepted by the right authority.</p></div>
<h2>Reference frameworks</h2>
${T(["Framework","Contribution"],[
["ISO 31000","Generic risk management principles and process."],
["COSO ERM","Link between strategy, performance and enterprise risk."],
["COBIT","Governance and management of enterprise IT; governance and management objectives."],
["NIST (CSF, SP 800-30, SP 800-37 RMF)","Cybersecurity, risk assessment and risk management of systems."],
["ISO/IEC 27005","Information security risk assessment and treatment."]])}
<p><b>Legal, regulatory and contractual requirements</b> must also be considered (data protection, BCEAO instructions for WAEMU banks, customer contract clauses). They often set a floor that appetite cannot lower.</p>
`},
{ day:"Domain 2 · Assessment", title:"Identifying risk: threats, vulnerabilities and scenarios", html:`
<p class="lead">Identifying a risk means describing what could happen, why, and what it would cost the enterprise. The risk scenario is the central CRISC tool.</p>
<h2>The components of a risk</h2>
${T(["Component","Definition","Example"],[
["Threat","Potential cause of an incident (actor or event).","Criminal group, power outage, employee error."],
["Vulnerability","Weakness a threat can exploit.","Unpatched server, no secondary site."],
["Asset","What has value and can be affected.","Customer database, payment platform."],
["Risk event","What happens when the threat exploits the vulnerability.","Theft of customer data."],
["Consequence","Effect on objectives.","Fines, lost customers, reputational damage."]])}
<h2>Threat intelligence and vulnerability management</h2>
<p><b>Threat modeling</b> (for example STRIDE for an application) helps imagine how a system can be attacked. <b>Threat intelligence</b> (national CERTs, vendors, sector bulletins) keeps the landscape current. <b>Vulnerability management</b> is a cycle: inventory, detection (scans, tests), prioritization (CVSS severity and real exposure), remediation, verification.</p>
<h2>Building a risk scenario</h2>
<ol><li>Start from a business objective or critical process.</li><li>Choose the actor or event (threat).</li><li>Describe the action or weakness exploited.</li><li>Name the affected asset.</li><li>Specify timing or circumstances.</li><li>Estimate business consequences.</li></ol>
<div class="box"><h4>Example scenario</h4><p>"An employee of a maintenance provider, holding a privileged account not reviewed for 2 years, exports the customer database of Banque Teranga's mobile app over a weekend, leading to a notification to the data protection authority, a penalty and the estimated loss of 3% of customers."</p></div>
<p>Two approaches complement each other: <b>top-down</b> (from objectives and generic scenarios) and <b>bottom-up</b> (from assets, vulnerabilities and past incidents). Workshops with the business validate how realistic the scenarios are.</p>
<div class="box tip"><h4>Common traps</h4><ul><li>Confusing the threat (the actor) and the vulnerability (the weakness).</li><li>Writing "risk: no firewall": that is a vulnerability or a missing control, not a risk.</li><li>Forgetting third-party and emerging technology risks.</li></ul></div>
`},
{ day:"Domain 2 · Assessment", title:"Analysing risk: BIA, methods, register, inherent and residual", html:`
<p class="lead">Analysing a risk means estimating its likelihood and impact so it can be compared with others and with appetite. The result feeds the risk register.</p>
<h2>The BIA: measuring the impact of an outage</h2>
<p>The BIA identifies critical processes and measures the effect of an outage over time. It sets three values: the <b>MTD</b>, beyond which downtime becomes intolerable; the <b>RTO</b>, the target time to recover; the <b>RPO</b>, the maximum amount of data one accepts to lose. The RTO must be lower than the MTD. The BIA is run <b>with the business</b>, who alone know the real cost of downtime.</p>
<h2>Analysis methods</h2>
${T(["Method","Principle","Strengths / limits"],[
["Qualitative","Scales (low, medium, high) and likelihood × impact matrix.","Fast, understandable; subjective, hard to aggregate."],
["Quantitative","Monetary values: SLE = asset value × exposure factor; ALE = SLE × ARO.","Comparable to control costs; needs reliable data."],
["Semi-quantitative","Numerical scores on defined scales.","Common compromise."],
["Tree analysis, FAIR, simulation","Break risk into loss frequency and magnitude, with ranges.","More rigorous; needs practice."]])}
<div class="box"><h4>Step-by-step calculation</h4><p>A server is worth 40,000,000 FCFA. A fire would destroy 50% of it (exposure factor 0.5): SLE = 20,000,000 FCFA. One fire is expected every 20 years: ARO = 0.05. ALE = 20,000,000 × 0.05 = <b>1,000,000 FCFA per year</b>. A control costing more than 1,000,000 FCFA per year to reduce this risk alone is not economically justified.</p></div>
<h2>Inherent, residual, current risk</h2>
${T(["Notion","Definition"],[
["Inherent risk","Risk level without considering controls."],
["Residual risk","Level remaining once controls are in place and effective."],
["Current risk","Level observed today, with controls as they actually operate."]])}
<p><b>Residual risk is compared with appetite</b>. If residual risk remains too high, an additional response is needed.</p>
<h2>The risk register</h2>
<p>For each risk: identifier, scenario, owner, inherent risk, existing controls, residual risk, chosen response, action plan, due date, status, related indicators, last review date. It is a <b>living</b> document, reviewed regularly and after any major change.</p>
`},
{ day:"Domain 3 · Response and reporting", title:"Responding to risk and designing controls", html:`
<p class="lead">Once the risk is analysed, its owner chooses a response. The CRISC professional helps choose, designs controls and checks that they work.</p>
<h2>The four responses</h2>
${T(["Response","Principle","Example"],[
["Mitigate (reduce)","Put controls in place to lower likelihood or impact.","Add MFA on privileged accounts."],
["Transfer (share)","Have a third party bear part of the impact.","Cyber insurance, contract clause with a provider."],
["Avoid","Stop the activity that causes the risk.","Stop storing card numbers."],
["Accept","Keep the risk knowingly, with a formal, recorded decision.","Low risk, control cost higher than ALE."]])}
<div class="box key"><h4>Remember</h4><p>Transfer never transfers <b>accountability</b>: if a provider leaks data, the enterprise remains accountable to its customers and the regulator. Acceptance must be made by someone with sufficient authority and reviewed periodically.</p></div>
<h2>Risk owner, control owner</h2>
<p>The <b>risk owner</b> decides the response and is accountable for the result. The <b>control owner</b> operates the control day to day. They can be different people: the sales director owns the discount fraud risk; the ERP administrator owns the segregation of duties control.</p>
<h2>Third parties and supply chain</h2>
<p>Before the contract: due diligence (security, financial strength, subcontractors). In the contract: right to audit, service levels, incident notification, exit plan. During: monitoring indicators, assurance reports (ISAE 3402, SOC 2), periodic reviews.</p>
<h2>Findings, exceptions and exemptions</h2>
<p>A <b>finding</b> reports a gap (audit, test). An <b>exception</b> is a one-off, approved, time-limited deviation from a rule. An <b>exemption</b> waives a requirement durably, with the risk formally accepted. All must be recorded and reviewed.</p>
<h2>Control types</h2>
${T(["By function","By nature"],[
["Preventive: stops (access control)","Administrative: policy, training"],
["Detective: reports (log review)","Technical (logical): encryption, firewall"],
["Corrective: repairs (restore)","Physical: badge, lock"],
["Deterrent, compensating, recovery",""]])}
<h2>Design, implement, test</h2>
<ol><li>Start from the risk and the control objective.</li><li>Select the control using a framework (COBIT, ISO/IEC 27002, NIST SP 800-53) and cost-benefit.</li><li>Define the owner, frequency and expected evidence.</li><li>Test <b>design</b> (does the control cover the risk?) then <b>operating effectiveness</b> (does it work over the period?).</li><li>A compensating control is accepted when a primary control cannot be implemented.</li></ol>
`},
{ day:"Domain 3 · Response and reporting", title:"Monitoring and reporting: action plans, KRIs, KCIs, KPIs", html:`
<p class="lead">Risk changes. Monitoring checks that action plans progress, that controls work and that risk stays within appetite; reporting informs those who decide.</p>
<h2>The three families of indicators</h2>
${T(["Indicator","What it measures","Example"],[
["KRI","Changes in exposure, ideally <b>ahead</b> of the incident.","Number of privileged accounts not reviewed for over 90 days."],
["KCI","Whether a control works properly.","% of access reviews completed on time."],
["KPI","Achievement of a process objective.","Average time to fix critical vulnerabilities."]])}
<div class="box key"><h4>A good KRI</h4><p>It is linked to a significant risk, reliably measurable, available in time, comparable over time, with <b>thresholds</b> (green, amber, red) that trigger action. A leading indicator is better than a lagging one for acting before the incident.</p></div>
<h2>Data collection and validation</h2>
<p>Indicators are only as good as their data: identified source, automated extraction when possible, completeness and accuracy checks, data owner. A KRI fed manually by the team it measures carries a bias risk.</p>
<h2>Monitoring techniques</h2>
<ul><li>Risk and control self-assessments by the business.</li><li>Control testing by the 2nd line, internal audit engagements.</li><li>Continuous monitoring (tools, dashboards, SIEM).</li><li>Review of incidents and near misses.</li></ul>
<h2>Reporting</h2>
${T(["Audience","What they expect"],[
["Board, risk committee","Overall profile, risks above appetite, trends, decisions to take."],
["Executive management","Major risks, overdue action plans, resource needs."],
["Risk and control owners","Operational detail, indicators for their scope."]])}
<p>A good report is <b>tailored to its audience</b>, expressed in business impact, shows trends and highlights deviations. Watching <b>emerging risks</b> (generative AI, quantum computing, new regulations) completes reporting.</p>
`},
{ day:"Domain 4 · Technology and security", title:"Technology and security principles for the risk professional", html:`
<p class="lead">CRISC is not a technical exam, but you need to understand technology to assess its risks and talk with IT.</p>
<h2>Technology and architecture</h2>
${T(["Topic","What to know from a risk angle"],[
["Roadmap and enterprise architecture","Align technical choices with strategy; avoid siloed systems and obsolescence (TOGAF)."],
["Operations management","Changes, incidents, problems, capacity, backups (ITIL)."],
["SDLC","Build security requirements in from design, test before production, separate development and production."],
["Data lifecycle","Creation, storage, use, sharing, archiving, destruction: a control at each stage."],
["Portfolio and projects","A poorly run project creates risks (delays, bypassed controls)."],
["Technology resilience","Redundancy, tested DRP, RTO and RPO met."],
["Emerging technologies","Cloud, AI, IoT, blockchain: new risks, still immature controls."]])}
<h2>Security principles</h2>
<ul><li><b>Confidentiality, integrity, availability</b>.</li><li>Least privilege and need to know.</li><li>Segregation of duties.</li><li>Defense in depth.</li><li>Security by design and by default.</li></ul>
<p>Frameworks (ISO/IEC 27001, NIST CSF, CIS Controls) help check that the fundamentals are covered.</p>
<h2>Awareness and training</h2>
<p>People are both the first vulnerability and the best detector. An effective programme is role-based, repeated and measured (click rate in simulated phishing campaigns, reports).</p>
<h2>Personal data protection</h2>
<p>Principles: lawfulness, purpose limitation, minimization, accuracy, storage limitation, security, accountability. In Senegal, the personal data law and the CDP; in Côte d'Ivoire, ARTCI; for EU residents, the GDPR. Data protection is both a compliance risk and a reputational risk.</p>
<div class="box tip"><h4>Remember</h4><p>Faced with a new technology, the expected first step is not to buy a tool but to <b>assess the risks</b> against business objectives and involve the owners.</p></div>
`}
];

const examEn = `
<p class="lead">Summary of information published by ISACA. Always check the current version on isaca.org before registering.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">150</span><span class="t">questions</span><span class="d">Multiple choice, one best answer</span></div>
<div class="card"><span class="stat">4 h</span><span class="t">duration</span><span class="d">240 minutes</span></div>
<div class="card"><span class="stat">450</span><span class="t">out of 800</span><span class="d">Minimum scaled score</span></div>
</div>
<p>The exam is taken at a test centre or online with remote proctoring. The current outline (revised in 2025) has 4 domains.</p>
<h2>The 4 domains</h2>
${T(["Domain","Weight","Site modules"],[
["1. Governance","26%","1, 2"],
["2. Risk assessment","22%","3, 4"],
["3. Risk response and reporting","32%","5, 6"],
["4. Technology and security","20%","7"]])}
<h2>Earning the credential</h2>
<p>After passing, you must show at least <b>3 years of experience</b> in IT risk management and control, covering at least two of the four domains (check the exact detail on isaca.org), within 5 years of the exam. You must then follow the code of ethics and continuing education (CPE: 20 hours a year, 120 over 3 years).</p>
<h2>Question method</h2>
<ol><li>Look for the key word: FIRST, BEST, MOST important.</li><li>Think "business objectives" before "technical solution".</li><li>The risk owner decides; the CRISC professional advises and facilitates.</li><li>Analysis always comes before a decision.</li><li>Manage time: 1 minute 36 per question on average.</li></ol>
<h2>6-week revision plan</h2>
${T(["Week","Work"],[
["1","Modules 1 and 2, matching quiz series"],
["2","Modules 3 and 4, SLE / ALE calculations"],
["3","Module 5"],
["4","Module 6, build 5 KRIs with thresholds"],
["5","Module 7, review all traps"],
["6","Two timed mock exams, review each mistake"]])}
`;

const c = CERTS.find(x => x.id === "crisc");
c.en = { title:"CRISC", intro:"The reference certification for IT risk and control management: governance, assessment, response, monitoring and technology, with a business view.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

/* ===== Parcours débutant ===== */
PAS("crisc", [
{voc:[["Risque","Possibilité qu'un événement empêche d'atteindre un objectif."],["Propriétaire du risque","Responsable (souvent métier) qui décide comment traiter le risque et en rend compte."],["Politique","Règle générale voulue et approuvée par la direction."],["Gouvernance","Façon dont l'entreprise est dirigée et contrôlée : qui décide, selon quelles règles."]],
ex:`<p>Chez <b>Sahel Assurances</b> (fictive), la direction veut vendre des contrats par une application. Avant toute analyse technique, la responsable des risques SI note l'objectif (20 % des ventes en ligne en 2 ans), le propriétaire (directeur commercial) et les politiques à respecter (protection des données, externalisation).</p>`,
steps:["Lire la stratégie et les objectifs.","Identifier qui décide (propriétaire du risque).","Recenser les politiques et obligations applicables.","Seulement ensuite, regarder les menaces et la technique."],
exo:[["un administrateur système veut accepter lui-même un risque élevé sur l'application de paiement. Est-ce correct ?","<p>Non. L'acceptation revient au propriétaire du risque, qui a l'autorité métier et budgétaire. L'administrateur peut proposer, pas décider.</p>"]],
piege:["Croire que la DSI possède tous les risques SI.","Choisir une réponse technique alors que la question demande la PREMIÈRE étape."]},
{voc:[["Appétence au risque","Quantité de risque que l'entreprise accepte pour atteindre ses objectifs, fixée par le conseil."],["Tolérance","Écart acceptable autour de l'appétence."],["Trois lignes","Métiers (1re), fonctions de risque et conformité (2e), audit interne (3e)."],["ERM","Gestion des risques de toute l'entreprise avec une méthode commune."]],
ex:`<p>Le conseil de Sahel Assurances fixe : « pas plus de 2 jours d'indisponibilité du système de gestion des sinistres par an ». C'est l'appétence. Le service informatique (1re ligne) exploite le système, la fonction risques (2e ligne) suit l'indicateur, l'audit interne (3e ligne) vérifie l'ensemble.</p>`,
steps:["Situer chaque acteur dans les trois lignes.","Relier chaque risque à l'appétence fixée par le conseil.","Exprimer le risque SI en impact métier.","Vérifier les obligations légales qui s'imposent quoi qu'il arrive."],
exo:[["l'audit interne propose de rédiger lui-même la procédure de revue des accès qu'il auditera ensuite. Que penser ?","<p>C'est une atteinte à son indépendance. Il peut donner un avis, mais la conception revient à la 1re ou à la 2e ligne.</p>"]],
piege:["Confondre appétence (niveau global accepté) et capacité (perte maximale supportable).","Croire que la 2e ligne gère les risques à la place des métiers."]},
{voc:[["Menace","Ce qui peut causer un incident : personne, groupe, événement naturel."],["Vulnérabilité","Faiblesse exploitable."],["Scénario de risque","Histoire courte : qui, quoi, comment, sur quel actif, avec quelles conséquences."],["Veille","Suivi régulier des nouvelles menaces et failles."]],
ex:`<p>Scénario rédigé pour Sahel Assurances : « Un courtier dont le poste est infecté par un logiciel espion se connecte au portail sans MFA ; l'attaquant récupère ses identifiants et consulte les dossiers médicaux de 5 000 assurés, ce qui entraîne une sanction et des plaintes. »</p>`,
steps:["Partir d'un processus important.","Nommer la menace.","Nommer la vulnérabilité exploitée.","Nommer l'actif touché.","Décrire les conséquences métier."],
exo:[["« Absence d'antivirus sur les postes » : est-ce un risque ?","<p>Non, c'est une vulnérabilité (ou un contrôle manquant). Le risque est ce qui peut arriver à cause d'elle, par exemple un rançongiciel qui bloque la gestion des sinistres.</p>"]],
piege:["Confondre menace et vulnérabilité.","Oublier les prestataires dans les scénarios."]},
{voc:[["BIA","Étude de l'impact d'un arrêt des processus dans le temps."],["ALE","Perte annuelle attendue = SLE × ARO."],["Risque résiduel","Ce qui reste après les contrôles."],["Registre des risques","Tableau qui suit chaque risque, son propriétaire et son traitement."]],
ex:`<p>Une panne du centre d'appels coûte 2 000 000 FCFA par jour. Elle arrive en moyenne 2 fois par an et dure 1 jour : SLE = 2 000 000, ARO = 2, ALE = 4 000 000 FCFA. Un contrat de secours à 1 500 000 FCFA par an qui réduit fortement cette perte est justifié.</p>`,
steps:["Mener le BIA avec les métiers (MTD, RTO, RPO).","Choisir la méthode (qualitative ou quantitative).","Calculer ou coter le risque inhérent.","Tenir compte des contrôles pour obtenir le résiduel.","Comparer le résiduel à l'appétence et mettre à jour le registre."],
exo:[["Facteur d'exposition 0,25, actif de 8 000 000 FCFA, ARO 0,5. Calculez l'ALE.","<p>SLE = 8 000 000 × 0,25 = 2 000 000 FCFA. ALE = 2 000 000 × 0,5 = <b>1 000 000 FCFA par an</b>.</p>"]],
piege:["Mener le BIA sans les métiers.","Comparer le risque inhérent (au lieu du résiduel) à l'appétence."]},
{voc:[["Atténuer","Réduire le risque par des contrôles."],["Transférer","Partager l'impact avec un tiers (assurance, contrat)."],["Contrôle compensatoire","Contrôle de remplacement quand le contrôle normal est impossible."],["Exception","Écart temporaire et approuvé à une règle."]],
ex:`<p>Une petite agence de Sahel Assurances ne peut pas séparer les tâches (2 employés). Contrôle compensatoire : le directeur régional revoit chaque semaine les remboursements de sinistres de l'agence.</p>`,
steps:["Le propriétaire choisit la réponse.","Choisir le contrôle selon le coût-bénéfice.","Nommer le propriétaire du contrôle et la preuve attendue.","Tester la conception, puis l'efficacité dans le temps.","Enregistrer exceptions et dérogations."],
exo:[["Après avoir souscrit une assurance cyber, l'entreprise est-elle déchargée de sa responsabilité en cas de fuite ?","<p>Non. L'assurance compense une partie de la perte financière, mais la responsabilité vis-à-vis des clients et du régulateur reste à l'entreprise.</p>"]],
piege:["Penser que le transfert transfère la responsabilité.","Tester l'efficacité d'un contrôle mal conçu : il faut d'abord vérifier sa conception."]},
{voc:[["KRI","Indicateur qui alerte avant que le risque se réalise."],["KCI","Indicateur qui montre si un contrôle fonctionne."],["KPI","Indicateur de performance d'un processus."],["Seuil","Valeur qui déclenche une alerte ou une action."]],
ex:`<p>KRI choisi par Sahel Assurances : « nombre de correctifs critiques non installés après 30 jours » avec seuils : vert &lt; 5, orange 5 à 15, rouge &gt; 15. En rouge, le DSI doit présenter un plan au comité des risques sous une semaine.</p>`,
steps:["Choisir les risques les plus importants.","Trouver un indicateur avancé, mesurable de façon fiable.","Fixer des seuils et l'action associée.","Automatiser la collecte et valider les données.","Adapter le rapport à chaque public."],
exo:[["« Nombre d'incidents de sécurité du mois dernier » est-il un bon KRI avancé ?","<p>C'est un indicateur retardé : il constate après coup. Un indicateur avancé serait par exemple le nombre de comptes à privilèges non revus.</p>"]],
piege:["Confondre KRI (risque) et KPI (performance).","Présenter au conseil des détails techniques au lieu des impacts métier."]},
{voc:[["SDLC","Cycle de vie du développement d'un système, de l'idée à la mise hors service."],["Moindre privilège","Ne donner que les droits nécessaires."],["Défense en profondeur","Plusieurs couches de protection."],["Résilience","Capacité à continuer ou à repartir vite après un incident."]],
ex:`<p>Sahel Assurances veut utiliser un service d'IA pour pré-analyser les déclarations de sinistres. Avant l'achat, la responsable des risques organise une appréciation des risques : qualité des données, données de santé envoyées à un tiers, erreurs de décision, dépendance au fournisseur.</p>`,
steps:["Comprendre la technologie à un niveau métier.","Identifier les données concernées et leur cycle de vie.","Vérifier les principes de sécurité (moindre privilège, séparation des tâches).","Vérifier la résilience (PRA, RTO, RPO).","Intégrer la protection des données personnelles."],
exo:[["Un projet veut passer directement du développement à la production pour gagner du temps. Quel risque ?","<p>Absence de tests et de séparation des environnements : erreurs en production, modifications non autorisées, perte d'intégrité. Il faut maintenir les tests et l'approbation du changement.</p>"]],
piege:["Répondre par l'achat d'un outil avant toute appréciation.","Oublier les risques liés aux données dans les projets d'IA ou de cloud."]}
]);

PAS("crisc", [
{voc:[["Risk","The possibility that an event prevents an objective from being achieved."],["Risk owner","Manager (often business) who decides how the risk is treated and is accountable for it."],["Policy","General rule intended and approved by management."],["Governance","How the enterprise is directed and controlled: who decides, under which rules."]],
ex:`<p>At <b>Sahel Assurances</b> (fictitious), management wants to sell policies through an app. Before any technical analysis, the IT risk manager writes down the objective (20% of sales online within 2 years), the owner (sales director) and the policies to comply with (data protection, outsourcing).</p>`,
steps:["Read the strategy and objectives.","Identify who decides (risk owner).","List applicable policies and obligations.","Only then look at threats and technology."],
exo:[["a system administrator wants to accept a high risk on the payment application himself. Is that right?","<p>No. Acceptance belongs to the risk owner, who has business and budget authority. The administrator can propose, not decide.</p>"]],
piege:["Believing IT owns all IT risks.","Choosing a technical answer when the question asks for the FIRST step."]},
{voc:[["Risk appetite","Amount of risk the enterprise accepts to achieve its objectives, set by the board."],["Tolerance","Acceptable deviation around appetite."],["Three lines","Business (1st), risk and compliance functions (2nd), internal audit (3rd)."],["ERM","Enterprise-wide risk management with a common method."]],
ex:`<p>Sahel Assurances' board sets: "no more than 2 days of unavailability of the claims system per year". That is the appetite. IT (1st line) runs the system, the risk function (2nd line) monitors the indicator, internal audit (3rd line) checks the whole.</p>`,
steps:["Place each actor in the three lines.","Link each risk to the appetite set by the board.","Express IT risk as business impact.","Check legal obligations that apply regardless."],
exo:[["internal audit offers to write the access review procedure it will later audit. What do you think?","<p>It impairs its independence. It can give advice, but design belongs to the 1st or 2nd line.</p>"]],
piege:["Confusing appetite (overall accepted level) and capacity (maximum bearable loss).","Believing the 2nd line manages risks instead of the business."]},
{voc:[["Threat","What can cause an incident: person, group, natural event."],["Vulnerability","Exploitable weakness."],["Risk scenario","Short story: who, what, how, on which asset, with which consequences."],["Intelligence","Regular watch on new threats and flaws."]],
ex:`<p>Scenario written for Sahel Assurances: "A broker whose laptop is infected with spyware logs into the portal without MFA; the attacker steals the credentials and views the medical files of 5,000 policyholders, leading to a penalty and complaints."</p>`,
steps:["Start from an important process.","Name the threat.","Name the vulnerability exploited.","Name the affected asset.","Describe the business consequences."],
exo:[["\"No antivirus on workstations\": is that a risk?","<p>No, it is a vulnerability (or a missing control). The risk is what can happen because of it, for example ransomware blocking claims handling.</p>"]],
piege:["Confusing threat and vulnerability.","Forgetting providers in scenarios."]},
{voc:[["BIA","Study of the impact of a process outage over time."],["ALE","Annualized loss expectancy = SLE × ARO."],["Residual risk","What remains after controls."],["Risk register","Table tracking each risk, its owner and its treatment."]],
ex:`<p>A call centre outage costs 2,000,000 FCFA per day. It happens twice a year on average and lasts 1 day: SLE = 2,000,000, ARO = 2, ALE = 4,000,000 FCFA. A backup contract at 1,500,000 FCFA per year that sharply reduces this loss is justified.</p>`,
steps:["Run the BIA with the business (MTD, RTO, RPO).","Choose the method (qualitative or quantitative).","Calculate or rate inherent risk.","Account for controls to get residual risk.","Compare residual risk with appetite and update the register."],
exo:[["Exposure factor 0.25, asset worth 8,000,000 FCFA, ARO 0.5. Calculate the ALE.","<p>SLE = 8,000,000 × 0.25 = 2,000,000 FCFA. ALE = 2,000,000 × 0.5 = <b>1,000,000 FCFA per year</b>.</p>"]],
piege:["Running the BIA without the business.","Comparing inherent (instead of residual) risk with appetite."]},
{voc:[["Mitigate","Reduce risk with controls."],["Transfer","Share the impact with a third party (insurance, contract)."],["Compensating control","Replacement control when the normal control is impossible."],["Exception","Temporary, approved deviation from a rule."]],
ex:`<p>A small Sahel Assurances branch cannot segregate duties (2 employees). Compensating control: the regional manager reviews the branch's claim payments every week.</p>`,
steps:["The owner chooses the response.","Choose the control on cost-benefit.","Name the control owner and expected evidence.","Test design, then effectiveness over time.","Record exceptions and exemptions."],
exo:[["After buying cyber insurance, is the enterprise released from accountability in case of a leak?","<p>No. Insurance offsets part of the financial loss, but accountability to customers and the regulator stays with the enterprise.</p>"]],
piege:["Thinking transfer transfers accountability.","Testing the effectiveness of a poorly designed control: check design first."]},
{voc:[["KRI","Indicator that warns before the risk materializes."],["KCI","Indicator that shows whether a control works."],["KPI","Process performance indicator."],["Threshold","Value that triggers an alert or action."]],
ex:`<p>KRI chosen by Sahel Assurances: "number of critical patches not installed after 30 days" with thresholds: green &lt; 5, amber 5 to 15, red &gt; 15. In red, the CIO must present a plan to the risk committee within a week.</p>`,
steps:["Pick the most significant risks.","Find a leading, reliably measurable indicator.","Set thresholds and the related action.","Automate collection and validate data.","Tailor the report to each audience."],
exo:[["Is \"number of security incidents last month\" a good leading KRI?","<p>It is a lagging indicator: it records after the fact. A leading indicator would be, for example, the number of privileged accounts not reviewed.</p>"]],
piege:["Confusing KRI (risk) and KPI (performance).","Showing the board technical details instead of business impact."]},
{voc:[["SDLC","System development lifecycle, from idea to retirement."],["Least privilege","Grant only the rights needed."],["Defense in depth","Several layers of protection."],["Resilience","Ability to continue or recover quickly after an incident."]],
ex:`<p>Sahel Assurances wants to use an AI service to pre-screen claim forms. Before buying, the risk manager runs a risk assessment: data quality, health data sent to a third party, decision errors, vendor dependency.</p>`,
steps:["Understand the technology at business level.","Identify the data involved and its lifecycle.","Check security principles (least privilege, segregation of duties).","Check resilience (DRP, RTO, RPO).","Build in personal data protection."],
exo:[["A project wants to go straight from development to production to save time. What risk?","<p>No testing and no environment separation: production errors, unauthorized changes, loss of integrity. Testing and change approval must be kept.</p>"]],
piege:["Answering with a tool purchase before any assessment.","Forgetting data risks in AI or cloud projects."]}
], true);
})();
