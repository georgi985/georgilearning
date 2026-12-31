/* CCSP (ISC2) : cours complet FR + EN, parcours débutant FR + EN. Programme d'examen en vigueur depuis le 1er août 2026.
   Contenu original rédigé pour la révision ; il ne reproduit pas les supports ISC2. Entreprises fictives. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Domaine 1", title:"Concepts, architecture et conception du cloud", html:`
<p class="lead">Le CCSP est la certification de référence en sécurité du cloud. Elle commence par les bases : ce qu'est le cloud, comment il est construit, qui fait quoi, et comment choisir un fournisseur.</p>
<h2>Les caractéristiques essentielles du cloud</h2>
<ul><li><b>Libre-service à la demande</b> : le client obtient des ressources sans intervention humaine du fournisseur.</li><li><b>Accès réseau large</b> : depuis n'importe quel appareil connecté.</li><li><b>Mutualisation des ressources</b> : plusieurs clients partagent l'infrastructure (multilocation).</li><li><b>Élasticité rapide</b> : augmenter ou réduire très vite.</li><li><b>Service mesuré</b> : facturation à l'usage.</li></ul>
<h2>Rôles et modèles</h2>
${T(["Notion","Contenu"],[
["Rôles","Client du cloud, fournisseur, partenaire (intégrateur, auditeur), courtier de services cloud."],
["Modèles de service","IaaS, PaaS, SaaS : la part de responsabilité du client diminue de IaaS à SaaS."],
["Modèles de déploiement","Public, privé, hybride, communautaire."],
["Responsabilité partagée","Le fournisseur sécurise ce qu'il gère ; le client reste toujours responsable de ses données et de ses accès."]])}
<h2>Concepts de sécurité propres au cloud</h2>
<ul><li>Chiffrement et gestion des clés (qui détient les clés ?).</li><li>Gestion des identités et des accès, fédération.</li><li>Sécurité réseau : microsegmentation, zéro confiance.</li><li>Virtualisation : isolation entre clients, sécurité de l'hyperviseur.</li><li>Menaces communes : mauvaise configuration, comptes compromis, interfaces (API) non sécurisées, perte de données.</li></ul>
<h2>Principes de conception sécurisée</h2>
<p>Cycle de vie sécurisé des données dans le cloud, plan de continuité dans le cloud, analyse d'impact, architectures de référence, DevSecOps. Les principes d'un cloud « bien architecturé » (sécurité, fiabilité, coûts, performance) guident la conception.</p>
<h2>Évaluer un fournisseur de cloud</h2>
<p>Vérifier ses certifications et rapports (ISO/IEC 27001, ISO/IEC 27017 et 27018, SOC 2, registre STAR de la CSA, PCI DSS), la localisation des données, les clauses de réversibilité et le droit d'audit. Une certification couvre un périmètre et une date : il faut lire le détail.</p>
<h2>L'IA et l'apprentissage automatique (nouveau en 2026)</h2>
<p>Le programme 2026 demande de comprendre l'IA dans le cloud : services d'IA proposés par les fournisseurs, risques (fuite de données vers un modèle, empoisonnement, injection de consigne), responsabilités partagées sur les modèles et les données d'entraînement.</p>
<div class="box"><h4>Exemple : Banque Cauris (fictive)</h4><p>Cette banque veut déplacer son outil de gestion de la relation client vers un SaaS. Avant de signer, le responsable sécurité vérifie le rapport SOC 2 du fournisseur, la région d'hébergement des données, le chiffrement et la possibilité de récupérer les données en fin de contrat.</p></div>
`},
{ id:"m2", day:"Domaine 2", title:"Sécurité des données dans le cloud", html:`
<p class="lead">Les données sont ce que le client doit protéger quel que soit le modèle. C'est le domaine le plus important de l'examen (20 %).</p>
<h2>Le cycle de vie des données dans le cloud</h2>
${T(["Phase","Contrôles typiques"],[
["Créer","Classification dès la création."],
["Stocker","Chiffrement au repos, contrôle d'accès, sauvegarde."],
["Utiliser","Droits minimaux, surveillance, masquage."],
["Partager","Chiffrement en transit, gestion des droits numériques, prévention des fuites."],
["Archiver","Rétention conforme, stockage à faible coût, clés conservées."],
["Détruire","Effacement cryptographique (destruction des clés), car l'effacement physique est rarement possible dans le cloud."]])}
<h2>Architectures et technologies de stockage</h2>
<p>Stockage en mode bloc, fichier, objet ; bases de données ; menaces propres à chacun (accès public mal configuré, clés exposées). Technologies de protection : <b>chiffrement</b>, <b>hachage</b>, <b>masquage</b>, <b>tokenisation</b>, <b>anonymisation</b> et <b>pseudonymisation</b>, prévention des fuites de données.</p>
<h2>Gestion des clés</h2>
${T(["Approche","Principe"],[
["Clés gérées par le fournisseur","Simple, mais le fournisseur a la maîtrise."],
["Apportez votre propre clé (BYOK)","Le client génère la clé et la confie au service de gestion des clés du fournisseur."],
["Gardez votre propre clé (HYOK)","Les clés restent chez le client, par exemple dans un HSM sur site."]])}
<h2>Découvrir et classer</h2>
<p>La <b>découverte</b> des données (structurées, semi-structurées, non structurées) précède la <b>classification</b> et l'application des règles. La gestion des droits numériques (IRM) suit le document là où il va : droits de lecture, d'impression, expiration.</p>
<h2>Rétention, suppression, traçabilité</h2>
<p>Politiques de conservation conformes à la loi, gel juridique quand un litige survient, journalisation des événements sur les données (qui a accédé, modifié, supprimé) et chaîne de conservation des preuves.</p>
<h2>Protéger les données utilisées par l'IA (nouveau)</h2>
<p>Ne pas envoyer de données confidentielles vers un modèle public, contrôler les données d'entraînement, chiffrer et tracer les jeux de données, vérifier les clauses du fournisseur sur la réutilisation des données.</p>
`},
{ id:"m3", day:"Domaine 3", title:"Sécurité de la plateforme et de l'infrastructure cloud", html:`
<p class="lead">Ce domaine couvre les composants physiques et virtuels du cloud, les risques de l'infrastructure, les contrôles et la continuité.</p>
<h2>Les composants de l'infrastructure</h2>
${T(["Composant","Point de sécurité"],[
["Environnement physique","Centres de données du fournisseur : accès, énergie, refroidissement, redondance."],
["Réseau et communications","Segmentation, pare-feu, réseaux définis par logiciel."],
["Calcul et virtualisation","Isolation des machines virtuelles, sécurité de l'hyperviseur (type 1 ou 2)."],
["Stockage","Chiffrement, isolation entre clients."],
["Plan de gestion","Console et API d'administration : la cible la plus sensible, à protéger par MFA et journalisation."]])}
<h2>Concevoir un centre de données sécurisé</h2>
<p>Choix du site (risques naturels, énergie), conception logique (séparation des locataires), conception physique et environnementale (climatisation, détection incendie). Les niveaux de redondance (par exemple classement en « tiers » de l'Uptime Institute) indiquent la disponibilité attendue.</p>
<h2>Analyse des risques de l'infrastructure</h2>
<p>Risques : panne du fournisseur, verrouillage chez un fournisseur, attaque sur l'hyperviseur, mauvaise configuration, réglementation étrangère. Contre-mesures : architecture multizone ou multirégion, chiffrement, contrats, revues de configuration.</p>
<h2>Contrôles de sécurité</h2>
<ul><li>Protection physique et environnementale (fournisseur).</li><li>Sécurité du réseau et des systèmes virtuels.</li><li>Gestion des identités, authentification, autorisation.</li><li>Journalisation et audit.</li></ul>
<h2>Continuité d'activité et reprise après sinistre</h2>
<p>Définir RTO et RPO, choisir la stratégie (sauvegardes dans une autre région, site de secours actif ou passif, multicloud), rédiger le plan, le <b>tester</b> régulièrement. Le cloud facilite la reprise, mais seulement si elle est conçue et testée.</p>
<div class="box"><h4>Exemple</h4><p>Banque Cauris réplique sa base de données dans une seconde région. Un exercice annuel bascule l'application et mesure le temps réel de reprise par rapport au RTO de 4 heures.</p></div>
`},
{ id:"m4", day:"Domaine 4", title:"Sécurité des applications dans le cloud", html:`
<p class="lead">Les applications cloud sont exposées sur Internet et reposent sur des API. Leur sécurité se construit dès la conception et se vérifie tout au long du cycle de vie.</p>
<h2>Former et sensibiliser</h2>
<p>Les développeurs doivent connaître les risques courants (OWASP Top 10, risques des API), les spécificités du cloud (gestion des secrets, mauvaises configurations) et les bonnes pratiques de code sécurisé.</p>
<h2>Le cycle de développement sécurisé (SSDLC)</h2>
${T(["Phase","Activité de sécurité"],[
["Exigences","Définir les exigences de sécurité et de conformité."],
["Conception","Modélisation des menaces (STRIDE, PASTA), architecture sécurisée."],
["Développement","Code sécurisé, revue de code, gestion des dépendances."],
["Tests","SAST, DAST, analyse de composition (SCA), tests d'intrusion."],
["Déploiement","Chaîne CI/CD sécurisée, infrastructure en code vérifiée."],
["Exploitation","Surveillance, correctifs, gestion des vulnérabilités."]])}
<h2>Assurance et validation du logiciel</h2>
<p>Tests fonctionnels et non fonctionnels, tests de sécurité, contrôle qualité. Utiliser des <b>logiciels vérifiés</b> : composants sûrs, API sécurisées, gestion de la chaîne d'approvisionnement logicielle (inventaire SBOM, signatures).</p>
<h2>Architecture applicative</h2>
<p>Pare-feu applicatif (WAF), passerelles d'API, chiffrement, bacs à sable, conteneurs et microservices, sans serveur. Chacun apporte ses propres risques (images de conteneurs vulnérables, droits trop larges des fonctions).</p>
<h2>Solutions de gestion des identités</h2>
<p>Fédération d'identités (SAML, OIDC), authentification unique, MFA, CASB pour contrôler l'usage des services cloud, gestion des secrets (coffres-forts plutôt que mots de passe dans le code).</p>
`},
{ id:"m5", day:"Domaine 5", title:"Exploitation de la sécurité dans le cloud", html:`
<p class="lead">Une fois en service, l'environnement cloud doit être construit, exploité et surveillé de façon sécurisée, avec une capacité de réponse aux incidents et d'investigation.</p>
<h2>Construire et exploiter l'infrastructure</h2>
<ul><li>Durcissement des images, modules matériels de sécurité (HSM), puces TPM.</li><li>Accès d'administration sécurisés (bastions, accès juste à temps).</li><li>Gestion des correctifs, de la configuration, des capacités, de la disponibilité.</li><li>Infrastructure en code et détection des dérives de configuration.</li></ul>
<h2>Normes et contrôles opérationnels</h2>
<p>Gestion des changements, des incidents, des problèmes, des mises en production, des niveaux de service (ITIL, ISO/IEC 20000-1). La sécurité doit être intégrée à chacun de ces processus.</p>
<h2>Investigation numérique dans le cloud</h2>
<p>Difficultés : données réparties, environnements éphémères, accès limité au matériel du fournisseur, juridictions multiples. Bonnes pratiques : prévoir dans le contrat l'accès aux journaux et l'assistance, conserver les journaux, préserver la <b>chaîne de conservation</b> des preuves, suivre les normes (ISO/IEC 27037, 27041, 27042, 27043).</p>
<h2>Communiquer avec les parties concernées</h2>
<p>Fournisseurs, clients, partenaires, régulateurs : chacun doit savoir qui prévenir et dans quel délai en cas d'incident.</p>
<h2>Gérer les opérations de sécurité</h2>
<p>SOC, SIEM, surveillance continue, gestion des journaux, réponse aux incidents (préparation, détection, confinement, éradication, reprise, retour d'expérience).</p>
<div class="box"><h4>Exemple</h4><p>Un compte d'administration de Banque Cauris se connecte depuis un pays inhabituel. Le SIEM alerte, le SOC désactive le compte, conserve les journaux de la console cloud et ouvre une enquête.</p></div>
`},
{ id:"m6", day:"Domaine 6", title:"Aspects juridiques, risques et conformité", html:`
<p class="lead">Le cloud traverse les frontières : lois, contrats, audits et gestion des risques prennent une importance particulière.</p>
<h2>Exigences légales et risques propres au cloud</h2>
<ul><li>Conflits de lois entre pays, localisation et souveraineté des données.</li><li>Découverte électronique (eDiscovery) et demandes d'accès des autorités.</li><li>Investigations judiciaires.</li></ul>
<h2>Vie privée</h2>
<p>Distinguer données personnelles et sensibles, responsable du traitement et sous-traitant. Lois : RGPD pour les résidents européens, lois nationales (au Sénégal, la loi sur les données personnelles et la CDP). Normes : ISO/IEC 27018 (protection des données personnelles dans le cloud public), ISO/IEC 27701.</p>
<h2>L'audit dans le cloud</h2>
${T(["Point","Contenu"],[
["Contrôles internes et externes","Le client s'appuie souvent sur les rapports d'assurance du fournisseur (SOC 1, SOC 2, ISO/IEC 27001)."],
["Difficultés","Accès limité, environnements virtuels changeants, multilocation."],
["Rapports","SOC 2 type 2 : conception ET efficacité des contrôles sur une période."],
["Programme d'audit","Planifier, définir le périmètre, vérifier les écarts, suivre les plans d'action."]])}
<h2>Gestion des risques cloud et d'entreprise</h2>
<p>Intégrer le cloud dans la gestion des risques de l'entreprise : appétence, cadres (ISO 31000, NIST), évaluation des fournisseurs, surveillance continue.</p>
<h2>Externalisation et contrats</h2>
<p>Clauses clés : niveaux de service, droit d'audit, localisation des données, notification des incidents, réversibilité, sous-traitance, résiliation. Gestion de la chaîne d'approvisionnement (ISO/IEC 27036).</p>
<div class="box key"><h4>À retenir</h4><p>Le client peut externaliser le traitement, <b>jamais la responsabilité</b> envers ses clients et le régulateur.</p></div>
`}
];

const exam = `
<p class="lead">Résumé des informations publiées par ISC2 pour le programme en vigueur depuis le 1er août 2026. Vérifiez toujours la version à jour sur isc2.org.</p>
<h2>L'examen</h2>
<div class="grid">
<div class="card"><span class="stat">100 à 150</span><span class="t">questions</span><span class="d">Choix multiples et types avancés</span></div>
<div class="card"><span class="stat">3 h</span><span class="t">de durée</span><span class="d">180 minutes</span></div>
<div class="card"><span class="stat">700</span><span class="t">sur 1 000</span><span class="d">Score minimal</span></div>
</div>
<h2>Les 6 domaines</h2>
${T(["Domaine","Poids moyen","Module du site"],[
["1. Concepts, architecture et conception du cloud","17 %","1"],
["2. Sécurité des données dans le cloud","20 %","2"],
["3. Sécurité de la plateforme et de l'infrastructure","17 %","3"],
["4. Sécurité des applications","16 %","4"],
["5. Exploitation de la sécurité","17 %","5"],
["6. Aspects juridiques, risques et conformité","13 %","6"]])}
<h2>Obtenir le titre</h2>
<p>En général : <b>5 ans</b> d'expérience en informatique, dont 3 en sécurité de l'information et 1 dans l'un des 6 domaines. Le CISSP peut remplacer toute cette expérience ; le CCSK de la CSA peut remplacer une année. Sans l'expérience, on devient « Associate of ISC2 » en attendant. Vérifiez les règles exactes sur isc2.org.</p>
<h2>Méthode</h2>
<ol><li>Pensez comme un responsable de la sécurité qui conseille l'entreprise, pas comme un technicien.</li><li>Le client reste responsable de ses données quel que soit le modèle.</li><li>Dans le cloud, la destruction passe par l'effacement cryptographique.</li><li>Lisez le contrat : réversibilité, droit d'audit, localisation.</li></ol>
<h2>Plan de révision sur 6 semaines</h2>
${T(["Semaine","Travail"],[["1","Module 1"],["2","Module 2"],["3","Modules 3 et 4"],["4","Module 5"],["5","Module 6"],["6","Examens blancs et révision"]])}
`;

CERTS.push({
  id:"ccsp", title:"CCSP", org:"ISC2",
  intro:"La certification de référence en sécurité du cloud : architecture, données, infrastructure, applications, exploitation et conformité. Programme 2026, avec l'IA dans le cloud.",
  examMinutes:180, examQuestions:125, passMark:70,
  modules, exam, questions:[]
});

const modulesEn = [
{ day:"Domain 1", title:"Cloud concepts, architecture and design", html:`
<p class="lead">CCSP is the reference cloud security certification. It starts with the basics: what the cloud is, how it is built, who does what, and how to choose a provider.</p>
<h2>Essential cloud characteristics</h2>
<ul><li><b>On-demand self-service</b>: the customer gets resources without human interaction with the provider.</li><li><b>Broad network access</b>: from any connected device.</li><li><b>Resource pooling</b>: several customers share the infrastructure (multitenancy).</li><li><b>Rapid elasticity</b>: scale up or down very fast.</li><li><b>Measured service</b>: billing per use.</li></ul>
<h2>Roles and models</h2>
${T(["Notion","Content"],[
["Roles","Cloud customer, provider, partner (integrator, auditor), cloud service broker."],
["Service models","IaaS, PaaS, SaaS: the customer's share of responsibility shrinks from IaaS to SaaS."],
["Deployment models","Public, private, hybrid, community."],
["Shared responsibility","The provider secures what it manages; the customer is always responsible for its data and access."]])}
<h2>Cloud-specific security concepts</h2>
<ul><li>Encryption and key management (who holds the keys?).</li><li>Identity and access management, federation.</li><li>Network security: microsegmentation, zero trust.</li><li>Virtualization: isolation between customers, hypervisor security.</li><li>Common threats: misconfiguration, compromised accounts, insecure interfaces (APIs), data loss.</li></ul>
<h2>Secure design principles</h2>
<p>Secure cloud data lifecycle, cloud-based business continuity, impact analysis, reference architectures, DevSecOps. \"Well-architected\" cloud principles (security, reliability, cost, performance) guide design.</p>
<h2>Evaluating a cloud provider</h2>
<p>Check its certifications and reports (ISO/IEC 27001, ISO/IEC 27017 and 27018, SOC 2, CSA STAR registry, PCI DSS), data location, exit clauses and right to audit. A certification covers a scope and a date: read the detail.</p>
<h2>AI and machine learning (new in 2026)</h2>
<p>The 2026 outline requires understanding AI in the cloud: AI services offered by providers, risks (data leaking into a model, poisoning, prompt injection), shared responsibilities for models and training data.</p>
<div class="box"><h4>Example: Banque Cauris (fictitious)</h4><p>This bank wants to move its customer relationship tool to a SaaS. Before signing, the security manager checks the provider's SOC 2 report, the data hosting region, encryption and the ability to retrieve data at contract end.</p></div>
`},
{ day:"Domain 2", title:"Cloud data security", html:`
<p class="lead">Data is what the customer must protect whatever the model. It is the heaviest exam domain (20%).</p>
<h2>The cloud data lifecycle</h2>
${T(["Phase","Typical controls"],[
["Create","Classification at creation."],
["Store","Encryption at rest, access control, backup."],
["Use","Minimal rights, monitoring, masking."],
["Share","Encryption in transit, digital rights management, data loss prevention."],
["Archive","Compliant retention, low-cost storage, keys retained."],
["Destroy","Crypto-shredding (destroying keys), since physical erasure is rarely possible in the cloud."]])}
<h2>Storage architectures and technologies</h2>
<p>Block, file and object storage; databases; threats specific to each (misconfigured public access, exposed keys). Protection technologies: <b>encryption</b>, <b>hashing</b>, <b>masking</b>, <b>tokenization</b>, <b>anonymization</b> and <b>pseudonymization</b>, data loss prevention.</p>
<h2>Key management</h2>
${T(["Approach","Principle"],[
["Provider-managed keys","Simple, but the provider is in control."],
["Bring your own key (BYOK)","The customer generates the key and entrusts it to the provider's key management service."],
["Hold your own key (HYOK)","Keys stay with the customer, for example in an on-premises HSM."]])}
<h2>Discovery and classification</h2>
<p>Data <b>discovery</b> (structured, semi-structured, unstructured) comes before <b>classification</b> and rule enforcement. Information rights management (IRM) follows the document wherever it goes: read and print rights, expiry.</p>
<h2>Retention, deletion, traceability</h2>
<p>Retention policies in line with the law, legal hold when litigation arises, logging of data events (who accessed, changed, deleted) and evidence chain of custody.</p>
<h2>Protecting data used by AI (new)</h2>
<p>Do not send confidential data to a public model, control training data, encrypt and trace datasets, check provider clauses on data reuse.</p>
`},
{ day:"Domain 3", title:"Cloud platform and infrastructure security", html:`
<p class="lead">This domain covers the cloud's physical and virtual components, infrastructure risks, controls and continuity.</p>
<h2>Infrastructure components</h2>
${T(["Component","Security point"],[
["Physical environment","Provider data centres: access, power, cooling, redundancy."],
["Network and communications","Segmentation, firewalls, software-defined networking."],
["Compute and virtualization","VM isolation, hypervisor security (type 1 or 2)."],
["Storage","Encryption, isolation between tenants."],
["Management plane","Admin console and API: the most sensitive target, to protect with MFA and logging."]])}
<h2>Designing a secure data centre</h2>
<p>Site choice (natural hazards, power), logical design (tenant separation), physical and environmental design (cooling, fire detection). Redundancy levels (for example the Uptime Institute \"tier\" classification) indicate expected availability.</p>
<h2>Infrastructure risk analysis</h2>
<p>Risks: provider outage, vendor lock-in, hypervisor attack, misconfiguration, foreign regulation. Countermeasures: multi-zone or multi-region architecture, encryption, contracts, configuration reviews.</p>
<h2>Security controls</h2>
<ul><li>Physical and environmental protection (provider).</li><li>Network and virtual system security.</li><li>Identity management, authentication, authorization.</li><li>Logging and audit.</li></ul>
<h2>Business continuity and disaster recovery</h2>
<p>Define RTO and RPO, choose the strategy (backups in another region, warm or cold standby, multicloud), write the plan, <b>test</b> it regularly. The cloud makes recovery easier, but only if it is designed and tested.</p>
<div class="box"><h4>Example</h4><p>Banque Cauris replicates its database to a second region. An annual exercise fails the application over and measures the real recovery time against the 4-hour RTO.</p></div>
`},
{ day:"Domain 4", title:"Cloud application security", html:`
<p class="lead">Cloud applications are exposed on the Internet and rely on APIs. Their security is built in from design and checked throughout the lifecycle.</p>
<h2>Training and awareness</h2>
<p>Developers must know common risks (OWASP Top 10, API risks), cloud specifics (secret management, misconfigurations) and secure coding practices.</p>
<h2>Secure software development lifecycle (SSDLC)</h2>
${T(["Phase","Security activity"],[
["Requirements","Define security and compliance requirements."],
["Design","Threat modeling (STRIDE, PASTA), secure architecture."],
["Development","Secure code, code review, dependency management."],
["Testing","SAST, DAST, software composition analysis (SCA), penetration tests."],
["Deployment","Secure CI/CD pipeline, verified infrastructure as code."],
["Operation","Monitoring, patching, vulnerability management."]])}
<h2>Software assurance and validation</h2>
<p>Functional and non-functional testing, security testing, quality assurance. Use <b>verified software</b>: safe components, secure APIs, software supply chain management (SBOM inventory, signatures).</p>
<h2>Application architecture</h2>
<p>Web application firewall (WAF), API gateways, encryption, sandboxing, containers and microservices, serverless. Each brings its own risks (vulnerable container images, over-broad function permissions).</p>
<h2>Identity management solutions</h2>
<p>Identity federation (SAML, OIDC), single sign-on, MFA, CASB to control cloud service use, secret management (vaults rather than passwords in code).</p>
`},
{ day:"Domain 5", title:"Cloud security operations", html:`
<p class="lead">Once live, the cloud environment must be built, run and monitored securely, with incident response and investigation capability.</p>
<h2>Building and running the infrastructure</h2>
<ul><li>Image hardening, hardware security modules (HSM), TPM chips.</li><li>Secure administrative access (bastions, just-in-time access).</li><li>Patch, configuration, capacity and availability management.</li><li>Infrastructure as code and configuration drift detection.</li></ul>
<h2>Operational standards and controls</h2>
<p>Change, incident, problem, release and service level management (ITIL, ISO/IEC 20000-1). Security must be built into each of these processes.</p>
<h2>Digital forensics in the cloud</h2>
<p>Challenges: distributed data, ephemeral environments, limited access to provider hardware, multiple jurisdictions. Good practices: provide in the contract for log access and assistance, retain logs, preserve the evidence <b>chain of custody</b>, follow standards (ISO/IEC 27037, 27041, 27042, 27043).</p>
<h2>Communicating with relevant parties</h2>
<p>Providers, customers, partners, regulators: each must know whom to notify and within what time in case of an incident.</p>
<h2>Managing security operations</h2>
<p>SOC, SIEM, continuous monitoring, log management, incident response (preparation, detection, containment, eradication, recovery, lessons learned).</p>
<div class="box"><h4>Example</h4><p>A Banque Cauris admin account logs in from an unusual country. The SIEM alerts, the SOC disables the account, preserves the cloud console logs and opens an investigation.</p></div>
`},
{ day:"Domain 6", title:"Legal, risk and compliance", html:`
<p class="lead">The cloud crosses borders: laws, contracts, audits and risk management take on particular importance.</p>
<h2>Legal requirements and cloud-specific risks</h2>
<ul><li>Conflicts of law between countries, data location and sovereignty.</li><li>Electronic discovery (eDiscovery) and authority access requests.</li><li>Forensic investigations.</li></ul>
<h2>Privacy</h2>
<p>Distinguish personal and sensitive data, controller and processor. Laws: GDPR for EU residents, national laws (in Senegal, the personal data law and the CDP). Standards: ISO/IEC 27018 (personal data protection in public cloud), ISO/IEC 27701.</p>
<h2>Audit in the cloud</h2>
${T(["Point","Content"],[
["Internal and external controls","The customer often relies on the provider's assurance reports (SOC 1, SOC 2, ISO/IEC 27001)."],
["Challenges","Limited access, changing virtual environments, multitenancy."],
["Reports","SOC 2 type 2: design AND effectiveness of controls over a period."],
["Audit programme","Plan, scope, check gaps, follow up action plans."]])}
<h2>Cloud and enterprise risk management</h2>
<p>Integrate the cloud into enterprise risk management: appetite, frameworks (ISO 31000, NIST), provider assessment, continuous monitoring.</p>
<h2>Outsourcing and contracts</h2>
<p>Key clauses: service levels, right to audit, data location, incident notification, exit, subcontracting, termination. Supply chain management (ISO/IEC 27036).</p>
<div class="box key"><h4>Remember</h4><p>The customer can outsource processing, <b>never accountability</b> to its customers and the regulator.</p></div>
`}
];

const examEn = `
<p class="lead">Summary of information published by ISC2 for the outline in force since 1 August 2026. Always check the current version on isc2.org.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">100 to 150</span><span class="t">questions</span><span class="d">Multiple choice and advanced item types</span></div>
<div class="card"><span class="stat">3 h</span><span class="t">duration</span><span class="d">180 minutes</span></div>
<div class="card"><span class="stat">700</span><span class="t">out of 1,000</span><span class="d">Minimum score</span></div>
</div>
<h2>The 6 domains</h2>
${T(["Domain","Average weight","Site module"],[
["1. Cloud concepts, architecture and design","17%","1"],
["2. Cloud data security","20%","2"],
["3. Cloud platform and infrastructure security","17%","3"],
["4. Cloud application security","16%","4"],
["5. Cloud security operations","17%","5"],
["6. Legal, risk and compliance","13%","6"]])}
<h2>Earning the credential</h2>
<p>Generally: <b>5 years</b> of IT experience, including 3 in information security and 1 in one of the 6 domains. CISSP can replace all of this experience; the CSA's CCSK can replace one year. Without the experience, you become an \"Associate of ISC2\" meanwhile. Check exact rules on isc2.org.</p>
<h2>Method</h2>
<ol><li>Think like a security leader advising the business, not like a technician.</li><li>The customer remains responsible for its data whatever the model.</li><li>In the cloud, destruction means crypto-shredding.</li><li>Read the contract: exit, right to audit, location.</li></ol>
<h2>6-week revision plan</h2>
${T(["Week","Work"],[["1","Module 1"],["2","Module 2"],["3","Modules 3 and 4"],["4","Module 5"],["5","Module 6"],["6","Mock exams and review"]])}
`;

const c = CERTS.find(x => x.id === "ccsp");
c.en = { title:"CCSP", intro:"The reference cloud security certification: architecture, data, infrastructure, applications, operations and compliance. 2026 outline, including AI in the cloud.", modules:modulesEn, exam:examEn };
c.enQuestions = [];

PAS("ccsp", [
{voc:[["Multilocation","Plusieurs clients partagent la même infrastructure, isolés les uns des autres."],["Élasticité","Capacité d'augmenter ou de réduire les ressources très vite."],["Courtier cloud","Intermédiaire qui aide un client à choisir et combiner des services cloud."],["Responsabilité partagée","Répartition des tâches de sécurité entre fournisseur et client."]],
ex:`<p><b>Assurances Kora</b> (fictive) hésite entre un SaaS et une application hébergée sur IaaS. En SaaS, le fournisseur gère presque tout, mais Kora reste responsable de ses données, des comptes utilisateurs et de la configuration.</p>`,
steps:["Identifier le modèle de service et de déploiement.","Lister ce que gère le fournisseur et ce que garde le client.","Évaluer le fournisseur : certifications, rapports, localisation, contrat.","Intégrer les risques de l'IA si des services d'IA sont utilisés."],
exo:[["En SaaS, qui est responsable de la gestion des comptes utilisateurs de l'entreprise ?","<p>Le client. Même en SaaS, il gère ses identités, ses droits et ses données.</p>"]],
piege:["Croire qu'en SaaS le client n'a plus aucune responsabilité.","Se fier au logo d'une certification sans lire son périmètre."]},
{voc:[["Effacement cryptographique","Détruire les clés pour rendre les données chiffrées illisibles."],["Tokenisation","Remplacer une donnée sensible par un jeton sans valeur."],["BYOK","Le client apporte sa propre clé au service du fournisseur."],["IRM","Gestion des droits sur un document, qui le suit partout."]],
ex:`<p>Assurances Kora quitte un fournisseur. Les disques ne peuvent pas être détruits physiquement. Kora a chiffré ses données avec ses propres clés : elle détruit les clés, ce qui rend les données inexploitables.</p>`,
steps:["Suivre les 6 phases du cycle de vie.","Découvrir puis classer les données.","Choisir les protections : chiffrement, masquage, tokenisation.","Décider qui détient les clés.","Prévoir rétention, gel juridique et destruction."],
exo:[["Quelle différence entre anonymisation et pseudonymisation ?","<p>L'anonymisation est irréversible : on ne peut plus retrouver la personne. La pseudonymisation remplace l'identifiant mais reste réversible avec une information gardée à part ; les données restent personnelles.</p>"]],
piege:["Croire qu'une suppression simple efface vraiment les données dans le cloud.","Confondre hachage (sens unique) et chiffrement (réversible avec la clé)."]},
{voc:[["Hyperviseur","Logiciel qui fait tourner plusieurs machines virtuelles sur un serveur."],["Plan de gestion","Console et API qui administrent l'environnement cloud."],["Verrouillage fournisseur","Difficulté à quitter un fournisseur."],["RTO / RPO","Délai de reprise visé / perte de données maximale acceptée."]],
ex:`<p>Assurances Kora protège la console d'administration de son cloud par MFA, restreint les adresses autorisées et envoie tous les journaux dans un compte séparé, en lecture seule.</p>`,
steps:["Recenser les composants (physique, réseau, calcul, stockage, gestion).","Protéger en priorité le plan de gestion.","Analyser les risques de l'infrastructure.","Concevoir la continuité (multizone, multirégion).","Tester le plan de reprise."],
exo:[["Pourquoi le plan de gestion est-il la cible la plus sensible ?","<p>Parce qu'il permet de tout créer, modifier ou supprimer. Un attaquant qui y accède contrôle tout l'environnement.</p>"]],
piege:["Avoir un PRA jamais testé.","Oublier le risque de verrouillage chez un fournisseur."]},
{voc:[["SSDLC","Cycle de développement qui intègre la sécurité à chaque étape."],["SAST / DAST","Test du code source / test de l'application en fonctionnement."],["SBOM","Inventaire des composants d'un logiciel."],["Passerelle d'API","Point d'entrée qui contrôle et filtre les appels aux API."]],
ex:`<p>L'application de déclaration de sinistres de Kora utilise une bibliothèque libre vulnérable. Grâce à son SBOM et à l'analyse de composition, l'équipe identifie en une heure toutes les applications touchées.</p>`,
steps:["Former les développeurs.","Modéliser les menaces dès la conception.","Tester : SAST, DAST, SCA, intrusion.","Sécuriser la chaîne CI/CD.","Gérer les secrets dans un coffre-fort."],
exo:[["Un mot de passe de base de données est écrit dans le code source. Que recommander ?","<p>Le retirer, le changer, et utiliser un service de gestion des secrets ou un rôle d'identité à la place.</p>"]],
piege:["Tester la sécurité uniquement à la fin du projet.","Ignorer les composants libres utilisés."]},
{voc:[["HSM","Boîtier matériel qui protège les clés de chiffrement."],["Chaîne de conservation","Traçabilité de qui a manipulé une preuve et quand."],["SIEM","Outil qui centralise et corrèle les journaux."],["Juste à temps","Accès d'administration accordé seulement le temps nécessaire."]],
ex:`<p>Un serveur virtuel compromis chez Kora sera supprimé automatiquement à la fin de la journée. Avant, l'équipe fait une copie de son disque et de sa mémoire, la hache, et note qui la manipule.</p>`,
steps:["Durcir les images et sécuriser l'administration.","Intégrer la sécurité aux processus ITIL.","Centraliser les journaux dans un SIEM.","Prévoir dans le contrat l'accès aux preuves.","Suivre les étapes de réponse aux incidents."],
exo:[["Pourquoi l'investigation est-elle plus difficile dans le cloud ?","<p>Les environnements sont éphémères, les données réparties, l'accès au matériel du fournisseur est limité et plusieurs lois peuvent s'appliquer.</p>"]],
piege:["Supprimer une ressource compromise avant d'avoir préservé les preuves.","Oublier les délais de notification aux parties concernées."]},
{voc:[["Souveraineté des données","Les données sont soumises aux lois du pays où elles se trouvent."],["Gel juridique","Obligation de conserver des données liées à un litige."],["SOC 2 type 2","Rapport sur la conception et l'efficacité des contrôles sur une période."],["Sous-traitant","Organisme qui traite des données pour le compte du responsable du traitement."]],
ex:`<p>Kora veut stocker les données de santé de ses assurés dans une région hors d'Afrique. Le juriste vérifie la loi nationale, les règles de transfert et prévoit des clauses contractuelles adaptées.</p>`,
steps:["Identifier les lois applicables (pays des données, des clients, du fournisseur).","Distinguer responsable du traitement et sous-traitant.","S'appuyer sur les rapports d'assurance du fournisseur.","Négocier les clauses clés du contrat.","Intégrer le cloud dans la gestion des risques."],
exo:[["Un rapport SOC 2 type 1 suffit-il pour savoir si les contrôles ont fonctionné toute l'année ?","<p>Non. Le type 1 porte sur la conception à une date. Le type 2 couvre la conception et l'efficacité sur une période.</p>"]],
piege:["Croire que l'externalisation transfère la responsabilité.","Confondre SOC 1 (contrôles financiers) et SOC 2 (sécurité, disponibilité, confidentialité…)."]}
]);

PAS("ccsp", [
{voc:[["Multitenancy","Several customers share the same infrastructure, isolated from each other."],["Elasticity","Ability to scale resources up or down very fast."],["Cloud broker","Intermediary helping a customer choose and combine cloud services."],["Shared responsibility","Split of security tasks between provider and customer."]],
ex:`<p><b>Assurances Kora</b> (fictitious) is choosing between a SaaS and an application hosted on IaaS. In SaaS, the provider manages almost everything, but Kora remains responsible for its data, user accounts and configuration.</p>`,
steps:["Identify the service and deployment model.","List what the provider manages and what the customer keeps.","Assess the provider: certifications, reports, location, contract.","Include AI risks if AI services are used."],
exo:[["In SaaS, who is responsible for managing the company's user accounts?","<p>The customer. Even in SaaS, it manages its identities, rights and data.</p>"]],
piege:["Believing the customer has no responsibility in SaaS.","Relying on a certification logo without reading its scope."]},
{voc:[["Crypto-shredding","Destroying keys to make encrypted data unreadable."],["Tokenization","Replacing sensitive data with a worthless token."],["BYOK","The customer brings its own key to the provider's service."],["IRM","Rights management on a document, which follows it everywhere."]],
ex:`<p>Assurances Kora leaves a provider. The disks cannot be physically destroyed. Kora encrypted its data with its own keys: it destroys the keys, making the data unusable.</p>`,
steps:["Follow the 6 lifecycle phases.","Discover then classify data.","Choose protections: encryption, masking, tokenization.","Decide who holds the keys.","Plan retention, legal hold and destruction."],
exo:[["What is the difference between anonymization and pseudonymization?","<p>Anonymization is irreversible: the person can no longer be identified. Pseudonymization replaces the identifier but remains reversible with information kept separately; the data stays personal.</p>"]],
piege:["Believing a simple delete really erases data in the cloud.","Confusing hashing (one way) and encryption (reversible with the key)."]},
{voc:[["Hypervisor","Software running several virtual machines on one server."],["Management plane","Console and APIs that administer the cloud environment."],["Vendor lock-in","Difficulty leaving a provider."],["RTO / RPO","Target recovery time / maximum acceptable data loss."]],
ex:`<p>Assurances Kora protects its cloud admin console with MFA, restricts allowed addresses and sends all logs to a separate, read-only account.</p>`,
steps:["Inventory components (physical, network, compute, storage, management).","Protect the management plane first.","Analyse infrastructure risks.","Design continuity (multi-zone, multi-region).","Test the recovery plan."],
exo:[["Why is the management plane the most sensitive target?","<p>Because it allows creating, changing or deleting everything. An attacker who gets in controls the whole environment.</p>"]],
piege:["Having a DRP that was never tested.","Forgetting vendor lock-in risk."]},
{voc:[["SSDLC","Development lifecycle building security into every stage."],["SAST / DAST","Source code testing / testing the running application."],["SBOM","Inventory of a software's components."],["API gateway","Entry point that controls and filters API calls."]],
ex:`<p>Kora's claims application uses a vulnerable open-source library. Thanks to its SBOM and composition analysis, the team identifies all affected applications within an hour.</p>`,
steps:["Train developers.","Model threats from design.","Test: SAST, DAST, SCA, penetration.","Secure the CI/CD pipeline.","Manage secrets in a vault."],
exo:[["A database password is written in the source code. What do you recommend?","<p>Remove it, rotate it, and use a secrets management service or an identity role instead.</p>"]],
piege:["Testing security only at the end of the project.","Ignoring open-source components in use."]},
{voc:[["HSM","Hardware device protecting encryption keys."],["Chain of custody","Record of who handled evidence and when."],["SIEM","Tool centralizing and correlating logs."],["Just in time","Admin access granted only for the time needed."]],
ex:`<p>A compromised virtual server at Kora will be deleted automatically at day's end. Before that, the team copies its disk and memory, hashes the copy and records who handles it.</p>`,
steps:["Harden images and secure administration.","Build security into ITIL processes.","Centralize logs in a SIEM.","Provide in the contract for evidence access.","Follow incident response steps."],
exo:[["Why is investigation harder in the cloud?","<p>Environments are ephemeral, data is distributed, access to provider hardware is limited and several laws may apply.</p>"]],
piege:["Deleting a compromised resource before preserving evidence.","Forgetting notification deadlines to relevant parties."]},
{voc:[["Data sovereignty","Data is subject to the laws of the country where it resides."],["Legal hold","Obligation to keep data related to litigation."],["SOC 2 type 2","Report on design and effectiveness of controls over a period."],["Processor","Organization processing data on behalf of the controller."]],
ex:`<p>Kora wants to store policyholders' health data in a region outside Africa. The lawyer checks national law, transfer rules and plans suitable contract clauses.</p>`,
steps:["Identify applicable laws (country of data, customers, provider).","Distinguish controller and processor.","Rely on the provider's assurance reports.","Negotiate key contract clauses.","Integrate the cloud into risk management."],
exo:[["Is a SOC 2 type 1 report enough to know whether controls worked all year?","<p>No. Type 1 covers design at a date. Type 2 covers design and effectiveness over a period.</p>"]],
piege:["Believing outsourcing transfers accountability.","Confusing SOC 1 (financial controls) and SOC 2 (security, availability, confidentiality…)."]}
], true);
})();
