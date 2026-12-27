/* ISO/IEC 27001 Lead Auditor (PECB) : cours.
   Contenu original rédigé pour la révision. Il ne reproduit ni le texte des normes (ISO/IEC 27001, ISO 19011, ISO/IEC 17021-1)
   ni les supports PECB : les exigences sont reformulées et citées par numéro de clause. Entreprises fictives. */
(function(){
const C = s => '<span class="clause">' + s + '</span>';
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Jour 1", title:"Le SMSI et la norme ISO/IEC 27001 vus par l'auditeur", html:`
<p class="lead">L'auditeur ne met pas en œuvre le SMSI : il vérifie qu'il existe, qu'il est appliqué et qu'il fonctionne. Pour cela, il doit d'abord parler le langage de la norme. Ce module rappelle les bases, du point de vue de celui qui contrôle.</p>
<h2>Ce que fait un auditeur, en une phrase</h2>
<p>Un auditeur compare <b>ce qui est</b> (les preuves qu'il recueille) à <b>ce qui devrait être</b> (les critères d'audit, par exemple les exigences de l'ISO/IEC 27001), puis il en tire des constats et une conclusion. Tout le cours découle de cette idée.</p>
<h2>Les notions de base à maîtriser</h2>
${T(["Notion","Définition simple","Pourquoi l'auditeur en a besoin"],[
["Confidentialité, intégrité, disponibilité (CID)","Les trois propriétés que la sécurité de l'information protège.","Chaque constat doit pouvoir être relié à une atteinte possible à l'une d'elles."],
["Actif","Information ou élément associé qui a de la valeur (logiciel, serveur, personne, local).","L'auditeur vérifie que l'inventaire existe et qu'il a des propriétaires."],
["Risque","Effet de l'incertitude sur les objectifs ; en pratique, vraisemblance combinée aux conséquences.","Le SMSI est fondé sur les risques : l'auditeur suit le fil risque → mesure → preuve."],
["Mesure de sécurité","Moyen qui maintient ou modifie un risque.","L'auditeur teste si la mesure est conçue correctement ET si elle fonctionne."],
["Information documentée","Information que l'organisme doit maîtriser et tenir à jour, et son support.","C'est la première source de preuves."]])}
<h2>La famille de normes utile à l'auditeur</h2>
${T(["Norme","Rôle pour l'auditeur"],[
["<b>ISO/IEC 27001:2022</b> (+ Amendement 1:2024)","Le <b>référentiel d'audit</b> : les exigences (« doit ») sur lesquelles on audite et on certifie."],
["ISO/IEC 27002:2022","Guide détaillé des 93 mesures. Aide à comprendre une mesure, mais ce n'est pas une exigence."],
["<b>ISO 19011:2018</b>","Lignes directrices pour auditer tout système de management : principes, programme d'audit, réalisation, compétence des auditeurs."],
["ISO/IEC 27007:2020","Complète l'ISO 19011 pour l'audit d'un SMSI."],
["ISO/IEC TS 27008","Guide pour évaluer les mesures de sécurité (aspects techniques)."],
["<b>ISO/IEC 17021-1:2015</b>","Exigences pour les organismes qui auditent et certifient des systèmes de management (audit de tierce partie)."],
["ISO/IEC 27006-1:2024","Exigences complémentaires pour les organismes qui certifient des SMSI (compétence, temps d'audit)."]])}
<div class="box key"><h4>Retenir pour l'examen</h4><p>On audite <b>contre</b> l'ISO/IEC 27001 (critères), <b>selon</b> l'ISO 19011 (méthode), et un organisme de certification travaille <b>sous</b> l'ISO/IEC 17021-1 et l'ISO/IEC 27006-1 (règles de l'organisme).</p></div>
<h2>Structure de l'ISO/IEC 27001:2022</h2>
${T(["Clause","Thème","Exemple de question d'auditeur"],[
["4","Contexte de l'organisme","Comment avez-vous déterminé les enjeux et le périmètre ?"],
["5","Leadership","Comment la direction montre-t-elle son engagement ?"],
["6","Planification","Montrez-moi votre méthode d'appréciation des risques."],
["7","Support","Comment savez-vous que ce technicien est compétent ?"],
["8","Fonctionnement","Le plan de traitement des risques est-il réellement mis en œuvre ?"],
["9","Évaluation des performances","Quand a eu lieu le dernier audit interne ?"],
["10","Amélioration","Comment traitez-vous une non-conformité ?"]])}
<p>Les clauses 4 à 10 sont <b>toutes obligatoires</b> pour la certification : on ne peut exclure aucune d'elles. Seules des mesures de l'<b>Annexe A</b> peuvent être exclues, à condition de le justifier dans la déclaration d'applicabilité (DdA).</p>
<h2>L'Annexe A en bref</h2>
${T(["Thème","Nombre de mesures","Exemples"],[
["5 Organisationnelles","37","Politiques, fournisseurs, incidents, cloud"],
["6 Liées aux personnes","8","Sélection, sensibilisation, télétravail"],
["7 Physiques","14","Accès aux locaux, bureau propre, supports"],
["8 Technologiques","34","Droits d'accès, sauvegarde, journalisation, codage sécurisé"]])}
<h2>Les amendements et versions</h2>
<ul><li>L'édition <b>2022</b> remplace l'édition 2013 ; la transition s'est terminée fin octobre 2025 : un certificat sur l'ancienne version n'est plus valable.</li><li>L'<b>Amendement 1:2024</b> ajoute la prise en compte du changement climatique dans les clauses 4.1 et 4.2. L'auditeur peut donc demander si l'organisme s'est posé la question de sa pertinence.</li></ul>
<div class="box tip"><h4>Piège classique</h4><p>Un auditeur ne dit jamais « vous devez appliquer la mesure 27002 de telle façon ». L'ISO/IEC 27002 contient des recommandations (« il convient de ») : une non-conformité se rattache toujours à une exigence de l'ISO/IEC 27001, à une règle interne de l'organisme ou à une obligation légale.</p></div>
`},

{ id:"m2", day:"Jour 1", title:"Les exigences des clauses 4 à 10 et les preuves attendues", html:`
<p class="lead">Pour chaque clause, l'auditeur doit savoir <b>ce que la norme exige</b> et <b>quelle preuve</b> montre que l'exigence est satisfaite. Ce tableau est votre future liste de contrôle.</p>
<h2>Clause 4 : contexte</h2>
${T(["Exigence (reformulée)","Preuves typiques"],[
[C("4.1") + " Enjeux internes et externes","Analyse de contexte, compte rendu de séminaire de direction, mention du climat (Amd 1)."],
[C("4.2") + " Parties intéressées et leurs exigences","Liste des parties intéressées, exigences légales et contractuelles retenues."],
[C("4.3") + " Domaine d'application (périmètre)","Document du périmètre : sites, activités, interfaces, exclusions justifiées."],
[C("4.4") + " Établir et améliorer le SMSI","Cartographie des processus du SMSI et de leurs interactions."]])}
<h2>Clause 5 : leadership</h2>
${T(["Exigence","Preuves typiques"],[
[C("5.1") + " Engagement de la direction","Ressources accordées, présence aux revues, objectifs alignés sur la stratégie."],
[C("5.2") + " Politique de sécurité","Politique approuvée, datée, communiquée, disponible pour les parties intéressées."],
[C("5.3") + " Rôles et autorités","Fiches de fonction, nomination du responsable du SMSI, matrice RACI."]])}
<h2>Clause 6 : planification</h2>
${T(["Exigence","Preuves typiques"],[
[C("6.1.1") + " Risques et opportunités du SMSI","Registre des risques et opportunités du système lui-même."],
[C("6.1.2") + " Appréciation des risques","Méthode documentée, critères d'acceptation, résultats reproductibles, propriétaires des risques."],
[C("6.1.3") + " Traitement des risques","Plan de traitement, DdA, approbation du risque résiduel par les propriétaires."],
[C("6.2") + " Objectifs de sécurité","Objectifs mesurables, responsables, échéances, suivi."],
[C("6.3") + " Planification des modifications","Les changements du SMSI sont planifiés (exigence ajoutée en 2022)."]])}
<h2>Clause 7 : support</h2>
${T(["Exigence","Preuves typiques"],[
[C("7.1") + " Ressources","Budget, effectifs, outils."],
[C("7.2") + " Compétences","Fiches de poste, diplômes, certificats, plans de formation, évaluations."],
[C("7.3") + " Sensibilisation","Programme, listes de présence, quiz, campagnes d'hameçonnage simulé."],
[C("7.4") + " Communication","Plan de communication : quoi, quand, à qui, comment."],
[C("7.5") + " Information documentée","Procédure de maîtrise des documents, versions, approbations, droits d'accès."]])}
<h2>Clause 8 : fonctionnement</h2>
${T(["Exigence","Preuves typiques"],[
[C("8.1") + " Planification et maîtrise opérationnelles","Processus appliqués, maîtrise des processus externalisés, changements maîtrisés."],
[C("8.2") + " Appréciation des risques à intervalles planifiés","Rapports d'appréciation datés, mis à jour après un changement important."],
[C("8.3") + " Mise en œuvre du traitement","Preuves que les actions du plan de traitement sont faites."]])}
<h2>Clause 9 : évaluation des performances</h2>
${T(["Exigence","Preuves typiques"],[
[C("9.1") + " Surveillance et mesure","Tableaux de bord : quoi mesurer, comment, quand, qui analyse."],
[C("9.2") + " Audit interne","Programme d'audit, rapports, compétence et indépendance des auditeurs internes."],
[C("9.3") + " Revue de direction","Compte rendu avec les éléments d'entrée exigés et les décisions."]])}
<h2>Clause 10 : amélioration</h2>
${T(["Exigence","Preuves typiques"],[
[C("10.1") + " Amélioration continue","Projets d'amélioration, évolution des indicateurs."],
[C("10.2") + " Non-conformité et action corrective","Registre des non-conformités : correction, analyse des causes, action corrective, vérification de l'efficacité."]])}
<div class="box key"><h4>Les informations documentées obligatoires</h4><p>Un auditeur doit savoir les retrouver : périmètre (4.3), politique (5.2), processus d'appréciation et de traitement des risques (6.1.2, 6.1.3), DdA (6.1.3 d), objectifs (6.2), preuves de compétence (7.2), documents nécessaires au fonctionnement (8.1), résultats d'appréciation et de traitement (8.2, 8.3), résultats de surveillance (9.1), programme et résultats d'audit (9.2), résultats de revue de direction (9.3), non-conformités et actions (10.2).</p></div>
<div class="box tip"><h4>Piège classique</h4><p>« Documenté » ne veut pas dire « appliqué ». Une procédure parfaite qui n'est pas suivie est une non-conformité au même titre qu'une procédure absente. L'auditeur vérifie toujours les deux.</p></div>
`},

{ id:"m3", day:"Jour 1", title:"Auditer les mesures de l'Annexe A et la déclaration d'applicabilité", html:`
<p class="lead">L'Annexe A contient 93 mesures. L'auditeur ne les audite pas toutes avec la même intensité : il part de la DdA et des risques, puis il échantillonne.</p>
<h2>La DdA, point de départ</h2>
<p>La déclaration d'applicabilité indique, pour chaque mesure : si elle est retenue, pourquoi (ou pourquoi elle est exclue) et si elle est mise en œuvre. L'auditeur vérifie que :</p>
<ul><li>les 93 mesures sont toutes traitées, sans oubli ;</li><li>chaque exclusion est justifiée (par exemple « aucun développement interne » pour le codage sécurisé) ;</li><li>les mesures retenues découlent bien du traitement des risques ;</li><li>l'état déclaré (« mise en œuvre ») correspond à la réalité observée.</li></ul>
<h2>Conception et efficacité</h2>
${T(["Test","Question","Exemple"],[
["Conception","La mesure, telle qu'elle est décrite, peut-elle réduire le risque ?","La politique exige une revue des droits d'accès tous les 6 mois, par le responsable métier."],
["Mise en œuvre","Est-elle réellement appliquée ?","Il existe des revues datées et signées."],
["Efficacité","Atteint-elle son but ?","Les comptes des employés partis ont réellement été supprimés."]])}
<h2>Exemples de preuves par thème</h2>
${T(["Mesure","Comment l'auditer"],[
["A.5.15 à 5.18 Accès et identités","Prendre une liste de départs, vérifier la désactivation des comptes dans l'annuaire, comparer les dates."],
["A.5.19 à 5.22 Fournisseurs","Échantillon de contrats : clauses de sécurité, évaluation du fournisseur, suivi des prestations."],
["A.5.24 à 5.28 Incidents","Registre des incidents, un incident tracé de bout en bout, retour d'expérience."],
["A.6.3 Sensibilisation","Listes de présence, taux de réussite, plan annuel."],
["A.7.2 Accès physique","Observation de l'entrée, journal des badges, gestion des visiteurs."],
["A.8.13 Sauvegarde","Planning, journaux de sauvegarde, preuve d'un test de restauration."],
["A.8.15 Journalisation","Configuration des journaux, durée de conservation, revue des alertes."],
["A.8.32 Gestion des changements","Échantillon de changements : demande, approbation, test, mise en production."]])}
<h2>Les techniques de vérification adaptées</h2>
<ul><li><b>Revue documentaire</b> pour la conception ;</li><li><b>entretien</b> pour comprendre la pratique ;</li><li><b>observation</b> sur place (bureau propre, salle serveur) ;</li><li><b>vérification technique</b> : consultation d'une configuration, d'un journal, d'une console, toujours en lecture et avec l'accord de l'audité ;</li><li><b>réexécution</b> : refaire soi-même un contrôle sur un échantillon.</li></ul>
<div class="box key"><h4>Retenir pour l'examen</h4><p>Une mesure de l'Annexe A mise en œuvre mais non justifiée par l'appréciation des risques n'est pas une non-conformité en soi. En revanche, une mesure nécessaire pour traiter un risque identifié, mais absente ou exclue sans justification, en est une (clause 6.1.3).</p></div>
<div class="box tip"><h4>Piège classique</h4><p>L'auditeur n'exécute pas de test d'intrusion et ne modifie aucun système pendant un audit de certification. Il observe, interroge, consulte et échantillonne.</p></div>
`},

{ id:"m4", day:"Jour 2", title:"Concepts et principes fondamentaux de l'audit", html:`
<p class="lead">Ce module correspond au domaine 3 de l'examen. Il repose surtout sur l'ISO 19011 et l'ISO/IEC 17021-1.</p>
<h2>Le vocabulaire de l'audit</h2>
${T(["Terme","Définition simple","Exemple"],[
["Audit","Processus méthodique, indépendant et documenté pour obtenir des preuves et les évaluer de manière objective par rapport à des critères.","Audit de certification ISO/IEC 27001."],
["Critères d'audit","Ensemble d'exigences servant de référence.","ISO/IEC 27001, politique interne, loi sur les données personnelles."],
["Preuve d'audit","Enregistrements, déclarations de faits ou autres informations vérifiables, pertinentes pour les critères.","Journal de sauvegarde du 12 mars."],
["Constat d'audit","Résultat de l'évaluation des preuves par rapport aux critères.","Conformité, non-conformité, opportunité d'amélioration."],
["Conclusion d'audit","Résultat de l'audit, après prise en compte des objectifs et de tous les constats.","« Le SMSI est conforme et efficace, sous réserve de 2 NC mineures. »"],
["Champ de l'audit","Étendue et limites de l'audit : sites, unités, activités, période.","Siège de Dakar, activité de paiement mobile, 12 derniers mois."],
["Programme d'audit","Dispositions pour un ou plusieurs audits sur une période donnée.","Cycle de certification de 3 ans."],
["Plan d'audit","Description des activités et de l'organisation d'un audit précis.","Planning heure par heure des 3 jours sur site."]])}
<h2>Les 7 principes de l'audit (ISO 19011)</h2>
${T(["Principe","En pratique"],[
["Intégrité","Honnêteté, impartialité, travail fait avec diligence et responsabilité."],
["Présentation impartiale","Rapporter fidèlement et précisément, y compris les points de désaccord."],
["Conscience professionnelle","Faire preuve de soin et de jugement, à la hauteur de la confiance accordée."],
["Confidentialité","Protéger les informations obtenues et ne pas les utiliser pour un intérêt personnel."],
["Indépendance","Ne pas auditer son propre travail ; rester libre de tout conflit d'intérêts."],
["Approche fondée sur la preuve","Des conclusions fiables, fondées sur des preuves vérifiables et un échantillonnage adapté."],
["Approche fondée sur le risque","Concentrer l'effort sur ce qui compte pour l'audité et pour les objectifs de l'audit."]])}
<h2>Les types d'audit</h2>
${T(["Type","Qui audite qui","Exemple"],[
["Première partie (interne)","L'organisme s'audite lui-même (ou mandate quelqu'un en son nom).","Audit interne exigé par la clause 9.2."],
["Seconde partie","Un client audite son fournisseur, ou une partie intéressée audite l'organisme.","Une banque audite son prestataire d'hébergement."],
["Tierce partie","Un organisme indépendant : certification ou autorité de contrôle.","Audit de certification par un organisme accrédité."]])}
<ul><li><b>Audit combiné</b> : plusieurs normes auditées en même temps (ISO/IEC 27001 + ISO 22301).</li><li><b>Audit conjoint</b> : plusieurs organismes d'audit auditent ensemble un même audité.</li></ul>
<h2>Certification et accréditation</h2>
<ul><li>La <b>certification</b> : un organisme de certification atteste qu'un système de management est conforme à une norme.</li><li>L'<b>accréditation</b> : un organisme d'accréditation (COFRAC en France, UKAS au Royaume-Uni, SOAC en Afrique de l'Ouest) atteste que l'organisme de certification est compétent et impartial.</li><li>L'<b>IAF</b> regroupe les accréditeurs ; ses accords de reconnaissance mutuelle permettent qu'un certificat accrédité soit reconnu dans d'autres pays.</li></ul>
<div class="box key"><h4>Retenir pour l'examen</h4><p>On certifie des organismes (leur système de management), on accrédite des organismes de certification, et on certifie des personnes (PECB certifie les auditeurs). Trois choses différentes.</p></div>
<h2>Impartialité de l'organisme de certification</h2>
<p>L'ISO/IEC 17021-1 interdit à l'organisme de certification de faire du conseil sur le système qu'il certifie. Un auditeur qui a conseillé l'audité ne peut pas l'auditer pendant au moins deux ans. La décision de certification est prise par des personnes qui n'ont pas fait l'audit.</p>
`},

{ id:"m5", day:"Jour 2", title:"Preuves, approche par les risques et échantillonnage", html:`
<p class="lead">Une conclusion d'audit ne vaut que par ses preuves. Ce module explique comment les choisir, les recueillir et juger si elles suffisent.</p>
<h2>Les catégories de preuves</h2>
${T(["Catégorie","Exemple"],[
["Documentaire","Politique, procédure, contrat, compte rendu."],
["Enregistrement","Journal de sauvegarde, liste de présence, ticket de changement."],
["Déclarative (verbale)","Ce que dit l'administrateur lors de l'entretien : à corroborer."],
["Physique","Porte de salle serveur fermée à clé, extincteur présent."],
["Technique","Paramètre de mot de passe lu dans la console, avec l'audité."],
["Analytique / mathématique","Recalcul d'un indicateur, rapprochement de deux listes (départs RH et comptes actifs)."]])}
<h2>Qualité d'une preuve</h2>
<ul><li><b>Pertinente</b> : elle répond à la question posée par le critère.</li><li><b>Fiable</b> : une preuve produite par un système ou un tiers vaut plus qu'une déclaration ; une preuve observée par l'auditeur vaut plus qu'une preuve rapportée.</li><li><b>Suffisante</b> : assez d'éléments pour conclure (taille d'échantillon, période couverte).</li><li><b>Vérifiable</b> : un autre auditeur pourrait retrouver la même preuve.</li></ul>
<div class="box key"><h4>Règle d'or</h4><p>Une déclaration seule ne suffit pas pour conclure à la conformité d'une exigence importante. On la <b>corrobore</b> par un document, un enregistrement ou une observation.</p></div>
<h2>L'approche fondée sur le risque</h2>
<p>L'auditeur a un temps limité. Il le consacre en priorité aux processus et mesures les plus critiques : ceux qui traitent les risques élevés, ceux qui ont changé, ceux où des incidents ou des non-conformités ont déjà eu lieu. Il tient aussi compte du <b>risque d'audit</b> : le risque de conclure à tort qu'un système est conforme (ou non conforme).</p>
<h2>L'échantillonnage</h2>
${T(["Méthode","Principe","Quand l'utiliser"],[
["Par jugement","L'auditeur choisit les éléments selon son expérience et les risques.","Le plus courant en audit de système de management ; populations petites ou hétérogènes."],
["Statistique","Sélection aléatoire et taille calculée ; permet d'extrapoler avec un niveau de confiance.","Populations grandes et homogènes (milliers de tickets)."]])}
<p>Dans les deux cas, l'auditeur documente : la population, la période, la méthode, la taille de l'échantillon et les résultats. Pour un échantillonnage par jugement, il évite de laisser l'audité choisir lui-même les éléments.</p>
<h2>Les méthodes d'audit</h2>
${T(["","Avec interaction humaine","Sans interaction humaine"],[
["Sur site","Entretiens, visite guidée, questionnaires remplis avec l'audité.","Observation du travail, revue de documents, échantillonnage d'enregistrements."],
["À distance","Entretiens en visioconférence.","Revue de documents partagés, analyse de données transmises."]])}
<p>Les audits à distance utilisent les technologies de l'information et de la communication (document obligatoire IAF MD 4). L'auditeur vérifie que la connexion est sûre et que les preuves montrées en partage d'écran sont authentiques.</p>
<div class="box tip"><h4>Piège classique</h4><p>Un échantillon par jugement ne permet pas d'extrapoler mathématiquement à toute la population. On peut conclure sur la tendance, mais pas annoncer « 3 % d'erreurs dans tout le système ».</p></div>
`},

{ id:"m6", day:"Jour 2", title:"Le cycle de certification et le déclenchement de l'audit", html:`
<p class="lead">Avant d'arriver sur site, l'organisme de certification et le responsable de l'équipe d'audit ont beaucoup de travail : accepter la demande, définir le champ, constituer l'équipe et mener l'étape 1.</p>
<h2>Le cycle de 3 ans</h2>
${T(["Étape","Objet"],[
["Demande et revue de la demande","L'organisme vérifie qu'il a la compétence et le temps nécessaires ; il calcule le temps d'audit."],
["Audit initial, étape 1","Revue de l'état de préparation : documents, périmètre, conditions sur site, planification de l'étape 2."],
["Audit initial, étape 2","Évaluation de la mise en œuvre et de l'efficacité du SMSI sur site."],
["Décision de certification","Prise par des personnes qui n'ont pas audité ; certificat valable 3 ans."],
["Audits de surveillance","Au moins une fois par an (années 1 et 2) ; le premier au plus tard 12 mois après la décision de certification."],
["Audit de renouvellement","Avant l'expiration du certificat ; il évalue tout le système sur le cycle écoulé."]])}
<p>D'autres audits peuvent s'ajouter : <b>extension</b> de périmètre, audit <b>à court préavis</b> (après une plainte ou un incident grave), audit de <b>transfert</b> lorsqu'un client change d'organisme.</p>
<h2>Les objectifs, le champ et les critères</h2>
<p>Ils sont fixés avant l'audit et communiqués à l'audité. Exemple : <i>objectif</i> = déterminer si le SMSI est conforme à l'ISO/IEC 27001 et peut être certifié ; <i>champ</i> = activité de monnaie électronique, siège et centre de données ; <i>critères</i> = ISO/IEC 27001:2022, politiques internes, exigences de la banque centrale.</p>
<h2>Le temps d'audit</h2>
<p>Il dépend surtout du nombre de personnes travaillant dans le périmètre, puis de la complexité (activités, technologie, externalisation, réglementation) et du nombre de sites. L'ISO/IEC 27006-1 donne des tableaux de référence et les conditions pour l'ajuster.</p>
<h2>L'équipe d'audit</h2>
${T(["Rôle","Responsabilité"],[
["Responsable de l'équipe d'audit (lead auditor)","Dirige l'audit, planifie, répartit les tâches, représente l'équipe, rédige le rapport."],
["Auditeur","Réalise les activités qui lui sont confiées."],
["Expert technique","Apporte une connaissance spécifique (cloud, paiement) ; il ne fait pas d'audit lui-même."],
["Auditeur en formation","Audite sous la supervision d'un auditeur qualifié."],
["Observateur","Accompagne sans participer (accréditeur, autorité) ; il n'influence pas l'audit."],
["Guide","Désigné par l'audité ; facilite l'accès, accompagne l'équipe, mais ne répond pas à la place des personnes auditées."]])}
<h2>Le contact initial avec l'audité</h2>
<ul><li>Confirmer les objectifs, le champ, les critères, les dates et la composition de l'équipe ;</li><li>demander les documents pour l'étape 1 ;</li><li>vérifier la faisabilité : informations disponibles, coopération, ressources, accès aux sites, éventuelles zones confidentielles ;</li><li>régler la logistique et les règles de sécurité sur site.</li></ul>
<h2>L'étape 1</h2>
<ul><li>Examiner les informations documentées du SMSI (périmètre, politique, risques, DdA, audits internes, revue de direction) ;</li><li>comprendre l'organisme, ses sites et ses processus ;</li><li>vérifier que l'audit interne et la revue de direction ont été réalisés ;</li><li>identifier les points préoccupants qui pourraient devenir des non-conformités en étape 2 ;</li><li>convenir des détails de l'étape 2 et la planifier.</li></ul>
<div class="box key"><h4>Retenir pour l'examen</h4><p>L'étape 1 dit « êtes-vous prêt ? » ; l'étape 2 dit « est-ce que cela fonctionne ? ». Si l'organisme n'est pas prêt (pas d'audit interne, pas de revue de direction), l'étape 2 est reportée.</p></div>
`},

{ id:"m7", day:"Jour 2", title:"Préparer l'audit : plan, tâches et documents de travail", html:`
<p class="lead">Un bon audit se joue en grande partie avant d'arriver sur site. Ce module montre comment construire le plan d'audit et les documents de travail.</p>
<h2>La revue documentaire de préparation</h2>
<p>L'équipe relit les informations documentées et les résultats de l'étape 1 (ou de l'audit précédent) pour : vérifier la conformité apparente du système documenté, repérer les zones à risque, préparer les questions et les échantillons.</p>
<h2>Le plan d'audit</h2>
<p>Il est préparé par le responsable de l'équipe et communiqué à l'audité avant l'audit. Son contenu habituel :</p>
<ul><li>objectifs, champ et critères ;</li><li>sites, dates, horaires et durée de chaque activité ;</li><li>processus et fonctions à auditer, avec les interlocuteurs ;</li><li>méthodes (sur site, à distance), répartition entre les auditeurs ;</li><li>réunions d'ouverture et de clôture, réunions internes de l'équipe ;</li><li>langue, logistique, confidentialité, règles de sécurité.</li></ul>
<p>Le plan reste <b>souple</b> : il peut changer pendant l'audit si nécessaire, avec l'accord de l'audité.</p>
${T(["Heure","Activité","Auditeur","Audités"],[
["08:30","Réunion d'ouverture","Toute l'équipe","Direction, responsable du SMSI"],
["09:00","Clauses 4, 5, 6 : contexte, leadership, risques","Responsable d'équipe","DG, responsable du SMSI"],
["09:00","Annexe A 8 : exploitation et sauvegarde","Auditeur 2","Responsable infrastructure"],
["14:00","Visite du centre de données (A.7)","Auditeur 2 + expert","Services généraux"],
["17:00","Réunion de l'équipe d'audit","Toute l'équipe","—"]])}
<h2>La répartition des tâches</h2>
<p>Le responsable d'équipe confie chaque processus à un auditeur selon sa compétence et son indépendance (ne pas lui faire auditer un domaine où il a travaillé). Un expert technique accompagne toujours un auditeur.</p>
<h2>Les documents de travail</h2>
${T(["Document","Usage"],[
["Liste de contrôle (checklist)","Questions par clause ou par mesure, avec la preuve attendue et une case pour noter ce qui a été vu."],
["Plan d'échantillonnage","Populations, taille et méthode de sélection des échantillons."],
["Formulaires de constat","Pour rédiger les non-conformités de façon homogène."],
["Notes d'audit","Ce qui a été vu, entendu et vérifié : références, noms des fonctions, dates."]])}
<p>Les documents de travail aident sans enfermer : l'auditeur suit aussi les pistes qui apparaissent pendant l'audit. Ils sont conservés comme preuves de l'audit, de façon confidentielle.</p>
<div class="box tip"><h4>Piège classique</h4><p>Une liste de contrôle n'est pas obligatoire selon l'ISO 19011, et elle ne doit pas limiter l'audit. Mais si elle est utilisée, elle fait partie des informations documentées de l'audit.</p></div>
`},

{ id:"m8", day:"Jour 3", title:"Sur site : réunion d'ouverture, communication et entretiens", html:`
<p class="lead">L'audit sur site commence par une réunion d'ouverture, puis l'équipe recueille les informations, surtout par des entretiens. La façon de poser les questions change la qualité des preuves.</p>
<h2>La réunion d'ouverture</h2>
<p>Animée par le responsable d'équipe, avec la direction et les responsables concernés. Elle sert à :</p>
<ul><li>présenter l'équipe et les rôles (y compris observateurs et guides) ;</li><li>confirmer les objectifs, le champ, les critères et le plan ;</li><li>expliquer la méthode : échantillonnage, types de constats, classement des non-conformités ;</li><li>rappeler la confidentialité et les règles de sécurité ;</li><li>préciser comment l'audité sera informé en cours d'audit, et les conditions d'arrêt de l'audit ;</li><li>répondre aux questions.</li></ul>
<p>Une liste de présence est tenue.</p>
<h2>La communication pendant l'audit</h2>
<ul><li>Réunions courtes de l'équipe pour échanger les constats et ajuster le plan ;</li><li>point quotidien avec l'audité pour annoncer les constats potentiels et éviter les surprises ;</li><li>information immédiate de l'audité et de l'organisme de certification si un risque urgent apparaît (par exemple une faille grave) ;</li><li>si les preuves montrent que les objectifs de l'audit ne peuvent pas être atteints, le responsable d'équipe en informe le client et l'audité pour décider de la suite.</li></ul>
<h2>Les techniques d'entretien</h2>
${T(["Type de question","Exemple","Usage"],[
["Ouverte","« Comment gérez-vous l'arrivée d'un nouvel employé ? »","Comprendre un processus ; à privilégier."],
["Fermée","« Ce compte a-t-il été désactivé ? »","Confirmer un fait précis."],
["Demande de preuve","« Pouvez-vous me montrer le dernier test de restauration ? »","Passer de la déclaration à la preuve."],
["Hypothétique","« Que feriez-vous si le serveur principal tombait ? »","Tester la connaissance d'une procédure."],
["Orientée (à éviter)","« Vous faites bien des sauvegardes tous les jours, n'est-ce pas ? »","Elle suggère la réponse : la preuve perd sa valeur."]])}
<h2>Bonnes pratiques d'entretien</h2>
<ol><li>Interroger les personnes qui font réellement le travail, à leur poste si possible.</li><li>Mettre la personne à l'aise, expliquer le but.</li><li>Écouter plus que parler ; reformuler pour vérifier la compréhension.</li><li>Prendre des notes précises (fonction, document, date) sans écrire de jugement.</li><li>Remercier et résumer ce qui a été vu.</li></ol>
<h2>Les situations délicates</h2>
${T(["Situation","Réaction de l'auditeur"],[
["Le guide répond à la place de l'audité","Remercier, puis reposer la question à la personne concernée."],
["L'audité est hostile ou stressé","Rester calme et neutre, rappeler le but, ne pas argumenter ; escalader au responsable d'équipe si besoin."],
["Une preuve est refusée","Noter le refus, en expliquer la conséquence (l'exigence ne peut pas être vérifiée), informer le responsable d'équipe."],
["L'audité propose un cadeau","Refuser poliment : intégrité et indépendance."]])}
`},

{ id:"m9", day:"Jour 3", title:"Procédures d'audit, évaluation des preuves et rédaction des constats", html:`
<p class="lead">C'est le cœur du métier : transformer des preuves en constats clairs, justes et vérifiables, puis les classer.</p>
<h2>Suivre une piste d'audit</h2>
<p>La méthode la plus efficace consiste à suivre une piste : partir d'un risque, aller à la mesure, puis à l'enregistrement, puis à la personne. Exemple : risque « accès d'un ancien employé » → mesure A.5.18 → liste des départs du trimestre → comptes dans l'annuaire → entretien avec l'administrateur.</p>
<p>On peut aussi tracer <b>vers l'avant</b> (de la demande d'accès au compte créé) ou <b>vers l'arrière</b> (d'un compte actif vers son autorisation). Le traçage vers l'arrière détecte les comptes créés sans autorisation.</p>
<h2>Les trois types de constats</h2>
${T(["Constat","Définition simple"],[
["Conformité","L'exigence est satisfaite, preuve à l'appui."],
["Non-conformité (NC)","Une exigence n'est pas satisfaite."],
["Opportunité d'amélioration","L'exigence est satisfaite, mais la pratique pourrait être plus efficace ; ce n'est pas une NC et ce n'est pas un conseil de mise en œuvre."]])}
<h2>Classer une non-conformité</h2>
${T(["Classement","Quand ?","Exemple"],[
["NC majeure","Une exigence n'est pas du tout traitée, ou son défaut remet sérieusement en doute la capacité du SMSI à atteindre ses résultats, ou plusieurs NC mineures sur la même exigence montrent une défaillance du système.","Aucun audit interne réalisé ; aucune appréciation des risques ; revues de droits jamais faites alors qu'elles sont la mesure principale d'un risque élevé."],
["NC mineure","Un manquement isolé qui ne remet pas en cause l'efficacité du système.","Une des 25 revues de droits échantillonnées n'est pas signée."]])}
<h2>Rédiger une non-conformité</h2>
<p>Une bonne NC a trois parties, et elle peut être comprise par quelqu'un qui n'était pas là :</p>
<ol><li><b>L'exigence</b> (critère) : « La clause 9.2 exige que l'organisme réalise des audits internes à intervalles planifiés. »</li><li><b>La preuve</b> (factuelle, vérifiable) : « Le programme d'audit 2026 prévoit 4 audits ; aucun rapport n'a pu être présenté pour les deux audits prévus au 1er semestre. »</li><li><b>L'énoncé de la non-conformité</b> : « L'organisme n'a pas réalisé les audits internes planifiés. »</li></ol>
<div class="box key"><h4>Retenir pour l'examen</h4><p>Une NC décrit un <b>fait</b> et une <b>exigence</b>. Elle ne contient ni la cause supposée, ni la solution, ni de jugement sur les personnes (« négligence », « incompétence »).</p></div>
<h2>Valider les constats</h2>
<ul><li>Chaque NC potentielle est discutée en réunion de l'équipe ;</li><li>elle est présentée à l'audité pour qu'il <b>reconnaisse les faits</b> (pas forcément le classement) ;</li><li>s'il apporte une nouvelle preuve, l'auditeur la réévalue ;</li><li>une divergence non résolue est notée dans le rapport.</li></ul>
<h2>Constats d'audit et preuves insuffisantes</h2>
<p>Si l'auditeur n'a pas assez de preuves pour conclure, il étend l'échantillon ou cherche une autre source. Il ne rédige pas de NC sur une impression, et il ne conclut pas à la conformité sur une simple déclaration.</p>
<div class="box tip"><h4>Piège classique</h4><p>L'audité corrige un défaut pendant l'audit (il désactive le compte oublié sous les yeux de l'auditeur). La NC reste valable : le fait a existé. La correction immédiate sera mentionnée dans le rapport.</p></div>
`},

{ id:"m10", day:"Jour 4", title:"Clôturer l'audit : conclusions, réunion de clôture et rapport", html:`
<p class="lead">La clôture transforme le travail de terrain en conclusions officielles. Elle doit être claire, factuelle et sans surprise pour l'audité.</p>
<h2>Préparer les conclusions</h2>
<p>Avant la réunion de clôture, l'équipe se réunit pour :</p>
<ul><li>revoir tous les constats par rapport aux objectifs de l'audit ;</li><li>s'accorder sur le classement des non-conformités ;</li><li>déterminer la conclusion : niveau de conformité, efficacité du SMSI, capacité à atteindre ses objectifs ;</li><li>préparer la recommandation (certification, certification sous réserve de la clôture des NC majeures, ou non) ;</li><li>identifier les éventuelles actions de suivi.</li></ul>
<h2>La réunion de clôture</h2>
<p>Animée par le responsable d'équipe avec la direction de l'audité. Elle sert à :</p>
<ul><li>rappeler que l'audit repose sur un échantillon : il peut exister d'autres non-conformités non détectées ;</li><li>présenter les constats et la conclusion de manière compréhensible ;</li><li>présenter la recommandation, en précisant que la décision appartient à l'organisme de certification ;</li><li>expliquer les délais pour les plans d'action et les conséquences des NC ;</li><li>discuter des divergences d'opinion et les consigner si elles ne sont pas résolues.</li></ul>
<h2>Le rapport d'audit</h2>
${T(["Rubrique","Contenu"],[
["Identification","Audité, organisme, équipe d'audit, dates, sites."],
["Objectifs, champ, critères","Tels qu'ils ont été convenus, avec toute modification."],
["Déroulement","Activités réalisées, écarts par rapport au plan, éléments non couverts."],
["Constats","NC classées, opportunités d'amélioration, points forts, preuves."],
["Conclusion","Degré de conformité et d'efficacité, recommandation."],
["Divergences","Points non résolus avec l'audité."],
["Confidentialité et diffusion","Destinataires, règles de diffusion."]])}
<p>Le rapport est rédigé par le responsable d'équipe, revu, daté et communiqué dans le délai convenu. Il appartient à l'organisme de certification et au client ; il est confidentiel.</p>
<h2>La décision de certification</h2>
<ul><li>Elle est prise par l'organisme de certification, par des personnes qui n'ont pas participé à l'audit ;</li><li>s'il y a des NC majeures, l'organisme doit vérifier la correction et l'action corrective avant de certifier ;</li><li>si ce n'est pas possible dans un délai d'environ 6 mois après la fin de l'étape 2, une nouvelle étape 2 est nécessaire ;</li><li>pour les NC mineures, un plan d'action accepté suffit ; sa mise en œuvre est vérifiée au prochain audit.</li></ul>
<div class="box key"><h4>Retenir pour l'examen</h4><p>Le lead auditor <b>recommande</b> ; l'organisme de certification <b>décide</b>. L'audité ne peut pas « négocier » la suppression d'une NC fondée sur des preuves, mais il peut apporter de nouvelles preuves ou faire appel.</p></div>
`},

{ id:"m11", day:"Jour 4", title:"Après l'audit : actions correctives, surveillance et renouvellement", html:`
<p class="lead">Un audit ne s'arrête pas au rapport. L'auditeur évalue les plans d'action, puis suit l'organisme pendant tout le cycle de certification.</p>
<h2>Correction, action corrective, action préventive</h2>
${T(["Notion","Définition simple","Exemple"],[
["Correction","Action immédiate pour éliminer la non-conformité constatée.","Désactiver le compte de l'employé parti."],
["Analyse des causes","Chercher pourquoi la NC s'est produite.","Les RH n'informent pas l'informatique des départs."],
["Action corrective","Action sur la cause pour éviter que cela se reproduise.","Workflow automatique RH → annuaire, revue mensuelle des départs."],
["Vérification de l'efficacité","S'assurer que l'action a marché.","Trois mois plus tard, aucun compte orphelin dans l'échantillon."]])}
<p>L'ISO/IEC 27001:2022 ne parle plus d'« action préventive » : c'est la planification fondée sur les risques (clause 6) qui joue ce rôle.</p>
<h2>Évaluer un plan d'action</h2>
<p>L'auditeur vérifie que le plan contient : la correction, la cause racine, l'action corrective, un responsable, un délai et la façon de mesurer l'efficacité. Il n'impose pas de solution : c'est l'audité qui choisit comment corriger.</p>
<h2>Les audits de suivi</h2>
<ul><li><b>Vérification documentaire</b> : pour une NC mineure, des preuves envoyées peuvent suffire.</li><li><b>Audit complémentaire sur site</b> : pour une NC majeure, souvent nécessaire.</li></ul>
<h2>Les audits de surveillance</h2>
<p>Plus courts que l'audit initial, ils couvrent toujours : l'audit interne et la revue de direction, le traitement des NC précédentes, les plaintes, l'efficacité vis-à-vis des objectifs, les changements, l'utilisation des marques de certification, et un échantillon de mesures. Sur le cycle, tout le périmètre et toutes les clauses doivent être couverts.</p>
<h2>Le renouvellement</h2>
<p>Il a lieu avant l'expiration du certificat. Il évalue l'efficacité du système sur l'ensemble du cycle et sa pertinence pour le périmètre. Si le renouvellement n'est pas terminé à temps, le certificat expire ; il peut être rétabli dans un délai limité (6 mois) à condition de terminer les activités de renouvellement.</p>
<h2>Suspension, retrait, réduction</h2>
${T(["Mesure","Cause typique"],[
["Suspension","NC majeures non traitées, refus des audits de surveillance, usage abusif du certificat. Le certificat est temporairement non valide."],
["Retrait","Les causes de la suspension ne sont pas résolues dans le délai fixé."],
["Réduction du périmètre","Une partie du périmètre ne satisfait plus les exigences."]])}
<div class="box tip"><h4>Piège classique</h4><p>Supprimer le compte (correction) ne suffit jamais à clore une NC : sans action sur la cause, la même NC reviendra au prochain audit et pourra être reclassée en majeure.</p></div>
`},

{ id:"m12", day:"Jour 4", title:"Gérer un programme d'audit et la compétence des auditeurs", html:`
<p class="lead">Le domaine 7 de l'examen porte sur la gestion d'un programme d'audit (ISO 19011, clause 5) et sur la compétence des auditeurs (clause 7). Il concerne aussi bien un responsable d'audit interne qu'un organisme de certification.</p>
<h2>Le cycle du programme d'audit</h2>
${T(["Étape","Contenu"],[
["Établir les objectifs","Pourquoi auditer : certification, conformité légale, maîtrise des fournisseurs, amélioration."],
["Déterminer et évaluer les risques et opportunités du programme","Ressources insuffisantes, auditeurs pas assez compétents, mauvais choix du champ, accès refusé aux preuves."],
["Établir le programme","Étendue, nombre, types et durée des audits, sites, critères, méthodes, équipes."],
["Mettre en œuvre","Définir chaque audit, choisir les équipes, attribuer la responsabilité à un responsable d'équipe, gérer les résultats et les enregistrements."],
["Surveiller","Respect des calendriers, évaluation des équipes, retours des audités."],
["Revoir et améliorer","Le programme atteint-il ses objectifs ? Que faut-il changer ?"]])}
<p>La personne qui gère le programme doit avoir la compétence nécessaire et l'autorité pour le faire, et rendre compte à la direction.</p>
<h2>La compétence d'un auditeur</h2>
<ul><li><b>Comportement personnel</b> : éthique, ouverture d'esprit, diplomatie, sens de l'observation, perception, adaptabilité, ténacité, esprit de décision, autonomie, courage moral, ouverture à l'amélioration, sensibilité culturelle, esprit de collaboration.</li><li><b>Connaissances génériques</b> : principes et méthodes d'audit, normes de systèmes de management, contexte de l'organisme, exigences légales.</li><li><b>Connaissances spécifiques</b> à la sécurité de l'information : risques, mesures, technologies, menaces.</li><li><b>Compétences du responsable d'équipe</b> : planifier, diriger, communiquer, gérer les conflits, rédiger les conclusions.</li></ul>
<h2>Évaluer et maintenir la compétence</h2>
<p>Les méthodes : revue des enregistrements (formation, expérience), retours des audités, entretiens, observation lors d'audits, examens. La compétence se maintient par la pratique régulière et la formation continue (CPD pour PECB).</p>
<h2>L'audit interne de la clause 9.2</h2>
<ul><li>Programme fondé sur l'importance des processus et les résultats des audits précédents ;</li><li>auditeurs objectifs et impartiaux (ils n'auditent pas leur propre travail) ;</li><li>résultats communiqués à la direction concernée ;</li><li>enregistrements conservés.</li></ul>
<h2>Le code de déontologie</h2>
<p>Pour obtenir et garder sa certification PECB, l'auditeur s'engage à respecter un code de déontologie : honnêteté, confidentialité, absence de conflit d'intérêts, compétence, respect de la réputation de la profession. Un manquement peut entraîner le retrait de la certification.</p>
<div class="box key"><h4>Retenir pour l'examen</h4><p>ISO 19011 : clause 4 = principes, clause 5 = programme d'audit, clause 6 = réaliser un audit, clause 7 = compétence et évaluation des auditeurs.</p></div>
`}
];

const exam = `
<p class="lead">Ces informations résument ce que PECB publie sur la certification. Vérifiez toujours la version à jour sur pecb.com avant de vous inscrire, car le format évolue.</p>
<h2>La formation PECB</h2>
<p>Le cours officiel dure 5 jours : jour 1 introduction au SMSI et à l'ISO/IEC 27001 ; jour 2 principes de l'audit, préparation et déclenchement ; jour 3 activités d'audit sur site ; jour 4 clôture de l'audit ; jour 5 examen. Ce site suit ce découpage.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">180</span><span class="t">minutes</span><span class="d">Durée habituelle (3 heures)</span></div>
<div class="card"><span class="stat">80</span><span class="t">questions à choix multiple</span><span class="d">Beaucoup sont fondées sur des scénarios d'audit</span></div>
<div class="card"><span class="stat">70 %</span><span class="t">pour réussir</span><span class="d">Score minimal habituel</span></div>
</div>
<p>L'examen est en général à <b>livre ouvert</b> : on peut consulter la norme et les supports imprimés, mais pas d'appareil connecté. Il se passe en ligne (surveillé à distance) ou en salle, en plusieurs langues dont le français.</p>
<h2>Les 7 domaines de compétence</h2>
${T(["Domaine","Modules du site"],[
["1. Principes et concepts fondamentaux d'un SMSI","1"],
["2. Le système de management de la sécurité de l'information","2, 3"],
["3. Concepts et principes fondamentaux de l'audit","4, 5"],
["4. Préparation d'un audit ISO/IEC 27001","6, 7"],
["5. Réalisation d'un audit ISO/IEC 27001","8, 9"],
["6. Clôture d'un audit ISO/IEC 27001","10, 11"],
["7. Gestion d'un programme d'audit ISO/IEC 27001","12"]])}
<h2>Après l'examen : les niveaux de certification</h2>
${T(["Titre","Expérience professionnelle","Expérience d'audit de système de management"],[
["Provisional Auditor","Aucune","Aucune"],
["Auditor","2 ans (dont 1 en management de la sécurité de l'information)","200 heures"],
["<b>Lead Auditor</b>","5 ans (dont 2 en management de la sécurité de l'information)","300 heures"],
["Senior Lead Auditor","10 ans (dont 7 en management de la sécurité de l'information)","1 000 heures"]])}
<p>Le même examen sert pour tous les niveaux : c'est l'expérience déclarée sur le compte PECB, avec des références, qui détermine le titre. Il faut aussi signer le code de déontologie, payer une redevance annuelle et suivre une formation continue.</p>
<h2>Méthode pour les questions sur scénarios</h2>
<ol><li>Lisez la question avant le scénario : vous saurez quoi chercher.</li><li>Identifiez l'étape de l'audit concernée (préparation, sur site, clôture, suivi) : beaucoup de mauvaises réponses sont de bonnes actions… au mauvais moment.</li><li>Demandez-vous qui décide : l'auditeur, le responsable d'équipe, l'organisme de certification ou l'audité ?</li><li>Préférez la réponse fondée sur une preuve et une exigence ; éliminez celles qui jugent les personnes ou proposent une solution à l'audité.</li><li>Pour classer une NC, demandez-vous si le défaut touche le système entier (majeure) ou un cas isolé (mineure).</li><li>Gérez le temps : un peu plus de 2 minutes par question.</li></ol>
<div class="box tip"><h4>Préparez vos normes</h4><p>Placez des onglets dans l'ISO/IEC 27001 (4.3, 6.1.2, 6.1.3, 9.2, 9.3, 10.2, Annexe A) et dans l'ISO 19011 (clause 4 principes, 5 programme, 6.2 à 6.6 réalisation, 7 compétence). Le gain de temps est important.</p></div>
<h2>Plan de révision sur 4 semaines</h2>
${T(["Semaine","Travail"],[
["1","Modules 1 à 3 + séries de questions ; relire les clauses 4 à 10"],
["2","Modules 4 à 7 ; lire l'ISO 19011 clauses 4 à 6"],
["3","Modules 8 à 12 ; rédiger 5 non-conformités sur des cas de votre travail avec le modèle du site"],
["4","Deux examens blancs chronométrés ; revoir chaque erreur avec l'explication"]])}
`;

const pages = [
{ id:"modeles", title:"Modèles de l'auditeur", html:`
<p class="lead">Des modèles simples à recopier pour vous entraîner. Ils sont originaux et adaptables à vos missions.</p>
<h2>1. Fiche de non-conformité</h2>
${T(["Rubrique","À remplir"],[
["N° et classement","NC-03 · mineure"],
["Exigence (critère)","ISO/IEC 27001:2022, mesure A.8.13 et politique de sauvegarde interne § 4 : un test de restauration trimestriel est exigé."],
["Preuve","Sur les 4 trimestres de 2026, le journal ne montre que 2 tests (T1 et T3). Entretien avec le responsable infrastructure le 10/12."],
["Énoncé","Les tests de restauration ne sont pas réalisés à la fréquence définie par l'organisme."],
["Reconnaissance des faits","Faits reconnus par le responsable du SMSI le 10/12."]])}
<h2>2. Extrait de liste de contrôle</h2>
${T(["Réf.","Question","Preuve attendue","Vu / constat"],[
["6.1.2","La méthode d'appréciation donne-t-elle des résultats cohérents et comparables ?","Méthode, échelles, deux appréciations successives","…"],
["9.2","Les audits internes couvrent-ils tout le périmètre sur le cycle ?","Programme, rapports","…"],
["A.5.18","Les droits sont-ils revus selon la fréquence définie ?","Revues datées, signées, actions de retrait","…"]])}
<h2>3. Plan d'action attendu de l'audité</h2>
${T(["NC","Correction","Cause","Action corrective","Responsable / délai","Mesure de l'efficacité"],[
["NC-03","Test de restauration réalisé le 15/12","Aucun rappel planifié, responsable absent au T2","Tâche planifiée dans l'outil de tickets, suppléant désigné","Resp. infrastructure · 31/01","4 tests tracés sur 2027"]])}
<h2>4. Trame de rapport</h2>
<ol><li>Identification de l'audit et de l'équipe</li><li>Objectifs, champ, critères</li><li>Synthèse et conclusion</li><li>Points forts</li><li>Non-conformités (renvoi aux fiches)</li><li>Opportunités d'amélioration</li><li>Divergences non résolues</li><li>Recommandation et suites</li></ol>
`}
];

CERTS.push({
  id:"iso27001-la",
  title:"ISO/IEC 27001 Lead Auditor",
  org:"PECB",
  intro:"Préparation complète à la certification PECB Certified ISO/IEC 27001 Lead Auditor : auditer un SMSI selon l'ISO/IEC 27001:2022, l'ISO 19011 et l'ISO/IEC 17021-1, de la préparation au suivi.",
  examMinutes:180, examQuestions:80, passMark:70,
  modules, exam, pages, questions:[]
});
})();
