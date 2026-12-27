/* ISO/IEC 27001 Lead Auditor: English version of the course (original wording, clauses cited by number). */
(function(){
const C = s => '<span class="clause">' + s + '</span>';
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ day:"Day 1", title:"The ISMS and ISO/IEC 27001 from the auditor's point of view", html:`
<p class="lead">The auditor does not implement the ISMS: they check that it exists, that it is applied and that it works. To do that, they first need to speak the language of the standard. This module reviews the basics from the point of view of the person doing the checking.</p>
<h2>What an auditor does, in one sentence</h2>
<p>An auditor compares <b>what is</b> (the evidence they collect) with <b>what should be</b> (the audit criteria, for example the requirements of ISO/IEC 27001), then draws findings and a conclusion. The whole course flows from this idea.</p>
<h2>Basic notions to master</h2>
${T(["Notion","Simple definition","Why the auditor needs it"],[
["Confidentiality, integrity, availability","The three properties that information security protects.","Every finding should be linkable to a possible breach of one of them."],
["Asset","Information or associated item that has value (software, server, person, premises).","The auditor checks that the inventory exists and has owners."],
["Risk","Effect of uncertainty on objectives; in practice, likelihood combined with consequences.","The ISMS is risk-based: the auditor follows the thread risk → control → evidence."],
["Control","Measure that maintains or modifies a risk.","The auditor tests whether the control is properly designed AND whether it works."],
["Documented information","Information the organization must control and maintain, and the medium it is on.","It is the first source of evidence."]])}
<h2>The family of standards the auditor uses</h2>
${T(["Standard","Role for the auditor"],[
["<b>ISO/IEC 27001:2022</b> (+ Amendment 1:2024)","The <b>audit criteria</b>: the requirements (\"shall\") against which you audit and certify."],
["ISO/IEC 27002:2022","Detailed guide to the 93 controls. Helps understand a control, but it is not a requirement."],
["<b>ISO 19011:2018</b>","Guidelines for auditing any management system: principles, audit programme, conducting audits, auditor competence."],
["ISO/IEC 27007:2020","Supplements ISO 19011 for ISMS audits."],
["ISO/IEC TS 27008","Guidance for assessing information security controls (technical aspects)."],
["<b>ISO/IEC 17021-1:2015</b>","Requirements for bodies that audit and certify management systems (third-party audit)."],
["ISO/IEC 27006-1:2024","Additional requirements for bodies certifying ISMSs (competence, audit time)."]])}
<div class="box key"><h4>Remember for the exam</h4><p>You audit <b>against</b> ISO/IEC 27001 (criteria), <b>following</b> ISO 19011 (method), and a certification body works <b>under</b> ISO/IEC 17021-1 and ISO/IEC 27006-1 (rules for the body).</p></div>
<h2>Structure of ISO/IEC 27001:2022</h2>
${T(["Clause","Topic","Example auditor question"],[
["4","Context of the organization","How did you determine your issues and scope?"],
["5","Leadership","How does top management show its commitment?"],
["6","Planning","Show me your risk assessment method."],
["7","Support","How do you know this technician is competent?"],
["8","Operation","Is the risk treatment plan actually implemented?"],
["9","Performance evaluation","When was the last internal audit?"],
["10","Improvement","How do you handle a nonconformity?"]])}
<p>Clauses 4 to 10 are <b>all mandatory</b> for certification: none of them can be excluded. Only <b>Annex A</b> controls can be excluded, provided the exclusion is justified in the Statement of Applicability (SoA).</p>
<h2>Annex A in brief</h2>
${T(["Theme","Number of controls","Examples"],[
["5 Organizational","37","Policies, suppliers, incidents, cloud"],
["6 People","8","Screening, awareness, remote working"],
["7 Physical","14","Access to premises, clear desk, media"],
["8 Technological","34","Access rights, backup, logging, secure coding"]])}
<h2>Amendments and editions</h2>
<ul><li>The <b>2022</b> edition replaces the 2013 edition; the transition ended at the end of October 2025: a certificate against the old edition is no longer valid.</li><li><b>Amendment 1:2024</b> adds consideration of climate change to clauses 4.1 and 4.2. The auditor can therefore ask whether the organization has considered its relevance.</li></ul>
<div class="box tip"><h4>Classic trap</h4><p>An auditor never says \"you must apply 27002 control X in this way\". ISO/IEC 27002 contains recommendations (\"should\"): a nonconformity is always linked to an ISO/IEC 27001 requirement, an internal rule of the organization or a legal obligation.</p></div>
`},

{ day:"Day 1", title:"Requirements of clauses 4 to 10 and the expected evidence", html:`
<p class="lead">For each clause, the auditor must know <b>what the standard requires</b> and <b>what evidence</b> shows that the requirement is met. This table is your future checklist.</p>
<h2>Clause 4: context</h2>
${T(["Requirement (reworded)","Typical evidence"],[
[C("4.1") + " Internal and external issues","Context analysis, minutes of a management workshop, mention of climate (Amd 1)."],
[C("4.2") + " Interested parties and their requirements","List of interested parties, legal and contractual requirements retained."],
[C("4.3") + " Scope","Scope document: sites, activities, interfaces, justified exclusions."],
[C("4.4") + " Establishing and improving the ISMS","Map of ISMS processes and their interactions."]])}
<h2>Clause 5: leadership</h2>
${T(["Requirement","Typical evidence"],[
[C("5.1") + " Top management commitment","Resources granted, attendance at reviews, objectives aligned with strategy."],
[C("5.2") + " Information security policy","Approved, dated policy, communicated and available to interested parties."],
[C("5.3") + " Roles and authorities","Job descriptions, appointment of the ISMS manager, RACI matrix."]])}
<h2>Clause 6: planning</h2>
${T(["Requirement","Typical evidence"],[
[C("6.1.1") + " ISMS risks and opportunities","Register of risks and opportunities for the system itself."],
[C("6.1.2") + " Risk assessment","Documented method, acceptance criteria, reproducible results, risk owners."],
[C("6.1.3") + " Risk treatment","Treatment plan, SoA, approval of residual risk by owners."],
[C("6.2") + " Security objectives","Measurable objectives, owners, deadlines, monitoring."],
[C("6.3") + " Planning of changes","ISMS changes are planned (requirement added in 2022)."]])}
<h2>Clause 7: support</h2>
${T(["Requirement","Typical evidence"],[
[C("7.1") + " Resources","Budget, staff, tools."],
[C("7.2") + " Competence","Job descriptions, diplomas, certificates, training plans, appraisals."],
[C("7.3") + " Awareness","Programme, attendance lists, quizzes, simulated phishing campaigns."],
[C("7.4") + " Communication","Communication plan: what, when, to whom, how."],
[C("7.5") + " Documented information","Document control procedure, versions, approvals, access rights."]])}
<h2>Clause 8: operation</h2>
${T(["Requirement","Typical evidence"],[
[C("8.1") + " Operational planning and control","Processes applied, control of outsourced processes, controlled changes."],
[C("8.2") + " Risk assessment at planned intervals","Dated assessment reports, updated after a significant change."],
[C("8.3") + " Implementing treatment","Evidence that the treatment plan actions are done."]])}
<h2>Clause 9: performance evaluation</h2>
${T(["Requirement","Typical evidence"],[
[C("9.1") + " Monitoring and measurement","Dashboards: what to measure, how, when, who analyses."],
[C("9.2") + " Internal audit","Audit programme, reports, competence and independence of internal auditors."],
[C("9.3") + " Management review","Minutes with the required inputs and the decisions."]])}
<h2>Clause 10: improvement</h2>
${T(["Requirement","Typical evidence"],[
[C("10.1") + " Continual improvement","Improvement projects, trend of indicators."],
[C("10.2") + " Nonconformity and corrective action","Nonconformity register: correction, root cause analysis, corrective action, effectiveness check."]])}
<div class="box key"><h4>Mandatory documented information</h4><p>An auditor must be able to find: scope (4.3), policy (5.2), risk assessment and treatment processes (6.1.2, 6.1.3), SoA (6.1.3 d), objectives (6.2), evidence of competence (7.2), documents needed for operation (8.1), results of risk assessment and treatment (8.2, 8.3), monitoring results (9.1), audit programme and results (9.2), management review results (9.3), nonconformities and actions (10.2).</p></div>
<div class="box tip"><h4>Classic trap</h4><p>\"Documented\" does not mean \"applied\". A perfect procedure that is not followed is a nonconformity just as much as a missing procedure. The auditor always checks both.</p></div>
`},

{ day:"Day 1", title:"Auditing Annex A controls and the Statement of Applicability", html:`
<p class="lead">Annex A contains 93 controls. The auditor does not audit them all with the same depth: they start from the SoA and the risks, then sample.</p>
<h2>The SoA, the starting point</h2>
<p>The Statement of Applicability states, for each control: whether it is included, why (or why it is excluded) and whether it is implemented. The auditor checks that:</p>
<ul><li>all 93 controls are addressed, none forgotten;</li><li>every exclusion is justified (for example \"no in-house development\" for secure coding);</li><li>the controls included really follow from risk treatment;</li><li>the declared status (\"implemented\") matches what is observed.</li></ul>
<h2>Design and effectiveness</h2>
${T(["Test","Question","Example"],[
["Design","Can the control, as described, reduce the risk?","The policy requires an access review every 6 months by the business owner."],
["Implementation","Is it actually applied?","There are dated, signed reviews."],
["Effectiveness","Does it achieve its purpose?","The accounts of employees who left have actually been removed."]])}
<h2>Examples of evidence by theme</h2>
${T(["Control","How to audit it"],[
["A.5.15 to 5.18 Access and identities","Take a list of leavers, check account deactivation in the directory, compare dates."],
["A.5.19 to 5.22 Suppliers","Sample of contracts: security clauses, supplier assessment, service monitoring."],
["A.5.24 to 5.28 Incidents","Incident register, one incident traced end to end, lessons learned."],
["A.6.3 Awareness","Attendance lists, pass rates, annual plan."],
["A.7.2 Physical entry","Observe the entrance, badge log, visitor management."],
["A.8.13 Backup","Schedule, backup logs, evidence of a restore test."],
["A.8.15 Logging","Log configuration, retention period, alert review."],
["A.8.32 Change management","Sample of changes: request, approval, test, deployment."]])}
<h2>Suitable verification techniques</h2>
<ul><li><b>Document review</b> for design;</li><li><b>interview</b> to understand practice;</li><li>on-site <b>observation</b> (clear desk, server room);</li><li><b>technical verification</b>: viewing a configuration, a log or a console, always read-only and with the auditee's agreement;</li><li><b>re-performance</b>: redoing a control yourself on a sample.</li></ul>
<div class="box key"><h4>Remember for the exam</h4><p>An Annex A control that is implemented but not justified by the risk assessment is not a nonconformity in itself. However, a control needed to treat an identified risk that is missing or excluded without justification is one (clause 6.1.3).</p></div>
<div class="box tip"><h4>Classic trap</h4><p>The auditor does not run a penetration test or change any system during a certification audit. They observe, interview, view and sample.</p></div>
`},

{ day:"Day 2", title:"Fundamental audit concepts and principles", html:`
<p class="lead">This module corresponds to exam domain 3. It relies mainly on ISO 19011 and ISO/IEC 17021-1.</p>
<h2>Audit vocabulary</h2>
${T(["Term","Simple definition","Example"],[
["Audit","Systematic, independent and documented process for obtaining evidence and evaluating it objectively against criteria.","ISO/IEC 27001 certification audit."],
["Audit criteria","Set of requirements used as a reference.","ISO/IEC 27001, internal policy, personal data law."],
["Audit evidence","Records, statements of fact or other verifiable information relevant to the criteria.","Backup log of 12 March."],
["Audit finding","Result of evaluating evidence against criteria.","Conformity, nonconformity, opportunity for improvement."],
["Audit conclusion","Outcome of the audit, after considering the objectives and all findings.","\"The ISMS is conforming and effective, subject to 2 minor NCs.\""],
["Audit scope","Extent and boundaries of the audit: sites, units, activities, period.","Dakar head office, mobile payment business, last 12 months."],
["Audit programme","Arrangements for one or more audits over a given period.","3-year certification cycle."],
["Audit plan","Description of the activities and arrangements for a specific audit.","Hour-by-hour schedule of the 3 days on site."]])}
<h2>The 7 principles of auditing (ISO 19011)</h2>
${T(["Principle","In practice"],[
["Integrity","Honesty, impartiality, work done with diligence and responsibility."],
["Fair presentation","Report truthfully and accurately, including points of disagreement."],
["Due professional care","Apply diligence and judgement, matching the trust placed in you."],
["Confidentiality","Protect the information obtained and do not use it for personal gain."],
["Independence","Do not audit your own work; stay free of conflicts of interest."],
["Evidence-based approach","Reliable conclusions, based on verifiable evidence and suitable sampling."],
["Risk-based approach","Focus effort on what matters to the auditee and to the audit objectives."]])}
<h2>Types of audit</h2>
${T(["Type","Who audits whom","Example"],[
["First party (internal)","The organization audits itself (or has someone audit on its behalf).","Internal audit required by clause 9.2."],
["Second party","A customer audits its supplier, or an interested party audits the organization.","A bank audits its hosting provider."],
["Third party","An independent body: certification body or regulator.","Certification audit by an accredited body."]])}
<ul><li><b>Combined audit</b>: several standards audited at the same time (ISO/IEC 27001 + ISO 22301).</li><li><b>Joint audit</b>: several audit organizations audit the same auditee together.</li></ul>
<h2>Certification and accreditation</h2>
<ul><li><b>Certification</b>: a certification body attests that a management system conforms to a standard.</li><li><b>Accreditation</b>: an accreditation body (COFRAC in France, UKAS in the United Kingdom, SOAC in West Africa) attests that the certification body is competent and impartial.</li><li>The <b>IAF</b> brings accreditation bodies together; its mutual recognition arrangements mean an accredited certificate is recognized in other countries.</li></ul>
<div class="box key"><h4>Remember for the exam</h4><p>Organizations are certified (their management system), certification bodies are accredited, and persons are certified (PECB certifies auditors). Three different things.</p></div>
<h2>Impartiality of the certification body</h2>
<p>ISO/IEC 17021-1 forbids the certification body from consulting on the system it certifies. An auditor who advised the auditee cannot audit it for at least two years. The certification decision is taken by people who did not carry out the audit.</p>
`},

{ day:"Day 2", title:"Evidence, risk-based approach and sampling", html:`
<p class="lead">An audit conclusion is only as good as its evidence. This module explains how to choose it, collect it and judge whether it is sufficient.</p>
<h2>Categories of evidence</h2>
${T(["Category","Example"],[
["Documentary","Policy, procedure, contract, minutes."],
["Record","Backup log, attendance list, change ticket."],
["Verbal (statement)","What the administrator says in the interview: to be corroborated."],
["Physical","Server room door locked, fire extinguisher present."],
["Technical","Password setting read in the console, with the auditee."],
["Analytical / mathematical","Recalculating an indicator, reconciling two lists (HR leavers and active accounts)."]])}
<h2>Quality of evidence</h2>
<ul><li><b>Relevant</b>: it answers the question raised by the criterion.</li><li><b>Reliable</b>: evidence produced by a system or a third party is worth more than a statement; evidence observed by the auditor is worth more than reported evidence.</li><li><b>Sufficient</b>: enough items to conclude (sample size, period covered).</li><li><b>Verifiable</b>: another auditor could find the same evidence.</li></ul>
<div class="box key"><h4>Golden rule</h4><p>A statement alone is not enough to conclude that an important requirement is met. It is <b>corroborated</b> by a document, a record or an observation.</p></div>
<h2>The risk-based approach</h2>
<p>The auditor has limited time. They spend it first on the most critical processes and controls: those treating high risks, those that have changed, those where incidents or nonconformities have already occurred. They also consider <b>audit risk</b>: the risk of wrongly concluding that a system conforms (or does not).</p>
<h2>Sampling</h2>
${T(["Method","Principle","When to use it"],[
["Judgement-based","The auditor chooses items based on experience and risks.","Most common in management system audits; small or heterogeneous populations."],
["Statistical","Random selection and calculated size; allows extrapolation with a confidence level.","Large, homogeneous populations (thousands of tickets)."]])}
<p>In both cases the auditor documents: the population, the period, the method, the sample size and the results. In judgement sampling, they avoid letting the auditee choose the items.</p>
<h2>Audit methods</h2>
${T(["","With human interaction","Without human interaction"],[
["On site","Interviews, guided tour, questionnaires completed with the auditee.","Observing work, reviewing documents, sampling records."],
["Remote","Video interviews.","Review of shared documents, analysis of data sent."]])}
<p>Remote audits use information and communication technology (IAF mandatory document MD 4). The auditor checks that the connection is secure and that evidence shown by screen sharing is authentic.</p>
<div class="box tip"><h4>Classic trap</h4><p>A judgement sample does not allow mathematical extrapolation to the whole population. You can conclude on a trend, but not announce \"3% errors across the whole system\".</p></div>
`},

{ day:"Day 2", title:"The certification cycle and initiating the audit", html:`
<p class="lead">Before arriving on site, the certification body and the audit team leader have plenty to do: accept the application, define the scope, form the team and carry out stage 1.</p>
<h2>The 3-year cycle</h2>
${T(["Step","Purpose"],[
["Application and application review","The body checks it has the competence and time required; it calculates audit time."],
["Initial audit, stage 1","Review of readiness: documents, scope, site conditions, planning of stage 2."],
["Initial audit, stage 2","Evaluation of the implementation and effectiveness of the ISMS on site."],
["Certification decision","Taken by people who did not audit; certificate valid for 3 years."],
["Surveillance audits","At least once a year (years 1 and 2); the first no later than 12 months after the certification decision."],
["Recertification audit","Before the certificate expires; it evaluates the whole system over the past cycle."]])}
<p>Other audits may be added: scope <b>extension</b>, <b>short-notice</b> audit (after a complaint or serious incident), <b>transfer</b> audit when a client changes body.</p>
<h2>Objectives, scope and criteria</h2>
<p>They are set before the audit and communicated to the auditee. Example: <i>objective</i> = determine whether the ISMS conforms to ISO/IEC 27001 and can be certified; <i>scope</i> = e-money business, head office and data centre; <i>criteria</i> = ISO/IEC 27001:2022, internal policies, central bank requirements.</p>
<h2>Audit time</h2>
<p>It depends mainly on the number of people working within the scope, then on complexity (activities, technology, outsourcing, regulation) and the number of sites. ISO/IEC 27006-1 gives reference tables and the conditions for adjusting them.</p>
<h2>The audit team</h2>
${T(["Role","Responsibility"],[
["Audit team leader (lead auditor)","Leads the audit, plans, assigns tasks, represents the team, writes the report."],
["Auditor","Performs the activities assigned to them."],
["Technical expert","Brings specific knowledge (cloud, payments); does not audit themselves."],
["Auditor in training","Audits under the supervision of a qualified auditor."],
["Observer","Accompanies without taking part (accreditation body, authority); does not influence the audit."],
["Guide","Appointed by the auditee; facilitates access and accompanies the team, but does not answer in place of the people audited."]])}
<h2>Initial contact with the auditee</h2>
<ul><li>Confirm objectives, scope, criteria, dates and team composition;</li><li>request the documents for stage 1;</li><li>check feasibility: information available, cooperation, resources, access to sites, any confidential areas;</li><li>agree logistics and on-site safety and security rules.</li></ul>
<h2>Stage 1</h2>
<ul><li>Review the ISMS documented information (scope, policy, risks, SoA, internal audits, management review);</li><li>understand the organization, its sites and its processes;</li><li>check that the internal audit and management review have been carried out;</li><li>identify areas of concern that could become nonconformities in stage 2;</li><li>agree the details of stage 2 and plan it.</li></ul>
<div class="box key"><h4>Remember for the exam</h4><p>Stage 1 asks \"are you ready?\"; stage 2 asks \"does it work?\". If the organization is not ready (no internal audit, no management review), stage 2 is postponed.</p></div>
`},

{ day:"Day 2", title:"Preparing the audit: plan, assignments and work documents", html:`
<p class="lead">A good audit is largely won before arriving on site. This module shows how to build the audit plan and the work documents.</p>
<h2>Preparatory document review</h2>
<p>The team reviews the documented information and the results of stage 1 (or of the previous audit) in order to: check the apparent conformity of the documented system, spot risk areas, prepare questions and samples.</p>
<h2>The audit plan</h2>
<p>It is prepared by the team leader and communicated to the auditee before the audit. Its usual content:</p>
<ul><li>objectives, scope and criteria;</li><li>sites, dates, times and duration of each activity;</li><li>processes and functions to audit, with the contacts;</li><li>methods (on site, remote), allocation between auditors;</li><li>opening and closing meetings, internal team meetings;</li><li>language, logistics, confidentiality, security rules.</li></ul>
<p>The plan stays <b>flexible</b>: it may change during the audit if needed, with the auditee's agreement.</p>
${T(["Time","Activity","Auditor","Auditees"],[
["08:30","Opening meeting","Whole team","Management, ISMS manager"],
["09:00","Clauses 4, 5, 6: context, leadership, risks","Team leader","CEO, ISMS manager"],
["09:00","Annex A 8: operations and backup","Auditor 2","Infrastructure manager"],
["14:00","Data centre visit (A.7)","Auditor 2 + expert","Facilities"],
["17:00","Audit team meeting","Whole team","—"]])}
<h2>Assigning tasks</h2>
<p>The team leader assigns each process to an auditor according to their competence and independence (not auditing an area they have worked in). A technical expert always accompanies an auditor.</p>
<h2>Work documents</h2>
${T(["Document","Use"],[
["Checklist","Questions by clause or control, with the expected evidence and a space to note what was seen."],
["Sampling plan","Populations, size and selection method for samples."],
["Finding forms","To write nonconformities consistently."],
["Audit notes","What was seen, heard and verified: references, job titles, dates."]])}
<p>Work documents help without confining: the auditor also follows leads that appear during the audit. They are kept as audit records, confidentially.</p>
<div class="box tip"><h4>Classic trap</h4><p>A checklist is not mandatory under ISO 19011, and it must not limit the audit. But if one is used, it is part of the audit's documented information.</p></div>
`},

{ day:"Day 3", title:"On site: opening meeting, communication and interviews", html:`
<p class="lead">The on-site audit begins with an opening meeting, then the team gathers information, mainly through interviews. The way questions are asked changes the quality of the evidence.</p>
<h2>The opening meeting</h2>
<p>Led by the team leader, with management and the relevant managers. It is used to:</p>
<ul><li>introduce the team and roles (including observers and guides);</li><li>confirm objectives, scope, criteria and plan;</li><li>explain the method: sampling, types of findings, grading of nonconformities;</li><li>recall confidentiality and safety rules;</li><li>explain how the auditee will be informed during the audit, and the conditions for terminating the audit;</li><li>answer questions.</li></ul>
<p>An attendance list is kept.</p>
<h2>Communication during the audit</h2>
<ul><li>Short team meetings to share findings and adjust the plan;</li><li>a daily briefing with the auditee to announce potential findings and avoid surprises;</li><li>immediate notice to the auditee and the certification body if an urgent risk appears (for example a serious vulnerability);</li><li>if the evidence shows the audit objectives cannot be achieved, the team leader informs the client and the auditee to decide what to do next.</li></ul>
<h2>Interview techniques</h2>
${T(["Type of question","Example","Use"],[
["Open","\"How do you handle the arrival of a new employee?\"","Understand a process; preferred."],
["Closed","\"Was this account deactivated?\"","Confirm a specific fact."],
["Request for evidence","\"Could you show me the last restore test?\"","Move from statement to evidence."],
["Hypothetical","\"What would you do if the main server went down?\"","Test knowledge of a procedure."],
["Leading (avoid)","\"You do backups every day, don't you?\"","It suggests the answer: the evidence loses its value."]])}
<h2>Good interview practice</h2>
<ol><li>Interview the people who actually do the work, at their workplace if possible.</li><li>Put the person at ease, explain the purpose.</li><li>Listen more than you talk; rephrase to check understanding.</li><li>Take precise notes (job title, document, date) without writing judgements.</li><li>Thank them and summarize what was seen.</li></ol>
<h2>Difficult situations</h2>
${T(["Situation","Auditor's response"],[
["The guide answers in place of the auditee","Thank them, then ask the question again to the person concerned."],
["The auditee is hostile or stressed","Stay calm and neutral, recall the purpose, do not argue; escalate to the team leader if needed."],
["Evidence is refused","Note the refusal, explain the consequence (the requirement cannot be verified), inform the team leader."],
["The auditee offers a gift","Decline politely: integrity and independence."]])}
`},

{ day:"Day 3", title:"Audit procedures, evaluating evidence and writing findings", html:`
<p class="lead">This is the heart of the job: turning evidence into clear, fair and verifiable findings, then grading them.</p>
<h2>Following an audit trail</h2>
<p>The most effective method is to follow a trail: start from a risk, go to the control, then to the record, then to the person. Example: risk \"access by a former employee\" → control A.5.18 → list of the quarter's leavers → accounts in the directory → interview with the administrator.</p>
<p>You can also trace <b>forward</b> (from the access request to the account created) or <b>backward</b> (from an active account to its authorization). Tracing backward detects accounts created without authorization.</p>
<h2>The three types of findings</h2>
${T(["Finding","Simple definition"],[
["Conformity","The requirement is met, with evidence."],
["Nonconformity (NC)","A requirement is not met."],
["Opportunity for improvement","The requirement is met, but the practice could be more effective; it is not an NC and not implementation advice."]])}
<h2>Grading a nonconformity</h2>
${T(["Grade","When?","Example"],[
["Major NC","A requirement is not addressed at all, or the failure raises significant doubt about the ISMS's ability to achieve its intended results, or several minor NCs on the same requirement show a system failure.","No internal audit carried out; no risk assessment; access reviews never done although they are the main control for a high risk."],
["Minor NC","An isolated lapse that does not call the system's effectiveness into question.","One of the 25 sampled access reviews is not signed."]])}
<h2>Writing a nonconformity</h2>
<p>A good NC has three parts, and can be understood by someone who was not there:</p>
<ol><li><b>The requirement</b> (criterion): \"Clause 9.2 requires the organization to conduct internal audits at planned intervals.\"</li><li><b>The evidence</b> (factual, verifiable): \"The 2026 audit programme plans 4 audits; no report could be produced for the two audits planned in the first half.\"</li><li><b>The statement of nonconformity</b>: \"The organization has not conducted the planned internal audits.\"</li></ol>
<div class="box key"><h4>Remember for the exam</h4><p>An NC describes a <b>fact</b> and a <b>requirement</b>. It contains neither the assumed cause, nor the solution, nor any judgement on people (\"negligence\", \"incompetence\").</p></div>
<h2>Validating findings</h2>
<ul><li>Each potential NC is discussed in a team meeting;</li><li>it is presented to the auditee so they <b>acknowledge the facts</b> (not necessarily the grading);</li><li>if they bring new evidence, the auditor re-evaluates;</li><li>an unresolved disagreement is recorded in the report.</li></ul>
<h2>Findings and insufficient evidence</h2>
<p>If the auditor does not have enough evidence to conclude, they extend the sample or look for another source. They do not write an NC on an impression, and they do not conclude conformity on a mere statement.</p>
<div class="box tip"><h4>Classic trap</h4><p>The auditee fixes a defect during the audit (they disable the forgotten account in front of the auditor). The NC still stands: the fact existed. The immediate correction will be mentioned in the report.</p></div>
`},

{ day:"Day 4", title:"Closing the audit: conclusions, closing meeting and report", html:`
<p class="lead">Closing turns fieldwork into official conclusions. It must be clear, factual and hold no surprises for the auditee.</p>
<h2>Preparing the conclusions</h2>
<p>Before the closing meeting, the team meets to:</p>
<ul><li>review all findings against the audit objectives;</li><li>agree on the grading of nonconformities;</li><li>determine the conclusion: level of conformity, effectiveness of the ISMS, ability to achieve its objectives;</li><li>prepare the recommendation (certification, certification subject to closing major NCs, or not);</li><li>identify any follow-up actions.</li></ul>
<h2>The closing meeting</h2>
<p>Led by the team leader with the auditee's management. It is used to:</p>
<ul><li>remind that the audit is based on a sample: there may be other nonconformities not detected;</li><li>present the findings and conclusion in an understandable way;</li><li>present the recommendation, stating that the decision belongs to the certification body;</li><li>explain deadlines for action plans and the consequences of NCs;</li><li>discuss differences of opinion and record them if unresolved.</li></ul>
<h2>The audit report</h2>
${T(["Section","Content"],[
["Identification","Auditee, body, audit team, dates, sites."],
["Objectives, scope, criteria","As agreed, with any change."],
["Conduct","Activities performed, deviations from the plan, areas not covered."],
["Findings","Graded NCs, opportunities for improvement, strengths, evidence."],
["Conclusion","Degree of conformity and effectiveness, recommendation."],
["Disagreements","Points unresolved with the auditee."],
["Confidentiality and distribution","Recipients, distribution rules."]])}
<p>The report is written by the team leader, reviewed, dated and communicated within the agreed time. It belongs to the certification body and the client; it is confidential.</p>
<h2>The certification decision</h2>
<ul><li>It is taken by the certification body, by people who did not take part in the audit;</li><li>if there are major NCs, the body must verify the correction and corrective action before certifying;</li><li>if this is not possible within about 6 months after the end of stage 2, a new stage 2 is needed;</li><li>for minor NCs, an accepted action plan is enough; its implementation is checked at the next audit.</li></ul>
<div class="box key"><h4>Remember for the exam</h4><p>The lead auditor <b>recommends</b>; the certification body <b>decides</b>. The auditee cannot \"negotiate\" away an evidence-based NC, but can bring new evidence or appeal.</p></div>
`},

{ day:"Day 4", title:"After the audit: corrective actions, surveillance and recertification", html:`
<p class="lead">An audit does not end with the report. The auditor evaluates action plans, then follows the organization throughout the certification cycle.</p>
<h2>Correction, corrective action, preventive action</h2>
${T(["Notion","Simple definition","Example"],[
["Correction","Immediate action to eliminate the nonconformity found.","Disable the leaver's account."],
["Root cause analysis","Find out why the NC happened.","HR does not inform IT of leavers."],
["Corrective action","Action on the cause to prevent recurrence.","Automatic HR → directory workflow, monthly review of leavers."],
["Effectiveness check","Make sure the action worked.","Three months later, no orphan accounts in the sample."]])}
<p>ISO/IEC 27001:2022 no longer speaks of \"preventive action\": risk-based planning (clause 6) plays that role.</p>
<h2>Evaluating an action plan</h2>
<p>The auditor checks that the plan contains: the correction, the root cause, the corrective action, an owner, a deadline and how effectiveness will be measured. They do not impose a solution: the auditee chooses how to fix it.</p>
<h2>Follow-up audits</h2>
<ul><li><b>Document verification</b>: for a minor NC, evidence sent in may be enough.</li><li><b>Additional on-site audit</b>: for a major NC, often necessary.</li></ul>
<h2>Surveillance audits</h2>
<p>Shorter than the initial audit, they always cover: internal audit and management review, handling of previous NCs, complaints, effectiveness against objectives, changes, use of certification marks, and a sample of controls. Over the cycle, the whole scope and all clauses must be covered.</p>
<h2>Recertification</h2>
<p>It takes place before the certificate expires. It evaluates the system's effectiveness over the whole cycle and its continued relevance to the scope. If recertification is not completed in time, the certificate expires; it can be restored within a limited period (6 months) provided the recertification activities are completed.</p>
<h2>Suspension, withdrawal, reduction</h2>
${T(["Measure","Typical cause"],[
["Suspension","Major NCs not addressed, refusal of surveillance audits, misuse of the certificate. The certificate is temporarily invalid."],
["Withdrawal","The causes of suspension are not resolved within the set time."],
["Scope reduction","Part of the scope no longer meets the requirements."]])}
<div class="box tip"><h4>Classic trap</h4><p>Deleting the account (correction) is never enough to close an NC: without action on the cause, the same NC will return at the next audit and may be upgraded to major.</p></div>
`},

{ day:"Day 4", title:"Managing an audit programme and auditor competence", html:`
<p class="lead">Exam domain 7 covers managing an audit programme (ISO 19011, clause 5) and auditor competence (clause 7). It concerns an internal audit manager as much as a certification body.</p>
<h2>The audit programme cycle</h2>
${T(["Step","Content"],[
["Establish objectives","Why audit: certification, legal compliance, supplier control, improvement."],
["Determine and evaluate programme risks and opportunities","Insufficient resources, auditors not competent enough, wrong scope, access to evidence refused."],
["Establish the programme","Extent, number, types and duration of audits, sites, criteria, methods, teams."],
["Implement","Define each audit, select teams, assign responsibility to a team leader, manage results and records."],
["Monitor","Schedules met, team evaluation, feedback from auditees."],
["Review and improve","Is the programme achieving its objectives? What needs to change?"]])}
<p>The person managing the programme must have the necessary competence and authority, and report to management.</p>
<h2>Auditor competence</h2>
<ul><li><b>Personal behaviour</b>: ethical, open-minded, diplomatic, observant, perceptive, versatile, tenacious, decisive, self-reliant, morally courageous, open to improvement, culturally sensitive, collaborative.</li><li><b>Generic knowledge</b>: audit principles and methods, management system standards, the organization's context, legal requirements.</li><li><b>Discipline-specific knowledge</b> in information security: risks, controls, technologies, threats.</li><li><b>Team leader competence</b>: planning, leading, communicating, managing conflict, writing conclusions.</li></ul>
<h2>Evaluating and maintaining competence</h2>
<p>Methods: review of records (training, experience), auditee feedback, interviews, observation during audits, examinations. Competence is maintained through regular practice and continuing professional development (CPD for PECB).</p>
<h2>The clause 9.2 internal audit</h2>
<ul><li>Programme based on the importance of processes and results of previous audits;</li><li>objective and impartial auditors (they do not audit their own work);</li><li>results reported to relevant management;</li><li>records kept.</li></ul>
<h2>The code of ethics</h2>
<p>To obtain and keep PECB certification, the auditor undertakes to respect a code of ethics: honesty, confidentiality, no conflict of interest, competence, respect for the profession's reputation. A breach can lead to withdrawal of the certification.</p>
<div class="box key"><h4>Remember for the exam</h4><p>ISO 19011: clause 4 = principles, clause 5 = audit programme, clause 6 = conducting an audit, clause 7 = competence and evaluation of auditors.</p></div>
`}
];

const exam = `
<p class="lead">This information summarizes what PECB publishes about the certification. Always check the current version on pecb.com before registering, as the format changes.</p>
<h2>The PECB training course</h2>
<p>The official course lasts 5 days: day 1 introduction to the ISMS and ISO/IEC 27001; day 2 audit principles, preparation and initiation; day 3 on-site audit activities; day 4 closing the audit; day 5 exam. This site follows that structure.</p>
<h2>The exam</h2>
<div class="grid">
<div class="card"><span class="stat">180</span><span class="t">minutes</span><span class="d">Usual duration (3 hours)</span></div>
<div class="card"><span class="stat">80</span><span class="t">multiple-choice questions</span><span class="d">Many are based on audit scenarios</span></div>
<div class="card"><span class="stat">70%</span><span class="t">to pass</span><span class="d">Usual pass mark</span></div>
</div>
<p>The exam is usually <b>open book</b>: you may consult the standard and printed materials, but no connected device. It can be taken online (remotely proctored) or in a test centre, in several languages including French.</p>
<h2>The 7 competency domains</h2>
${T(["Domain","Site modules"],[
["1. Fundamental principles and concepts of an ISMS","1"],
["2. Information security management system","2, 3"],
["3. Fundamental audit concepts and principles","4, 5"],
["4. Preparation of an ISO/IEC 27001 audit","6, 7"],
["5. Conducting an ISO/IEC 27001 audit","8, 9"],
["6. Closing an ISO/IEC 27001 audit","10, 11"],
["7. Managing an ISO/IEC 27001 audit programme","12"]])}
<h2>After the exam: certification levels</h2>
${T(["Title","Professional experience","Management system audit experience"],[
["Provisional Auditor","None","None"],
["Auditor","2 years (1 in information security management)","200 hours"],
["<b>Lead Auditor</b>","5 years (2 in information security management)","300 hours"],
["Senior Lead Auditor","10 years (7 in information security management)","1,000 hours"]])}
<p>The same exam is used for all levels: the experience declared in the PECB account, with references, determines the title. You must also sign the code of ethics, pay an annual fee and complete continuing education.</p>
<h2>Method for scenario questions</h2>
<ol><li>Read the question before the scenario: you will know what to look for.</li><li>Identify the audit stage involved (preparation, on site, closing, follow-up): many wrong answers are good actions… at the wrong time.</li><li>Ask who decides: the auditor, the team leader, the certification body or the auditee?</li><li>Prefer the answer based on evidence and a requirement; eliminate those that judge people or offer the auditee a solution.</li><li>To grade an NC, ask whether the defect affects the whole system (major) or an isolated case (minor).</li><li>Manage your time: just over 2 minutes per question.</li></ol>
<div class="box tip"><h4>Prepare your standards</h4><p>Put tabs in ISO/IEC 27001 (4.3, 6.1.2, 6.1.3, 9.2, 9.3, 10.2, Annex A) and in ISO 19011 (clause 4 principles, 5 programme, 6.2 to 6.6 conducting, 7 competence). It saves a lot of time.</p></div>
<h2>4-week revision plan</h2>
${T(["Week","Work"],[
["1","Modules 1 to 3 + question sets; re-read clauses 4 to 10"],
["2","Modules 4 to 7; read ISO 19011 clauses 4 to 6"],
["3","Modules 8 to 12; write 5 nonconformities on cases from your job using the site template"],
["4","Two timed mock exams; review every mistake with its explanation"]])}
`;

const pages = [
{ title:"Auditor templates", html:`
<p class="lead">Simple templates to copy for practice. They are original and can be adapted to your engagements.</p>
<h2>1. Nonconformity form</h2>
${T(["Field","To complete"],[
["No. and grade","NC-03 · minor"],
["Requirement (criterion)","ISO/IEC 27001:2022, control A.8.13 and internal backup policy § 4: a quarterly restore test is required."],
["Evidence","Over the 4 quarters of 2026, the log shows only 2 tests (Q1 and Q3). Interview with the infrastructure manager on 10/12."],
["Statement","Restore tests are not performed at the frequency defined by the organization."],
["Acknowledgement of facts","Facts acknowledged by the ISMS manager on 10/12."]])}
<h2>2. Checklist extract</h2>
${T(["Ref.","Question","Expected evidence","Seen / finding"],[
["6.1.2","Does the assessment method produce consistent and comparable results?","Method, scales, two successive assessments","…"],
["9.2","Do internal audits cover the whole scope over the cycle?","Programme, reports","…"],
["A.5.18","Are rights reviewed at the defined frequency?","Dated, signed reviews, removal actions","…"]])}
<h2>3. Action plan expected from the auditee</h2>
${T(["NC","Correction","Cause","Corrective action","Owner / deadline","Effectiveness measure"],[
["NC-03","Restore test performed on 15/12","No scheduled reminder, owner absent in Q2","Scheduled task in the ticketing tool, deputy appointed","Infrastructure manager · 31/01","4 tests recorded in 2027"]])}
<h2>4. Report outline</h2>
<ol><li>Audit and team identification</li><li>Objectives, scope, criteria</li><li>Summary and conclusion</li><li>Strengths</li><li>Nonconformities (see forms)</li><li>Opportunities for improvement</li><li>Unresolved disagreements</li><li>Recommendation and next steps</li></ol>
`}
];

const c = CERTS.find(x => x.id === "iso27001-la");
c.en = {
  title:"ISO/IEC 27001 Lead Auditor",
  intro:"Complete preparation for the PECB Certified ISO/IEC 27001 Lead Auditor certification: auditing an ISMS against ISO/IEC 27001:2022, following ISO 19011 and ISO/IEC 17021-1, from preparation to follow-up.",
  modules, exam, pages
};
c.enQuestions = [];
})();
