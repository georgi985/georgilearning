/* OSCP / OSCP+ : parcours débutant ajouté à chaque module (ordre des modules de oscp.js). Contenu original ; entreprises fictives ; aucune commande d'attaque. */
PAS("oscp", [
/* o1 Certification, loi, éthique */
{voc:[
["Test d'intrusion (pentest)","Attaque <b>autorisée</b> et encadrée d'un système pour trouver ses failles avant un vrai attaquant, puis expliquer comment les corriger."],
["Périmètre (scope)","La liste exacte de ce qu'on a le droit de tester. Ce qui n'y est pas est interdit, même si c'est sur le même réseau."],
["Règles d'engagement","Le « règlement du match » : horaires, techniques interdites, personnes à appeler en cas de problème."],
["OSCP / OSCP+","Le même examen pratique d'OffSec donne deux titres : l'OSCP, valable à vie, et l'OSCP+, valable 3 ans et renouvelable."]],
ex:`<p>La banque fictive <b>Banque Lagune</b> veut faire tester sa nouvelle application de banque en ligne. Elle signe avec un cabinet :</p>
<ul><li>une <b>lettre d'autorisation</b> signée par le directeur général et le RSSI ;</li><li>un <b>périmètre</b> : l'application web de test et deux serveurs, pas le site institutionnel ni le réseau des agences ;</li><li>des <b>règles d'engagement</b> : tests de 20 h à 6 h, aucun déni de service, appel immédiat du RSSI si des données réelles de clients apparaissent.</li></ul>
<p>Un testeur remarque que le site institutionnel semble vulnérable. Il ne le teste pas : il le signale dans son rapport comme « observation hors périmètre ».</p>`,
steps:[
"Avant toute action, vérifier qu'une autorisation écrite existe et qu'elle te nomme.",
"Lire le périmètre et noter ce qui est inclus et exclu.",
"Lire les règles d'engagement : horaires, interdits, contacts d'urgence.",
"Pendant le test, rester dans le périmètre et noter tout ce que tu fais, avec l'heure.",
"À la fin, nettoyer (comptes et fichiers de test) et rendre un rapport."],
exo:[
["OSCP ou OSCP+ ?",`<p>Awa a réussi l'examen en mars 2025 et n'a rien fait depuis. En avril 2028, que possède-t-elle ?</p><p><b>Réponse</b> : l'OSCP+ a expiré (3 ans), mais elle garde l'OSCP à vie. Pour retrouver le « + », elle doit passer l'examen de recertification ou une certification OffSec de niveau supérieur.</p>`],
["Dans le périmètre ou non ?",`<p>Le périmètre liste 10.10.5.0/24. Tu découvres un serveur en 10.10.6.12 qui répond. Peux-tu le tester ?</p><p><b>Réponse</b> : non. Il est hors périmètre. Tu le signales au client, qui décidera d'étendre ou non l'autorisation par écrit.</p>`]],
piege:[
"Croire que l'OSCP+ est un examen différent ou plus difficile : c'est le même examen.",
"Croire qu'une cible « publique » est autorisée : seul le propriétaire peut autoriser.",
"Oublier que l'éthique (confidentialité, nettoyage, alerte en cas de vraie compromission) fait partie du métier."]},

/* o2 Laboratoire légal */
{voc:[
["Machine virtuelle (VM)","Un ordinateur simulé à l'intérieur de ton ordinateur, grâce à un hyperviseur."],
["Hyperviseur","Le logiciel qui fait tourner les machines virtuelles : VirtualBox, VMware, Hyper-V."],
["Réseau hôte uniquement","Un réseau virtuel fermé : les machines se voient entre elles et voient ton ordinateur, mais pas Internet."],
["Instantané (snapshot)","Une photo de l'état d'une VM, pour y revenir en un clic."],
["Plateforme d'entraînement","Service en ligne qui fournit des machines vulnérables légales (OffSec Proving Grounds, TryHackMe, Hack The Box)."]],
ex:`<p>Moussa a un portable de 16 Go de RAM. Il installe VirtualBox, puis :</p>
<ol><li>une VM Kali Linux (4 Go de RAM) ;</li><li>une VM cible Linux volontairement vulnérable téléchargée depuis une source reconnue (2 Go) ;</li><li>un réseau « hôte uniquement » commun aux deux ;</li><li>un instantané « propre » de la cible.</li></ol>
<p>Après chaque exercice, il restaure l'instantané. Quand il sera prêt pour Active Directory, il ajoutera un Windows Server d'évaluation comme contrôleur de domaine et un poste Windows.</p>`,
steps:[
"Installer un hyperviseur et vérifier que la virtualisation est activée dans le BIOS.",
"Créer la VM Kali Linux depuis l'image officielle.",
"Créer un réseau isolé et y brancher Kali et les cibles.",
"Prendre un instantané de chaque cible avant de commencer.",
"Créer un modèle de notes : une page par machine, avec services, pistes, preuves, leçons."],
exo:[
["Choisir le bon réseau",`<p>Ta cible vulnérable est en mode « pont » (bridged) sur ton Wi-Fi domestique. Est-ce acceptable ?</p><p><b>Réponse</b> : non. Elle est visible de tous les appareils du réseau et peut être attaquée ou servir de rebond. Passe-la en réseau hôte uniquement ou interne.</p>`]],
piege:[
"Exposer une machine vulnérable à Internet ou au réseau familial.",
"Ne pas prendre d'instantané et devoir tout réinstaller après une erreur.",
"Ne pas prendre de notes : le rapport devient impossible à écrire."]},

/* o3 Méthodologie */
{voc:[
["Reconnaissance","Trouver ce qui existe : machines, ports, services."],
["Énumération","Interroger chaque service en détail pour en extraire des informations utiles."],
["Exploitation","Démontrer qu'une faille permet d'obtenir un accès."],
["Élévation de privilèges","Passer d'un compte limité à root ou administrateur."],
["Compromission supposée","Scénario où l'on part d'un compte déjà « volé » pour voir jusqu'où il mène."]],
ex:`<p>Une cible de laboratoire montre un site web et un partage de fichiers. Fatou suit la méthode :</p>
<ol><li><b>Reconnaissance</b> : deux services trouvés.</li><li><b>Énumération</b> : le partage contient un fichier de sauvegarde lisible ; le site affiche la version de son CMS.</li><li><b>Analyse</b> : la sauvegarde contient un mot de passe ; la version du CMS a une CVE connue.</li><li><b>Exploitation</b> : elle essaie d'abord la piste la plus simple, le mot de passe, sur la page d'administration : accès obtenu.</li><li><b>Élévation</b> : elle recommence l'énumération depuis l'intérieur et trouve une tâche planifiée mal protégée.</li><li><b>Rapport</b> : elle documente chaque étape avec captures.</li></ol>`,
steps:[
"Écrire en haut de tes notes la phase où tu te trouves.",
"Finir la reconnaissance de toutes les cibles avant d'en exploiter une.",
"Lister les pistes trouvées pendant l'énumération et les classer de la plus simple à la plus risquée.",
"Tester une piste à la fois et noter le résultat.",
"Après chaque nouvel accès, revenir à l'énumération."],
exo:[
["Remettre dans l'ordre",`<p>Exploitation, rapport, énumération, élévation, reconnaissance.</p><p><b>Réponse</b> : reconnaissance, énumération, exploitation, élévation, rapport.</p>`],
["Quel type de test ?",`<p>Le client te donne le code source et les configurations de son application. Quel type de test ?</p><p><b>Réponse</b> : boîte blanche.</p>`]],
piege:[
"Exploiter la première piste trouvée sans finir l'énumération.",
"S'acharner des heures sur une seule piste au lieu d'appliquer la règle des 30 à 45 minutes.",
"Confondre reconnaissance (ce qui existe) et énumération (ce que ça révèle)."]},

/* o4 Reconnaissance et énumération */
{voc:[
["Port","Un numéro (de 0 à 65535) qui identifie un service sur une machine, comme un numéro de porte."],
["Service","Le logiciel qui écoute sur un port : serveur web, partage de fichiers, base de données."],
["Bannière","Le message qu'un service affiche à la connexion, qui révèle souvent son nom et sa version."],
["OSINT","Le renseignement en sources ouvertes : informations publiques, sans toucher la cible."],
["TCP / UDP","Les deux grands protocoles de transport. Le TCP établit une connexion ; l'UDP envoie sans connexion, ce qui le rend plus lent à analyser."]],
ex:`<p>Une cible de laboratoire répond sur trois ports TCP : un site web, un partage de fichiers et un accès à distance. Une analyse complète révèle aussi un quatrième port inhabituel, qui héberge une page d'administration.</p>
<ul><li>Le site web indique une version de CMS : à vérifier dans les CVE.</li><li>Le partage accepte la connexion anonyme : un dossier « scripts » est lisible.</li><li>La page d'administration du port inhabituel est la piste la plus intéressante : elle n'était pas visible avec une analyse rapide.</li></ul>`,
steps:[
"Lancer une découverte rapide des ports courants pour avoir des premières pistes.",
"Lancer en parallèle une découverte de tous les ports TCP, puis des principaux ports UDP.",
"Pour chaque port : identifier le service et sa version, et le noter.",
"Pour chaque service : poser les questions de la famille (accès anonyme ? fichiers lisibles ? pages cachées ? comptes visibles ?).",
"Comparer chaque version aux bases de vulnérabilités, puis classer les pistes."],
exo:[
["Analyse rapide ou complète ?",`<p>Ton analyse rapide montre 2 ports. L'analyse complète en montre 4. Lesquels étudier ?</p><p><b>Réponse</b> : les 4. Les ports trouvés seulement par l'analyse complète sont souvent ceux que l'administrateur pensait « cachés ».</p>`],
["Passif ou actif ?",`<p>Consulter le registre public des noms de domaine de l'entreprise est-il passif ou actif ?</p><p><b>Réponse</b> : passif, on ne touche pas la cible.</p>`]],
piege:[
"S'arrêter aux ports courants.",
"Oublier l'UDP.",
"Croire qu'une version ancienne est forcément vulnérable sans vérifier."]},

/* o5 Applications web */
{voc:[
["Proxy d'interception","Outil placé entre ton navigateur et le site, qui montre et permet de modifier chaque requête (par exemple Burp Suite Community)."],
["Paramètre","Une donnée envoyée au site : champ de formulaire, valeur dans l'URL, cookie."],
["Injection","La saisie de l'utilisateur est interprétée comme du code (SQL, commande système)."],
["XSS","Script intersite : la page renvoie la saisie sans la neutraliser, et le navigateur d'un autre utilisateur l'exécute."],
["CMS","Logiciel de gestion de contenu (WordPress, Joomla, Drupal) sur lequel reposent beaucoup de sites."]],
ex:`<p>L'intranet fictif d'<b>Assur-Sahel</b> permet de rechercher un contrat par numéro. Le testeur observe la requête dans son proxy et remarque qu'un caractère spécial dans le numéro provoque une erreur de base de données. Il conclut à une probable injection SQL, la démontre de façon minimale dans le laboratoire et recommande :</p>
<ul><li>des requêtes paramétrées dans le code ;</li><li>un compte de base de données limité à la lecture des contrats ;</li><li>des messages d'erreur génériques pour l'utilisateur.</li></ul>`,
steps:[
"Configurer le navigateur pour passer par le proxy d'interception.",
"Parcourir tout le site comme un utilisateur normal et laisser le proxy enregistrer.",
"Lister chaque paramètre et ce qu'il semble faire (choisir un fichier, chercher dans une base, afficher un texte).",
"Pour chaque paramètre, se demander quelle famille de faille serait possible.",
"Rechercher les versions du CMS et de ses extensions.",
"Pour chaque faille trouvée, rédiger la cause et la correction."],
exo:[
["Associer faille et correction",`<p>1. Injection SQL ; 2. XSS ; 3. Téléversement dangereux. A. Encodage des sorties ; B. Requêtes paramétrées ; C. Contrôle du type et stockage hors racine web.</p><p><b>Réponse</b> : 1-B, 2-A, 3-C.</p>`]],
piege:[
"Se reposer sur un outil automatique : sqlmap est interdit à l'examen.",
"Oublier les extensions du CMS.",
"Ne tester que les champs visibles et oublier les cookies et paramètres cachés."]},

/* o6 Vulnérabilités, exploits, mots de passe */
{voc:[
["CVE","Identifiant unique d'une vulnérabilité publique."],
["CVSS","Note de gravité d'une vulnérabilité, de 0 à 10."],
["PoC (preuve de concept)","Code qui démontre qu'une faille est exploitable."],
["Condensat (hash)","Empreinte d'un mot de passe calculée par un algorithme ; on ne stocke pas le mot de passe lui-même."],
["Pulvérisation","Essayer un même mot de passe courant sur de nombreux comptes."]],
ex:`<p>Dans un laboratoire, Ibrahima trouve un serveur de fichiers dont la version a une CVE notée 9,8. Il lit le PoC public : il contient une adresse IP à remplacer et un chemin propre à une autre version. Il l'adapte, le teste sur un instantané, obtient un accès limité. Sur la machine, il trouve un fichier de configuration avec un mot de passe ; il l'essaie sur le compte d'accès à distance d'une autre machine du laboratoire : il fonctionne. Conclusion pour le rapport : correctif manquant <b>et</b> réutilisation de mot de passe.</p>`,
steps:[
"Confirmer la version exacte de la cible.",
"Chercher la CVE et lire l'avis de l'éditeur.",
"Lire entièrement le PoC et comprendre chaque partie.",
"L'adapter et le tester d'abord dans ton laboratoire, sur un instantané.",
"Noter la source, les modifications et le résultat.",
"Réessayer chaque mot de passe trouvé sur les autres comptes et machines du périmètre."],
exo:[
["En ligne ou hors ligne ?",`<p>Tu as récupéré un fichier contenant des condensats de mots de passe et tu essaies de les retrouver sur ta machine. Le verrouillage de compte te gêne-t-il ?</p><p><b>Réponse</b> : non, c'est du cassage hors ligne. Seuls la qualité du hachage et la longueur des mots de passe le ralentissent.</p>`]],
piege:[
"Lancer un PoC sans le lire.",
"Utiliser Metasploit sur plusieurs machines à l'examen.",
"Oublier de réessayer un mot de passe trouvé ailleurs."]},

/* o7 Élévation de privilèges */
{voc:[
["root / SYSTEM","Le compte le plus puissant sous Linux (root) et sous Windows (SYSTEM)."],
["sudo","Mécanisme Linux qui permet à un utilisateur de lancer certaines commandes avec les droits de root."],
["SUID","Droit spécial Linux : le programme s'exécute avec les droits de son propriétaire."],
["Service Windows","Programme lancé en arrière-plan, souvent avec les droits SYSTEM."],
["Shell interactif","Une session en ligne de commande où l'on tape et reçoit les réponses en direct (par opposition à un shell web)."]],
ex:`<p>Sur une machine Linux de laboratoire, Aminata a un accès utilisateur. Elle suit la démarche :</p>
<ol><li><b>Qui suis-je ?</b> Un utilisateur sans groupe particulier.</li><li><b>Qu'est-ce qui tourne ?</b> Une tâche planifiée de root exécute chaque minute un script de sauvegarde.</li><li><b>Que puis-je modifier ?</b> Ce script est modifiable par tout le monde.</li></ol>
<p>Elle démontre l'élévation dans son laboratoire, lit proof.txt depuis un shell interactif et fait une capture avec l'adresse IP. Recommandation : le script doit appartenir à root et n'être modifiable que par lui.</p>`,
steps:[
"Identifier l'utilisateur, ses groupes et ses privilèges.",
"Identifier le système, sa version et ses correctifs.",
"Lister services, processus, tâches planifiées et logiciels installés.",
"Chercher ce qui est modifiable et les secrets stockés.",
"Lancer éventuellement un script d'énumération automatisée, puis lire son résultat avec attention.",
"Tester d'abord les erreurs de configuration, en dernier les exploits de noyau."],
exo:[
["Quelle piste d'abord ?",`<p>Tu as deux pistes : un exploit de noyau qui peut planter la machine, et un fichier de sauvegarde lisible qui semble contenir un mot de passe. Laquelle tester en premier ?</p><p><b>Réponse</b> : le fichier de sauvegarde. Il est sans risque et souvent suffisant.</p>`]],
piege:[
"Faire la capture de proof.txt depuis un shell web : zéro point.",
"Oublier l'adresse IP sur la capture.",
"Se jeter sur les exploits de noyau avant d'avoir vérifié la configuration."]},

/* o8 Mouvement latéral */
{voc:[
["Mouvement latéral","Passer d'une machine compromise à une autre."],
["Pivot","Se servir d'une machine compromise comme relais vers un réseau interne."],
["Tunnel","Faire passer son trafic dans une connexion autorisée pour franchir un filtrage."],
["Segmentation","Découper le réseau en zones séparées par des contrôles."],
["Sous-réseau","Une partie du réseau, identifiée par une plage d'adresses."]],
ex:`<p>Dans un laboratoire de défi, la machine web compromise possède deux cartes réseau : l'une vers l'extérieur, l'autre vers un sous-réseau interne invisible depuis Kali. Kofi y trouve un fichier de configuration avec les identifiants d'une base de données interne. Il met en place un relais via la machine web, découvre le serveur de base de données, et s'y connecte avec les identifiants trouvés. Son schéma réseau, mis à jour au fil de l'eau, entre directement dans le rapport.</p>`,
steps:[
"Sur chaque machine compromise, lister ses interfaces et ses routes réseau.",
"Récupérer et noter les identifiants trouvés, avec leur provenance.",
"Mettre en place un relais vers le nouveau sous-réseau.",
"Reprendre la reconnaissance et l'énumération sur les nouvelles cibles.",
"Mettre à jour le schéma réseau et la chaîne d'accès."],
exo:[
["Quel contrôle aurait arrêté Kofi ?",`<p><b>Réponse</b> : une segmentation qui empêche le serveur web de joindre la base de données directement (ou seulement sur le port nécessaire), et des identifiants qui ne sont pas stockés en clair dans un fichier lisible.</p>`]],
piege:[
"Utiliser Metasploit pour pivoter à l'examen : interdit.",
"Ne pas noter quel identifiant a ouvert quelle machine.",
"Oublier de refaire l'énumération complète depuis la machine relais."]},

/* o9 Active Directory */
{voc:[
["Domaine","Ensemble d'utilisateurs, de groupes et de machines gérés par un même annuaire."],
["Contrôleur de domaine (DC)","Serveur qui contient l'annuaire et authentifie les utilisateurs."],
["Kerberos","Protocole d'authentification par tickets utilisé dans Active Directory."],
["SPN","Nom qui associe un service à un compte. Les comptes concernés peuvent être ciblés par le cassage hors ligne si leur mot de passe est faible."],
["LAPS","Solution Microsoft qui donne un mot de passe d'administrateur local unique à chaque machine."]],
ex:`<p>Dans le domaine de laboratoire <b>lagune.local</b>, Mariama part d'un compte standard. En énumérant l'annuaire, elle voit qu'un compte de service a un SPN et un mot de passe inchangé depuis 2019. Elle démontre dans son laboratoire que ce mot de passe est faible. Ce compte est administrateur local d'un serveur ; sur ce serveur, un administrateur du domaine a laissé une session ouverte. Elle atteint ainsi le contrôleur de domaine.</p>
<p>Ses recommandations : mot de passe long et aléatoire ou gMSA pour le compte de service, droits minimaux, modèle d'administration par niveaux, protection de LSASS.</p>`,
steps:[
"Avec le compte fourni, énumérer utilisateurs, groupes, machines et descriptions.",
"Repérer les comptes à privilèges et les comptes de service.",
"Cartographier qui est administrateur de quoi, y compris par groupes imbriqués.",
"Tester les faiblesses classiques une par une, dans le laboratoire.",
"À chaque nouvel accès, recommencer l'énumération.",
"Documenter la chaîne complète jusqu'au contrôleur de domaine."],
exo:[
["Lire un résultat d'audit",`<p>Un audit relève 37 membres dans « Admins du domaine » pour une entreprise de 400 salariés. Quel risque pour un test d'intrusion ?</p><p><b>Réponse</b> : plus il y a d'administrateurs, plus il y a de postes où leurs identifiants peuvent être volés. Le chemin vers le domaine est raccourci. Recommandation : réduire au strict nécessaire et séparer les comptes d'administration.</p>`]],
piege:[
"Négliger l'AD alors qu'il vaut 40 points.",
"Penser qu'un utilisateur standard ne peut rien lire dans l'annuaire.",
"Oublier de documenter chaque étape intermédiaire : les points AD sont partiels."]},

/* o10 Rapport et stratégie */
{voc:[
["Synthèse pour la direction","Une page sans jargon : niveau de risque, constats majeurs, priorités."],
["Reproductible","Quelqu'un d'autre peut refaire exactement les mêmes étapes et obtenir le même résultat."],
["Contre-test","Nouveau test après correction, pour vérifier que la faille est vraiment fermée."],
["Score mis à l'échelle","Méthode de notation utilisée à partir du 1er décembre 2026 : le score brut est converti selon le jeu de machines reçu."]],
ex:`<p>Constat type, tel qu'il devrait figurer dans un rapport :</p>
<ul><li><b>Titre</b> : mot de passe réutilisé entre une application et un compte d'accès à distance.</li><li><b>Gravité</b> : élevée.</li><li><b>Machines</b> : deux serveurs du laboratoire.</li><li><b>Preuves</b> : capture du fichier de configuration (mot de passe masqué), capture de la connexion réussie.</li><li><b>Étapes</b> : numérotées, reproductibles.</li><li><b>Impact</b> : accès à des données internes.</li><li><b>Recommandation</b> : mots de passe uniques, coffre-fort de secrets, revue des fichiers de configuration.</li></ul>`,
steps:[
"Préparer le modèle de rapport avant l'examen.",
"Prendre les captures au moment même (contenu de la preuve et adresse IP).",
"Soumettre chaque preuve dans le panneau de contrôle avant la fin.",
"Rédiger la synthèse, puis un constat par faille, puis les annexes.",
"Relire : un correcteur doit pouvoir refaire chaque étape.",
"Déposer l'archive au bon nom dans les 24 heures."],
exo:[
["Que manque-t-il ?",`<p>Une capture montre le contenu de proof.txt mais pas l'adresse IP. Que risques-tu ?</p><p><b>Réponse</b> : de perdre les points de cette machine. OffSec ne redemande pas une capture manquante.</p>`]],
piege:[
"Garder le rapport pour la fin sans aucune capture prise pendant l'examen.",
"Demander des pistes à une IA conversationnelle pendant l'examen : interdit.",
"Viser 70 points bruts pile pour un examen passé après le 1er décembre 2026."]}
]);
