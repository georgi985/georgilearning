/* ISO/IEC 27001 Lead Auditor : parcours débutant ajouté à chaque module (ordre des modules de iso27001-la.js).
   Contenu original ; il ne reproduit pas le texte des normes. Entreprises fictives. */
PAS("iso27001-la", [
/* m1 */
{voc:[
["Audit","Vérification organisée et indépendante : on compare ce qui existe à ce qui est exigé, preuves à l'appui."],
["Auditeur","Personne qui réalise l'audit. Il constate ; il ne corrige pas et ne conseille pas pendant l'audit."],
["Audité","Organisme (et ses personnes) qui est audité."],
["Critère d'audit","La règle de référence : une exigence de la norme, une politique interne, une loi."]],
ex:`<p><b>Kora Paiement</b>, émetteur fictif de monnaie électronique à Abidjan, veut être certifié ISO/IEC 27001. L'organisme de certification envoie une équipe d'audit. Elle ne vient pas « installer la sécurité » : elle vient vérifier, sur preuves, que le SMSI de Kora répond aux clauses 4 à 10 et que les mesures choisies dans la DdA sont réellement appliquées.</p>`,
steps:[
"Retenir le rôle : comparer les preuves aux critères.",
"Connaître les clauses 4 à 10 de l'ISO/IEC 27001 (toutes obligatoires).",
"Savoir que l'Annexe A compte 93 mesures en 4 thèmes, et que seules ses mesures peuvent être exclues.",
"Distinguer les normes : 27001 (critères), 19011 (méthode d'audit), 17021-1 et 27006-1 (règles de l'organisme de certification)."],
exo:[
["Kora peut-elle exclure la clause 9.2 (audit interne) de son périmètre ?","<p>Non. Les clauses 4 à 10 sont toutes obligatoires. Seules des mesures de l'Annexe A peuvent être exclues, avec une justification dans la DdA.</p>"],
["l'auditeur constate que Kora n'applique pas une recommandation de l'ISO/IEC 27002. Est-ce une NC ?","<p>Pas en soi. L'ISO/IEC 27002 est un guide. Il faut une exigence de l'ISO/IEC 27001, une règle interne ou une obligation légale non respectée.</p>"]],
piege:[
"Confondre la norme d'exigences (27001) et le guide (27002).",
"Croire que l'auditeur doit proposer des solutions : il constate, l'audité corrige."]},
/* m2 */
{voc:[
["Exigence","Ce que la norme dit que l'organisme « doit » faire."],
["Information documentée","Document ou enregistrement que l'organisme doit tenir à jour (politique, registre, compte rendu)."],
["Enregistrement","Document qui prouve qu'une action a eu lieu (journal, liste de présence)."],
["Revue de direction","Réunion où la direction examine le SMSI et prend des décisions (clause 9.3)."]],
ex:`<p>Chez Kora Paiement, l'auditrice prend la clause 9.3. Elle demande le dernier compte rendu de revue de direction. Elle vérifie qu'il traite les éléments attendus (suivi des actions précédentes, changements, retours sur la performance, résultats d'audit, risques, opportunités d'amélioration) et qu'il contient des <b>décisions</b>. Un compte rendu qui ne fait que lister des chiffres, sans décision, est incomplet.</p>`,
steps:[
"Pour chaque clause, écrire la question : que doit faire l'organisme ?",
"Écrire la preuve attendue : quel document ou enregistrement ?",
"Vérifier que la preuve existe (documenté).",
"Vérifier que la pratique la suit (appliqué) en interrogeant et en observant."],
exo:[
["quelle preuve demander pour la clause 7.2 (compétences) d'un administrateur système ?","<p>La fiche de poste (compétence requise), puis les preuves de compétence : diplôme, certification, formation suivie, évaluation annuelle.</p>"],
["la politique de sécurité existe mais personne ne la connaît. Quelle clause est en cause ?","<p>La clause 5.2 exige que la politique soit communiquée au sein de l'organisme, et la clause 7.3 que les personnes en soient conscientes. On a une NC sur la communication et la sensibilisation.</p>"]],
piege:[
"Oublier que documenté ne veut pas dire appliqué.",
"Oublier la clause 6.3 (planification des modifications), ajoutée en 2022."]},
/* m3 */
{voc:[
["DdA","Déclaration d'applicabilité : la liste des 93 mesures avec, pour chacune, retenue ou non, pourquoi, et son état."],
["Conception","La mesure, sur le papier, peut-elle traiter le risque ?"],
["Efficacité","La mesure atteint-elle réellement son but ?"],
["Réexécution","L'auditeur refait lui-même un contrôle pour vérifier le résultat."]],
ex:`<p>La DdA de Kora indique « A.8.13 Sauvegarde : mise en œuvre ». L'auditeur demande la politique (conception), les journaux de sauvegarde du mois (mise en œuvre), puis la preuve d'un test de restauration réussi (efficacité). Le dernier test date de 14 mois alors que la politique en exige un par trimestre : la mesure est conçue mais pas appliquée comme prévu.</p>`,
steps:[
"Ouvrir la DdA et vérifier que les 93 mesures y figurent.",
"Contrôler la justification de chaque exclusion.",
"Choisir les mesures à tester selon les risques élevés.",
"Pour chacune : conception, mise en œuvre, efficacité.",
"Noter les références des preuves vues."],
exo:[
["Kora exclut A.8.28 (codage sécurisé) mais développe elle-même son application mobile. Que conclure ?","<p>L'exclusion n'est pas justifiée : il y a un développement interne. C'est une NC sur la clause 6.1.3 (la DdA doit justifier les exclusions).</p>"],
["quelle preuve d'efficacité pour la revue des droits d'accès ?","<p>Prendre l'échantillon des comptes signalés « à retirer » lors de la revue et vérifier qu'ils ont bien été supprimés ou modifiés dans le système.</p>"]],
piege:[
"Auditer les 93 mesures avec la même intensité : on cible selon les risques.",
"Faire des tests intrusifs : l'auditeur consulte en lecture, avec l'accord de l'audité."]},
/* m4 */
{voc:[
["Preuve d'audit","Information vérifiable (document, enregistrement, observation) qui sert à conclure."],
["Constat","Résultat de la comparaison entre la preuve et le critère : conforme, non conforme, ou opportunité d'amélioration."],
["Tierce partie","Audit réalisé par un organisme indépendant de l'audité et de ses clients."],
["Accréditation","Reconnaissance officielle de la compétence d'un organisme de certification."]],
ex:`<p>Trois audits chez Kora la même année : l'audit interne de mars (première partie), l'audit de la banque partenaire qui vérifie la sécurité de Kora avant de signer un contrat (seconde partie) et l'audit de certification d'octobre par un organisme accrédité (tierce partie). Ils ont des objectifs différents, mais suivent les mêmes principes de l'ISO 19011.</p>`,
steps:[
"Apprendre les définitions : critère, preuve, constat, conclusion.",
"Retenir les 7 principes (intégrité, présentation impartiale, conscience professionnelle, confidentialité, indépendance, preuve, risque).",
"Classer un audit : première, seconde ou tierce partie.",
"Distinguer certification (de l'organisme), accréditation (de l'organisme certificateur) et certification de personnes."],
exo:[
["un auditeur interne de Kora audite le processus qu'il a lui-même conçu. Quel principe est en cause ?","<p>L'indépendance (et l'objectivité exigée par la clause 9.2) : on n'audite pas son propre travail.</p>"],
["l'auditeur publie sur un réseau social une photo du tableau de bord de sécurité de Kora. Quel principe ?","<p>La confidentialité. Les informations obtenues pendant l'audit sont protégées.</p>"]],
piege:[
"Confondre audit conjoint (plusieurs organismes d'audit) et audit combiné (plusieurs normes).",
"Croire que l'organisme de certification peut aussi aider l'audité à rédiger ses procédures."]},
/* m5 */
{voc:[
["Corroborer","Confirmer une déclaration par une autre source (document, enregistrement, observation)."],
["Échantillon","Partie d'une population choisie pour être examinée."],
["Échantillonnage par jugement","L'auditeur choisit les éléments selon les risques et son expérience."],
["Risque d'audit","Risque que l'auditeur arrive à une mauvaise conclusion."]],
ex:`<p>L'administrateur de Kora affirme : « tous les comptes des employés partis sont désactivés le jour même ». L'auditeur demande la liste des 18 départs du semestre aux RH, en choisit 10 (dont les 3 départs les plus sensibles) et compare avec les dates de désactivation dans l'annuaire. Il ne se contente pas de la déclaration.</p>`,
steps:[
"Identifier la population (par exemple tous les départs du semestre).",
"Obtenir la liste d'une source indépendante (RH, pas l'administrateur).",
"Choisir l'échantillon soi-même, en incluant les cas à risque.",
"Comparer chaque élément au critère.",
"Documenter population, méthode, taille et résultats."],
exo:[
["pourquoi demander la liste des départs aux RH plutôt qu'à l'informatique ?","<p>Pour obtenir une population complète et indépendante : l'informatique ne connaît pas forcément les départs qu'elle n'a pas traités.</p>"],
["l'audité propose de choisir lui-même les 10 dossiers à montrer. Que répondre ?","<p>Refuser poliment : c'est l'auditeur qui choisit l'échantillon, sinon la preuve perd sa fiabilité.</p>"]],
piege:[
"Extrapoler un pourcentage à toute la population à partir d'un échantillon par jugement.",
"Considérer une déclaration orale comme une preuve suffisante sur une exigence importante."]},
/* m6 */
{voc:[
["Étape 1","Première partie de l'audit initial : l'organisme est-il prêt ?"],
["Étape 2","Deuxième partie : le SMSI est-il mis en œuvre et efficace ?"],
["Audit de surveillance","Audit annuel entre la certification et le renouvellement."],
["Responsable de l'équipe d'audit","Le lead auditor : il dirige l'audit et rédige le rapport."]],
ex:`<p>Lors de l'étape 1 chez Kora, l'auditrice constate que l'audit interne n'a jamais été fait et que la revue de direction est prévue « le mois prochain ». Elle le note comme point préoccupant et recommande de décaler l'étape 2 : sans ces éléments, le SMSI n'a pas encore fonctionné sur un cycle complet.</p>`,
steps:[
"Revoir la demande : compétence et temps d'audit disponibles.",
"Fixer objectifs, champ et critères avec le client.",
"Constituer l'équipe (compétence, indépendance, langue).",
"Contacter l'audité et vérifier la faisabilité.",
"Réaliser l'étape 1 et planifier l'étape 2."],
exo:[
["le certificat de Kora est délivré le 1er décembre 2026. Quand au plus tard a lieu le premier audit de surveillance ?","<p>Au plus tard 12 mois après la décision de certification, donc avant le 1er décembre 2027.</p>"],
["un expert en paiement mobile accompagne l'équipe. Peut-il rédiger seul une NC ?","<p>Non. L'expert technique apporte son savoir à l'équipe ; ce sont les auditeurs qui évaluent les preuves et rédigent les constats.</p>"]],
piege:[
"Confondre étape 1 (préparation, documents) et étape 2 (mise en œuvre sur site).",
"Penser que le guide fourni par l'audité fait partie de l'équipe d'audit."]},
/* m7 */
{voc:[
["Plan d'audit","Programme détaillé d'un audit : qui audite quoi, où et quand."],
["Liste de contrôle","Liste de questions et de preuves attendues, utilisée comme aide-mémoire."],
["Document de travail","Tout support utilisé par l'auditeur pour préparer et noter l'audit."],
["Revue documentaire","Lecture des documents de l'audité avant et pendant l'audit."]],
ex:`<p>Pour l'étape 2 de Kora (3 jours, 2 auditeurs + 1 expert), le lead auditor répartit : lui-même sur les clauses 4 à 10 et les mesures organisationnelles, l'auditeur 2 sur l'exploitation, la sauvegarde et le centre de données, l'expert avec l'auditeur 2 pour la plateforme de paiement. Le plan est envoyé à Kora deux semaines avant, avec les noms des interlocuteurs attendus.</p>`,
steps:[
"Relire les documents et les résultats de l'étape 1.",
"Lister les processus et mesures à couvrir, par ordre de risque.",
"Construire le plan : créneaux, auditeurs, interlocuteurs.",
"Préparer les listes de contrôle et les plans d'échantillonnage.",
"Envoyer le plan à l'audité et ajuster si besoin."],
exo:[
["le responsable informatique de Kora est en congé le jour prévu. Que faire ?","<p>Adapter le plan avec l'audité : déplacer le créneau ou interroger son suppléant. Le plan est un outil souple.</p>"],
["l'auditeur 2 a travaillé chez Kora il y a un an. Peut-il auditer l'exploitation ?","<p>Il ne devrait pas auditer le domaine où il a travaillé : risque pour l'indépendance. Le lead auditor lui confie un autre domaine ou change l'équipe.</p>"]],
piege:[
"Suivre la liste de contrôle à la lettre sans explorer les pistes nouvelles.",
"Oublier de communiquer le plan à l'audité avant l'audit."]},
/* m8 */
{voc:[
["Réunion d'ouverture","Réunion de lancement de l'audit sur site avec la direction de l'audité."],
["Question ouverte","Question qui appelle une explication (« Comment… ? »)."],
["Question orientée","Question qui suggère la réponse attendue ; à éviter."],
["Guide","Personne de l'audité qui accompagne l'équipe d'audit."]],
ex:`<p>Pendant la visite chez Kora, le guide répond à toutes les questions posées au technicien de sauvegarde. L'auditeur le remercie, puis se tourne vers le technicien : « Pouvez-vous me montrer comment vous lancez une restauration ? » Il obtient ainsi une preuve directe, venant de la personne qui fait le travail.</p>`,
steps:[
"Préparer la réunion d'ouverture : présentation, rappel du plan, méthode, confidentialité.",
"Commencer chaque entretien par expliquer le but.",
"Poser des questions ouvertes, puis demander la preuve.",
"Noter les faits précisément (fonction, document, date).",
"Faire un point quotidien avec l'audité."],
exo:[
["transforme la question « Vous testez bien vos sauvegardes, n'est-ce pas ? » en bonne question.","<p>« Comment vérifiez-vous que les sauvegardes peuvent être restaurées ? Pouvez-vous me montrer le dernier test ? »</p>"],
["pendant l'audit, l'auditeur découvre un serveur exposé avec un mot de passe par défaut. Que faire ?","<p>Informer immédiatement le responsable d'équipe, qui prévient l'audité sans attendre la clôture : c'est un risque urgent.</p>"]],
piege:[
"Laisser le guide répondre à la place des personnes auditées.",
"Discuter les constats avec agressivité ou porter un jugement sur les personnes."]},
/* m9 */
{voc:[
["Non-conformité majeure","Défaut qui remet en cause la capacité du SMSI à atteindre ses résultats."],
["Non-conformité mineure","Défaut isolé qui ne remet pas en cause le système."],
["Opportunité d'amélioration","Piste pour faire mieux, sans manquement à une exigence."],
["Piste d'audit","Fil suivi par l'auditeur, d'un risque jusqu'à la preuve."]],
ex:`<p>Chez Kora, sur 10 départs échantillonnés, 4 comptes sont encore actifs plusieurs semaines après le départ, et aucune revue des droits n'a eu lieu depuis un an, alors que c'est la mesure principale du risque « accès frauduleux » dans le registre. L'équipe classe une NC <b>majeure</b> : le défaut est systématique et touche un risque élevé.</p>
<p>Rédaction : <i>Exigence</i> — mesure A.5.18 retenue dans la DdA et politique d'accès § 3 : revue semestrielle des droits et retrait au départ. <i>Preuve</i> — 4 comptes sur 10 départs encore actifs (de 3 à 9 semaines) ; aucune revue depuis décembre 2025. <i>Énoncé</i> — les droits d'accès ne sont ni revus ni retirés comme l'organisme l'a défini.</p>`,
steps:[
"Rassembler les preuves pour chaque critère.",
"Décider : conforme, NC ou opportunité d'amélioration.",
"Classer la NC : isolée (mineure) ou systémique (majeure).",
"Rédiger : exigence, preuve, énoncé.",
"Valider en équipe, puis faire reconnaître les faits par l'audité."],
exo:[
["1 compte actif sur 10 départs, la revue semestrielle est faite et tracée. Quel classement ?","<p>NC mineure : un cas isolé, le processus fonctionne globalement.</p>"],
["« Le responsable informatique est négligent » : que penser de cette phrase dans une NC ?","<p>Elle est à proscrire : une NC décrit des faits et une exigence, jamais un jugement sur une personne.</p>"]],
piege:[
"Écrire la solution dans la NC (« il faut acheter un outil d'IAM »).",
"Retirer une NC parce que l'audité a corrigé pendant l'audit."]},
/* m10 */
{voc:[
["Conclusion d'audit","Avis final de l'équipe, au regard des objectifs de l'audit."],
["Réunion de clôture","Réunion finale où l'équipe présente les constats et la conclusion."],
["Recommandation","Proposition du lead auditor à l'organisme de certification (certifier ou non)."],
["Rapport d'audit","Document officiel qui rend compte de l'audit."]],
ex:`<p>À la clôture chez Kora, le lead auditor présente 1 NC majeure (droits d'accès), 3 NC mineures et 2 opportunités d'amélioration. Il recommande la certification <b>sous réserve</b> de la vérification de la correction et de l'action corrective de la NC majeure. Il précise que la décision appartient à l'organisme de certification et que l'audit repose sur un échantillon.</p>`,
steps:[
"Réunion d'équipe : revoir les constats et les classer.",
"Formuler la conclusion et la recommandation.",
"Tenir la réunion de clôture et consigner les divergences.",
"Rédiger le rapport, le faire revoir, le transmettre dans les délais.",
"Transmettre le dossier pour la décision de certification."],
exo:[
["le DG de Kora demande au lead auditor : « Alors, on est certifiés ? » Que répondre ?","<p>« Je recommande la certification sous réserve de la NC majeure ; la décision sera prise par l'organisme de certification. »</p>"],
["Kora conteste le classement de la NC majeure sans apporter de nouvelle preuve. Que faire ?","<p>Maintenir la NC si les preuves la soutiennent, et consigner la divergence dans le rapport. Kora peut ensuite faire appel auprès de l'organisme.</p>"]],
piege:[
"Annoncer que l'audité « est certifié » à la réunion de clôture.",
"Présenter à la clôture une NC jamais évoquée pendant l'audit."]},
/* m11 */
{voc:[
["Correction","Action immédiate qui élimine le défaut constaté."],
["Cause racine","La vraie raison pour laquelle le défaut s'est produit."],
["Action corrective","Action sur la cause pour que le défaut ne revienne pas."],
["Suspension","Certificat rendu temporairement non valide."]],
ex:`<p>Kora envoie son plan pour la NC majeure : correction (désactivation des 4 comptes), cause (aucune notification RH vers l'informatique), action corrective (formulaire de départ relié à l'annuaire, revue mensuelle), responsable et délai. Six semaines plus tard, l'auditeur revient sur site, teste 10 nouveaux départs : tous désactivés le jour même. La NC est close.</p>`,
steps:[
"Recevoir le plan d'action dans le délai fixé.",
"Vérifier : correction, cause, action corrective, responsable, délai, mesure d'efficacité.",
"Choisir la vérification : documentaire (mineure) ou sur site (majeure, souvent).",
"Clore la NC ou la maintenir.",
"Suivre le tout aux audits de surveillance et de renouvellement."],
exo:[
["le plan de Kora pour une NC ne contient que « comptes désactivés ». Est-il acceptable ?","<p>Non. C'est seulement une correction. Il manque l'analyse des causes et l'action corrective.</p>"],
["Kora refuse le deuxième audit de surveillance. Conséquence probable ?","<p>La suspension du certificat, puis son retrait si la situation n'est pas régularisée.</p>"]],
piege:[
"Accepter une correction comme action corrective.",
"Imposer à l'audité une solution technique précise."]},
/* m12 */
{voc:[
["Programme d'audit","Ensemble des audits prévus sur une période, avec leurs objectifs et ressources."],
["Responsable du programme","Personne qui établit, met en œuvre, surveille et améliore le programme."],
["Compétence","Capacité à appliquer des connaissances et des aptitudes pour obtenir un résultat."],
["CPD","Développement professionnel continu : formation pour maintenir sa certification."]],
ex:`<p>La responsable de l'audit interne de Kora prépare le programme 2027 : 4 audits internes couvrant tout le périmètre sur l'année, en commençant par les paiements et les accès (risques les plus élevés), 2 audits de fournisseurs critiques (hébergeur, opérateur télécom). Elle identifie un risque pour le programme : un seul auditeur interne qualifié. Elle prévoit la formation d'un second auditeur et le recours à un cabinet externe.</p>`,
steps:[
"Fixer les objectifs du programme.",
"Identifier les risques et opportunités du programme.",
"Planifier les audits, les ressources et les équipes.",
"Mettre en œuvre et surveiller.",
"Revoir et améliorer le programme ; évaluer les auditeurs."],
exo:[
["citer deux risques pour un programme d'audit.","<p>Manque d'auditeurs compétents ; accès refusé aux preuves ; mauvaise définition du champ ; délais irréalistes.</p>"],
["quelle clause de l'ISO 19011 traite de la compétence des auditeurs ?","<p>La clause 7 (compétence et évaluation des auditeurs).</p>"]],
piege:[
"Confondre programme d'audit (plusieurs audits sur une période) et plan d'audit (un audit précis).",
"Croire que réussir l'examen suffit pour être Lead Auditor : il faut aussi l'expérience requise."]}
]);
