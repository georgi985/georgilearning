/* AWS Certified Cloud Practitioner (CLF-C02) : cours complet FR + EN, parcours débutant FR + EN.
   Contenu original rédigé pour la révision ; il ne reproduit pas les supports AWS. Entreprises fictives. Les noms de services AWS sont gardés en anglais, comme à l'examen. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Domaine 1 · Concepts du cloud", title:"Le cloud et ses avantages, expliqués simplement", html:`
<p class="lead">Le cloud, c'est louer à la demande de la puissance informatique (serveurs, stockage, bases de données, logiciels) au lieu de l'acheter et de la gérer soi-même. AWS est le plus grand fournisseur de ce type de services.</p>
<h2>Les six avantages du cloud selon AWS</h2>
${T(["Avantage","En clair","Exemple"],[
["Transformer les dépenses d'investissement en dépenses variables","On ne paie que ce qu'on consomme, sans acheter de serveurs à l'avance.","Une boutique en ligne paie plus en décembre, moins en février."],
["Profiter d'économies d'échelle","AWS achète en très grand volume et répercute une partie des gains.","Les prix baissent régulièrement."],
["Ne plus deviner la capacité","On augmente ou réduit à la demande.","Pas de serveur acheté « au cas où »."],
["Gagner en rapidité et en agilité","Une ressource est disponible en minutes.","Tester une idée en une journée."],
["Ne plus payer l'exploitation des centres de données","Plus de climatisation, d'électricité, de câblage à gérer.","L'équipe se concentre sur les clients."],
["Être mondial en quelques minutes","Déployer près des utilisateurs dans plusieurs régions du monde.","Ouvrir le service aux clients européens."]])}
<h2>Les modèles de service</h2>
${T(["Modèle","Ce que gère le client","Exemple AWS"],[
["IaaS","Système d'exploitation, applications, données.","Amazon EC2 (serveurs virtuels)."],
["PaaS","Applications et données.","AWS Elastic Beanstalk."],
["SaaS","Seulement l'usage et ses données.","Une messagerie en ligne."]])}
<h2>Les modèles de déploiement</h2>
<ul><li><b>Cloud</b> (tout dans le cloud public).</li><li><b>Sur site</b> (centre de données privé).</li><li><b>Hybride</b> (une partie sur site, une partie dans le cloud, reliées).</li></ul>
<h2>Le cadre Well-Architected : six piliers</h2>
${T(["Pilier","Question clé"],[
["Excellence opérationnelle","Exploitons-nous et améliorons-nous le système efficacement ?"],
["Sécurité","Protégeons-nous les données et les systèmes ?"],
["Fiabilité","Le système se rétablit-il après une panne ?"],
["Efficacité des performances","Utilisons-nous les bonnes ressources de façon efficace ?"],
["Optimisation des coûts","Évitons-nous les dépenses inutiles ?"],
["Durabilité","Réduisons-nous l'impact environnemental ?"]])}
<h2>Migrer vers le cloud</h2>
<p>Le <b>cadre d'adoption du cloud</b> d'AWS (Cloud Adoption Framework) organise la migration selon six perspectives : métier, personnes, gouvernance, plateforme, sécurité, opérations. Les stratégies de migration courantes : réhéberger (« lift and shift »), replateformer, refactoriser, racheter (passer à un SaaS), conserver, retirer.</p>
<div class="box"><h4>Exemple : Teranga Shop (fictive)</h4><p>Cette boutique en ligne de Dakar achetait des serveurs pour les pics de la Tabaski. Une fois passés, ils restaient inutilisés. En passant sur AWS, elle augmente sa capacité quelques jours par an et ne paie que ces jours-là.</p></div>
`},
{ id:"m2", day:"Domaine 2 · Sécurité et conformité", title:"La responsabilité partagée, la sécurité et la conformité", html:`
<p class="lead">Dans le cloud, la sécurité est partagée : AWS protège l'infrastructure, le client protège ce qu'il y met. C'est la notion la plus testée de l'examen.</p>
<h2>Le modèle de responsabilité partagée</h2>
${T(["AWS : sécurité DU cloud","Client : sécurité DANS le cloud"],[
["Centres de données physiques, matériel, réseau mondial","Données et leur classification"],
["Logiciel de virtualisation","Gestion des identités et des accès (IAM)"],
["Services gérés : correctifs de l'infrastructure sous-jacente","Système d'exploitation des instances EC2, correctifs, pare-feu (groupes de sécurité)"],
["Régions, zones de disponibilité","Chiffrement des données et configuration des services"]])}
<div class="box key"><h4>Astuce d'examen</h4><p>Plus le service est géré (par exemple Lambda, S3, DynamoDB), plus AWS en prend en charge. Sur EC2, le client gère le système d'exploitation ; sur RDS, AWS applique les correctifs de la base, mais le client gère toujours ses données et ses accès.</p></div>
<h2>Services de sécurité à connaître</h2>
${T(["Service","Rôle"],[
["AWS Shield","Protection contre les attaques par déni de service (Standard gratuit, Advanced payant)."],
["AWS WAF","Pare-feu applicatif web : filtre les requêtes malveillantes."],
["Amazon GuardDuty","Détection des menaces par analyse des journaux et du trafic."],
["Amazon Inspector","Recherche automatisée de vulnérabilités sur EC2, conteneurs, Lambda."],
["AWS Security Hub","Vue centralisée des alertes et de la conformité aux bonnes pratiques."],
["Amazon Macie","Découverte des données sensibles dans S3."],
["AWS KMS","Création et gestion des clés de chiffrement."],
["AWS Secrets Manager","Stockage et rotation des secrets (mots de passe de bases)."]])}
<h2>Conformité</h2>
<p><b>AWS Artifact</b> donne accès aux rapports de conformité d'AWS (ISO/IEC 27001, SOC, PCI DSS) et à certains accords. Ces rapports prouvent la sécurité <b>du</b> cloud ; le client reste responsable de la conformité de ce qu'il déploie. <b>AWS Config</b> suit la configuration des ressources et alerte en cas d'écart à une règle. <b>AWS CloudTrail</b> enregistre qui a fait quoi via l'API (journal d'audit).</p>
`},
{ id:"m3", day:"Domaine 2 · Sécurité et conformité", title:"Gérer les identités et les accès (IAM)", html:`
<p class="lead">Qui peut faire quoi sur le compte AWS ? IAM répond à cette question. Une erreur de droits est l'une des premières causes d'incident dans le cloud.</p>
<h2>Le compte racine</h2>
<p>C'est l'identité créée avec le compte, qui a tous les droits. Bonnes pratiques : activer la <b>MFA</b>, ne <b>pas</b> l'utiliser au quotidien, ne pas créer de clés d'accès pour lui, le réserver à quelques tâches (changer le plan de support, fermer le compte).</p>
<h2>Les éléments d'IAM</h2>
${T(["Élément","Définition","Exemple"],[
["Utilisateur","Identité d'une personne ou d'une application.","Awa, administratrice."],
["Groupe","Ensemble d'utilisateurs qui partagent des droits.","Groupe « Comptabilité »."],
["Rôle","Identité temporaire que l'on « endosse », sans mot de passe permanent.","Une instance EC2 qui lit un compartiment S3."],
["Politique","Document JSON qui autorise ou refuse des actions.","Lecture seule sur S3."]])}
<div class="box key"><h4>Principes à retenir</h4><ul><li><b>Moindre privilège</b> : ne donner que les droits nécessaires.</li><li>Préférer les <b>rôles</b> aux clés d'accès stockées dans le code.</li><li>Attribuer les droits à des <b>groupes</b>, pas utilisateur par utilisateur.</li><li>Un refus explicite l'emporte toujours sur une autorisation.</li></ul></div>
<h2>Gérer plusieurs comptes</h2>
<p><b>AWS Organizations</b> regroupe plusieurs comptes, permet la <b>facturation consolidée</b> et applique des politiques de contrôle de service qui limitent ce que les comptes peuvent faire. <b>AWS IAM Identity Center</b> offre une connexion unique aux comptes et applications.</p>
<h2>Exemple</h2>
<p>Chez Teranga Shop, un développeur a laissé une clé d'accès dans un dépôt de code public. Mesures : supprimer la clé, consulter CloudTrail pour voir ce qu'elle a permis, remplacer les clés par des rôles, activer GuardDuty.</p>
`},
{ id:"m4", day:"Domaine 3 · Technologie et services", title:"Infrastructure mondiale, calcul et réseau", html:`
<p class="lead">Où tournent les services AWS, et avec quoi fait-on tourner une application ? Ce module couvre l'infrastructure mondiale, le calcul et le réseau.</p>
<h2>L'infrastructure mondiale</h2>
${T(["Élément","Définition","Pourquoi c'est utile"],[
["Région","Zone géographique avec plusieurs centres de données (par exemple Europe-Paris, Afrique-Le Cap).","Proximité des utilisateurs, exigences légales sur la localisation des données."],
["Zone de disponibilité","Un ou plusieurs centres de données isolés dans une région.","Déployer sur au moins 2 zones pour résister à une panne."],
["Emplacement périphérique (edge)","Point de présence proche des utilisateurs.","Mise en cache par CloudFront, réponses plus rapides."]])}
<p>Choisir une région : conformité et localisation des données, proximité des clients, services disponibles, prix.</p>
<h2>Le calcul</h2>
${T(["Service","Usage"],[
["Amazon EC2","Serveurs virtuels ; le client gère le système d'exploitation."],
["AWS Lambda","Exécuter du code sans gérer de serveur, facturé à l'exécution (sans serveur)."],
["Amazon ECS / EKS","Exécuter des conteneurs (EKS = Kubernetes)."],
["AWS Fargate","Conteneurs sans gérer les serveurs sous-jacents."],
["Elastic Beanstalk","Déployer une application web sans gérer l'infrastructure (PaaS)."],
["Amazon EC2 Auto Scaling","Ajouter ou retirer des instances selon la charge."],
["Elastic Load Balancing","Répartir le trafic entre plusieurs instances."]])}
<h2>Le réseau</h2>
${T(["Service","Usage"],[
["Amazon VPC","Réseau privé virtuel, avec sous-réseaux publics et privés."],
["Groupes de sécurité","Pare-feu au niveau de l'instance (avec état)."],
["Listes ACL réseau","Pare-feu au niveau du sous-réseau (sans état)."],
["Amazon Route 53","Service DNS et routage du trafic."],
["Amazon CloudFront","Réseau de diffusion de contenu (CDN)."],
["AWS Direct Connect","Liaison privée dédiée entre le site du client et AWS."],
["AWS Site-to-Site VPN","Tunnel chiffré sur Internet vers AWS."]])}
`},
{ id:"m5", day:"Domaine 3 · Technologie et services", title:"Stockage, bases de données, supervision et IA", html:`
<p class="lead">Ce module présente les services pour stocker des fichiers et des données, superviser l'environnement et utiliser l'IA.</p>
<h2>Le stockage</h2>
${T(["Service","Type","Usage"],[
["Amazon S3","Stockage objet, quasi illimité, très durable.","Fichiers, sauvegardes, sites statiques."],
["Classes S3 (Standard, Standard-IA, Intelligent-Tiering, Glacier)","Coût selon la fréquence d'accès.","Archives peu consultées dans Glacier, moins chères."],
["Amazon EBS","Disque en mode bloc attaché à une instance EC2.","Disque système d'un serveur."],
["Amazon EFS","Système de fichiers partagé entre plusieurs instances.","Dossier commun à plusieurs serveurs."],
["AWS Storage Gateway","Relie le stockage sur site à AWS.","Sauvegarde hybride."],
["AWS Backup","Sauvegardes centralisées de plusieurs services.","Politique de sauvegarde unique."]])}
<h2>Les bases de données</h2>
${T(["Service","Type","Usage"],[
["Amazon RDS","Base relationnelle gérée (MySQL, PostgreSQL, etc.).","Application de gestion classique."],
["Amazon Aurora","Base relationnelle haute performance d'AWS.","Application exigeante."],
["Amazon DynamoDB","Base NoSQL clé-valeur, sans serveur.","Panier d'une boutique, très grand volume."],
["Amazon Redshift","Entrepôt de données pour l'analyse.","Rapports de ventes sur plusieurs années."],
["AWS DMS","Migration de bases vers AWS.","Passer une base sur site vers RDS."]])}
<h2>Supervision et gestion</h2>
${T(["Service","Rôle"],[
["Amazon CloudWatch","Mesures, journaux, alarmes sur les ressources."],
["AWS CloudTrail","Journal des appels d'API : qui a fait quoi, quand."],
["AWS Config","Historique et conformité des configurations."],
["AWS Trusted Advisor","Recommandations : coûts, sécurité, performances, limites."],
["AWS CloudFormation","Infrastructure décrite en code (modèles)."]])}
<h2>Intelligence artificielle et données</h2>
${T(["Service","Usage"],[
["Amazon SageMaker AI","Construire, entraîner et déployer des modèles."],
["Amazon Bedrock","Utiliser des modèles d'IA générative de plusieurs fournisseurs via une API."],
["Amazon Rekognition, Comprehend, Polly, Transcribe, Translate","Services d'IA prêts à l'emploi : image, texte, voix, traduction."],
["Amazon Athena, AWS Glue, Amazon QuickSight","Interroger, préparer et visualiser des données."]])}
<p>Autres services utiles : <b>Amazon SQS</b> (files de messages), <b>Amazon SNS</b> (notifications), <b>Amazon EventBridge</b> (événements).</p>
`},
{ id:"m6", day:"Domaine 4 · Facturation, tarification et support", title:"Facturation, tarifs et support", html:`
<p class="lead">Comprendre comment AWS facture, comment réduire la facture et quel niveau de support choisir.</p>
<h2>Les modèles de tarification d'EC2</h2>
${T(["Option","Principe","Quand l'utiliser"],[
["À la demande","Paiement à la seconde ou à l'heure, sans engagement.","Charges imprévisibles, tests."],
["Instances réservées","Engagement sur 1 ou 3 ans pour un type d'instance, forte remise.","Charge stable et prévisible."],
["Savings Plans","Engagement sur un montant de dépense horaire pendant 1 ou 3 ans, plus souple.","Charge stable mais qui peut changer de type d'instance."],
["Instances Spot","Capacité inutilisée d'AWS à très bas prix, interrompable.","Traitements tolérants aux interruptions (calculs par lots)."],
["Hôtes dédiés","Serveur physique réservé au client.","Contraintes de licence ou de conformité."]])}
<h2>Outils de coûts</h2>
${T(["Outil","Rôle"],[
["AWS Pricing Calculator","Estimer le coût avant de déployer."],
["AWS Cost Explorer","Analyser et visualiser les dépenses passées, prévoir."],
["AWS Budgets","Fixer un budget et recevoir une alerte en cas de dépassement."],
["AWS Cost and Usage Report","Données de facturation les plus détaillées."],
["Balises de répartition des coûts","Attribuer les coûts à un projet ou un service."],
["Facturation consolidée (Organizations)","Une seule facture pour plusieurs comptes, remises de volume cumulées."]])}
<p>Le <b>niveau gratuit</b> permet de tester certains services gratuitement dans des limites fixées.</p>
<h2>Les plans de support</h2>
${T(["Plan","Pour qui","Points clés"],[
["Basic","Tout client (gratuit)","Documentation, forums, contrôles essentiels de Trusted Advisor."],
["Developer","Tests et développement","Accès e-mail aux ingénieurs en heures ouvrées."],
["Business","Production","Support 24 h/24, tous les contrôles Trusted Advisor."],
["Enterprise On-Ramp","Charges critiques","Pool de gestionnaires techniques de compte (TAM)."],
["Enterprise","Charges les plus critiques","TAM dédié, temps de réponse les plus courts."]])}
<p>Autres ressources : <b>AWS Marketplace</b> (logiciels tiers), <b>AWS Partner Network</b>, <b>AWS re:Post</b> (questions-réponses), AWS Professional Services.</p>
<div class="box"><h4>Exemple</h4><p>Teranga Shop a un serveur de base actif toute l'année (Savings Plan sur 1 an), des pics pendant les fêtes (à la demande avec Auto Scaling) et des calculs de statistiques la nuit (Spot). Un budget AWS alerte la gérante à 80 % du montant prévu.</p></div>
`}
];

const exam = `
<p class="lead">Résumé des informations publiées par AWS pour l'examen CLF-C02. Vérifiez toujours la version à jour sur aws.amazon.com/certification avant de vous inscrire.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">65</span><span class="t">questions</span><span class="d">Dont 50 notées et 15 non notées, non signalées</span></div>
<div class="card"><span class="stat">90</span><span class="t">minutes</span><span class="d">Choix unique ou réponses multiples</span></div>
<div class="card"><span class="stat">700</span><span class="t">sur 1 000</span><span class="d">Score échelonné minimal</span></div>
</div>
<p>C'est la certification d'entrée d'AWS : aucun prérequis. Elle convient aux profils non techniques (audit, finance, commerce) qui travaillent avec le cloud. Valable 3 ans.</p>
<h2>Les 4 domaines</h2>
${T(["Domaine","Poids","Modules du site"],[
["1. Concepts du cloud","24 %","1"],
["2. Sécurité et conformité","30 %","2, 3"],
["3. Technologie et services du cloud","34 %","4, 5"],
["4. Facturation, tarification et support","12 %","6"]])}
<h2>Méthode</h2>
<ol><li>Lisez si la question attend une ou plusieurs réponses.</li><li>Pour la responsabilité partagée : « du cloud » = AWS, « dans le cloud » = client.</li><li>Associez chaque besoin à un service (alerte de coût = Budgets, journal d'audit = CloudTrail, menaces = GuardDuty).</li><li>Pas de pénalité pour une mauvaise réponse : répondez à tout.</li></ol>
<div class="box tip"><h4>Pour un auditeur</h4><p>Cette certification aide à auditer un environnement AWS : savoir où chercher les preuves (CloudTrail, Config, IAM, Artifact) et qui est responsable de quoi.</p></div>
<h2>Plan de révision sur 3 semaines</h2>
${T(["Semaine","Travail"],[["1","Modules 1 à 3"],["2","Modules 4 à 6"],["3","Examens blancs, fiches de services"]])}
`;

CERTS.push({
  id:"aws-ccp", title:"AWS Certified Cloud Practitioner (CLF-C02)", org:"AWS",
  intro:"La certification d'entrée d'AWS : concepts du cloud, responsabilité partagée, sécurité, principaux services, facturation et support. Idéale pour auditer ou piloter un environnement AWS.",
  examMinutes:90, examQuestions:65, passMark:70,
  modules, exam, questions:[]
});

const modulesEn = [
{ day:"Domain 1 · Cloud concepts", title:"The cloud and its benefits, explained simply", html:`
<p class="lead">The cloud means renting computing power on demand (servers, storage, databases, software) instead of buying and running it yourself. AWS is the largest provider of such services.</p>
<h2>AWS's six advantages of cloud computing</h2>
${T(["Advantage","In plain words","Example"],[
["Trade fixed expense for variable expense","Pay only for what you use, without buying servers upfront.","An online shop pays more in December, less in February."],
["Benefit from massive economies of scale","AWS buys at huge volume and passes on part of the savings.","Prices drop regularly."],
["Stop guessing capacity","Scale up or down on demand.","No server bought \"just in case\"."],
["Increase speed and agility","A resource is available in minutes.","Test an idea in a day."],
["Stop spending money running data centres","No cooling, power or cabling to manage.","The team focuses on customers."],
["Go global in minutes","Deploy close to users in several world regions.","Open the service to European customers."]])}
<h2>Service models</h2>
${T(["Model","What the customer manages","AWS example"],[
["IaaS","Operating system, applications, data.","Amazon EC2 (virtual servers)."],
["PaaS","Applications and data.","AWS Elastic Beanstalk."],
["SaaS","Only usage and its data.","An online email service."]])}
<h2>Deployment models</h2>
<ul><li><b>Cloud</b> (all in the public cloud).</li><li><b>On-premises</b> (private data centre).</li><li><b>Hybrid</b> (part on-premises, part in the cloud, connected).</li></ul>
<h2>The Well-Architected Framework: six pillars</h2>
${T(["Pillar","Key question"],[
["Operational excellence","Do we run and improve the system effectively?"],
["Security","Do we protect data and systems?"],
["Reliability","Does the system recover from failure?"],
["Performance efficiency","Do we use the right resources efficiently?"],
["Cost optimization","Do we avoid unnecessary spending?"],
["Sustainability","Do we reduce environmental impact?"]])}
<h2>Migrating to the cloud</h2>
<p>The AWS <b>Cloud Adoption Framework</b> organizes migration around six perspectives: business, people, governance, platform, security, operations. Common migration strategies: rehost (\"lift and shift\"), replatform, refactor, repurchase (move to SaaS), retain, retire.</p>
<div class="box"><h4>Example: Teranga Shop (fictitious)</h4><p>This Dakar online shop used to buy servers for Tabaski peaks. Afterwards they sat idle. On AWS, it scales up a few days a year and pays only for those days.</p></div>
`},
{ day:"Domain 2 · Security and compliance", title:"Shared responsibility, security and compliance", html:`
<p class="lead">In the cloud, security is shared: AWS protects the infrastructure, the customer protects what they put on it. This is the most tested notion of the exam.</p>
<h2>The shared responsibility model</h2>
${T(["AWS: security OF the cloud","Customer: security IN the cloud"],[
["Physical data centres, hardware, global network","Data and its classification"],
["Virtualization software","Identity and access management (IAM)"],
["Managed services: patching of underlying infrastructure","EC2 instance operating system, patches, firewall (security groups)"],
["Regions, Availability Zones","Data encryption and service configuration"]])}
<div class="box key"><h4>Exam tip</h4><p>The more managed the service (for example Lambda, S3, DynamoDB), the more AWS takes on. On EC2, the customer manages the operating system; on RDS, AWS patches the database, but the customer still manages its data and access.</p></div>
<h2>Security services to know</h2>
${T(["Service","Role"],[
["AWS Shield","Protection against denial-of-service attacks (Standard free, Advanced paid)."],
["AWS WAF","Web application firewall: filters malicious requests."],
["Amazon GuardDuty","Threat detection by analysing logs and traffic."],
["Amazon Inspector","Automated vulnerability scanning on EC2, containers, Lambda."],
["AWS Security Hub","Central view of alerts and compliance with best practices."],
["Amazon Macie","Discovery of sensitive data in S3."],
["AWS KMS","Creation and management of encryption keys."],
["AWS Secrets Manager","Storage and rotation of secrets (database passwords)."]])}
<h2>Compliance</h2>
<p><b>AWS Artifact</b> gives access to AWS compliance reports (ISO/IEC 27001, SOC, PCI DSS) and certain agreements. These reports prove security <b>of</b> the cloud; the customer remains responsible for the compliance of what they deploy. <b>AWS Config</b> tracks resource configuration and alerts on rule deviations. <b>AWS CloudTrail</b> records who did what through the API (audit trail).</p>
`},
{ day:"Domain 2 · Security and compliance", title:"Managing identities and access (IAM)", html:`
<p class="lead">Who can do what on the AWS account? IAM answers that question. A permissions error is one of the leading causes of cloud incidents.</p>
<h2>The root user</h2>
<p>It is the identity created with the account, with all rights. Best practices: enable <b>MFA</b>, do <b>not</b> use it day to day, create no access keys for it, reserve it for a few tasks (changing the support plan, closing the account).</p>
<h2>IAM elements</h2>
${T(["Element","Definition","Example"],[
["User","Identity of a person or application.","Awa, administrator."],
["Group","Set of users sharing permissions.","\"Accounting\" group."],
["Role","Temporary identity that is \"assumed\", with no permanent password.","An EC2 instance reading an S3 bucket."],
["Policy","JSON document that allows or denies actions.","Read-only on S3."]])}
<div class="box key"><h4>Principles to remember</h4><ul><li><b>Least privilege</b>: grant only the rights needed.</li><li>Prefer <b>roles</b> to access keys stored in code.</li><li>Grant rights to <b>groups</b>, not user by user.</li><li>An explicit deny always overrides an allow.</li></ul></div>
<h2>Managing several accounts</h2>
<p><b>AWS Organizations</b> groups several accounts, enables <b>consolidated billing</b> and applies service control policies that limit what accounts can do. <b>AWS IAM Identity Center</b> provides single sign-on to accounts and applications.</p>
<h2>Example</h2>
<p>At Teranga Shop, a developer left an access key in a public code repository. Actions: delete the key, check CloudTrail to see what it allowed, replace keys with roles, enable GuardDuty.</p>
`},
{ day:"Domain 3 · Technology and services", title:"Global infrastructure, compute and networking", html:`
<p class="lead">Where do AWS services run, and what do you run an application on? This module covers global infrastructure, compute and networking.</p>
<h2>Global infrastructure</h2>
${T(["Element","Definition","Why it helps"],[
["Region","Geographic area with several data centres (for example Europe-Paris, Africa-Cape Town).","Closeness to users, legal requirements on data location."],
["Availability Zone","One or more isolated data centres within a region.","Deploy across at least 2 zones to withstand a failure."],
["Edge location","Point of presence close to users.","CloudFront caching, faster responses."]])}
<p>Choosing a region: compliance and data location, closeness to customers, available services, price.</p>
<h2>Compute</h2>
${T(["Service","Use"],[
["Amazon EC2","Virtual servers; the customer manages the operating system."],
["AWS Lambda","Run code without managing servers, billed per execution (serverless)."],
["Amazon ECS / EKS","Run containers (EKS = Kubernetes)."],
["AWS Fargate","Containers without managing underlying servers."],
["Elastic Beanstalk","Deploy a web application without managing infrastructure (PaaS)."],
["Amazon EC2 Auto Scaling","Add or remove instances based on load."],
["Elastic Load Balancing","Spread traffic across several instances."]])}
<h2>Networking</h2>
${T(["Service","Use"],[
["Amazon VPC","Virtual private network, with public and private subnets."],
["Security groups","Instance-level firewall (stateful)."],
["Network ACLs","Subnet-level firewall (stateless)."],
["Amazon Route 53","DNS service and traffic routing."],
["Amazon CloudFront","Content delivery network (CDN)."],
["AWS Direct Connect","Dedicated private link between the customer site and AWS."],
["AWS Site-to-Site VPN","Encrypted tunnel over the Internet to AWS."]])}
`},
{ day:"Domain 3 · Technology and services", title:"Storage, databases, monitoring and AI", html:`
<p class="lead">This module presents services to store files and data, monitor the environment and use AI.</p>
<h2>Storage</h2>
${T(["Service","Type","Use"],[
["Amazon S3","Object storage, virtually unlimited, highly durable.","Files, backups, static websites."],
["S3 classes (Standard, Standard-IA, Intelligent-Tiering, Glacier)","Cost by access frequency.","Rarely accessed archives in Glacier, cheaper."],
["Amazon EBS","Block disk attached to an EC2 instance.","A server's system disk."],
["Amazon EFS","File system shared by several instances.","Folder common to several servers."],
["AWS Storage Gateway","Connects on-premises storage to AWS.","Hybrid backup."],
["AWS Backup","Central backups across services.","Single backup policy."]])}
<h2>Databases</h2>
${T(["Service","Type","Use"],[
["Amazon RDS","Managed relational database (MySQL, PostgreSQL, etc.).","Classic business application."],
["Amazon Aurora","AWS high-performance relational database.","Demanding application."],
["Amazon DynamoDB","Serverless NoSQL key-value database.","Shop basket, very high volume."],
["Amazon Redshift","Data warehouse for analytics.","Multi-year sales reports."],
["AWS DMS","Database migration to AWS.","Move an on-premises database to RDS."]])}
<h2>Monitoring and management</h2>
${T(["Service","Role"],[
["Amazon CloudWatch","Metrics, logs, alarms on resources."],
["AWS CloudTrail","API call log: who did what, when."],
["AWS Config","Configuration history and compliance."],
["AWS Trusted Advisor","Recommendations: cost, security, performance, limits."],
["AWS CloudFormation","Infrastructure described as code (templates)."]])}
<h2>Artificial intelligence and data</h2>
${T(["Service","Use"],[
["Amazon SageMaker AI","Build, train and deploy models."],
["Amazon Bedrock","Use generative AI models from several providers through an API."],
["Amazon Rekognition, Comprehend, Polly, Transcribe, Translate","Ready-to-use AI services: image, text, voice, translation."],
["Amazon Athena, AWS Glue, Amazon QuickSight","Query, prepare and visualize data."]])}
<p>Other useful services: <b>Amazon SQS</b> (message queues), <b>Amazon SNS</b> (notifications), <b>Amazon EventBridge</b> (events).</p>
`},
{ day:"Domain 4 · Billing, pricing and support", title:"Billing, pricing and support", html:`
<p class="lead">Understand how AWS bills, how to reduce the bill and which support level to choose.</p>
<h2>EC2 pricing models</h2>
${T(["Option","Principle","When to use it"],[
["On-Demand","Pay per second or hour, no commitment.","Unpredictable workloads, tests."],
["Reserved Instances","1- or 3-year commitment to an instance type, large discount.","Steady, predictable workload."],
["Savings Plans","Commitment to an hourly spend amount for 1 or 3 years, more flexible.","Steady workload that may change instance type."],
["Spot Instances","AWS spare capacity at very low prices, can be interrupted.","Interruption-tolerant jobs (batch computing)."],
["Dedicated Hosts","Physical server reserved for the customer.","Licensing or compliance constraints."]])}
<h2>Cost tools</h2>
${T(["Tool","Role"],[
["AWS Pricing Calculator","Estimate cost before deploying."],
["AWS Cost Explorer","Analyse and visualize past spending, forecast."],
["AWS Budgets","Set a budget and get an alert when exceeded."],
["AWS Cost and Usage Report","Most detailed billing data."],
["Cost allocation tags","Assign costs to a project or department."],
["Consolidated billing (Organizations)","One bill for several accounts, combined volume discounts."]])}
<p>The <b>Free Tier</b> lets you try some services for free within set limits.</p>
<h2>Support plans</h2>
${T(["Plan","For whom","Key points"],[
["Basic","Every customer (free)","Documentation, forums, core Trusted Advisor checks."],
["Developer","Testing and development","Business-hours email access to engineers."],
["Business","Production","24/7 support, all Trusted Advisor checks."],
["Enterprise On-Ramp","Business-critical workloads","Pool of Technical Account Managers (TAM)."],
["Enterprise","Most critical workloads","Dedicated TAM, fastest response times."]])}
<p>Other resources: <b>AWS Marketplace</b> (third-party software), <b>AWS Partner Network</b>, <b>AWS re:Post</b> (Q&amp;A), AWS Professional Services.</p>
<div class="box"><h4>Example</h4><p>Teranga Shop has a database server running all year (1-year Savings Plan), holiday peaks (On-Demand with Auto Scaling) and nightly statistics jobs (Spot). An AWS budget alerts the manager at 80% of the planned amount.</p></div>
`}
];

const examEn = `
<p class="lead">Summary of information published by AWS for the CLF-C02 exam. Always check the current version on aws.amazon.com/certification before registering.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">65</span><span class="t">questions</span><span class="d">50 scored and 15 unscored, not identified</span></div>
<div class="card"><span class="stat">90</span><span class="t">minutes</span><span class="d">Multiple choice or multiple response</span></div>
<div class="card"><span class="stat">700</span><span class="t">out of 1,000</span><span class="d">Minimum scaled score</span></div>
</div>
<p>It is AWS's entry-level certification: no prerequisites. It suits non-technical profiles (audit, finance, sales) working with the cloud. Valid 3 years.</p>
<h2>The 4 domains</h2>
${T(["Domain","Weight","Site modules"],[
["1. Cloud concepts","24%","1"],
["2. Security and compliance","30%","2, 3"],
["3. Cloud technology and services","34%","4, 5"],
["4. Billing, pricing and support","12%","6"]])}
<h2>Method</h2>
<ol><li>Read whether the question expects one or several answers.</li><li>For shared responsibility: \"of the cloud\" = AWS, \"in the cloud\" = customer.</li><li>Match each need to a service (cost alert = Budgets, audit trail = CloudTrail, threats = GuardDuty).</li><li>No penalty for wrong answers: answer everything.</li></ol>
<div class="box tip"><h4>For an auditor</h4><p>This certification helps audit an AWS environment: knowing where to find evidence (CloudTrail, Config, IAM, Artifact) and who is responsible for what.</p></div>
<h2>3-week revision plan</h2>
${T(["Week","Work"],[["1","Modules 1 to 3"],["2","Modules 4 to 6"],["3","Mock exams, service cheat sheets"]])}
`;

const c = CERTS.find(x => x.id === "aws-ccp");
c.en = { title:"AWS Certified Cloud Practitioner (CLF-C02)", intro:"AWS's entry-level certification: cloud concepts, shared responsibility, security, main services, billing and support. Ideal for auditing or steering an AWS environment.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

PAS("aws-ccp", [
{voc:[["Cloud","Location de ressources informatiques à la demande via Internet."],["Dépense variable","On paie selon l'usage réel, pas à l'avance."],["IaaS / PaaS / SaaS","Du plus au moins de responsabilités pour le client."],["Hybride","Mélange de ressources sur site et dans le cloud."]],
ex:`<p><b>Sahel Formation</b> (fictive) organise des examens en ligne 4 fois par an. Avant, elle louait un serveur puissant toute l'année. Sur AWS, elle augmente la capacité seulement pendant les sessions d'examen.</p>`,
steps:["Identifier les avantages recherchés (coût, rapidité, mondialisation).","Choisir le modèle de service (IaaS, PaaS, SaaS).","Choisir le modèle de déploiement (cloud, hybride).","Vérifier les 6 piliers Well-Architected."],
exo:[["quel avantage du cloud correspond à « ne plus acheter de serveurs au cas où » ?","<p>« Ne plus deviner la capacité » : on ajuste à la demande.</p>"]],
piege:["Confondre économies d'échelle (prix AWS) et dépense variable (paiement à l'usage).","Oublier le pilier Durabilité (6e pilier)."]},
{voc:[["Responsabilité partagée","AWS protège le cloud, le client protège ce qu'il y met."],["AWS Artifact","Portail des rapports de conformité d'AWS."],["CloudTrail","Journal de toutes les actions faites via l'API."],["GuardDuty","Détection des menaces."]],
ex:`<p>Sahel Formation stocke les copies d'examen sur S3. AWS protège les centres de données ; Sahel Formation doit configurer les droits du compartiment, le chiffrement et empêcher l'accès public.</p>`,
steps:["Lister ce que gère AWS (physique, infrastructure).","Lister ce que gère le client (données, accès, configuration).","Associer chaque menace au bon service (Shield, WAF, GuardDuty).","Utiliser Artifact pour les preuves de conformité d'AWS."],
exo:[["Qui applique les correctifs du système d'exploitation d'une instance EC2 ?","<p>Le client. Sur EC2 (IaaS), le système d'exploitation est de sa responsabilité.</p>"]],
piege:["Croire que la certification ISO d'AWS rend l'application du client conforme.","Confondre CloudTrail (qui a fait quoi) et CloudWatch (mesures et alarmes)."]},
{voc:[["Compte racine","Identité toute-puissante créée avec le compte."],["Rôle IAM","Identité temporaire, sans mot de passe permanent."],["Politique IAM","Document qui autorise ou refuse des actions."],["Moindre privilège","Donner le minimum de droits nécessaires."]],
ex:`<p>Le stagiaire de Sahel Formation doit seulement consulter les factures. On le place dans un groupe avec une politique de lecture seule sur la facturation, avec MFA obligatoire.</p>`,
steps:["Protéger le compte racine par MFA et ne plus l'utiliser.","Créer des groupes par fonction.","Attacher des politiques de moindre privilège.","Utiliser des rôles pour les applications.","Regrouper les comptes avec Organizations."],
exo:[["Une application sur EC2 doit écrire dans S3. Clé d'accès dans le code ou rôle ?","<p>Un <b>rôle IAM</b> attaché à l'instance : pas de secret dans le code, identifiants temporaires renouvelés automatiquement.</p>"]],
piege:["Utiliser le compte racine pour les tâches courantes.","Oublier qu'un refus explicite l'emporte sur une autorisation."]},
{voc:[["Région","Zone géographique d'AWS."],["Zone de disponibilité","Centre(s) de données isolé(s) dans une région."],["EC2","Serveur virtuel."],["Lambda","Exécution de code sans serveur à gérer."]],
ex:`<p>Pour résister à une panne, Sahel Formation place deux serveurs dans deux zones de disponibilité différentes, derrière un répartiteur de charge, avec Auto Scaling.</p>`,
steps:["Choisir la région (lois, proximité, services, prix).","Répartir sur au moins 2 zones de disponibilité.","Choisir le calcul : EC2, Lambda ou conteneurs.","Construire le réseau : VPC, sous-réseaux, groupes de sécurité.","Accélérer avec CloudFront."],
exo:[["Quelle différence entre groupe de sécurité et liste ACL réseau ?","<p>Le groupe de sécurité protège une instance et garde l'état des connexions ; la liste ACL protège un sous-réseau et ne garde pas l'état.</p>"]],
piege:["Confondre région et zone de disponibilité.","Croire que Lambda demande de gérer un serveur."]},
{voc:[["S3","Stockage d'objets (fichiers)."],["EBS","Disque attaché à un serveur EC2."],["RDS","Base de données relationnelle gérée."],["DynamoDB","Base NoSQL sans serveur."]],
ex:`<p>Sahel Formation garde les copies d'examen 5 ans. Les copies de l'année en cours sont en S3 Standard ; les plus anciennes passent automatiquement en S3 Glacier, beaucoup moins cher.</p>`,
steps:["Choisir le stockage : objet (S3), bloc (EBS), fichiers partagés (EFS).","Choisir la base : relationnelle (RDS, Aurora), NoSQL (DynamoDB), analyse (Redshift).","Superviser avec CloudWatch, tracer avec CloudTrail.","Vérifier la conformité avec Config."],
exo:[["Quel service pour des analyses sur plusieurs années de ventes ?","<p><b>Amazon Redshift</b>, l'entrepôt de données conçu pour l'analyse.</p>"]],
piege:["Confondre EBS (un serveur) et EFS (partagé).","Choisir RDS pour un très grand volume clé-valeur au lieu de DynamoDB."]},
{voc:[["À la demande","Paiement à l'usage, sans engagement."],["Savings Plans","Engagement de dépense sur 1 ou 3 ans contre une remise."],["Spot","Capacité inutilisée très bon marché, interrompable."],["AWS Budgets","Alerte quand un budget est dépassé."]],
ex:`<p>Sahel Formation veut être prévenue si la facture dépasse 500 000 FCFA par mois. Elle crée un budget dans AWS Budgets avec une alerte par e-mail à 80 %.</p>`,
steps:["Estimer avant de déployer (Pricing Calculator).","Choisir le modèle de prix selon la charge.","Suivre les dépenses (Cost Explorer) et alerter (Budgets).","Regrouper les comptes (facturation consolidée).","Choisir le plan de support adapté."],
exo:[["Quel plan de support donne un gestionnaire technique de compte dédié ?","<p>Le plan <b>Enterprise</b>. Enterprise On-Ramp donne accès à un pool de gestionnaires.</p>"]],
piege:["Confondre Cost Explorer (analyser) et Budgets (alerter).","Utiliser Spot pour un traitement qui ne supporte pas l'interruption."]}
]);

PAS("aws-ccp", [
{voc:[["Cloud","Renting IT resources on demand over the Internet."],["Variable expense","Pay for actual use, not upfront."],["IaaS / PaaS / SaaS","From most to least customer responsibility."],["Hybrid","Mix of on-premises and cloud resources."]],
ex:`<p><b>Sahel Formation</b> (fictitious) runs online exams 4 times a year. It used to rent a powerful server all year. On AWS, it scales up only during exam sessions.</p>`,
steps:["Identify the benefits sought (cost, speed, global reach).","Choose the service model (IaaS, PaaS, SaaS).","Choose the deployment model (cloud, hybrid).","Check the 6 Well-Architected pillars."],
exo:[["which cloud benefit matches \"no longer buying servers just in case\"?","<p>\"Stop guessing capacity\": adjust on demand.</p>"]],
piege:["Confusing economies of scale (AWS prices) and variable expense (pay per use).","Forgetting the Sustainability pillar (6th pillar)."]},
{voc:[["Shared responsibility","AWS protects the cloud, the customer protects what they put in it."],["AWS Artifact","Portal for AWS compliance reports."],["CloudTrail","Log of all actions made through the API."],["GuardDuty","Threat detection."]],
ex:`<p>Sahel Formation stores exam papers in S3. AWS protects the data centres; Sahel Formation must configure bucket permissions, encryption and block public access.</p>`,
steps:["List what AWS manages (physical, infrastructure).","List what the customer manages (data, access, configuration).","Match each threat to the right service (Shield, WAF, GuardDuty).","Use Artifact for AWS compliance evidence."],
exo:[["Who patches the operating system of an EC2 instance?","<p>The customer. On EC2 (IaaS), the operating system is their responsibility.</p>"]],
piege:["Believing AWS's ISO certification makes the customer's application compliant.","Confusing CloudTrail (who did what) and CloudWatch (metrics and alarms)."]},
{voc:[["Root user","All-powerful identity created with the account."],["IAM role","Temporary identity, with no permanent password."],["IAM policy","Document that allows or denies actions."],["Least privilege","Grant the minimum rights needed."]],
ex:`<p>Sahel Formation's intern only needs to view invoices. They are placed in a group with a read-only billing policy, with mandatory MFA.</p>`,
steps:["Protect the root user with MFA and stop using it.","Create groups by job function.","Attach least-privilege policies.","Use roles for applications.","Group accounts with Organizations."],
exo:[["An application on EC2 must write to S3. Access key in code or role?","<p>An <b>IAM role</b> attached to the instance: no secret in code, temporary credentials rotated automatically.</p>"]],
piege:["Using the root user for everyday tasks.","Forgetting that an explicit deny overrides an allow."]},
{voc:[["Region","AWS geographic area."],["Availability Zone","Isolated data centre(s) within a region."],["EC2","Virtual server."],["Lambda","Code execution with no server to manage."]],
ex:`<p>To withstand a failure, Sahel Formation places two servers in two different Availability Zones, behind a load balancer, with Auto Scaling.</p>`,
steps:["Choose the region (laws, proximity, services, price).","Spread across at least 2 Availability Zones.","Choose compute: EC2, Lambda or containers.","Build the network: VPC, subnets, security groups.","Speed up with CloudFront."],
exo:[["What is the difference between a security group and a network ACL?","<p>A security group protects an instance and is stateful; a network ACL protects a subnet and is stateless.</p>"]],
piege:["Confusing region and Availability Zone.","Believing Lambda requires managing a server."]},
{voc:[["S3","Object (file) storage."],["EBS","Disk attached to an EC2 server."],["RDS","Managed relational database."],["DynamoDB","Serverless NoSQL database."]],
ex:`<p>Sahel Formation keeps exam papers for 5 years. Current-year papers are in S3 Standard; older ones move automatically to S3 Glacier, much cheaper.</p>`,
steps:["Choose storage: object (S3), block (EBS), shared files (EFS).","Choose the database: relational (RDS, Aurora), NoSQL (DynamoDB), analytics (Redshift).","Monitor with CloudWatch, trace with CloudTrail.","Check compliance with Config."],
exo:[["Which service for multi-year sales analytics?","<p><b>Amazon Redshift</b>, the data warehouse built for analytics.</p>"]],
piege:["Confusing EBS (one server) and EFS (shared).","Choosing RDS for very high-volume key-value instead of DynamoDB."]},
{voc:[["On-Demand","Pay per use, no commitment."],["Savings Plans","1- or 3-year spend commitment for a discount."],["Spot","Very cheap spare capacity, can be interrupted."],["AWS Budgets","Alert when a budget is exceeded."]],
ex:`<p>Sahel Formation wants a warning if the bill exceeds 500,000 FCFA a month. It creates a budget in AWS Budgets with an email alert at 80%.</p>`,
steps:["Estimate before deploying (Pricing Calculator).","Choose the pricing model by workload.","Track spending (Cost Explorer) and alert (Budgets).","Group accounts (consolidated billing).","Choose the right support plan."],
exo:[["Which support plan gives a dedicated Technical Account Manager?","<p>The <b>Enterprise</b> plan. Enterprise On-Ramp gives access to a pool of TAMs.</p>"]],
piege:["Confusing Cost Explorer (analyse) and Budgets (alert).","Using Spot for a job that cannot tolerate interruption."]}
], true);
})();
