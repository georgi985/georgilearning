/* OffSec OSCP et OSCP+ (cours PEN-200) : cours. Contenu original rédigé pour la révision ; il ne reproduit pas le support officiel d'OffSec.
   Cadrage : méthodologie de haut niveau et laboratoires légaux uniquement. Aucune fiche de commandes d'attaque. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const LEGAL = '<div class="box tip"><h4>Règle d\'or</h4><p>Tout ce qui est décrit ici se pratique uniquement dans ton propre laboratoire ou sur une plateforme d\'entraînement qui t\'y autorise. Tester un système sans autorisation écrite de son propriétaire est une infraction pénale, même « pour voir ».</p></div>';

const modules = [
{ id:"o1", day:"Les bases", title:"OSCP et OSCP+ : la certification, la loi et l'éthique", html: `
<p class="lead">L'OSCP est la certification pratique de référence en test d'intrusion. On ne la réussit pas en apprenant des réponses par cœur : il faut compromettre de vraies machines dans un laboratoire surveillé, puis rédiger un rapport professionnel.</p>
<h2>OSCP ou OSCP+ : un seul examen, deux titres</h2>
<p>Depuis le 1er novembre 2024, OffSec délivre <b>deux titres</b> à toute personne qui réussit l'examen du cours PEN-200 :</p>
${T(["Titre","Durée de validité","Ce qu'il faut savoir"],[
["OSCP","À vie","Le titre historique. Il ne s'éteint jamais."],
["OSCP+","3 ans","Même examen, même niveau. La seule différence est la date d'expiration, qui prouve que les compétences sont à jour. Il se renouvelle (voir la page « Format de l'examen »)."]])}
<p>Il n'y a donc <b>pas deux cours à suivre</b> ni deux examens à passer : ce cours prépare les deux à la fois. Si l'OSCP+ n'est pas renouvelé, il expire, mais l'OSCP reste acquis. Les personnes qui avaient réussi avant le 1er novembre 2024 gardent l'OSCP seul, sans le « + ».</p>
<div class="box key"><h4>Pourquoi l'OSCP+ existe</h4><p>Les recruteurs et certains régulateurs veulent une preuve récente. Un titre qui expire tous les 3 ans montre que la personne s'est remise à niveau. Dans les offres d'emploi, « OSCP » et « OSCP+ » désignent la même compétence.</p></div>
<h2>Ce que mesure l'examen</h2>
<p>L'examen dure 23 heures et 45 minutes. Tu reçois l'accès à un réseau de machines vulnérables : 3 machines indépendantes et un petit domaine Active Directory de 3 machines. Tu dois obtenir des accès, élever tes privilèges, puis livrer un rapport dans les 24 heures qui suivent. Le détail des points est dans la page « Format de l'examen ».</p>
<p>La devise d'OffSec est « Try Harder » : chercher, se tromper, recommencer avec méthode. L'examen vérifie surtout ta <b>méthodologie</b> et ta capacité à documenter.</p>
<h2>Le cadre légal : l'autorisation avant tout</h2>
<p>Un test d'intrusion est une attaque <b>autorisée</b>. Sans autorisation, les mêmes gestes constituent un délit : accès frauduleux à un système, maintien dans ce système, atteinte aux données. Au Sénégal, la loi n° 2008-11 sur la cybercriminalité, intégrée au Code pénal, sanctionne ces faits ; la plupart des pays ont des textes équivalents.</p>
<p>Un test professionnel repose toujours sur des documents signés :</p>
${T(["Document","Rôle"],[
["Lettre d'autorisation","Le propriétaire du système autorise par écrit le test, nomme les testeurs et les dates."],
["Périmètre (scope)","Liste précise des adresses, applications et comptes autorisés. Tout ce qui n'y figure pas est interdit."],
["Règles d'engagement (RoE)","Horaires, techniques interdites (déni de service, ingénierie sociale…), contacts d'urgence, conduite à tenir si une donnée sensible est trouvée."],
["Accord de confidentialité","Le testeur s'engage à protéger tout ce qu'il voit."]])}
${LEGAL}
<h2>L'éthique du testeur</h2>
<ul><li>Rester strictement dans le périmètre, même si une cible voisine semble « facile ».</li><li>Ne pas consulter ni copier plus de données que nécessaire pour prouver la faille.</li><li>Prévenir immédiatement le client si on découvre une compromission réelle déjà en cours ou un risque grave.</li><li>Ne rien laisser derrière soi : supprimer les comptes et fichiers de test, documenter ce qui reste.</li><li>Ne jamais garder ni réutiliser les identifiants du client après la mission.</li></ul>
<h2>Pourquoi un auditeur informatique s'y intéresse</h2>
<p>L'auditeur ne fait pas forcément des tests d'intrusion, mais il doit savoir lire un rapport de test, juger si le périmètre était suffisant, si les failles critiques ont été corrigées et si le prestataire a travaillé avec une autorisation. Comprendre la démarche OSCP rend ces revues beaucoup plus solides.</p>
`},

{ id:"o2", day:"Les bases", title:"Monter son laboratoire légal", html: `
<p class="lead">On apprend le test d'intrusion comme on apprend à piloter : dans un simulateur. Ton laboratoire est l'endroit où tu as le droit de tout casser.</p>
<h2>Les deux façons de s'entraîner légalement</h2>
${T(["Option","Exemples","Avantages","Limites"],[
["Plateformes en ligne","Les laboratoires du cours PEN-200 et OffSec Proving Grounds, TryHackMe, Hack The Box","Machines prêtes, légales, classées par difficulté, souvent avec corrigés","Abonnement, connexion VPN obligatoire"],
["Laboratoire personnel","Machines volontairement vulnérables téléchargées depuis des sources reconnues (par exemple VulnHub) ou un petit domaine Windows de test","Gratuit, contrôle total, idéal pour comprendre Active Directory","Demande un ordinateur assez puissant et du temps d'installation"]])}
<div class="box key"><h4>Une règle simple</h4><p>Tu n'attaques que ce qui t'appartient ou ce qu'une plateforme te donne explicitement comme cible. Une adresse IP « trouvée au hasard » n'est jamais une cible.</p></div>
<h2>L'architecture d'un laboratoire personnel</h2>
<ol>
<li><b>Un hyperviseur</b> sur ton ordinateur (VirtualBox, VMware ou Hyper-V) pour faire tourner plusieurs machines virtuelles.</li>
<li><b>Une machine d'attaque</b> : Kali Linux, la distribution utilisée par OffSec, qui contient déjà les outils du cours.</li>
<li><b>Des machines cibles</b> : une ou deux machines Linux et Windows vulnérables, puis, plus tard, un contrôleur de domaine Windows Server et un poste client pour reproduire Active Directory.</li>
<li><b>Un réseau isolé</b> : mode « réseau privé hôte » ou réseau interne. Les cibles vulnérables ne doivent jamais être exposées à Internet ni à ton réseau domestique.</li>
<li><b>Des instantanés (snapshots)</b> avant chaque exercice, pour revenir à un état propre en un clic.</li>
</ol>
<h2>Le matériel minimum</h2>
<p>Pour 3 machines virtuelles en même temps : 16 Go de RAM conseillés, un processeur récent à 4 cœurs, 150 Go d'espace disque libre. Avec 8 Go, travaille plutôt sur les plateformes en ligne.</p>
<h2>La prise de notes : ton deuxième outil</h2>
<p>Les candidats qui réussissent ont tous un système de notes. Pour chaque machine : adresse, services trouvés, pistes essayées (même celles qui échouent), identifiants obtenus, captures d'écran, et ce que tu as appris. Un outil de notes structuré (Obsidian, CherryTree, Joplin ou un simple dossier Markdown) suffit.</p>
<div class="box tip"><h4>Astuce</h4><p>Écris tes notes comme si un collègue devait refaire ton travail sans toi. C'est exactement ce que demande le rapport d'examen.</p></div>
${LEGAL}
`},

{ id:"o3", day:"Méthode", title:"La méthodologie d'un test d'intrusion", html: `
<p class="lead">Les débutants cherchent « l'outil magique ». Les professionnels suivent une méthode, phase par phase, et savent toujours à quelle étape ils en sont.</p>
<h2>Les phases d'un test</h2>
${T(["Phase","Question à se poser","Résultat attendu"],[
["1. Préparation","Qu'ai-je le droit de tester, quand, et comment ?","Autorisation signée, périmètre, règles d'engagement"],
["2. Reconnaissance","Qu'est-ce qui existe ?","Liste des machines et des services visibles"],
["3. Énumération","Que me disent ces services ?","Versions, comptes, partages, pages, configurations"],
["4. Analyse des vulnérabilités","Quelles faiblesses sont plausibles ?","Liste priorisée de pistes (CVE, mauvaise configuration, mot de passe faible)"],
["5. Exploitation","Puis-je prouver la faille ?","Un premier accès (utilisateur limité)"],
["6. Élévation de privilèges","Puis-je devenir administrateur ?","Accès root ou SYSTEM sur la machine"],
["7. Post-exploitation et mouvement latéral","Que puis-je atteindre ensuite ?","Nouveaux identifiants, accès à d'autres machines, au domaine"],
["8. Rapport","Comment le client corrige-t-il ?","Rapport clair, reproductible, avec recommandations"]])}
<p>Ces phases s'inspirent de référentiels publics comme le PTES et le guide de test du NIST (SP 800-115). La boucle est fréquente : un nouvel accès te ramène à l'énumération, depuis l'intérieur cette fois.</p>
<h2>Énumérer, encore énumérer</h2>
<p>La majorité des échecs à l'OSCP viennent d'une énumération incomplète, pas d'un manque de technique. Quand tu es bloqué, la bonne réaction est presque toujours de revenir en arrière : ai-je regardé <b>tous</b> les ports, <b>toutes</b> les pages, <b>tous</b> les fichiers lisibles ?</p>
<div class="box key"><h4>La règle des 30 minutes</h4><p>Si une piste ne donne rien après environ 30 à 45 minutes, note où tu en es et passe à la suivante. Tu y reviendras avec un regard neuf.</p></div>
<h2>Les types de tests</h2>
${T(["Type","Ce que sait le testeur","Exemple"],[
["Boîte noire","Rien, comme un attaquant externe","Test d'un site web à partir de son seul nom"],
["Boîte grise","Une partie : un compte utilisateur, un schéma réseau","Test d'une application bancaire avec un compte client de test"],
["Boîte blanche","Tout : code source, configurations","Revue approfondie avant mise en production"],
["Compromission supposée (assumed breach)","On part d'un compte déjà « volé »","La partie Active Directory de l'examen OSCP+ commence ainsi"]])}
<h2>Penser comme un défenseur</h2>
<p>Chaque faille trouvée doit se traduire en recommandation : corriger, configurer, surveiller. Un bon testeur explique aussi <b>pourquoi</b> la faille existe (processus de correctifs absent, mot de passe par défaut jamais changé) : c'est ce que retient la direction et ce que l'auditeur vérifiera ensuite.</p>
`},

{ id:"o4", day:"Méthode", title:"Reconnaissance et énumération", html: `
<p class="lead">Avant d'attaquer une porte, on fait le tour du bâtiment. La reconnaissance dresse la carte ; l'énumération lit chaque panneau de cette carte.</p>
<h2>Reconnaissance passive et active</h2>
${T(["","Passive","Active"],[
["Principe","On collecte des informations publiques sans toucher la cible","On interroge directement la cible"],
["Exemples","Site web de l'entreprise, offres d'emploi (qui révèlent les technologies), enregistrements DNS publics, fuites connues","Découverte des machines actives, des ports ouverts, des services"],
["Risque d'être détecté","Nul","Réel : la cible peut voir les requêtes"]])}
<p>La recherche en sources ouvertes s'appelle l'OSINT. À l'examen, le réseau est fermé : c'est surtout la reconnaissance active qui compte.</p>
<h2>Les ports et les services</h2>
<p>Un port ouvert est une porte vers un service : site web, partage de fichiers, base de données, accès à distance. Un scanner de ports, comme Nmap (outil libre autorisé à l'examen), indique quels ports répondent et, souvent, quel logiciel et quelle version tournent derrière.</p>
<ol><li>Commence par une découverte rapide des ports les plus courants pour avoir vite des pistes.</li><li>Lance en parallèle une découverte complète de tous les ports TCP : les services importants se cachent parfois sur un port inhabituel.</li><li>N'oublie pas l'UDP, plus lent à analyser mais parfois décisif (SNMP par exemple).</li><li>Pour chaque port ouvert, identifie le service et sa version.</li></ol>
<h2>Ce que chaque famille de services peut révéler</h2>
${T(["Service","Questions à se poser"],[
["Web (HTTP/HTTPS)","Quelle application ? Quel CMS et quelle version ? Y a-t-il des pages cachées, une page d'administration, des fichiers de sauvegarde oubliés ?"],
["Partage de fichiers (SMB, NFS, FTP)","Peut-on se connecter sans mot de passe ? Quels fichiers sont lisibles ? Contiennent-ils des identifiants ?"],
["Annuaire (LDAP, DNS)","Quels noms d'utilisateurs, de groupes, de machines sont visibles ?"],
["Accès à distance (SSH, RDP, WinRM)","Quels comptes pourraient s'y connecter si l'on trouve un mot de passe ?"],
["Bases de données","Le compte par défaut est-il actif ? Le service est-il exposé alors qu'il ne devrait pas l'être ?"],
["SNMP","La communauté par défaut permet-elle de lire la configuration, les processus, les comptes ?"]])}
<h2>De la version à la vulnérabilité</h2>
<p>Une version précise est une information précieuse : on la compare aux bases publiques de vulnérabilités (CVE, Exploit-DB, avis des éditeurs). Une version ancienne n'est pas forcément vulnérable, et une version récente peut être mal configurée : il faut vérifier, pas supposer.</p>
<div class="box tip"><h4>Piège fréquent</h4><p>Se jeter sur le premier service vulnérable trouvé. Termine l'énumération de toute la machine avant d'exploiter : la piste la plus simple est souvent ailleurs (un fichier de configuration lisible, un mot de passe réutilisé).</p></div>
<div class="box key"><h4>Côté défense</h4><p>Moins de services exposés, c'est moins de portes. Les recommandations classiques : fermer les ports inutiles, masquer les bannières de version, désactiver les accès anonymes, surveiller les balayages de ports.</p></div>
${LEGAL}
`},

{ id:"o5", day:"Techniques", title:"Les applications web", html: `
<p class="lead">Le web est la porte d'entrée la plus fréquente, à l'examen comme dans la réalité. Il faut reconnaître les grandes familles de failles, comprendre leur cause et savoir les corriger.</p>
<h2>Comment travailler sur une application web</h2>
<ol><li>Naviguer normalement dans l'application, en passant par un proxy d'interception (Burp Suite Community, autorisé à l'examen) pour voir chaque requête.</li><li>Cartographier : pages, formulaires, paramètres, zones authentifiées, fichiers et répertoires non liés.</li><li>Identifier la technologie et la version (CMS, framework, serveur).</li><li>Pour chaque entrée utilisateur, se demander : comment l'application traite-t-elle ce que je lui envoie ?</li></ol>
<h2>Les grandes familles de failles</h2>
<p>Le référentiel OWASP Top 10 classe les risques web les plus courants. Ceux qui reviennent le plus souvent en test d'intrusion :</p>
${T(["Famille","Cause","Correction"],[
["Injection SQL","L'application colle la saisie de l'utilisateur dans une requête SQL","Requêtes paramétrées, comptes de base de données à faibles privilèges"],
["Injection de commandes","La saisie est transmise au système d'exploitation","Ne jamais passer de saisie au système ; liste blanche stricte"],
["XSS (script intersite)","La saisie est renvoyée dans la page sans être neutralisée","Encodage des sorties, politique CSP"],
["Traversée de répertoires et inclusion de fichiers","Un paramètre choisit un fichier sans contrôle","Liste fixe de fichiers autorisés, chemins normalisés"],
["Téléversement de fichiers dangereux","L'application accepte et exécute n'importe quel fichier","Vérifier type et contenu, stocker hors de la racine web, renommer"],
["Authentification faible","Mots de passe par défaut, absence de limite d'essais","MFA, verrouillage, suppression des comptes par défaut"],
["Contrôle d'accès défaillant","L'application ne vérifie pas que l'utilisateur a le droit d'accéder à l'objet demandé","Vérification des droits côté serveur à chaque requête"]])}
<div class="box key"><h4>L'idée commune</h4><p>Presque toutes ces failles viennent du même péché : <b>faire confiance à ce que l'utilisateur envoie</b>. Toute donnée venant du navigateur doit être considérée comme hostile et validée côté serveur.</p></div>
<h2>Les CMS et les composants tiers</h2>
<p>Beaucoup de sites reposent sur un CMS (WordPress, Joomla, Drupal…) et des extensions. Une extension non mise à jour suffit à compromettre le serveur. L'énumération des versions des extensions est donc aussi importante que celle du CMS lui-même.</p>
<h2>Les règles de l'examen</h2>
<p>Les outils d'exploitation automatique comme sqlmap sont <b>interdits</b> à l'examen : tu dois comprendre la faille et la démontrer toi-même. C'est un excellent entraînement, car en entreprise c'est la compréhension qui permet d'expliquer la correction.</p>
${LEGAL}
`},

{ id:"o6", day:"Techniques", title:"Vulnérabilités connues, exploits publics et mots de passe", html: `
<p class="lead">Une fois une faiblesse repérée, il faut la démontrer sans casser le système. Les deux sources les plus fréquentes d'accès : une vulnérabilité connue non corrigée et un mot de passe faible ou réutilisé.</p>
<h2>Vulnérabilités connues</h2>
<p>Chaque vulnérabilité publique reçoit un identifiant CVE et une note de gravité CVSS de 0 à 10. Des bases comme Exploit-DB publient du code de démonstration (une preuve de concept, PoC).</p>
<ol><li>Vérifier que la version de la cible est bien concernée (et pas seulement « proche »).</li><li><b>Lire et comprendre</b> le code avant de l'exécuter : il peut contenir des adresses à modifier, des erreurs volontaires, voire un piège qui attaque ta propre machine.</li><li>Adapter le code à ta cible (adresse, port, chemin) dans ton laboratoire.</li><li>Préférer une démonstration non destructive : prouver l'accès, pas détruire.</li><li>Noter précisément la source et chaque modification pour le rapport.</li></ol>
<div class="box tip"><h4>Attention</h4><p>Certains exploits de noyau ou de service peuvent faire planter la machine. À l'examen, tu disposes d'un nombre limité de réinitialisations (reverts) : réserve ces pistes risquées à la fin.</p></div>
<h2>Metasploit et l'examen</h2>
<p>Metasploit est un cadre d'exploitation très connu. À l'examen, ses modules d'exploitation et Meterpreter ne sont autorisés que sur <b>une seule</b> machine, au choix. Il ne doit pas servir au pivot. D'où l'intérêt d'apprendre à travailler aussi sans lui.</p>
<h2>Les attaques sur les mots de passe : les concepts</h2>
${T(["Technique","Principe","Défense"],[
["Mots de passe par défaut","Le compte « admin/admin » du constructeur n'a jamais été changé","Changer à l'installation, inventaire des équipements"],
["Réutilisation","Le même mot de passe sert sur plusieurs comptes ou machines","Mots de passe uniques, coffre-fort de mots de passe, LAPS sous Windows"],
["Attaque en ligne","Essais répétés sur un service de connexion","Verrouillage, limitation du débit, MFA"],
["Pulvérisation (spraying)","Un seul mot de passe courant essayé sur beaucoup de comptes, pour éviter le verrouillage","Interdire les mots de passe courants, surveiller les échecs répartis"],
["Cassage hors ligne","On récupère un condensat (hash) et on essaie de retrouver le mot de passe sur sa propre machine","Algorithmes de hachage lents et salés, mots de passe longs"]])}
<div class="box key"><h4>À retenir</h4><p>Un mot de passe trouvé dans un fichier ou une base de données doit <b>toujours</b> être réessayé ailleurs, sur les autres comptes et les autres machines du périmètre. La réutilisation est l'une des pistes les plus rentables, à l'examen comme en entreprise.</p></div>
<h2>Attaques côté client et antivirus</h2>
<p>PEN-200 présente aussi les attaques qui visent l'utilisateur (document piégé, lien) et les principes de contournement des antivirus. Retiens surtout les défenses : sensibilisation, blocage des macros venant d'Internet, filtrage des pièces jointes, EDR, liste blanche d'applications.</p>
${LEGAL}
`},

{ id:"o7", day:"Techniques", title:"L'élévation de privilèges sous Linux et Windows", html: `
<p class="lead">Le premier accès donne souvent un compte limité (« local.txt »). L'élévation de privilèges consiste à trouver la faiblesse de configuration qui permet de devenir root ou administrateur (« proof.txt »).</p>
<h2>La démarche, identique sur les deux systèmes</h2>
<ol><li><b>Qui suis-je ?</b> Utilisateur, groupes, privilèges spéciaux.</li><li><b>Où suis-je ?</b> Système, version, correctifs installés, architecture, réseau.</li><li><b>Qu'est-ce qui tourne ?</b> Services, processus, tâches planifiées, logiciels installés.</li><li><b>Qu'est-ce que je peux lire ou modifier ?</b> Fichiers de configuration, scripts, sauvegardes, historiques.</li><li><b>Y a-t-il des secrets ?</b> Mots de passe dans des fichiers, des variables, des bases locales.</li><li>Comparer chaque trouvaille aux familles de failles connues, puis tester la plus simple d'abord.</li></ol>
<p>Des scripts d'énumération automatisée existent et sont autorisés : ils accélèrent la collecte, mais c'est toi qui dois interpréter le résultat.</p>
<h2>Les familles de failles sous Linux</h2>
${T(["Famille","Idée","Correction"],[
["Droits sudo trop larges","L'utilisateur peut lancer un programme en tant que root, et ce programme permet d'en sortir","Principe du moindre privilège dans la configuration sudo"],
["Binaires SUID","Un programme s'exécute avec les droits de son propriétaire (root)","Retirer le bit SUID inutile"],
["Tâches planifiées (cron)","Root exécute régulièrement un script que l'utilisateur peut modifier","Permissions strictes sur les scripts"],
["Fichiers sensibles lisibles","Sauvegardes, clés, mots de passe en clair","Permissions, coffres à secrets"],
["Noyau non corrigé","Une faille du noyau donne root","Gestion des correctifs"]])}
<h2>Les familles de failles sous Windows</h2>
${T(["Famille","Idée","Correction"],[
["Services mal configurés","Un service SYSTEM dont l'exécutable ou le chemin est modifiable par l'utilisateur","Permissions sur les dossiers et chemins entre guillemets"],
["Privilèges dangereux","Certains privilèges attribués aux comptes de service permettent d'usurper SYSTEM","Comptes de service dédiés, privilèges minimaux"],
["Mots de passe stockés","Fichiers d'installation, scripts, historique, gestionnaires d'identifiants","Ne jamais stocker de mot de passe en clair"],
["Tâches planifiées et applications vulnérables","Mêmes principes que sous Linux","Inventaire et mises à jour"],
["Correctifs manquants","Une faille connue du système donne SYSTEM","Gestion des correctifs (WSUS, Intune…)"]])}
<div class="box key"><h4>Le réflexe</h4><p>Les failles d'élévation les plus fréquentes sont des <b>erreurs de configuration</b>, pas des failles sophistiquées. Regarde d'abord ce que l'administrateur a mal réglé, et seulement ensuite les exploits de noyau.</p></div>
<div class="box tip"><h4>Pour l'examen</h4><p>Le fichier de preuve doit être lu depuis un shell interactif, avec la capture d'écran montrant aussi l'adresse IP de la machine. Une capture prise depuis un shell web ne rapporte aucun point.</p></div>
${LEGAL}
`},

{ id:"o8", day:"Techniques", title:"Mouvement latéral, pivot et tunnels", html: `
<p class="lead">Dans un vrai réseau, la machine compromise n'est qu'un tremplin. Le mouvement latéral consiste à utiliser ce qu'on y trouve pour atteindre d'autres machines, parfois invisibles depuis l'extérieur.</p>
<h2>Les notions</h2>
${T(["Notion","Explication simple"],[
["Mouvement latéral","Passer d'une machine à une autre au sein du même réseau, souvent avec des identifiants récupérés."],
["Pivot","Utiliser une machine compromise comme relais pour joindre un réseau interne qu'on ne voit pas directement."],
["Tunnel","Faire passer son trafic à l'intérieur d'une connexion autorisée (par exemple SSH ou HTTP) pour franchir un pare-feu."],
["Redirection de port","Rendre un service interne accessible depuis sa machine d'attaque via la machine relais."]])}
<h2>La démarche</h2>
<ol><li>Sur la machine compromise, regarder ses <b>interfaces réseau</b> : est-elle reliée à un autre sous-réseau ?</li><li>Récupérer les <b>identifiants</b> présents (fichiers, mémoire, configurations) et noter à quoi ils pourraient servir.</li><li>Découvrir les machines du réseau interne depuis la machine relais.</li><li>Mettre en place le relais (tunnel ou redirection) et reprendre l'énumération depuis le début sur les nouvelles cibles.</li><li>Documenter chaque saut : de quelle machine, avec quel identifiant, vers quelle machine.</li></ol>
<div class="box key"><h4>Schéma mental</h4><p>Dessine le réseau au fur et à mesure : ta machine, la machine relais, les nouveaux sous-réseaux. À l'examen, la partie Active Directory oblige souvent à rebondir de machine en machine.</p></div>
<h2>Côté défense</h2>
<ul><li><b>Segmentation</b> : un poste utilisateur ne devrait pas joindre directement les serveurs critiques.</li><li><b>Comptes d'administration distincts</b> par niveau (postes, serveurs, domaine) pour qu'un identifiant volé n'ouvre pas tout.</li><li><b>Surveillance</b> des connexions inhabituelles entre machines (SIEM, EDR).</li><li><b>Filtrage sortant</b> pour limiter les tunnels vers l'extérieur.</li></ul>
<p>Pour l'auditeur, la segmentation et la gestion des comptes à privilèges sont deux contrôles clés à tester : ce sont eux qui arrêtent le mouvement latéral.</p>
<h2>Et le cloud ?</h2>
<p>La version récente de PEN-200 ajoute une introduction à l'énumération et aux erreurs de configuration dans un environnement cloud (AWS) : stockage public, droits IAM trop larges, clés d'accès oubliées dans du code. La logique reste la même : énumérer, trouver la mauvaise configuration, démontrer, recommander.</p>
${LEGAL}
`},

{ id:"o9", day:"Active Directory", title:"Active Directory : comprendre et tester un domaine", html: `
<p class="lead">Active Directory gère les comptes et les droits de la plupart des entreprises sous Windows. À l'examen, il vaut 40 points sur 100 : impossible de l'ignorer.</p>
<h2>Les briques d'Active Directory</h2>
${T(["Élément","Rôle"],[
["Domaine","Ensemble de comptes, groupes et machines gérés ensemble (exemple : banque-lagune.local)."],
["Contrôleur de domaine (DC)","Serveur qui stocke l'annuaire et authentifie tout le monde. Le compromettre, c'est compromettre le domaine."],
["Utilisateurs et groupes","Les droits sont souvent donnés par groupe : « Admins du domaine » est le plus puissant."],
["Comptes de service","Comptes utilisés par des applications ; souvent anciens, avec des mots de passe qui n'expirent jamais."],
["GPO (stratégies de groupe)","Règles poussées sur les postes et serveurs."],
["Kerberos et NTLM","Les deux protocoles d'authentification. Kerberos fonctionne avec des tickets délivrés par le DC."]])}
<h2>Le scénario de l'examen : compromission supposée</h2>
<p>Depuis novembre 2024, la partie Active Directory commence avec un <b>compte utilisateur standard</b> fourni, comme si un employé s'était fait voler ses identifiants. Le but est d'aller jusqu'à la compromission complète du domaine en passant par 3 machines (10 + 10 + 20 points, points partiels possibles).</p>
<h2>La démarche</h2>
<ol><li><b>Énumérer l'annuaire</b> avec le compte fourni : un simple utilisateur peut lire beaucoup de choses (utilisateurs, groupes, machines, descriptions de comptes, stratégies de mot de passe).</li><li><b>Cartographier les chemins</b> : qui est administrateur de quelle machine, quels groupes imbriqués donnent quels droits. Des outils de visualisation des relations aident à voir le chemin vers « Admins du domaine ».</li><li><b>Chercher les faiblesses classiques</b> (tableau ci-dessous).</li><li><b>Rebondir</b> : chaque nouvel identifiant ou accès administrateur local ouvre une nouvelle étape d'énumération.</li><li><b>Atteindre le contrôleur de domaine</b> et documenter la chaîne complète.</li></ol>
${T(["Famille de faiblesse","Idée","Défense"],[
["Mots de passe faibles et réutilisés","Le même mot de passe d'administrateur local sur toutes les machines","LAPS, politique de mots de passe robuste"],
["Comptes de service avec SPN","Un utilisateur peut demander un ticket de service et tenter de casser hors ligne le mot de passe du compte","Mots de passe longs et aléatoires, comptes de service gérés (gMSA)"],
["Comptes sans pré-authentification Kerberos","Option dangereuse qui expose une donnée cassable hors ligne","Laisser la pré-authentification activée"],
["Droits délégués excessifs (ACL)","Un groupe peut modifier un objet sensible (réinitialiser un mot de passe d'admin)","Revue régulière des délégations"],
["Identifiants en mémoire","Un administrateur connecté sur un poste compromis y laisse des traces réutilisables","Modèle d'administration par niveaux, protection de LSASS, Credential Guard"],
["Partages et scripts","Mots de passe dans des scripts de connexion ou des partages lisibles","Revue des partages, jamais de secret en clair"]])}
<div class="box key"><h4>Pour l'auditeur</h4><p>Les mêmes points se contrôlent en audit : nombre d'« Admins du domaine », comptes de service et ancienneté de leurs mots de passe, comptes inactifs, délégations, déploiement de LAPS. Un test d'intrusion AD réussi pointe presque toujours vers une faiblesse de gestion des accès.</p></div>
<div class="box tip"><h4>S'entraîner</h4><p>Monte ton propre petit domaine (un DC et un poste) dans ton laboratoire, ou utilise les laboratoires AD de PEN-200 et des plateformes d'entraînement. Ajouter un outil de détection (par exemple Wazuh) au laboratoire montre aussi les traces que laisse chaque étape, côté défenseur.</p></div>
${LEGAL}
`},

{ id:"o10", day:"Examen", title:"Le rapport et la stratégie d'examen", html: `
<p class="lead">À l'OSCP, une machine compromise sans preuve ni explication ne vaut rien. Le rapport fait partie de l'examen, et c'est aussi le livrable que le client paie dans la vraie vie.</p>
<h2>La structure d'un rapport de test d'intrusion</h2>
${T(["Partie","Contenu"],[
["Synthèse pour la direction","Une page : ce qui a été testé, le niveau de risque global, les 3 à 5 constats majeurs, les priorités. Sans jargon."],
["Périmètre et méthode","Dates, cibles, type de test, limites."],
["Constats détaillés","Pour chaque faille : description, gravité, machines touchées, preuves (captures), étapes pour la reproduire, impact, recommandation."],
["Annexes","Détails techniques, listes de services, références (CVE, articles)."]])}
<p>Pour l'examen : un PDF dans une archive .7z au nom imposé, à déposer dans les 24 heures après la fin de l'examen. Chaque étape doit être <b>reproductible</b> : un correcteur doit pouvoir refaire ton chemin. Les captures de local.txt et proof.txt doivent montrer le contenu du fichier et l'adresse IP de la machine, depuis un shell interactif. Une documentation insuffisante peut ramener les points d'une machine à zéro, et aucune capture manquante n'est réclamée après coup.</p>
<h2>Les règles à connaître par cœur</h2>
<ul>
<li>Examen surveillé par webcam et partage d'écran pendant toute la durée.</li>
<li>Metasploit (modules d'exploitation, Meterpreter) : sur une seule machine. Ses outils de génération de charge et d'écoute restent utilisables partout.</li>
<li>Interdits : outils commerciaux (Burp Pro, Metasploit Pro), outils d'exploitation automatique (sqlmap), scanners de vulnérabilités de masse (Nessus), usurpation (spoofing), et toute IA conversationnelle ou LLM.</li>
<li>Aucune aide extérieure : tu peux chercher de l'information, pas demander à quelqu'un.</li>
<li>Nombre limité de réinitialisations de machines.</li>
</ul>
<h2>Une stratégie de gestion du temps</h2>
${T(["Moment","Action"],[
["Première heure","Lancer la découverte de toutes les cibles, lire l'énoncé, préparer le modèle de rapport."],
["Ensuite","Commencer par la partie Active Directory (40 points, enchaînée) ou par la machine indépendante qui semble la plus simple, selon ton profil."],
["Toutes les 2 heures","Pause de 10 minutes, eau, et mise à jour des notes et captures."],
["Nuit","Dormir quelques heures si tu as déjà des points : un esprit reposé débloque plus vite."],
["Dernières heures","Vérifier que chaque preuve est soumise dans le panneau de contrôle et que toutes les captures sont prises."]])}
<div class="box key"><h4>Notation : ce qui change le 1er décembre 2026</h4><p>Jusqu'au 30 novembre 2026, il fallait 70 points sur 100. Pour les examens passés à partir du 1er décembre 2026, OffSec utilise un <b>score mis à l'échelle</b> : chaque jeu de machines a sa propre conversion, et 70 points bruts ne sont plus un objectif fiable. Conseil d'OffSec : viser tous les objectifs, soumettre chaque preuve et rendre un rapport complet.</p></div>
<h2>Exploiter un rapport quand on est auditeur</h2>
<ol><li>Vérifier l'autorisation et le périmètre : les systèmes critiques étaient-ils inclus ?</li><li>Vérifier la date : un test de plus d'un an ne reflète plus le risque actuel.</li><li>Suivre les constats critiques et élevés jusqu'à leur correction, avec des preuves (contre-test).</li><li>Rapprocher les causes profondes des contrôles généraux informatiques : correctifs, gestion des accès, configuration.</li></ol>
`}
];

const exam = `
<p class="lead">L'OSCP (Offensive Security Certified Professional) d'OffSec est un examen 100 % pratique. Réussir l'examen donne en même temps l'OSCP, valable à vie, et l'OSCP+, valable 3 ans. Vérifie les informations à jour sur offsec.com avant de t'inscrire.</p>
<div class="grid">
<div class="card"><span class="stat">23 h 45</span><span class="t">d'examen pratique</span><span class="d">Surveillé en continu</span></div>
<div class="card"><span class="stat">+ 24 h</span><span class="t">pour le rapport</span><span class="d">PDF dans une archive .7z</span></div>
<div class="card"><span class="stat">100</span><span class="t">points bruts</span><span class="d">3 machines (60) + Active Directory (40)</span></div>
</div>
<h2>La répartition des points</h2>
<div class="tablewrap"><table><thead><tr><th>Partie</th><th>Points</th><th>Détail</th></tr></thead><tbody>
<tr><td>3 machines indépendantes</td><td class="num">3 × 20</td><td>10 points pour le premier accès (local.txt), 10 pour l'élévation de privilèges (proof.txt)</td></tr>
<tr><td>Ensemble Active Directory (3 machines)</td><td class="num">40</td><td>10 + 10 + 20 ; départ avec un compte utilisateur fourni ; points partiels possibles</td></tr>
</tbody></table></div>
<p>Il n'y a plus de points bonus pour les exercices du cours depuis novembre 2024. Jusqu'au 30 novembre 2026, le seuil était de 70 points. À partir du 1er décembre 2026, le résultat est un <b>score mis à l'échelle</b> selon le jeu de machines reçu : il n'existe plus de seuil unique en points bruts. Le format, la durée et les règles ne changent pas. Résultats par e-mail sous 15 jours ouvrés.</p>
<h2>Les offres d'OffSec (tarifs publics constatés en décembre 2026)</h2>
<div class="tablewrap"><table><thead><tr><th>Offre</th><th>Contenu</th><th>Prix indicatif</th></tr></thead><tbody>
<tr><td>Cours + examen</td><td>90 jours d'accès au cours PEN-200 et aux laboratoires, 1 tentative</td><td class="num">1 749 $</td></tr>
<tr><td>Learn One</td><td>1 an d'accès au cours et aux laboratoires, 2 tentatives</td><td class="num">environ 2 199 à 2 749 $ par an</td></tr>
<tr><td>Examen seul</td><td>1 tentative, sans support de cours</td><td class="num">1 699 $</td></tr>
</tbody></table></div>
<p>Aucun prérequis formel. OffSec recommande de bonnes bases en réseau TCP/IP, en administration Windows et Linux, et en scripts Bash ou Python. Le cours annonce plus de 20 modules, plus de 300 heures de contenu et 9 laboratoires de défis, dont 3 proches de l'examen.</p>
<h2>Renouveler l'OSCP+ (tous les 3 ans)</h2>
<ul><li>Réussir l'examen de recertification dans les 6 mois avant l'expiration ;</li><li>ou réussir une certification OffSec de niveau égal ou supérieur dans la même famille (OSWA, OSWE, OSEP, OSED, OSEE), avec la cotisation annuelle ;</li><li>ou suivre le programme de formation continue (CPE) d'OffSec.</li></ul>
<p>Si l'OSCP+ expire, l'OSCP reste acquis.</p>
<h2>Correspondance avec les modules du site</h2>
<div class="tablewrap"><table><thead><tr><th>Compétence</th><th>Modules</th></tr></thead><tbody>
<tr><td>Cadre, laboratoire, méthode</td><td>1, 2, 3</td></tr>
<tr><td>Énumération et web</td><td>4, 5</td></tr>
<tr><td>Accès initial et mots de passe</td><td>6</td></tr>
<tr><td>Élévation de privilèges</td><td>7</td></tr>
<tr><td>Mouvement latéral et Active Directory (40 points)</td><td>8, 9</td></tr>
<tr><td>Rapport et stratégie</td><td>10</td></tr>
</tbody></table></div>
<h2>À quoi sert l'examen blanc de ce site</h2>
<p>L'examen réel ne contient aucun QCM. L'examen blanc d'ici vérifie que tu maîtrises la méthode, les règles et les notions ; la pratique, elle, se fait dans les laboratoires légaux. Vise au moins 80 % avant d'attaquer sérieusement les laboratoires de type examen.</p>
<h2>Plan de préparation sur 16 semaines (débutant)</h2>
<div class="tablewrap"><table><thead><tr><th>Semaines</th><th>Travail</th></tr></thead><tbody>
<tr><td>1 à 3</td><td>Bases Linux, Windows, réseau ; modules 1 à 3 ; installer le laboratoire</td></tr>
<tr><td>4 à 6</td><td>Modules 4 à 6 ; machines faciles sur les plateformes d'entraînement</td></tr>
<tr><td>7 à 9</td><td>Module 7 ; une machine Linux et une Windows par semaine, élévation incluse</td></tr>
<tr><td>10 à 12</td><td>Modules 8 et 9 ; laboratoires Active Directory</td></tr>
<tr><td>13 à 15</td><td>Laboratoires de défis proches de l'examen, en conditions chronométrées, avec rapport</td></tr>
<tr><td>16</td><td>Module 10, repos, vérification du matériel et des règles</td></tr>
</tbody></table></div>
`;

CERTS.push({
  id:"oscp", title:"OSCP et OSCP+ (PEN-200)", org:"OffSec",
  intro:"La certification pratique du test d'intrusion. Un seul examen donne l'OSCP (à vie) et l'OSCP+ (valable 3 ans). Ce cours explique la méthode pas à pas, dans des laboratoires légaux, sans fiches de commandes d'attaque.",
  examMinutes:90, examQuestions:60, passMark:75,
  modules, exam, questions:[]
});
})();
