/* ISO/IEC 27001 Lead Auditor: English version of the beginner track (same order as iso27001-la-pas.js).
   Original content; it does not reproduce the text of the standards. Fictitious companies. */
PAS("iso27001-la", [
/* m1 */
{voc:[
["Audit","An organized, independent check: you compare what exists with what is required, with evidence."],
["Auditor","The person who performs the audit. They observe and report; they do not fix or advise during the audit."],
["Auditee","The organization (and its people) being audited."],
["Audit criterion","The reference rule: a requirement of the standard, an internal policy, a law."]],
ex:`<p><b>Kora Paiement</b>, a fictitious e-money issuer in Abidjan, wants ISO/IEC 27001 certification. The certification body sends an audit team. It does not come to \"install security\": it comes to check, on evidence, that Kora's ISMS meets clauses 4 to 10 and that the controls chosen in the SoA are actually applied.</p>`,
steps:[
"Remember the role: compare evidence with criteria.",
"Know clauses 4 to 10 of ISO/IEC 27001 (all mandatory).",
"Know that Annex A has 93 controls in 4 themes, and that only its controls can be excluded.",
"Tell the standards apart: 27001 (criteria), 19011 (audit method), 17021-1 and 27006-1 (rules for the certification body)."],
exo:[
["can Kora exclude clause 9.2 (internal audit) from its scope?","<p>No. Clauses 4 to 10 are all mandatory. Only Annex A controls can be excluded, with a justification in the SoA.</p>"],
["the auditor finds that Kora does not apply an ISO/IEC 27002 recommendation. Is it an NC?","<p>Not in itself. ISO/IEC 27002 is a guide. There must be an ISO/IEC 27001 requirement, an internal rule or a legal obligation that is not met.</p>"]],
piege:[
"Confusing the requirements standard (27001) with the guide (27002).",
"Believing the auditor must propose solutions: they find, the auditee fixes."]},
/* m2 */
{voc:[
["Requirement","What the standard says the organization \"shall\" do."],
["Documented information","A document or record the organization must maintain (policy, register, minutes)."],
["Record","A document proving that an action took place (log, attendance list)."],
["Management review","A meeting where top management examines the ISMS and takes decisions (clause 9.3)."]],
ex:`<p>At Kora Paiement, the auditor takes clause 9.3. She asks for the latest management review minutes. She checks that they cover the expected inputs (status of previous actions, changes, performance feedback, audit results, risks, improvement opportunities) and that they contain <b>decisions</b>. Minutes that merely list figures, with no decisions, are incomplete.</p>`,
steps:[
"For each clause, write the question: what must the organization do?",
"Write the expected evidence: which document or record?",
"Check that the evidence exists (documented).",
"Check that practice follows it (applied) by interviewing and observing."],
exo:[
["what evidence should you request for clause 7.2 (competence) for a system administrator?","<p>The job description (required competence), then evidence of competence: diploma, certification, training attended, annual appraisal.</p>"],
["the security policy exists but nobody knows it. Which clause is involved?","<p>Clause 5.2 requires the policy to be communicated within the organization, and clause 7.3 that people are aware of it. There is an NC on communication and awareness.</p>"]],
piege:[
"Forgetting that documented does not mean applied.",
"Forgetting clause 6.3 (planning of changes), added in 2022."]},
/* m3 */
{voc:[
["SoA","Statement of Applicability: the list of 93 controls with, for each, included or not, why, and its status."],
["Design","Can the control, on paper, treat the risk?"],
["Effectiveness","Does the control actually achieve its purpose?"],
["Re-performance","The auditor redoes a control themselves to check the result."]],
ex:`<p>Kora's SoA says \"A.8.13 Backup: implemented\". The auditor asks for the policy (design), the month's backup logs (implementation), then evidence of a successful restore test (effectiveness). The last test was 14 months ago while the policy requires one per quarter: the control is designed but not applied as planned.</p>`,
steps:[
"Open the SoA and check that all 93 controls are listed.",
"Check the justification of every exclusion.",
"Choose the controls to test based on high risks.",
"For each: design, implementation, effectiveness.",
"Note the references of the evidence seen."],
exo:[
["Kora excludes A.8.28 (secure coding) but develops its own mobile app. What do you conclude?","<p>The exclusion is not justified: there is in-house development. It is an NC against clause 6.1.3 (the SoA must justify exclusions).</p>"],
["what evidence of effectiveness for access rights reviews?","<p>Take the sample of accounts flagged \"to remove\" during the review and check that they were actually deleted or changed in the system.</p>"]],
piege:[
"Auditing all 93 controls with the same depth: target according to risk.",
"Running intrusive tests: the auditor views read-only, with the auditee's agreement."]},
/* m4 */
{voc:[
["Audit evidence","Verifiable information (document, record, observation) used to conclude."],
["Finding","Result of comparing evidence with the criterion: conforming, nonconforming, or opportunity for improvement."],
["Third party","Audit by a body independent of the auditee and its customers."],
["Accreditation","Official recognition of a certification body's competence."]],
ex:`<p>Three audits at Kora in the same year: the March internal audit (first party), the partner bank's audit checking Kora's security before signing a contract (second party), and the October certification audit by an accredited body (third party). They have different objectives but follow the same ISO 19011 principles.</p>`,
steps:[
"Learn the definitions: criterion, evidence, finding, conclusion.",
"Remember the 7 principles (integrity, fair presentation, due professional care, confidentiality, independence, evidence, risk).",
"Classify an audit: first, second or third party.",
"Distinguish certification (of the organization), accreditation (of the certification body) and certification of persons."],
exo:[
["one of Kora's internal auditors audits the process they designed. Which principle is at stake?","<p>Independence (and the objectivity required by clause 9.2): you do not audit your own work.</p>"],
["the auditor posts a photo of Kora's security dashboard on social media. Which principle?","<p>Confidentiality. Information obtained during the audit is protected.</p>"]],
piege:[
"Confusing a joint audit (several audit organizations) with a combined audit (several standards).",
"Believing the certification body may also help the auditee write its procedures."]},
/* m5 */
{voc:[
["Corroborate","Confirm a statement with another source (document, record, observation)."],
["Sample","Part of a population selected for examination."],
["Judgement sampling","The auditor chooses items based on risks and experience."],
["Audit risk","The risk that the auditor reaches a wrong conclusion."]],
ex:`<p>Kora's administrator states: \"all leavers' accounts are disabled the same day\". The auditor asks HR for the list of the 18 leavers in the half-year, picks 10 (including the 3 most sensitive) and compares with the deactivation dates in the directory. He does not settle for the statement.</p>`,
steps:[
"Identify the population (for example all leavers in the half-year).",
"Get the list from an independent source (HR, not the administrator).",
"Choose the sample yourself, including high-risk cases.",
"Compare each item with the criterion.",
"Document population, method, size and results."],
exo:[
["why ask HR rather than IT for the list of leavers?","<p>To get a complete, independent population: IT does not necessarily know about leavers it has not processed.</p>"],
["the auditee offers to choose the 10 files to show. What do you answer?","<p>Decline politely: the auditor chooses the sample, otherwise the evidence loses its reliability.</p>"]],
piege:[
"Extrapolating a percentage to the whole population from a judgement sample.",
"Treating a verbal statement as sufficient evidence for an important requirement."]},
/* m6 */
{voc:[
["Stage 1","First part of the initial audit: is the organization ready?"],
["Stage 2","Second part: is the ISMS implemented and effective?"],
["Surveillance audit","Annual audit between certification and recertification."],
["Audit team leader","The lead auditor: leads the audit and writes the report."]],
ex:`<p>During stage 1 at Kora, the auditor finds that the internal audit has never been done and the management review is planned for \"next month\". She records it as an area of concern and recommends postponing stage 2: without these elements, the ISMS has not yet run a full cycle.</p>`,
steps:[
"Review the application: competence and audit time available.",
"Set objectives, scope and criteria with the client.",
"Form the team (competence, independence, language).",
"Contact the auditee and check feasibility.",
"Perform stage 1 and plan stage 2."],
exo:[
["Kora's certificate is issued on 1 December 2026. When at the latest is the first surveillance audit?","<p>No later than 12 months after the certification decision, so before 1 December 2027.</p>"],
["a mobile payment expert accompanies the team. Can they write an NC on their own?","<p>No. The technical expert brings knowledge to the team; the auditors evaluate evidence and write findings.</p>"]],
piege:[
"Confusing stage 1 (readiness, documents) with stage 2 (implementation on site).",
"Thinking the guide provided by the auditee is part of the audit team."]},
/* m7 */
{voc:[
["Audit plan","Detailed schedule for one audit: who audits what, where and when."],
["Checklist","List of questions and expected evidence, used as a reminder."],
["Work document","Any material the auditor uses to prepare and record the audit."],
["Document review","Reading the auditee's documents before and during the audit."]],
ex:`<p>For Kora's stage 2 (3 days, 2 auditors + 1 expert), the lead auditor allocates: himself on clauses 4 to 10 and organizational controls, auditor 2 on operations, backup and the data centre, the expert with auditor 2 for the payment platform. The plan is sent to Kora two weeks before, with the names of the expected contacts.</p>`,
steps:[
"Re-read the documents and stage 1 results.",
"List processes and controls to cover, in order of risk.",
"Build the plan: slots, auditors, contacts.",
"Prepare checklists and sampling plans.",
"Send the plan to the auditee and adjust if needed."],
exo:[
["Kora's IT manager is on leave on the planned day. What do you do?","<p>Adjust the plan with the auditee: move the slot or interview the deputy. The plan is a flexible tool.</p>"],
["auditor 2 worked at Kora a year ago. Can they audit operations?","<p>They should not audit the area where they worked: a risk to independence. The lead auditor assigns another area or changes the team.</p>"]],
piege:[
"Following the checklist to the letter without exploring new leads.",
"Forgetting to send the plan to the auditee before the audit."]},
/* m8 */
{voc:[
["Opening meeting","Kick-off meeting of the on-site audit with the auditee's management."],
["Open question","A question that calls for an explanation (\"How…?\")."],
["Leading question","A question that suggests the expected answer; to be avoided."],
["Guide","A person from the auditee who accompanies the audit team."]],
ex:`<p>During the visit at Kora, the guide answers every question put to the backup technician. The auditor thanks him, then turns to the technician: \"Could you show me how you start a restore?\" He thus obtains direct evidence, from the person who does the work.</p>`,
steps:[
"Prepare the opening meeting: introductions, plan, method, confidentiality.",
"Start each interview by explaining the purpose.",
"Ask open questions, then ask for evidence.",
"Note facts precisely (job title, document, date).",
"Hold a daily briefing with the auditee."],
exo:[
["turn \"You do test your backups, don't you?\" into a good question.","<p>\"How do you check that backups can be restored? Could you show me the last test?\"</p>"],
["during the audit, the auditor discovers an exposed server with a default password. What should be done?","<p>Inform the team leader immediately, who alerts the auditee without waiting for the closing meeting: it is an urgent risk.</p>"]],
piege:[
"Letting the guide answer in place of the people audited.",
"Discussing findings aggressively or judging people."]},
/* m9 */
{voc:[
["Major nonconformity","A defect that calls into question the ISMS's ability to achieve its results."],
["Minor nonconformity","An isolated defect that does not call the system into question."],
["Opportunity for improvement","A way to do better, without any requirement being breached."],
["Audit trail","The thread the auditor follows, from a risk to the evidence."]],
ex:`<p>At Kora, out of 10 sampled leavers, 4 accounts are still active several weeks after departure, and no access review has taken place for a year, although it is the main control for the \"fraudulent access\" risk in the register. The team grades a <b>major</b> NC: the defect is systematic and concerns a high risk.</p>
<p>Wording: <i>Requirement</i>: control A.5.18 included in the SoA and access policy § 3: half-yearly review of rights and removal on departure. <i>Evidence</i>: 4 accounts out of 10 leavers still active (3 to 9 weeks); no review since December 2025. <i>Statement</i>: access rights are neither reviewed nor removed as defined by the organization.</p>`,
steps:[
"Gather evidence for each criterion.",
"Decide: conforming, NC or opportunity for improvement.",
"Grade the NC: isolated (minor) or systemic (major).",
"Write it: requirement, evidence, statement.",
"Validate within the team, then have the auditee acknowledge the facts."],
exo:[
["1 active account out of 10 leavers, the half-yearly review is done and recorded. Which grade?","<p>Minor NC: an isolated case, the process works overall.</p>"],
["\"The IT manager is negligent\": what do you think of this sentence in an NC?","<p>It must be avoided: an NC describes facts and a requirement, never a judgement about a person.</p>"]],
piege:[
"Writing the solution in the NC (\"you must buy an IAM tool\").",
"Withdrawing an NC because the auditee fixed it during the audit."]},
/* m10 */
{voc:[
["Audit conclusion","The team's final opinion, in view of the audit objectives."],
["Closing meeting","Final meeting where the team presents findings and conclusion."],
["Recommendation","The lead auditor's proposal to the certification body (certify or not)."],
["Audit report","The official document reporting on the audit."]],
ex:`<p>At the closing meeting at Kora, the lead auditor presents 1 major NC (access rights), 3 minor NCs and 2 opportunities for improvement. He recommends certification <b>subject to</b> verification of the correction and corrective action for the major NC. He states that the decision belongs to the certification body and that the audit is based on a sample.</p>`,
steps:[
"Team meeting: review and grade findings.",
"Formulate the conclusion and recommendation.",
"Hold the closing meeting and record disagreements.",
"Write the report, have it reviewed, send it on time.",
"Pass the file on for the certification decision."],
exo:[
["Kora's CEO asks the lead auditor: \"So, are we certified?\" What do you answer?","<p>\"I recommend certification subject to the major NC; the decision will be taken by the certification body.\"</p>"],
["Kora disputes the grading of the major NC without new evidence. What do you do?","<p>Keep the NC if the evidence supports it, and record the disagreement in the report. Kora can then appeal to the body.</p>"]],
piege:[
"Announcing at the closing meeting that the auditee \"is certified\".",
"Presenting at the closing meeting an NC never mentioned during the audit."]},
/* m11 */
{voc:[
["Correction","Immediate action that eliminates the defect found."],
["Root cause","The real reason the defect occurred."],
["Corrective action","Action on the cause so the defect does not return."],
["Suspension","Certificate made temporarily invalid."]],
ex:`<p>Kora sends its plan for the major NC: correction (4 accounts disabled), cause (no HR notification to IT), corrective action (leaver form linked to the directory, monthly review), owner and deadline. Six weeks later, the auditor returns on site and tests 10 new leavers: all disabled the same day. The NC is closed.</p>`,
steps:[
"Receive the action plan within the set deadline.",
"Check: correction, cause, corrective action, owner, deadline, effectiveness measure.",
"Choose the verification: documentary (minor) or on site (major, often).",
"Close the NC or keep it open.",
"Follow everything up at surveillance and recertification audits."],
exo:[
["Kora's plan for an NC only says \"accounts disabled\". Is it acceptable?","<p>No. That is only a correction. Root cause analysis and corrective action are missing.</p>"],
["Kora refuses the second surveillance audit. Likely consequence?","<p>Suspension of the certificate, then withdrawal if the situation is not resolved.</p>"]],
piege:[
"Accepting a correction as a corrective action.",
"Imposing a specific technical solution on the auditee."]},
/* m12 */
{voc:[
["Audit programme","All the audits planned over a period, with their objectives and resources."],
["Programme manager","The person who establishes, implements, monitors and improves the programme."],
["Competence","Ability to apply knowledge and skills to achieve intended results."],
["CPD","Continuing professional development: training to maintain your certification."]],
ex:`<p>Kora's internal audit manager prepares the 2027 programme: 4 internal audits covering the whole scope over the year, starting with payments and access (highest risks), and 2 audits of critical suppliers (hosting provider, telecom operator). She identifies a programme risk: only one qualified internal auditor. She plans to train a second auditor and to use an external firm.</p>`,
steps:[
"Set the programme objectives.",
"Identify programme risks and opportunities.",
"Plan audits, resources and teams.",
"Implement and monitor.",
"Review and improve the programme; evaluate auditors."],
exo:[
["name two risks for an audit programme.","<p>Lack of competent auditors; access to evidence refused; poorly defined scope; unrealistic timelines.</p>"],
["which ISO 19011 clause covers auditor competence?","<p>Clause 7 (competence and evaluation of auditors).</p>"]],
piege:[
"Confusing an audit programme (several audits over a period) with an audit plan (one specific audit).",
"Believing that passing the exam is enough to be a Lead Auditor: the required experience is also needed."]}
], true);
