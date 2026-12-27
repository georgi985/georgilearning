/* Acronym dictionary in English: additions for the OSCP / OSCP+ course. Same keys as sigles-oscp.js. */
SIGEN([
["OSCP+","Offensive Security Certified Professional Plus","The same credential as OSCP, awarded for the same exam since 1 November 2024, but valid for 3 years and renewable.","A candidate who passes in 2026 receives OSCP (lifetime) and OSCP+ (until 2029)."],
["PEN-200","Penetration Testing with Kali Linux (OffSec's PEN-200 course)","OffSec's official course preparing for OSCP and OSCP+: method, labs and exam.","The \"Learn One\" offer gives a year of access to PEN-200 and its labs."],
["OffSec","Offensive Security","US organisation that trains and certifies in penetration testing (OSCP, OSCP+, OSEP, OSWE…) and maintains Kali Linux.","OffSec publishes the OSCP exam rules in its help centre."],
["OSWA / OSWE / OSEP / OSED / OSEE","OffSec advanced certifications (web, evasion, exploitation)","OffSec certifications at or above OSCP level; passing one while OSCP+ is valid extends it.","An OSCP+ holder who passes OSEP extends their OSCP+."],
["PTES","Penetration Testing Execution Standard","Public framework describing the phases of a penetration test, from preparation to reporting.","A firm aligns its methodology with PTES and NIST SP 800-115."],
["RoE","Rules of Engagement","Document setting how a test runs: hours, forbidden techniques, emergency contacts, conduct if sensitive data is found.","\"No denial of service, tests from 8 pm to 6 am, call the CISO if real customer data appears.\""],
["PoC","Proof of Concept","A demonstration, often a small program, proving a vulnerability is really exploitable.","The PoC published with the CVE must be read and adapted before being tested in the lab."],
["LLM","Large Language Model","AI model that generates text; the engine of conversational assistants.","Using an LLM during the OSCP exam is forbidden: it counts as outside help."],
["PDF","Portable Document Format","File format that keeps a document's layout identical on every device.","The OSCP exam report is a PDF placed in a .7z archive."],
["AD","Active Directory","Microsoft's directory service managing accounts, groups, machines and rights on a Windows network.","In the OSCP+ exam, the 3-machine AD set is worth 40 points."],
["DC","Domain Controller","Server hosting the Active Directory directory and authenticating the domain's users and machines.","Compromising the DC means compromising the whole domain."],
["NTLM","NT LAN Manager","Older Microsoft authentication protocol, still present alongside Kerberos; weaker than Kerberos.","An AD review recommends reducing NTLM use in favour of Kerberos."],
["SPN","Service Principal Name","Identifier linking a service to an account in Active Directory; it lets Kerberos issue tickets for that service.","A service account with an SPN and a weak password can have its ticket cracked offline."],
["gMSA","Group Managed Service Account","Active Directory service account whose long, random password is managed and rotated automatically by the domain.","Replacing an old service account with a gMSA removes the weak-password risk."],
["LAPS","Local Administrator Password Solution","Microsoft solution giving each machine a unique, rotated local administrator password stored in the directory.","Without LAPS, one local admin password often opens every workstation."],
["LSASS","Local Security Authority Subsystem Service","Windows process that checks logons and keeps authentication secrets in memory.","Protecting LSASS (protected mode, Credential Guard) limits credential theft from memory."],
["SUID","Set User ID","Special Linux permission: a program runs with its owner's rights, often root, whoever launches it.","An unnecessary root-owned SUID program is a classic privilege escalation lead."],
["CMS","Content Management System","Software to build and manage a website without coding: WordPress, Joomla, Drupal.","One outdated WordPress plugin is enough to compromise the server."],
["NFS","Network File System","Network file sharing protocol, mainly used on Linux and Unix.","An NFS share open to the whole network can expose sensitive files."],
["WSUS","Windows Server Update Services","Microsoft server that distributes and controls Windows updates within a company.","The auditor checks in WSUS the share of workstations with up-to-date patches."],
["AWS","Amazon Web Services","Amazon's cloud platform: servers, storage, databases, identity management (IAM).","An AWS storage bucket made public by mistake exposes its files to everyone."],
["BIOS","Basic Input/Output System","Firmware that starts the computer and configures hardware, for example enabling virtualisation.","You sometimes need to enable virtualisation in the BIOS to run virtual machines."]
]);
SIGK({
"OSWA":["OffSec Web Assessor (évaluation d'applications web)","OffSec Web Assessor"],
"OSWE":["OffSec Web Expert (expert en exploitation web)","OffSec Web Expert"],
"OSEP":["OffSec Experienced Penetration Tester (testeur d'intrusion confirmé)","OffSec Experienced Penetration Tester"],
"OSED":["OffSec Exploit Developer (développement d'exploits)","OffSec Exploit Developer"],
"OSEE":["OffSec Exploitation Expert (expert en exploitation)","OffSec Exploitation Expert"]
});
