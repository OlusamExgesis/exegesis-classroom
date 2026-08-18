import type { PartContent } from "./types";

export const part11: PartContent = {
  slug: "part-11-mock-examinations",
  part: 11,
  exam: "MOCK",
  title: "PART 11 — Mock Examinations",
  description:
    "Full timed mock examinations for DET, IELTS, TOEFL, CELPIP and GRE, with answer keys, explanations and self-scoring guides so you can convert raw performance into an estimated score.",
  outcomes: [
    "Sit each mock under realistic timing and conditions",
    "Score your own performance and convert it to an estimated band or scale score",
    "Diagnose the specific task types that lose you marks",
    "Build a retake plan from an error log rather than from impressions",
  ],
  lessons: [
    {
      slug: "how-to-use-the-mocks",
      title: "How to use these mock examinations",
      summary: "Conditions, scheduling and the debrief that makes a mock worth taking.",
      objectives: ["Recreate test conditions accurately", "Schedule mocks across a preparation cycle", "Run a structured debrief"],
      videos: [{ title: "ETS — official GRE POWERPREP practice", url: "https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html" }],
      content: `## Conditions

A mock taken casually measures nothing. Before you start:

1. Phone off and out of the room.
2. One sitting, with only the breaks the real test allows.
3. A timer per section, not one for the whole test.
4. No dictionary, no pausing to look anything up.
5. Speaking and Writing done in full, spoken aloud and typed or handwritten as in the real test.

## Scheduling

| When | Purpose |
| --- | --- |
| Week 1 | Diagnostic mock — establishes your baseline and the weakest skill |
| Mid-cycle | Progress mock — checks whether the drilling has transferred |
| 7–10 days before the test | Final mock — rehearsal, not diagnosis |

Do not take a full mock in the final three days; it produces fatigue without time to act on the result.

## The debrief (60–90 minutes, the day after)

1. **Score it** using the self-scoring guides in this part.
2. **Build an error log**: question type, your answer, the correct answer, the *cause* (knowledge, misread, timing, careless), and the fix.
3. **Count causes.** If half your errors are timing, more content study will not help.
4. **Choose two drills** for the coming week, each targeting the largest cause.
5. **Re-attempt the missed questions untimed.** If you get them right, the problem was timing; if not, it was knowledge.

## Important caveat

These mocks are practice material written for this course. They follow the current published formats but are not official test papers, and no practice score predicts an official score exactly. Always confirm the current format and scoring with the official provider before you register, and use official practice material (POWERPREP for the GRE, the official DET, IELTS, TOEFL and CELPIP practice tests) alongside these.

## Practice exercises

1. Write your mock schedule with dates.
2. Create your error-log template with the five columns above.
3. Set up the physical conditions you will use, and note what you must change to make them realistic.`,
    },
    {
      slug: "self-scoring-guides",
      title: "Self-scoring guides",
      summary: "How to convert raw performance into an estimated score for each exam, including productive skills.",
      objectives: ["Convert raw marks to estimated bands or scale scores", "Score your own writing and speaking against published criteria"],
      videos: [
        { title: "IELTS — Academic test information", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" },
        { title: "ETS — TOEFL iBT test content", url: "https://www.ets.org/toefl/test-takers/ibt/about/content.html" },
      ],
      content: `## IELTS — Listening and Reading (out of 40)

Approximate band conversion, Academic Reading and Listening:

| Raw score | Approx. band |
| --- | --- |
| 39–40 | 9.0 |
| 37–38 | 8.5 |
| 35–36 | 8.0 |
| 33–34 | 7.5 |
| 30–32 | 7.0 |
| 27–29 | 6.5 |
| 23–26 | 6.0 |
| 20–22 | 5.5 |
| 16–19 | 5.0 |

General Training Reading requires a higher raw score for the same band. Treat these as indicative only.

## IELTS Writing and Speaking — self-assessment

Score each criterion 5–9 and average. Writing criteria: Task Achievement/Response; Coherence and Cohesion; Lexical Resource; Grammatical Range and Accuracy. Speaking criteria: Fluency and Coherence; Lexical Resource; Grammatical Range and Accuracy; Pronunciation.

Ask, for each criterion, the diagnostic question:

- **Task response:** did I answer every part of the question and hold one position?
- **Coherence:** could a reader state my paragraph plan after one reading?
- **Lexical resource:** did I use topic vocabulary with correct collocation, or general words?
- **Grammar:** what proportion of my sentences are error-free? (Band 7 requires the majority.)

Be strict. Candidates typically over-score themselves by a full band; if in doubt, take the lower option.

## TOEFL iBT

Section scores are reported 1–6, and the overall is the average of the four rounded to the nearest half band. For self-scoring, convert your Reading and Listening percentage correct:

| Percent correct | Approx. section score |
| --- | --- |
| 90%+ | 5.5–6 |
| 80–89% | 5 |
| 70–79% | 4.5 |
| 60–69% | 4 |
| 50–59% | 3.5 |
| below 50% | 3 or lower |

For Writing and Speaking, score against: task fulfilment, development, language use, and (for Speaking) delivery and intelligibility.

## DET

The overall score runs from 10 to 160 in five-point increments, and the test is adaptive, so no raw-count conversion is meaningful. Use the mock diagnostically instead: record accuracy per task type (Read and Select, Fill in the Blanks, Read and Complete, Listen and Type, Interactive Reading, Interactive Listening, Write About the Photo, Interactive Writing, Speak About the Photo, Read Then Speak, Interactive Speaking) and target the two weakest.

## CELPIP

Each component is reported as a level from 1 to 12. For Listening and Reading, convert percentage correct roughly: 90%+ → level 10–12; 80–89% → 9; 70–79% → 8; 60–69% → 7; 50–59% → 6. For Writing and Speaking, score content/coherence, vocabulary, listenability/readability and task fulfilment, and take the lowest of the four rather than the average — CELPIP levels are limited by your weakest dimension.

## GRE

Verbal and Quantitative are section-level adaptive, so a practice raw score converts only roughly. Indicative conversion for a 27-question measure:

| Raw correct | Approx. scaled score |
| --- | --- |
| 26–27 | 168–170 |
| 23–25 | 163–167 |
| 19–22 | 157–162 |
| 15–18 | 151–156 |
| 11–14 | 145–150 |
| 7–10 | 139–144 |

Analytical Writing: score 0–6 against the published dimensions — position and its development, organisation, use of examples, and control of language. A 4.0 essay is competent but thin; a 5.0 develops reasoning with real examples; a 6.0 also engages the strongest counter-argument.

## Practice exercises

1. Score a previous practice essay against the four IELTS writing criteria, giving evidence for each score.
2. Have a study partner score the same essay independently and compare.
3. Convert your last practice Reading raw score using the tables above.`,
    },
    {
      slug: "productive-skills-mock-tasks",
      title: "Writing and Speaking mock tasks with model answers",
      summary: "One writing and one speaking task per exam, with the criteria you should apply.",
      objectives: ["Complete productive-skill mocks under timing", "Compare your work to model responses"],
      videos: [{ title: "British Council IELTS — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## DET — Write About the Photo (1 minute)

*Photo: a woman in a high-visibility jacket inspecting solar panels on a flat roof, city skyline behind.*

**Model answer.** "A technician wearing a high-visibility jacket is inspecting a row of solar panels on the flat roof of a building, with a city skyline visible behind her. She appears to be checking the connections, and the sky is clear, which suggests the panels are generating at full capacity."

*Criteria: relevance to the image, grammatical accuracy, and detail within the time. Two accurate sentences beat four rushed ones.*

## DET — Speaking Sample (3 minutes)

*"Describe a time when you had to learn something quickly. What was it, why was it urgent, and how did you manage?"*

**Model outline.** Situation (new payroll system, two days before month end) → why urgent (the alternative was manual processing for 200 staff) → what you did (worked through the vendor's tutorial, then rebuilt last month's run as a test) → outcome and reflection (it worked, and the test-against-known-data method is now how I learn any system).

## IELTS — Writing Task 2 (40 minutes)

*"In many countries, the gap between the rich and the poor is widening. What problems does this cause, and what measures could reduce it?"*

**Model answer (extract).** "Widening inequality produces two problems that are frequently conflated. The first is material: below a certain income, households cannot absorb shocks, so a broken car becomes a lost job and then a lost tenancy. The second is political, and it is the more durable — when opportunity visibly depends on where one was born, the belief that effort is rewarded erodes, and with it the willingness to fund shared institutions...

The most effective measures address the mechanisms rather than the outcome. Progressive taxation redistributes after the fact; investment in early-years education, transport that connects poor districts to employment, and the enforcement of wage law change who earns what in the first place. The evidence from countries that have narrowed the gap suggests that predistribution of this kind is more durable politically than transfers, precisely because it is less visible as a transfer..."

## TOEFL — Write for an Academic Discussion (10 minutes)

*Professor: "Should universities replace final examinations with continuous assessment?"*

**Model answer.** "Continuous assessment measures what examinations cannot — sustained work, revision in response to feedback, and the ability to develop an argument over weeks. But replacing examinations entirely removes the one assessment that is reliably the student's own work, which matters more now that generative tools can produce a competent essay in seconds. I would keep a short examination as a verification component while shifting most of the weight to coursework. In my own department the seminar-plus-viva model does exactly this: the written work carries the marks, and a ten-minute oral confirms that the student can defend it."

## CELPIP — Writing an Email (27 minutes)

*Your workplace has announced that the staff parking lot will close for six months. Write to the facilities manager.*

**Model outline.** Purpose → the specific impact on you and your team (shift times, no transit before 06:00) → two workable requests (a shuttle for early shifts, or reserved spaces at the adjacent lot) → a request for a decision by a date.

## GRE — Analyze an Issue (30 minutes)

*"The best measure of a society's progress is how it treats its most vulnerable members."*

**Model position.** Agree as a *necessary* measure but not a sufficient one, with the criterion that "progress" must combine capability (what a society can do) with distribution (whom it does it for) — then two examples and a counter-argument about societies that treat the vulnerable well while stagnating.

## Practice exercises

1. Complete each task above under strict timing.
2. Score each against the relevant criteria from the self-scoring guide.
3. Rewrite the weakest one after 24 hours and compare the two versions.`,
    },
  ],
  quizzes: [
    {
      slug: "mock-det",
      title: "Mock examination: Duolingo English Test",
      description: "Fifteen items across Read and Select, Fill in the Blanks, Read and Complete and Listen and Type styles. Answers and explanations are shown after submission.",
      timeLimit: 20,
      questions: [
        { prompt: "Read and Select — is this a real English word? 'perambulate'", options: ["Real word", "Not a word"], correctIndex: 0, explanation: "Perambulate means to walk about; it is real though formal." },
        { prompt: "Read and Select — is this a real English word? 'flumberant'", options: ["Real word", "Not a word"], correctIndex: 1, explanation: "Invented; it imitates English morphology but has no meaning." },
        { prompt: "Read and Select — is this a real English word? 'ubiquitous'", options: ["Real word", "Not a word"], correctIndex: 0, explanation: "Means present everywhere." },
        { prompt: "Fill in the blank: 'The results were consistent ______ the earlier findings.'", options: ["to", "with", "of", "for"], correctIndex: 1, explanation: "Consistent with is the fixed collocation." },
        { prompt: "Fill in the blank: 'She has worked here ______ 2018.'", options: ["for", "since", "from", "during"], correctIndex: 1, explanation: "Since + point in time." },
        { prompt: "Read and complete: 'The comm____ee will me____ on Tuesday to rev____ the budget.'", options: ["committee / meet / review", "commitee / meat / revue", "committee / meat / review", "commitee / meet / revive"], correctIndex: 0, explanation: "Spelling and collocation both matter in this task." },
        { prompt: "Listen and type (transcript): 'The library closes at eight on weekdays.' Which transcription is correct?", options: ["The library close at eight on weekday.", "The library closes at eight on weekdays.", "The library closed at eight on weekdays.", "The library closes at eight in weekdays."], correctIndex: 1, explanation: "Third-person -s, plural weekdays, preposition on." },
        { prompt: "Interactive reading: 'Although the trial was small, its findings have been replicated twice.' What does this suggest?", options: ["The findings are unreliable", "The findings have some support despite the small sample", "The trial was large", "Replication failed"], correctIndex: 1, explanation: "Concession plus replication signals qualified support." },
        { prompt: "Fill in the blank: 'The council decided to ______ the proposal until the next meeting.'", options: ["defer", "differ", "deter", "defeat"], correctIndex: 0, explanation: "Defer = postpone." },
        { prompt: "Read and Select — 'grandiloquent'", options: ["Real word", "Not a word"], correctIndex: 0, explanation: "Means pompous in language." },
        { prompt: "Read and Select — 'trantify'", options: ["Real word", "Not a word"], correctIndex: 1, explanation: "Invented." },
        { prompt: "Fill in the blank: 'Air pollution ______ a significant risk to public health.'", options: ["poses", "makes", "does", "gives"], correctIndex: 0, explanation: "Pose a risk is the standard collocation." },
        { prompt: "Interactive listening: a colleague says 'I'd rather not commit until I've seen the figures.' This means:", options: ["They agree", "They are refusing permanently", "They want more information before deciding", "They have seen the figures"], correctIndex: 2, explanation: "'Until I've seen' makes the reservation conditional." },
        { prompt: "Which sentence would score best in Write About the Photo?", options: ["A woman.", "There is a woman and she is doing something on a roof with things.", "A technician in a high-visibility jacket is inspecting solar panels on a flat roof, with the city skyline behind her.", "Solar panel roof woman jacket city."], correctIndex: 2, explanation: "Specific, accurate and complete within the time." },
        { prompt: "Which task was removed from the DET in July 2025?", options: ["Read Aloud", "Listen and Type", "Interactive Writing", "Write About the Photo"], correctIndex: 0, explanation: "Read Aloud is no longer part of the test." },
      ],
    },
    {
      slug: "mock-ielts",
      title: "Mock examination: IELTS Listening and Reading",
      description: "Fifteen items in IELTS question formats with explanations after submission.",
      timeLimit: 25,
      questions: [
        { prompt: "Listening form completion: 'The deposit is one hundred and fifteen pounds, refundable within ten working days.' Deposit amount?", options: ["£105", "£115", "£150", "£155"], correctIndex: 1, explanation: "Listen for 'fifteen' versus 'fifty' — the stress differs." },
        { prompt: "Listening: 'The workshop starts at quarter past nine, not half past as printed.' Start time?", options: ["9:15", "9:30", "9:45", "10:15"], correctIndex: 0, explanation: "Corrections after 'not' carry the answer." },
        { prompt: "Multiple choice: 'While the museum is free, the special exhibition costs eight pounds.' Entry to the museum is:", options: ["£8", "Free", "£8 for the museum only", "Free at weekends only"], correctIndex: 1, explanation: "The charge applies only to the exhibition." },
        { prompt: "True/False/Not Given: Text says 'The species was first recorded in 1892.' Statement: 'The species did not exist before 1892.'", options: ["True", "False", "Not Given"], correctIndex: 2, explanation: "Recording is not existence; the text does not address it." },
        { prompt: "True/False/Not Given: Text says 'All applicants must submit two references.' Statement: 'Applicants need at least one reference.'", options: ["True", "False", "Not Given"], correctIndex: 0, explanation: "Two references satisfies 'at least one'." },
        { prompt: "Yes/No/Not Given: Writer says 'The policy, though well intentioned, has failed.' Statement: 'The writer believes the policy succeeded.'", options: ["Yes", "No", "Not Given"], correctIndex: 1, explanation: "Directly contradicted." },
        { prompt: "Matching headings: a paragraph about funding sources and costs best matches:", options: ["Historical background", "How the programme is financed", "Criticisms of the approach", "Future expansion"], correctIndex: 1, explanation: "Match the paragraph's function." },
        { prompt: "Summary completion: 'Rising sea temperatures cause coral to expel the ______ on which it depends.'", options: ["nutrients", "algae", "minerals", "plankton"], correctIndex: 1, explanation: "Symbiotic algae are expelled during bleaching." },
        { prompt: "Sentence completion (no more than two words): 'The main obstacle to adoption was the ______.'  Text: 'Adoption was slowed above all by cost.'", options: ["cost", "the cost", "high cost of it", "expense of adoption"], correctIndex: 0, explanation: "Use the text's word and respect the word limit." },
        { prompt: "Which reading skill suits matching-information questions?", options: ["Reading every word", "Scanning for paraphrased detail", "Memorising the passage", "Reading the last paragraph only"], correctIndex: 1, explanation: "Locate the paraphrase, then verify." },
        { prompt: "Listening map labelling: 'The café is opposite the library, just past the fountain.' The café is:", options: ["Next to the library", "Facing the library", "Behind the fountain", "Inside the library"], correctIndex: 1, explanation: "Opposite = facing." },
        { prompt: "In IELTS Listening, how long do you get to transfer answers on the paper-based test?", options: ["No extra time", "10 minutes", "20 minutes", "2 minutes"], correctIndex: 1, explanation: "Ten minutes are allowed for transfer on paper-based IELTS." },
        { prompt: "Academic Reading and General Training Reading differ in:", options: ["Number of questions", "Time allowed", "Text types and raw-score conversion", "Both are identical"], correctIndex: 2, explanation: "Both have 40 questions in 60 minutes, but texts and score conversion differ." },
        { prompt: "A band 7 in Writing requires that error-free sentences are:", options: ["Rare", "The majority", "Not considered", "100%"], correctIndex: 1, explanation: "Frequent error-free sentences characterise band 7 grammatical accuracy." },
        { prompt: "Which is a Writing Task 2 task-response failure?", options: ["Discussing both views when asked to discuss both views", "Giving an opinion when asked for one", "Answering only one part of a two-part question", "Using an example"], correctIndex: 2, explanation: "Partial answers cap task response regardless of language quality." },
      ],
    },
    {
      slug: "mock-toefl",
      title: "Mock examination: TOEFL iBT Reading and Listening",
      description: "Fifteen items in current TOEFL formats with explanations after submission.",
      timeLimit: 25,
      questions: [
        { prompt: "Complete the word: 'The findings were later corrob______ by an independent team.'", options: ["corroborated", "corroded", "correlated", "corresponded"], correctIndex: 0, explanation: "Corroborate = confirm with further evidence." },
        { prompt: "Read in daily life: 'Returns accepted within 30 days with receipt; sale items are final.' Can a sale item be returned?", options: ["Yes, within 30 days", "Yes, with a receipt", "No", "Only for exchange"], correctIndex: 2, explanation: "'Final' excludes returns." },
        { prompt: "Passage: 'Unlike its predecessor, the new model prioritises efficiency over speed.' The predecessor prioritised:", options: ["Efficiency", "Speed", "Both equally", "Neither"], correctIndex: 1, explanation: "Unlike assigns the opposite priority to the earlier model." },
        { prompt: "Vocabulary in context: 'The mechanism remains obscure.' Obscure means:", options: ["Dark", "Not well understood", "Rare", "Ancient"], correctIndex: 1, explanation: "Contextual meaning, not the literal one." },
        { prompt: "Inference: 'Attendance rose each year after the subsidy, though other cities without subsidies saw similar rises.' What follows?", options: ["The subsidy caused the rise", "The rise may have other causes", "Attendance fell", "Subsidies are ineffective everywhere"], correctIndex: 1, explanation: "The comparison undercuts the causal reading without disproving it." },
        { prompt: "Rhetorical purpose: the author cites a 1940s physics programme in order to:", options: ["Define a term", "Show that unforeseeable research later produced applied benefits", "Criticise physicists", "Give a date"], correctIndex: 1, explanation: "Function questions ask what job the example does." },
        { prompt: "Sentence simplification: 'Because the sensor drifts over time, readings must be recalibrated monthly, even in stable conditions.'", options: ["Sensors are unreliable in unstable conditions.", "Drift requires monthly recalibration regardless of conditions.", "Recalibration is optional.", "Stable conditions prevent drift."], correctIndex: 1, explanation: "Preserves cause and the concession." },
        { prompt: "Listen and choose a response: 'Any chance you could cover my shift on Saturday?'", options: ["Saturday is a day.", "Sorry — I'm away this weekend, but I could do the Sunday one.", "Yes, I covered it.", "I have a shift."], correctIndex: 1, explanation: "Relevant, polite, offers an alternative." },
        { prompt: "Gist-purpose: a student visits an advisor to ask whether a transfer credit counts toward her major. Purpose:", options: ["To register", "To confirm whether a transfer credit applies to her major", "To change advisor", "To pay tuition"], correctIndex: 1, explanation: "The reason for the visit." },
        { prompt: "Attitude: 'That's one interpretation, certainly.' The speaker is:", options: ["Enthusiastically agreeing", "Politely signalling disagreement", "Asking a question", "Changing topic"], correctIndex: 1, explanation: "Hedged acknowledgement usually precedes an objection." },
        { prompt: "Which note best supports a connecting-content question?", options: ["Verbatim first sentence", "cause A → effect B; but exception C", "A list of names", "The professor's tone"], correctIndex: 1, explanation: "Relationships between ideas are what is tested." },
        { prompt: "Build a sentence: 'seldom / such / have / results / been / replicated'", options: ["Seldom have such results been replicated.", "Seldom such results have been replicated.", "Such results seldom been have replicated.", "Have seldom such results been replicated."], correctIndex: 0, explanation: "Negative adverb fronting triggers inversion." },
        { prompt: "How is the TOEFL overall score derived?", options: ["Sum of sections", "Average of the four sections, rounded to the nearest half band", "Reading plus Listening", "Highest section"], correctIndex: 1, explanation: "On the 1–6 scale." },
        { prompt: "Approximately how long is the Writing section?", options: ["8 minutes", "16 minutes", "23 minutes", "35 minutes"], correctIndex: 2, explanation: "About 23 minutes for 12 items." },
        { prompt: "For a Write an Email task, the first sentence should:", options: ["Greet at length", "State the purpose", "Give background", "Apologise"], correctIndex: 1, explanation: "Purpose-first is the scored behaviour." },
      ],
    },
    {
      slug: "mock-celpip",
      title: "Mock examination: CELPIP Listening and Reading",
      description: "Twelve items in CELPIP formats with explanations after submission.",
      timeLimit: 20,
      questions: [
        { prompt: "Problem solving: 'My transit pass was charged twice.' 'I can refund the duplicate or credit next month.' 'Refund, please.' What was agreed?", options: ["A credit", "A refund", "A new pass", "Nothing"], correctIndex: 1, explanation: "The customer chose the refund." },
        { prompt: "Daily life: 'Let's grab a coffee after I drop the kids at daycare.' When will they meet?", options: ["Before daycare drop-off", "After daycare drop-off", "At lunch", "Tomorrow"], correctIndex: 1, explanation: "'After I drop' sets the order." },
        { prompt: "Information: 'The clinic accepts walk-ins from 08:00 to 11:00 and by appointment thereafter.' Can you walk in at 13:00?", options: ["Yes", "No", "Only on Fridays", "Not stated"], correctIndex: 1, explanation: "After 11:00 requires an appointment." },
        { prompt: "News item: 'Council deferred the bylaw pending a consultation.' The bylaw was:", options: ["Passed", "Rejected", "Postponed", "Withdrawn permanently"], correctIndex: 2, explanation: "Deferred = postponed." },
        { prompt: "Discussion: A wants a shorter agenda, B wants more discussion time, C proposes fewer items with longer slots. C is:", options: ["Opposing both", "Combining both preferences", "Agreeing with A only", "Off topic"], correctIndex: 1, explanation: "It satisfies both constraints." },
        { prompt: "Viewpoints: 'Four-day weeks improved wellbeing, but output data remain inconclusive.' The speaker is:", options: ["Fully supportive", "Fully opposed", "Supportive with an evidential caveat", "Neutral about wellbeing"], correctIndex: 2, explanation: "A positive claim plus a stated limitation." },
        { prompt: "Correspondence: 'Further to your message of 3 May, we have credited your account.' The writer is:", options: ["Requesting payment", "Confirming an action taken", "Apologising for a delay only", "Cancelling the account"], correctIndex: 1, explanation: "The action is complete." },
        { prompt: "Apply a diagram: Gym classes — Spin Mon 06:00, Pilates Wed 19:00, Aqua Sat 09:00. A parent free only on weekend mornings can attend:", options: ["Spin", "Pilates", "Aqua", "None"], correctIndex: 2, explanation: "Only Aqua is on a weekend morning." },
        { prompt: "Reading for information: a paragraph summarised as 'eligibility and exclusions' answers:", options: ["Who can apply and who cannot", "How much it costs", "When it started", "Who wrote it"], correctIndex: 0, explanation: "Match the summary to the question focus." },
        { prompt: "Reading for viewpoints: the article supports the bike lane; the reader's comment cites lost parking. The comment is:", options: ["Agreement", "An objection based on a different cost", "A repetition", "Irrelevant"], correctIndex: 1, explanation: "It raises a competing consideration." },
        { prompt: "Which is best for a message to a superintendent about a broken lock?", options: ["Fix the lock now.", "I'd appreciate it if you could arrange a repair to the front door lock this week; it no longer latches.", "The lock is broken again, as usual.", "Kindly do the needful."], correctIndex: 1, explanation: "Polite, specific and actionable." },
        { prompt: "In Canada, a 'statutory holiday' is:", options: ["An unpaid day off", "A legally recognised public holiday", "A religious festival only", "A school term break"], correctIndex: 1, explanation: "Standard Canadian employment vocabulary." },
      ],
    },
    {
      slug: "mock-gre",
      title: "Mock examination: GRE Verbal and Quantitative",
      description: "Fifteen items mixing Text Completion, Sentence Equivalence, Reading Comprehension and Quant, with explanations after submission.",
      timeLimit: 30,
      questions: [
        { prompt: "'The proposal was praised as pragmatic, but its critics considered it merely ______, a set of compromises with no organising principle.'", options: ["visionary", "expedient", "rigorous", "principled"], correctIndex: 1, explanation: "Expedient carries the negative sense of convenience without principle." },
        { prompt: "'Her prose is so ______ that readers often finish a chapter unsure what claim has been made.'", options: ["limpid", "allusive", "blunt", "concise"], correctIndex: 1, explanation: "Allusive prose gestures rather than states." },
        { prompt: "Sentence equivalence: 'Despite decades of study, the mechanism remains ______.' Choose the pair.", options: ["elusive / enigmatic", "trivial / marginal", "documented / recorded", "obsolete / outdated"], correctIndex: 0, explanation: "Both mean hard to grasp and fit the concession." },
        { prompt: "'Far from being ______, the report merely restated conclusions published a decade earlier.'", options: ["derivative", "original", "lengthy", "technical"], correctIndex: 1, explanation: "'Far from' negates the quality that restating would contradict." },
        { prompt: "Which most weakens: 'Cities with more parks have healthier residents, so parks improve health'?", options: ["Some parks are small", "Wealthier districts have both more parks and better healthcare access", "Parks cost money", "Residents like parks"], correctIndex: 1, explanation: "It supplies a confounding variable." },
        { prompt: "The author mentions the failed 1970s programme primarily to:", options: ["Provide a counterexample to the current optimism", "Define a term", "Praise its designers", "Fill space"], correctIndex: 0, explanation: "Function is inferred from the argument's direction." },
        { prompt: "If 5x − 7 = 28, then x² =", options: ["7", "49", "35", "14"], correctIndex: 1, explanation: "x = 7." },
        { prompt: "QC: n is an integer. Quantity A: n²; Quantity B: n.", options: ["A is greater", "B is greater", "Equal", "Cannot be determined"], correctIndex: 3, explanation: "n = 0 or 1 gives equality; n = 2 gives A greater; n = −2 gives A greater — but equality cases mean the relationship is not constant." },
        { prompt: "A price rises from 80 to 100. The percentage increase is:", options: ["20%", "25%", "80%", "125%"], correctIndex: 1, explanation: "20/80 = 0.25." },
        { prompt: "A car travels 150 km at 50 km/h and 150 km at 75 km/h. Average speed?", options: ["62.5 km/h", "60 km/h", "65 km/h", "55 km/h"], correctIndex: 1, explanation: "300 km ÷ 5 h = 60 km/h." },
        { prompt: "If the ratio of A to B is 5:3 and B = 21, then A =", options: ["30", "35", "40", "45"], correctIndex: 1, explanation: "21 ÷ 3 = 7; 7 × 5 = 35." },
        { prompt: "The average of 6, 10 and x is 9. x =", options: ["9", "11", "12", "13"], correctIndex: 1, explanation: "Total must be 27; 27 − 16 = 11." },
        { prompt: "A shirt priced at $60 is discounted 15%, then a further 10% at the till. Final price?", options: ["$45.00", "$45.90", "$46.50", "$48.00"], correctIndex: 1, explanation: "60 × 0.85 × 0.90 = 45.90." },
        { prompt: "Data interpretation: a chart labelled 'millions' shows 2.4 in 2018 and 3.0 in 2022. The increase is:", options: ["600,000", "60,000", "6,000,000", "0.6%"], correctIndex: 0, explanation: "0.6 million." },
        { prompt: "In an Analyze an Issue essay, a 6.0 response typically also:", options: ["Uses the longest words", "Engages the strongest counter-argument", "Avoids examples", "Repeats the prompt"], correctIndex: 1, explanation: "Development of reasoning, including opposition, distinguishes the top band." },
      ],
    },
  ],
  assignments: [
    {
      slug: "mock-error-log",
      title: "Mock examination error log and retake plan",
      instructions: `After completing at least two of the mock examinations in this part:

1. Score each using the self-scoring guide and record your estimated score.
2. Build an error log with one row per missed item: question type, your answer, correct answer, cause (knowledge / misread / timing / careless), and the fix.
3. Count the causes and state which dominates.
4. Write a two-week plan with two named drills targeting the dominant cause.

Submit the scores, the log and the plan.`,
      modelAnswer: `Estimated scores: IELTS mock — Reading 31/40 (approx. band 7.0), Listening 34/40 (approx. band 7.5). GRE mock — Verbal 11/15, Quant 12/15.

Error log (extract):
1. IELTS True/False/Not Given — chose False, correct Not Given. Cause: knowledge of the task type. Fix: the text must contradict the statement for False; absence of information is Not Given.
2. IELTS summary completion — wrote "the algae", correct "algae". Cause: careless (word limit). Fix: count words before writing.
3. IELTS matching headings — chose the heading containing a word from the paragraph. Cause: knowledge/technique. Fix: summarise each paragraph in three words before reading headings.
4. GRE text completion — chose "derivative", correct "original". Cause: misread the negation "far from". Fix: circle negations and contrast markers before predicting.
5. GRE quantitative comparison — chose (A), correct (D). Cause: assumed positive integers. Fix: test 0, 1, −1 and a fraction on every QC item.
6. GRE data interpretation — misread "millions". Cause: careless. Fix: write the unit at the top of the scratch page.
7. IELTS listening form completion — wrote 150, answer 115. Cause: fifteen/fifty confusion. Fix: ten minutes daily of number dictation.

Cause count: knowledge 2, misread 2, careless 3, timing 0. Careless errors dominate, and all three would have been caught by a check.

Two-week plan: (1) Number and word-limit drill — fifteen minutes daily of dictated numbers, dates and prices, plus rewriting five summary answers within a strict two-word limit. (2) Instruction-reading drill — before every practice set, write the word limit and the question type at the top of the page, and reserve the final three minutes of each section for a check pass focused only on word limits, units and negations. I will retake the IELTS mock in fourteen days and expect the careless category to fall to zero or one; if it does not, the problem is the check pass rather than the drill.`,
    },
  ],
};
