/* OSCP / OSCP+: English version of the beginner track (same order as oscp-pas.js). Original content; fictional companies; no attack commands. */
PAS("oscp", [
/* o1 */
{voc:[
["Penetration test (pentest)","An <b>authorised</b>, controlled attack on a system to find its flaws before a real attacker does, then explain how to fix them."],
["Scope","The exact list of what you are allowed to test. Anything not on it is forbidden, even on the same network."],
["Rules of engagement","The \"match rules\": hours, forbidden techniques, people to call if something goes wrong."],
["OSCP / OSCP+","The same OffSec hands-on exam grants two credentials: OSCP, valid for life, and OSCP+, valid for 3 years and renewable."]],
ex:`<p>The fictional bank <b>Banque Lagune</b> wants its new online banking app tested. It signs with a firm:</p>
<ul><li>an <b>authorisation letter</b> signed by the CEO and the CISO;</li><li>a <b>scope</b>: the test web application and two servers, not the corporate website or the branch network;</li><li><b>rules of engagement</b>: tests from 8 pm to 6 am, no denial of service, call the CISO immediately if real customer data appears.</li></ul>
<p>A tester notices the corporate website looks vulnerable. They do not test it: they report it as an "out-of-scope observation".</p>`,
steps:[
"Before any action, check that a written authorisation exists and names you.",
"Read the scope and note what is included and excluded.",
"Read the rules of engagement: hours, prohibitions, emergency contacts.",
"During the test, stay in scope and record everything you do, with the time.",
"At the end, clean up (test accounts and files) and deliver a report."],
exo:[
["OSCP or OSCP+?",`<p>Awa passed the exam in March 2025 and has done nothing since. In April 2028, what does she hold?</p><p><b>Answer</b>: OSCP+ has expired (3 years), but she keeps OSCP for life. To regain the "+", she must pass the recertification exam or a higher-level OffSec certification.</p>`],
["In scope or not?",`<p>The scope lists 10.10.5.0/24. You find a server at 10.10.6.12 that answers. Can you test it?</p><p><b>Answer</b>: no. It is out of scope. You report it to the client, who will decide in writing whether to extend the authorisation.</p>`]],
piege:[
"Believing OSCP+ is a different or harder exam: it is the same exam.",
"Believing a \"public\" target is authorised: only the owner can authorise.",
"Forgetting that ethics (confidentiality, clean-up, alerting on a real compromise) is part of the job."]},

/* o2 */
{voc:[
["Virtual machine (VM)","A simulated computer inside your computer, thanks to a hypervisor."],
["Hypervisor","The software that runs virtual machines: VirtualBox, VMware, Hyper-V."],
["Host-only network","A closed virtual network: machines see each other and your computer, but not the Internet."],
["Snapshot","A picture of a VM's state, to return to it in one click."],
["Training platform","Online service providing legal vulnerable machines (OffSec Proving Grounds, TryHackMe, Hack The Box)."]],
ex:`<p>Moussa has a 16 GB RAM laptop. He installs VirtualBox, then:</p>
<ol><li>a Kali Linux VM (4 GB RAM);</li><li>an intentionally vulnerable Linux target VM downloaded from a recognised source (2 GB);</li><li>a host-only network shared by both;</li><li>a "clean" snapshot of the target.</li></ol>
<p>After each exercise, he restores the snapshot. When ready for Active Directory, he will add an evaluation Windows Server as domain controller and a Windows workstation.</p>`,
steps:[
"Install a hypervisor and check that virtualisation is enabled in the BIOS.",
"Create the Kali Linux VM from the official image.",
"Create an isolated network and connect Kali and the targets to it.",
"Take a snapshot of each target before starting.",
"Create a note template: one page per machine, with services, leads, proofs, lessons."],
exo:[
["Choosing the right network",`<p>Your vulnerable target is in "bridged" mode on your home Wi-Fi. Is that acceptable?</p><p><b>Answer</b>: no. It is visible to every device on the network and can be attacked or used as a stepping stone. Switch it to host-only or internal networking.</p>`]],
piege:[
"Exposing a vulnerable machine to the Internet or the home network.",
"Not taking snapshots and having to reinstall everything after a mistake.",
"Not taking notes: the report becomes impossible to write."]},

/* o3 */
{voc:[
["Reconnaissance","Finding what exists: machines, ports, services."],
["Enumeration","Querying each service in detail to extract useful information."],
["Exploitation","Demonstrating that a flaw gives access."],
["Privilege escalation","Going from a limited account to root or administrator."],
["Assumed breach","Scenario where you start from an already \"stolen\" account to see how far it leads."]],
ex:`<p>A lab target shows a website and a file share. Fatou follows the method:</p>
<ol><li><b>Reconnaissance</b>: two services found.</li><li><b>Enumeration</b>: the share holds a readable backup file; the site displays its CMS version.</li><li><b>Analysis</b>: the backup contains a password; the CMS version has a known CVE.</li><li><b>Exploitation</b>: she tries the simplest lead first, the password, on the admin page: access gained.</li><li><b>Escalation</b>: she restarts enumeration from the inside and finds a poorly protected scheduled task.</li><li><b>Report</b>: she documents each step with screenshots.</li></ol>`,
steps:[
"Write at the top of your notes which phase you are in.",
"Finish reconnaissance of all targets before exploiting one.",
"List the leads found during enumeration and rank them from simplest to riskiest.",
"Test one lead at a time and record the result.",
"After each new foothold, go back to enumeration."],
exo:[
["Put in order",`<p>Exploitation, reporting, enumeration, escalation, reconnaissance.</p><p><b>Answer</b>: reconnaissance, enumeration, exploitation, escalation, reporting.</p>`],
["Which type of test?",`<p>The client gives you the source code and configurations of its application. Which type of test?</p><p><b>Answer</b>: white box.</p>`]],
piege:[
"Exploiting the first lead found without finishing enumeration.",
"Spending hours on a single lead instead of applying the 30-to-45-minute rule.",
"Confusing reconnaissance (what exists) with enumeration (what it reveals)."]},

/* o4 */
{voc:[
["Port","A number (0 to 65535) identifying a service on a machine, like a door number."],
["Service","The software listening on a port: web server, file share, database."],
["Banner","The message a service shows on connection, often revealing its name and version."],
["OSINT","Open-source intelligence: public information, without touching the target."],
["TCP / UDP","The two main transport protocols. TCP sets up a connection; UDP sends without one, which makes it slower to analyse."]],
ex:`<p>A lab target answers on three TCP ports: a website, a file share and remote access. A full scan also reveals a fourth, unusual port hosting an admin page.</p>
<ul><li>The website shows a CMS version: check it against CVEs.</li><li>The share accepts anonymous connection: a "scripts" folder is readable.</li><li>The admin page on the unusual port is the most interesting lead: it was not visible with a quick scan.</li></ul>`,
steps:[
"Run a quick discovery of common ports to get first leads.",
"In parallel, run a discovery of all TCP ports, then the main UDP ports.",
"For each port: identify the service and its version, and note it.",
"For each service: ask the family questions (anonymous access? readable files? hidden pages? visible accounts?).",
"Compare each version with vulnerability databases, then rank the leads."],
exo:[
["Quick or full scan?",`<p>Your quick scan shows 2 ports. The full scan shows 4. Which do you study?</p><p><b>Answer</b>: all 4. Ports found only by the full scan are often those the administrator thought were "hidden".</p>`],
["Passive or active?",`<p>Is looking up the company's public domain name registry passive or active?</p><p><b>Answer</b>: passive; you do not touch the target.</p>`]],
piege:[
"Stopping at common ports.",
"Forgetting UDP.",
"Believing an old version is necessarily vulnerable without checking."]},

/* o5 */
{voc:[
["Intercepting proxy","Tool placed between your browser and the site, showing and letting you modify each request (for example Burp Suite Community)."],
["Parameter","Data sent to the site: form field, URL value, cookie."],
["Injection","User input is interpreted as code (SQL, system command)."],
["XSS","Cross-site scripting: the page returns input without neutralising it, and another user's browser runs it."],
["CMS","Content management system (WordPress, Joomla, Drupal) on which many sites run."]],
ex:`<p>The fictional intranet of <b>Assur-Sahel</b> lets you search a policy by number. The tester watches the request in the proxy and notices a special character in the number triggers a database error. They conclude a likely SQL injection, demonstrate it minimally in the lab and recommend:</p>
<ul><li>parameterised queries in the code;</li><li>a database account limited to reading policies;</li><li>generic error messages for the user.</li></ul>`,
steps:[
"Configure the browser to go through the intercepting proxy.",
"Browse the whole site like a normal user and let the proxy record.",
"List each parameter and what it seems to do (choose a file, search a database, display text).",
"For each parameter, ask which flaw family could apply.",
"Look up the versions of the CMS and its plugins.",
"For each flaw found, write the cause and the fix."],
exo:[
["Match flaw and fix",`<p>1. SQL injection; 2. XSS; 3. Dangerous upload. A. Output encoding; B. Parameterised queries; C. Type checks and storage outside the web root.</p><p><b>Answer</b>: 1-B, 2-A, 3-C.</p>`]],
piege:[
"Relying on an automatic tool: sqlmap is forbidden in the exam.",
"Forgetting the CMS plugins.",
"Testing only visible fields and forgetting cookies and hidden parameters."]},

/* o6 */
{voc:[
["CVE","Unique identifier of a public vulnerability."],
["CVSS","Severity score of a vulnerability, from 0 to 10."],
["PoC (proof of concept)","Code demonstrating that a flaw is exploitable."],
["Hash","Fingerprint of a password computed by an algorithm; the password itself is not stored."],
["Spraying","Trying the same common password against many accounts."]],
ex:`<p>In a lab, Ibrahima finds a file server whose version has a CVE scored 9.8. He reads the public PoC: it contains an IP address to replace and a path specific to another version. He adapts it, tests it on a snapshot and gains limited access. On the machine, he finds a configuration file with a password; he tries it on another lab machine's remote access account: it works. Conclusion for the report: missing patch <b>and</b> password reuse.</p>`,
steps:[
"Confirm the target's exact version.",
"Find the CVE and read the vendor advisory.",
"Read the whole PoC and understand each part.",
"Adapt it and test it first in your lab, on a snapshot.",
"Record the source, the changes and the result.",
"Retry every password found on the other accounts and machines in scope."],
exo:[
["Online or offline?",`<p>You obtained a file containing password hashes and try to recover them on your machine. Does account lockout get in your way?</p><p><b>Answer</b>: no, it is offline cracking. Only hash quality and password length slow it down.</p>`]],
piege:[
"Running a PoC without reading it.",
"Using Metasploit on several machines in the exam.",
"Forgetting to retry a found password elsewhere."]},

/* o7 */
{voc:[
["root / SYSTEM","The most powerful account on Linux (root) and on Windows (SYSTEM)."],
["sudo","Linux mechanism that lets a user run certain commands with root rights."],
["SUID","Special Linux permission: the program runs with its owner's rights."],
["Windows service","Program running in the background, often with SYSTEM rights."],
["Interactive shell","A command-line session where you type and get answers live (as opposed to a web shell)."]],
ex:`<p>On a Linux lab machine, Aminata has user access. She follows the approach:</p>
<ol><li><b>Who am I?</b> A user with no special group.</li><li><b>What is running?</b> A root scheduled task runs a backup script every minute.</li><li><b>What can I modify?</b> This script is writable by everyone.</li></ol>
<p>She demonstrates the escalation in her lab, reads proof.txt from an interactive shell and takes a screenshot with the IP address. Recommendation: the script must belong to root and be writable only by root.</p>`,
steps:[
"Identify the user, their groups and privileges.",
"Identify the system, its version and patches.",
"List services, processes, scheduled tasks and installed software.",
"Look for what is writable and for stored secrets.",
"Optionally run an automated enumeration script, then read its output carefully.",
"Test configuration mistakes first, kernel exploits last."],
exo:[
["Which lead first?",`<p>You have two leads: a kernel exploit that may crash the machine, and a readable backup file that seems to contain a password. Which do you test first?</p><p><b>Answer</b>: the backup file. It is risk-free and often enough.</p>`]],
piege:[
"Taking the proof.txt screenshot from a web shell: zero points.",
"Forgetting the IP address on the screenshot.",
"Jumping on kernel exploits before checking the configuration."]},

/* o8 */
{voc:[
["Lateral movement","Moving from one compromised machine to another."],
["Pivoting","Using a compromised machine as a relay to an internal network."],
["Tunnel","Carrying your traffic inside an allowed connection to get past filtering."],
["Segmentation","Splitting the network into zones separated by controls."],
["Subnet","A part of the network, identified by an address range."]],
ex:`<p>In a challenge lab, the compromised web machine has two network cards: one to the outside, one to an internal subnet invisible from Kali. Kofi finds a configuration file with the credentials of an internal database. He sets up a relay through the web machine, discovers the database server and connects with the credentials found. His network diagram, updated as he goes, goes straight into the report.</p>`,
steps:[
"On each compromised machine, list its interfaces and network routes.",
"Collect and note the credentials found, with their origin.",
"Set up a relay to the new subnet.",
"Restart reconnaissance and enumeration on the new targets.",
"Update the network diagram and the access chain."],
exo:[
["Which control would have stopped Kofi?",`<p><b>Answer</b>: segmentation preventing the web server from reaching the database directly (or only on the required port), and credentials not stored in clear in a readable file.</p>`]],
piege:[
"Using Metasploit to pivot in the exam: forbidden.",
"Not noting which credential opened which machine.",
"Forgetting to redo full enumeration from the relay machine."]},

/* o9 */
{voc:[
["Domain","Set of users, groups and machines managed by the same directory."],
["Domain controller (DC)","Server holding the directory and authenticating users."],
["Kerberos","Ticket-based authentication protocol used in Active Directory."],
["SPN","Name linking a service to an account. Such accounts can be targeted by offline cracking if their password is weak."],
["LAPS","Microsoft solution giving each machine a unique local administrator password."]],
ex:`<p>In the lab domain <b>lagune.local</b>, Mariama starts from a standard account. Enumerating the directory, she sees a service account with an SPN and a password unchanged since 2019. She demonstrates in her lab that this password is weak. This account is local administrator of a server; on that server, a domain administrator left a session open. She thus reaches the domain controller.</p>
<p>Her recommendations: long random password or gMSA for the service account, minimal rights, tiered administration model, LSASS protection.</p>`,
steps:[
"With the provided account, enumerate users, groups, machines and descriptions.",
"Spot privileged accounts and service accounts.",
"Map who is administrator of what, including through nested groups.",
"Test the classic weaknesses one by one, in the lab.",
"With each new access, restart enumeration.",
"Document the full chain up to the domain controller."],
exo:[
["Reading an audit finding",`<p>An audit finds 37 members in "Domain Admins" for a 400-employee company. What risk for a penetration test?</p><p><b>Answer</b>: the more administrators, the more machines where their credentials can be stolen. The path to the domain gets shorter. Recommendation: reduce to the strict minimum and separate administration accounts.</p>`]],
piege:[
"Neglecting AD when it is worth 40 points.",
"Thinking a standard user can read nothing in the directory.",
"Forgetting to document each intermediate step: AD points are partial."]},

/* o10 */
{voc:[
["Executive summary","One jargon-free page: risk level, major findings, priorities."],
["Reproducible","Someone else can redo exactly the same steps and get the same result."],
["Retest","A new test after remediation, to check that the flaw is really closed."],
["Scaled score","Scoring method used from 1 December 2026: the raw score is converted according to the machine set received."]],
ex:`<p>A typical finding, as it should appear in a report:</p>
<ul><li><b>Title</b>: password reused between an application and a remote access account.</li><li><b>Severity</b>: high.</li><li><b>Machines</b>: two lab servers.</li><li><b>Evidence</b>: screenshot of the configuration file (password masked), screenshot of the successful login.</li><li><b>Steps</b>: numbered, reproducible.</li><li><b>Impact</b>: access to internal data.</li><li><b>Recommendation</b>: unique passwords, secrets vault, review of configuration files.</li></ul>`,
steps:[
"Prepare the report template before the exam.",
"Take screenshots on the spot (proof contents and IP address).",
"Submit every proof in the control panel before the end.",
"Write the summary, then one finding per flaw, then the appendices.",
"Proofread: a grader must be able to redo each step.",
"Upload the correctly named archive within 24 hours."],
exo:[
["What is missing?",`<p>A screenshot shows the contents of proof.txt but not the IP address. What do you risk?</p><p><b>Answer</b>: losing that machine's points. OffSec does not ask again for a missing screenshot.</p>`]],
piege:[
"Leaving the report for the end without any screenshots taken during the exam.",
"Asking a conversational AI for leads during the exam: forbidden.",
"Aiming for exactly 70 raw points in an exam taken after 1 December 2026."]}
], true);
