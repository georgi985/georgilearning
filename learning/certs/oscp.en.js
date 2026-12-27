/* OffSec OSCP and OSCP+ (PEN-200): English version of the course. Same module order as oscp.js.
   Original content written for revision; it does not reproduce OffSec's official material. High-level methodology and legal labs only. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const LEGAL = '<div class="box tip"><h4>Golden rule</h4><p>Everything described here is practised only in your own lab or on a training platform that authorises it. Testing a system without its owner\'s written permission is a criminal offence, even "just to see".</p></div>';

const modules = [
{ day:"Basics", title:"OSCP and OSCP+: the certification, the law and ethics", html: `
<p class="lead">OSCP is the reference hands-on penetration testing certification. You cannot pass it by memorising answers: you must compromise real machines in a proctored lab, then write a professional report.</p>
<h2>OSCP or OSCP+: one exam, two credentials</h2>
<p>Since 1 November 2024, OffSec awards <b>two credentials</b> to anyone who passes the PEN-200 exam:</p>
${T(["Credential","Validity","What to know"],[
["OSCP","Lifetime","The historical credential. It never expires."],
["OSCP+","3 years","Same exam, same level. The only difference is the expiry date, which shows the skills are current. It can be renewed (see the \"Exam format\" page)."]])}
<p>So there are <b>not two courses</b> to follow or two exams to pass: this course prepares for both at once. If OSCP+ is not renewed, it expires but OSCP remains. People who passed before 1 November 2024 keep OSCP alone, without the "+".</p>
<div class="box key"><h4>Why OSCP+ exists</h4><p>Recruiters and some regulators want recent proof. A credential that expires every 3 years shows the holder has kept up to date. In job ads, "OSCP" and "OSCP+" refer to the same skill.</p></div>
<h2>What the exam measures</h2>
<p>The exam lasts 23 hours and 45 minutes. You get access to a network of vulnerable machines: 3 standalone machines and a small Active Directory domain of 3 machines. You must gain access, escalate privileges, then deliver a report within the following 24 hours. The points breakdown is on the "Exam format" page.</p>
<p>OffSec's motto is "Try Harder": search, fail, try again with method. Above all, the exam checks your <b>methodology</b> and your ability to document.</p>
<h2>The legal framework: authorisation first</h2>
<p>A penetration test is an <b>authorised</b> attack. Without permission, the same actions are offences: unauthorised access to a system, remaining in it, tampering with data. In Senegal, law no. 2008-11 on cybercrime, incorporated in the Penal Code, punishes these acts; most countries have equivalent laws.</p>
<p>A professional test always rests on signed documents:</p>
${T(["Document","Role"],[
["Authorisation letter","The system owner authorises the test in writing, names the testers and the dates."],
["Scope","Precise list of authorised addresses, applications and accounts. Anything not listed is forbidden."],
["Rules of engagement (RoE)","Hours, forbidden techniques (denial of service, social engineering…), emergency contacts, what to do if sensitive data is found."],
["Non-disclosure agreement","The tester commits to protect everything they see."]])}
${LEGAL}
<h2>The tester's ethics</h2>
<ul><li>Stay strictly within scope, even if a neighbouring target looks "easy".</li><li>Do not view or copy more data than needed to prove the flaw.</li><li>Alert the client immediately if you discover a real ongoing compromise or a serious risk.</li><li>Leave nothing behind: remove test accounts and files, document what remains.</li><li>Never keep or reuse client credentials after the engagement.</li></ul>
<h2>Why an IT auditor cares</h2>
<p>An auditor does not necessarily run penetration tests, but must be able to read a test report, judge whether the scope was sufficient, whether critical flaws were fixed and whether the provider worked with authorisation. Understanding the OSCP approach makes these reviews much stronger.</p>
`},

{ day:"Basics", title:"Building a legal lab", html: `
<p class="lead">You learn penetration testing the way you learn to fly: in a simulator. Your lab is the place where you are allowed to break everything.</p>
<h2>Two legal ways to practise</h2>
${T(["Option","Examples","Advantages","Limits"],[
["Online platforms","The PEN-200 course labs and OffSec Proving Grounds, TryHackMe, Hack The Box","Ready-made, legal machines, ranked by difficulty, often with write-ups","Subscription, VPN connection required"],
["Personal lab","Intentionally vulnerable machines downloaded from recognised sources (for example VulnHub) or a small test Windows domain","Free, full control, ideal to understand Active Directory","Needs a fairly powerful computer and setup time"]])}
<div class="box key"><h4>A simple rule</h4><p>You only attack what you own or what a platform explicitly gives you as a target. An IP address "found by chance" is never a target.</p></div>
<h2>Architecture of a personal lab</h2>
<ol>
<li><b>A hypervisor</b> on your computer (VirtualBox, VMware or Hyper-V) to run several virtual machines.</li>
<li><b>An attack machine</b>: Kali Linux, the distribution used by OffSec, which already contains the course tools.</li>
<li><b>Target machines</b>: one or two vulnerable Linux and Windows machines, then later a Windows Server domain controller and a client workstation to reproduce Active Directory.</li>
<li><b>An isolated network</b>: "host-only" or internal network mode. Vulnerable targets must never be exposed to the Internet or to your home network.</li>
<li><b>Snapshots</b> before each exercise, to return to a clean state in one click.</li>
</ol>
<h2>Minimum hardware</h2>
<p>For 3 virtual machines at once: 16 GB of RAM recommended, a recent 4-core processor, 150 GB of free disk space. With 8 GB, work mostly on online platforms.</p>
<h2>Note-taking: your second tool</h2>
<p>Successful candidates all have a note system. For each machine: address, services found, leads tried (even failed ones), credentials obtained, screenshots, and what you learned. A structured note tool (Obsidian, CherryTree, Joplin or a simple Markdown folder) is enough.</p>
<div class="box tip"><h4>Tip</h4><p>Write your notes as if a colleague had to redo your work without you. That is exactly what the exam report requires.</p></div>
${LEGAL}
`},

{ day:"Method", title:"Penetration testing methodology", html: `
<p class="lead">Beginners look for "the magic tool". Professionals follow a method, phase by phase, and always know which step they are at.</p>
<h2>The phases of a test</h2>
${T(["Phase","Question to ask","Expected result"],[
["1. Preparation","What am I allowed to test, when, and how?","Signed authorisation, scope, rules of engagement"],
["2. Reconnaissance","What exists?","List of visible machines and services"],
["3. Enumeration","What do these services tell me?","Versions, accounts, shares, pages, configurations"],
["4. Vulnerability analysis","Which weaknesses are plausible?","Prioritised list of leads (CVE, misconfiguration, weak password)"],
["5. Exploitation","Can I prove the flaw?","A first foothold (limited user)"],
["6. Privilege escalation","Can I become administrator?","root or SYSTEM access on the machine"],
["7. Post-exploitation and lateral movement","What can I reach next?","New credentials, access to other machines, to the domain"],
["8. Reporting","How does the client fix it?","Clear, reproducible report with recommendations"]])}
<p>These phases draw on public frameworks such as PTES and the NIST testing guide (SP 800-115). Looping is common: a new foothold brings you back to enumeration, this time from the inside.</p>
<h2>Enumerate, then enumerate again</h2>
<p>Most OSCP failures come from incomplete enumeration, not lack of technique. When stuck, the right reaction is almost always to step back: have I looked at <b>all</b> the ports, <b>all</b> the pages, <b>all</b> the readable files?</p>
<div class="box key"><h4>The 30-minute rule</h4><p>If a lead yields nothing after about 30 to 45 minutes, note where you are and move to the next. You will come back with fresh eyes.</p></div>
<h2>Types of tests</h2>
${T(["Type","What the tester knows","Example"],[
["Black box","Nothing, like an external attacker","Testing a website from its name only"],
["Grey box","Some things: a user account, a network diagram","Testing a banking app with a test customer account"],
["White box","Everything: source code, configurations","In-depth review before go-live"],
["Assumed breach","You start from an already \"stolen\" account","The Active Directory part of the OSCP+ exam starts this way"]])}
<h2>Think like a defender</h2>
<p>Every flaw found must become a recommendation: fix, configure, monitor. A good tester also explains <b>why</b> the flaw exists (no patch process, default password never changed): that is what management remembers and what the auditor will check next.</p>
`},

{ day:"Method", title:"Reconnaissance and enumeration", html: `
<p class="lead">Before trying a door, you walk around the building. Reconnaissance draws the map; enumeration reads every sign on it.</p>
<h2>Passive and active reconnaissance</h2>
${T(["","Passive","Active"],[
["Principle","Collect public information without touching the target","Query the target directly"],
["Examples","Company website, job ads (which reveal technologies), public DNS records, known leaks","Discovering live hosts, open ports, services"],
["Risk of detection","None","Real: the target can see the requests"]])}
<p>Open-source research is called OSINT. In the exam the network is closed: active reconnaissance is what matters most.</p>
<h2>Ports and services</h2>
<p>An open port is a door to a service: website, file share, database, remote access. A port scanner such as Nmap (a free tool allowed in the exam) shows which ports answer and, often, which software and version run behind them.</p>
<ol><li>Start with a quick discovery of the most common ports to get leads fast.</li><li>In parallel, run a full discovery of all TCP ports: important services sometimes hide on an unusual port.</li><li>Do not forget UDP, slower to analyse but sometimes decisive (SNMP for example).</li><li>For each open port, identify the service and its version.</li></ol>
<h2>What each service family can reveal</h2>
${T(["Service","Questions to ask"],[
["Web (HTTP/HTTPS)","Which application? Which CMS and version? Are there hidden pages, an admin page, forgotten backup files?"],
["File sharing (SMB, NFS, FTP)","Can you connect without a password? Which files are readable? Do they contain credentials?"],
["Directory (LDAP, DNS)","Which user, group and machine names are visible?"],
["Remote access (SSH, RDP, WinRM)","Which accounts could log in if a password is found?"],
["Databases","Is the default account active? Is the service exposed when it should not be?"],
["SNMP","Does the default community allow reading the configuration, processes, accounts?"]])}
<h2>From version to vulnerability</h2>
<p>A precise version is valuable information: compare it with public vulnerability databases (CVE, Exploit-DB, vendor advisories). An old version is not necessarily vulnerable, and a recent one may be misconfigured: verify, do not assume.</p>
<div class="box tip"><h4>Common trap</h4><p>Jumping on the first vulnerable service found. Finish enumerating the whole machine before exploiting: the simplest lead is often elsewhere (a readable configuration file, a reused password).</p></div>
<div class="box key"><h4>Defence side</h4><p>Fewer exposed services means fewer doors. Classic recommendations: close unused ports, hide version banners, disable anonymous access, monitor port scans.</p></div>
${LEGAL}
`},

{ day:"Techniques", title:"Web applications", html: `
<p class="lead">The web is the most common way in, in the exam as in real life. You must recognise the main families of flaws, understand their cause and know how to fix them.</p>
<h2>How to work on a web application</h2>
<ol><li>Browse the application normally through an intercepting proxy (Burp Suite Community, allowed in the exam) to see every request.</li><li>Map it: pages, forms, parameters, authenticated areas, unlinked files and directories.</li><li>Identify the technology and version (CMS, framework, server).</li><li>For each user input, ask: how does the application handle what I send?</li></ol>
<h2>The main families of flaws</h2>
<p>The OWASP Top 10 lists the most common web risks. Those that come up most in penetration tests:</p>
${T(["Family","Cause","Fix"],[
["SQL injection","The application pastes user input into an SQL query","Parameterised queries, low-privilege database accounts"],
["Command injection","Input is passed to the operating system","Never pass input to the system; strict allow-list"],
["XSS (cross-site scripting)","Input is returned in the page without being neutralised","Output encoding, CSP policy"],
["Directory traversal and file inclusion","A parameter chooses a file without checks","Fixed list of allowed files, normalised paths"],
["Dangerous file upload","The application accepts and executes any file","Check type and content, store outside the web root, rename"],
["Weak authentication","Default passwords, no attempt limit","MFA, lockout, removal of default accounts"],
["Broken access control","The application does not check that the user may access the requested object","Server-side authorisation check on every request"]])}
<div class="box key"><h4>The common idea</h4><p>Almost all these flaws come from the same sin: <b>trusting what the user sends</b>. Any data coming from the browser must be treated as hostile and validated server-side.</p></div>
<h2>CMS and third-party components</h2>
<p>Many sites run on a CMS (WordPress, Joomla, Drupal…) and plugins. One outdated plugin is enough to compromise the server. Enumerating plugin versions is therefore as important as the CMS version itself.</p>
<h2>Exam rules</h2>
<p>Automatic exploitation tools such as sqlmap are <b>forbidden</b> in the exam: you must understand the flaw and demonstrate it yourself. It is excellent practice, because at work understanding is what lets you explain the fix.</p>
${LEGAL}
`},

{ day:"Techniques", title:"Known vulnerabilities, public exploits and passwords", html: `
<p class="lead">Once a weakness is spotted, you must demonstrate it without breaking the system. The two most frequent sources of access: an unpatched known vulnerability and a weak or reused password.</p>
<h2>Known vulnerabilities</h2>
<p>Each public vulnerability gets a CVE identifier and a CVSS severity score from 0 to 10. Databases such as Exploit-DB publish demonstration code (a proof of concept, PoC).</p>
<ol><li>Check that the target's version is really affected (not just "close").</li><li><b>Read and understand</b> the code before running it: it may contain addresses to change, deliberate errors, or even a trap that attacks your own machine.</li><li>Adapt the code to your target (address, port, path) in your lab.</li><li>Prefer a non-destructive demonstration: prove access, do not destroy.</li><li>Record the source and every change precisely for the report.</li></ol>
<div class="box tip"><h4>Careful</h4><p>Some kernel or service exploits can crash the machine. In the exam you have a limited number of reverts: keep these risky leads for last.</p></div>
<h2>Metasploit and the exam</h2>
<p>Metasploit is a well-known exploitation framework. In the exam, its exploit modules and Meterpreter are allowed on <b>one</b> machine only, of your choice. It must not be used for pivoting. Hence the value of learning to work without it too.</p>
<h2>Password attacks: the concepts</h2>
${T(["Technique","Principle","Defence"],[
["Default passwords","The vendor's \"admin/admin\" account was never changed","Change at installation, equipment inventory"],
["Reuse","The same password is used on several accounts or machines","Unique passwords, password vault, LAPS on Windows"],
["Online attack","Repeated attempts against a login service","Lockout, rate limiting, MFA"],
["Password spraying","One common password tried against many accounts, to avoid lockout","Ban common passwords, monitor distributed failures"],
["Offline cracking","You obtain a hash and try to recover the password on your own machine","Slow, salted hashing algorithms, long passwords"]])}
<div class="box key"><h4>Remember</h4><p>A password found in a file or a database must <b>always</b> be tried elsewhere, on the other accounts and machines in scope. Reuse is one of the most rewarding leads, in the exam as in companies.</p></div>
<h2>Client-side attacks and antivirus</h2>
<p>PEN-200 also covers attacks that target the user (booby-trapped document, link) and the principles of antivirus evasion. Above all, remember the defences: awareness, blocking macros from the Internet, attachment filtering, EDR, application allow-listing.</p>
${LEGAL}
`},

{ day:"Techniques", title:"Privilege escalation on Linux and Windows", html: `
<p class="lead">The first foothold often gives a limited account ("local.txt"). Privilege escalation means finding the configuration weakness that lets you become root or administrator ("proof.txt").</p>
<h2>The approach, the same on both systems</h2>
<ol><li><b>Who am I?</b> User, groups, special privileges.</li><li><b>Where am I?</b> System, version, installed patches, architecture, network.</li><li><b>What is running?</b> Services, processes, scheduled tasks, installed software.</li><li><b>What can I read or modify?</b> Configuration files, scripts, backups, histories.</li><li><b>Are there secrets?</b> Passwords in files, variables, local databases.</li><li>Compare each finding with known flaw families, then test the simplest first.</li></ol>
<p>Automated enumeration scripts exist and are allowed: they speed up collection, but you must interpret the output.</p>
<h2>Flaw families on Linux</h2>
${T(["Family","Idea","Fix"],[
["Overly broad sudo rights","The user can run a program as root, and that program lets you break out","Least privilege in the sudo configuration"],
["SUID binaries","A program runs with its owner's (root) rights","Remove unnecessary SUID bits"],
["Scheduled tasks (cron)","root regularly runs a script the user can modify","Strict permissions on scripts"],
["Readable sensitive files","Backups, keys, cleartext passwords","Permissions, secret vaults"],
["Unpatched kernel","A kernel flaw gives root","Patch management"]])}
<h2>Flaw families on Windows</h2>
${T(["Family","Idea","Fix"],[
["Misconfigured services","A SYSTEM service whose executable or path the user can modify","Folder permissions and quoted paths"],
["Dangerous privileges","Some privileges given to service accounts allow impersonating SYSTEM","Dedicated service accounts, minimal privileges"],
["Stored passwords","Installation files, scripts, history, credential managers","Never store cleartext passwords"],
["Scheduled tasks and vulnerable applications","Same principles as on Linux","Inventory and updates"],
["Missing patches","A known system flaw gives SYSTEM","Patch management (WSUS, Intune…)"]])}
<div class="box key"><h4>The reflex</h4><p>The most frequent escalation flaws are <b>configuration mistakes</b>, not sophisticated bugs. Look first at what the administrator set up badly, and only then at kernel exploits.</p></div>
<div class="box tip"><h4>For the exam</h4><p>The proof file must be read from an interactive shell, with the screenshot also showing the machine's IP address. A screenshot taken from a web shell earns no points.</p></div>
${LEGAL}
`},

{ day:"Techniques", title:"Lateral movement, pivoting and tunnelling", html: `
<p class="lead">In a real network, the compromised machine is only a stepping stone. Lateral movement means using what you find there to reach other machines, sometimes invisible from outside.</p>
<h2>The concepts</h2>
${T(["Concept","Simple explanation"],[
["Lateral movement","Moving from one machine to another within the same network, often with recovered credentials."],
["Pivoting","Using a compromised machine as a relay to reach an internal network you cannot see directly."],
["Tunnelling","Carrying your traffic inside an allowed connection (for example SSH or HTTP) to get past a firewall."],
["Port forwarding","Making an internal service reachable from your attack machine through the relay machine."]])}
<h2>The approach</h2>
<ol><li>On the compromised machine, look at its <b>network interfaces</b>: is it connected to another subnet?</li><li>Collect the <b>credentials</b> present (files, memory, configurations) and note what they could be used for.</li><li>Discover internal network machines from the relay machine.</li><li>Set up the relay (tunnel or forwarding) and restart enumeration from scratch on the new targets.</li><li>Document every hop: from which machine, with which credential, to which machine.</li></ol>
<div class="box key"><h4>Mental map</h4><p>Draw the network as you go: your machine, the relay machine, the new subnets. In the exam, the Active Directory part often requires hopping from machine to machine.</p></div>
<h2>Defence side</h2>
<ul><li><b>Segmentation</b>: a user workstation should not reach critical servers directly.</li><li><b>Separate administration accounts</b> per tier (workstations, servers, domain) so that a stolen credential does not open everything.</li><li><b>Monitoring</b> of unusual connections between machines (SIEM, EDR).</li><li><b>Egress filtering</b> to limit tunnels to the outside.</li></ul>
<p>For the auditor, segmentation and privileged account management are two key controls to test: they are what stops lateral movement.</p>
<h2>What about the cloud?</h2>
<p>The recent version of PEN-200 adds an introduction to enumeration and misconfigurations in a cloud environment (AWS): public storage, overly broad IAM rights, access keys left in code. The logic stays the same: enumerate, find the misconfiguration, demonstrate, recommend.</p>
${LEGAL}
`},

{ day:"Active Directory", title:"Active Directory: understanding and testing a domain", html: `
<p class="lead">Active Directory manages accounts and rights in most Windows-based companies. In the exam it is worth 40 points out of 100: impossible to ignore.</p>
<h2>The building blocks of Active Directory</h2>
${T(["Element","Role"],[
["Domain","Set of accounts, groups and machines managed together (example: banque-lagune.local)."],
["Domain controller (DC)","Server that stores the directory and authenticates everyone. Compromising it means compromising the domain."],
["Users and groups","Rights are often granted by group: \"Domain Admins\" is the most powerful."],
["Service accounts","Accounts used by applications; often old, with passwords that never expire."],
["GPO (Group Policy Objects)","Rules pushed to workstations and servers."],
["Kerberos and NTLM","The two authentication protocols. Kerberos works with tickets issued by the DC."]])}
<h2>The exam scenario: assumed breach</h2>
<p>Since November 2024, the Active Directory part starts with a provided <b>standard user account</b>, as if an employee's credentials had been stolen. The goal is full domain compromise through 3 machines (10 + 10 + 20 points, partial points possible).</p>
<h2>The approach</h2>
<ol><li><b>Enumerate the directory</b> with the provided account: a plain user can read a lot (users, groups, machines, account descriptions, password policies).</li><li><b>Map the paths</b>: who is administrator of which machine, which nested groups give which rights. Relationship visualisation tools help see the path to "Domain Admins".</li><li><b>Look for classic weaknesses</b> (table below).</li><li><b>Pivot</b>: each new credential or local admin access opens a new enumeration step.</li><li><b>Reach the domain controller</b> and document the full chain.</li></ol>
${T(["Weakness family","Idea","Defence"],[
["Weak and reused passwords","The same local administrator password on every machine","LAPS, strong password policy"],
["Service accounts with an SPN","A user can request a service ticket and try to crack the account's password offline","Long random passwords, group managed service accounts (gMSA)"],
["Accounts without Kerberos pre-authentication","Dangerous option that exposes data crackable offline","Keep pre-authentication enabled"],
["Excessive delegated rights (ACL)","A group can modify a sensitive object (reset an admin password)","Regular review of delegations"],
["Credentials in memory","An administrator logged on to a compromised workstation leaves reusable traces","Tiered administration model, LSASS protection, Credential Guard"],
["Shares and scripts","Passwords in logon scripts or readable shares","Share reviews, never cleartext secrets"]])}
<div class="box key"><h4>For the auditor</h4><p>The same points are checked in audits: number of "Domain Admins", service accounts and the age of their passwords, inactive accounts, delegations, LAPS deployment. A successful AD penetration test almost always points to an access management weakness.</p></div>
<div class="box tip"><h4>Practise</h4><p>Build your own small domain (one DC and one workstation) in your lab, or use the PEN-200 AD labs and training platforms. Adding a detection tool (for example Wazuh) to the lab also shows the traces each step leaves, from the defender's side.</p></div>
${LEGAL}
`},

{ day:"Exam", title:"The report and exam strategy", html: `
<p class="lead">In the OSCP, a compromised machine without proof or explanation is worth nothing. The report is part of the exam, and it is also the deliverable the client pays for in real life.</p>
<h2>Structure of a penetration test report</h2>
${T(["Part","Content"],[
["Executive summary","One page: what was tested, overall risk level, the 3 to 5 major findings, priorities. No jargon."],
["Scope and method","Dates, targets, type of test, limits."],
["Detailed findings","For each flaw: description, severity, affected machines, evidence (screenshots), steps to reproduce, impact, recommendation."],
["Appendices","Technical details, service lists, references (CVE, articles)."]])}
<p>For the exam: a PDF in a .7z archive with a required name, uploaded within 24 hours after the exam ends. Every step must be <b>reproducible</b>: a grader must be able to retrace your path. Screenshots of local.txt and proof.txt must show the file contents and the machine's IP address, from an interactive shell. Insufficient documentation can bring a machine's points down to zero, and missing screenshots are not requested afterwards.</p>
<h2>Rules to know by heart</h2>
<ul>
<li>Exam proctored by webcam and screen sharing for its whole duration.</li>
<li>Metasploit (exploit modules, Meterpreter): on one machine only. Its payload generator and listener remain usable everywhere.</li>
<li>Forbidden: commercial tools (Burp Pro, Metasploit Pro), automatic exploitation tools (sqlmap), mass vulnerability scanners (Nessus), spoofing, and any conversational AI or LLM.</li>
<li>No outside help: you may search for information, not ask someone.</li>
<li>Limited number of machine reverts.</li>
</ul>
<h2>A time management strategy</h2>
${T(["When","Action"],[
["First hour","Start discovery on all targets, read the instructions, prepare the report template."],
["Then","Start with the Active Directory part (40 points, chained) or with the standalone machine that looks easiest, depending on your profile."],
["Every 2 hours","10-minute break, water, and update notes and screenshots."],
["Night","Sleep a few hours if you already have points: a rested mind gets unstuck faster."],
["Last hours","Check that every proof is submitted in the control panel and all screenshots are taken."]])}
<div class="box key"><h4>Scoring: what changes on 1 December 2026</h4><p>Until 30 November 2026, you needed 70 points out of 100. For exams taken from 1 December 2026, OffSec uses a <b>scaled score</b>: each machine set has its own conversion, and 70 raw points are no longer a reliable target. OffSec's advice: attempt every objective, submit every proof and hand in a complete report.</p></div>
<h2>Using a report as an auditor</h2>
<ol><li>Check the authorisation and scope: were critical systems included?</li><li>Check the date: a test more than a year old no longer reflects current risk.</li><li>Follow critical and high findings through to remediation, with evidence (retest).</li><li>Link root causes to IT general controls: patching, access management, configuration.</li></ol>
`}
];

const exam = `
<p class="lead">OffSec's OSCP (Offensive Security Certified Professional) is a 100% hands-on exam. Passing it grants at the same time OSCP, valid for life, and OSCP+, valid for 3 years. Check up-to-date information on offsec.com before registering.</p>
<div class="grid">
<div class="card"><span class="stat">23 h 45</span><span class="t">hands-on exam</span><span class="d">Continuously proctored</span></div>
<div class="card"><span class="stat">+ 24 h</span><span class="t">for the report</span><span class="d">PDF in a .7z archive</span></div>
<div class="card"><span class="stat">100</span><span class="t">raw points</span><span class="d">3 machines (60) + Active Directory (40)</span></div>
</div>
<h2>Points breakdown</h2>
<div class="tablewrap"><table><thead><tr><th>Part</th><th>Points</th><th>Detail</th></tr></thead><tbody>
<tr><td>3 standalone machines</td><td class="num">3 × 20</td><td>10 points for initial access (local.txt), 10 for privilege escalation (proof.txt)</td></tr>
<tr><td>Active Directory set (3 machines)</td><td class="num">40</td><td>10 + 10 + 20; starts with a provided user account; partial points possible</td></tr>
</tbody></table></div>
<p>Bonus points for course exercises were removed in November 2024. Until 30 November 2026, the threshold was 70 points. From 1 December 2026, the result is a <b>scaled score</b> depending on the machine set received: there is no longer a single raw-point threshold. Format, duration and rules do not change. Results by email within 15 business days.</p>
<h2>OffSec offers (public prices seen in December 2026)</h2>
<div class="tablewrap"><table><thead><tr><th>Offer</th><th>Content</th><th>Indicative price</th></tr></thead><tbody>
<tr><td>Course + exam</td><td>90 days of access to the PEN-200 course and labs, 1 attempt</td><td class="num">$1,749</td></tr>
<tr><td>Learn One</td><td>1 year of access to the course and labs, 2 attempts</td><td class="num">about $2,199 to $2,749 per year</td></tr>
<tr><td>Exam only</td><td>1 attempt, no course material</td><td class="num">$1,699</td></tr>
</tbody></table></div>
<p>No formal prerequisites. OffSec recommends solid TCP/IP networking basics, Windows and Linux administration, and Bash or Python scripting. The course advertises 20+ modules, 300+ hours of content and 9 challenge labs, 3 of them close to the exam.</p>
<h2>Renewing OSCP+ (every 3 years)</h2>
<ul><li>Pass the recertification exam within the 6 months before expiry;</li><li>or pass an OffSec certification of equal or higher level in the same family (OSWA, OSWE, OSEP, OSED, OSEE), with the annual maintenance fee;</li><li>or complete OffSec's continuing professional education (CPE) programme.</li></ul>
<p>If OSCP+ expires, OSCP remains.</p>
<h2>Mapping to the site's modules</h2>
<div class="tablewrap"><table><thead><tr><th>Skill</th><th>Modules</th></tr></thead><tbody>
<tr><td>Framework, lab, method</td><td>1, 2, 3</td></tr>
<tr><td>Enumeration and web</td><td>4, 5</td></tr>
<tr><td>Initial access and passwords</td><td>6</td></tr>
<tr><td>Privilege escalation</td><td>7</td></tr>
<tr><td>Lateral movement and Active Directory (40 points)</td><td>8, 9</td></tr>
<tr><td>Report and strategy</td><td>10</td></tr>
</tbody></table></div>
<h2>What this site's mock exam is for</h2>
<p>The real exam contains no multiple-choice questions. The mock exam here checks that you master the method, the rules and the concepts; practice happens in legal labs. Aim for at least 80% before seriously tackling exam-like labs.</p>
<h2>16-week preparation plan (beginner)</h2>
<div class="tablewrap"><table><thead><tr><th>Weeks</th><th>Work</th></tr></thead><tbody>
<tr><td>1 to 3</td><td>Linux, Windows, networking basics; modules 1 to 3; build the lab</td></tr>
<tr><td>4 to 6</td><td>Modules 4 to 6; easy machines on training platforms</td></tr>
<tr><td>7 to 9</td><td>Module 7; one Linux and one Windows machine per week, escalation included</td></tr>
<tr><td>10 to 12</td><td>Modules 8 and 9; Active Directory labs</td></tr>
<tr><td>13 to 15</td><td>Exam-like challenge labs, timed, with a report</td></tr>
<tr><td>16</td><td>Module 10, rest, check hardware and rules</td></tr>
</tbody></table></div>
`;

const c = CERTS.find(x => x.id === "oscp");
c.en = { title:"OSCP and OSCP+ (PEN-200)", intro:"The hands-on penetration testing certification. One exam grants OSCP (lifetime) and OSCP+ (valid 3 years). This course explains the method step by step, in legal labs, without attack command sheets.", modules, exam };
})();
