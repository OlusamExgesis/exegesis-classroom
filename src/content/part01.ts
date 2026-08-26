import type { PartContent } from "./types";

export const part01: PartContent = {
  slug: "part-1-understanding-the-exams",
  part: 1,
  exam: "GENERAL",
  title: "PART 1 — Understanding the Exams",
  description:
    "Choose the right test, understand how DET, IELTS, TOEFL, CELPIP and the GRE differ, decode score requirements and build a study timetable that actually fits your deadline.",
  outcomes: [
    "Select the exam that matches your destination, budget and deadline",
    "Explain the structure, length and scoring scale of each of the five exams",
    "Convert a target score into a realistic weekly study plan",
    "Avoid the registration and preparation mistakes that cost candidates a retake",
  ],
  lessons: [
    {
      slug: "choosing-the-right-exam",
      title: "Choosing the right exam",
      summary:
        "A decision framework that starts from where you are going, not from which test looks easiest.",
      objectives: [
        "List the three questions that determine which exam you should sit",
        "Match a destination (study, work, immigration) to the accepted tests",
        "Decide between an at-home and a test-centre exam",
      ],
      videos: [
        { title: "Duolingo English Test — official channel", url: "https://www.youtube.com/c/duolingoenglishtest" },
        { title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" },
      ],
      content: `## Why this decision matters

Candidates lose money and months because they choose an exam by rumour ("Duolingo is easier", "TOEFL is for America") instead of by requirement. The right exam is simply the one your institution or immigration authority accepts, that you can sit before your deadline, at a price you can pay.

## The three questions

1. **Who receives the score?** Check the exact wording on your university programme page or immigration portal. Some faculties accept IELTS and TOEFL but not DET; Immigration, Refugees and Citizenship Canada accepts CELPIP-General and IELTS General Training for permanent residence, not academic-only tests.
2. **What score do they need, and by when?** Work backwards from the application deadline, adding time for score reporting and one possible retake.
3. **What kind of test suits you?** DET is about an hour, adaptive and taken at home. IELTS, TOEFL and CELPIP are longer and more structured. The GRE is not an English test at all — it is a graduate reasoning test.

## Quick orientation

| Exam | Typical use | Length | Score scale |
| --- | --- | --- | --- |
| Duolingo English Test | University admissions, some visas | About 1 hour | 10–160 (in 5-point increments) |
| IELTS Academic | University admissions, professional registration | 2 hours 45 minutes | Band 1–9 (half bands) |
| IELTS General Training | Migration, work, secondary education | 2 hours 45 minutes | Band 1–9 (half bands) |
| TOEFL iBT | University admissions, mainly North America | About 2 hours | 1–6 per section from January 2026 (0–120 also reported during a two-year transition) |
| CELPIP-General | Canadian permanent residence and citizenship | About 3 hours | Level 1–12 per skill |
| GRE General Test | Graduate and business school admissions | About 1 hour 58 minutes | Verbal 130–170, Quant 130–170, Analytical Writing 0–6 |

> Always confirm the current requirement on the official site before you pay. Formats and score scales change — the TOEFL iBT scoring change in January 2026 is a recent example.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "I have a Canadian PR application and a UK master's application. Do I need two tests?"

**How to approach it.** Separate the two purposes. Immigration and admissions publish different accepted-test lists.

**Strategy.** List each receiver in a table with the accepted tests, minimum score, and deadline. Look for one test that appears on both lists before assuming you need two.

**Model answer.** "For Canadian PR I need CELPIP-General or IELTS General Training. For a UK master's I need IELTS Academic, TOEFL iBT or DET depending on the university. IELTS is the only family on both lists, but the modules differ — General Training for PR, Academic for the master's — so I will sit IELTS twice, or sit IELTS General Training for PR and DET for the university if it is accepted."

**Explanation.** IELTS General Training and IELTS Academic are different modules and are not interchangeable. Recognising that saves you from booking the wrong module, which is the single most common registration error.

## Practice exercises

1. Write down the exact test and minimum score each of your three target institutions requires, with the URL where you found it.
2. Your deadline is 12 weeks away and you can study 8 hours a week. Which exam gives you the best chance and why?
3. Decide whether you will test at home or at a centre, and list what you must prepare for that choice (ID, quiet room, camera, transport).

## Answer key

1. There is no single right answer, but a complete answer names the module (for example "IELTS Academic, band 6.5 overall with no band below 6.0") and a link to the official page.
2. A strong answer weighs practice-time cost against acceptance: DET needs the least seat time and returns results fastest, but is only correct if all three institutions accept it.
3. At home you must control the room, camera, ID and internet; at a centre you must plan travel, arrival time and the centre's ID rules.`,
    },
    {
      slug: "exam-comparison",
      title: "Exam comparison: IELTS vs TOEFL vs Duolingo vs CELPIP",
      summary: "Side-by-side comparison of format, task types, delivery and marking for the four English tests.",
      objectives: [
        "Compare the four English exams on structure, timing and delivery",
        "Predict which skills each exam stresses most",
        "Explain how human and automated marking affect your preparation",
      ],
      videos: [
        { title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" },
        { title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" },
      ],
      content: `## The four tests at a glance

| Feature | DET | IELTS | TOEFL iBT | CELPIP-General |
| --- | --- | --- | --- | --- |
| Sittings | At home, on demand | Test centre or IELTS Online | Test centre or Home Edition | Test centre (computer) |
| Length | About 1 hour | 2 hours 45 minutes | About 2 hours | About 3 hours |
| Skill papers | Integrated adaptive tasks, no separate papers | Listening, Reading, Writing, Speaking | Reading, Listening, Writing, Speaking | Listening, Reading, Writing, Speaking |
| Speaking | Recorded, to the computer | Face-to-face or video call with an examiner | Recorded, to the computer | Recorded, to the computer |
| Adaptive | Yes | No | Yes | No |
| English variety | International | International | North American | Canadian |

## What each test stresses

- **DET** rewards accuracy under time pressure across many short tasks: 15–18 Read and Select items, 6–9 Fill in the Blanks, 3–6 Read and Complete, 6–9 Listen and Type, plus interactive reading, listening, writing and speaking sets and one Writing Sample and one Speaking Sample.
- **IELTS** rewards sustained performance: 40 listening questions, 40 reading questions, two writing tasks and an 11–14 minute interview with a human examiner.
- **TOEFL iBT** since its 2026 update mixes many short items with a small number of extended tasks: Reading 50 items in about 30 minutes, Listening 47 items in about 29 minutes, Writing 12 items in about 23 minutes, Speaking 11 items in about 8 minutes.
- **CELPIP** rewards practical Canadian English: problem-solving conversations, an email task, a survey-response task and eight short speaking tasks in 15 minutes.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "My reading is strong but I freeze when a human examiner asks me questions. Which test should I choose?"

**How to approach it.** Map your weakness to the delivery format rather than to the difficulty of the exam.

**Strategy.** If face-to-face speaking is the blocker and your receiving institution accepts more than one test, prefer a computer-delivered speaking section (DET, TOEFL iBT, CELPIP). Then build a fluency routine anyway, because recorded speaking still demands 30–90 seconds of unbroken speech.

**Model answer.** "I will take TOEFL iBT because my university accepts it and the Speaking section is recorded rather than an interview, which suits me. I will still practise timed 45-second responses daily, since recording gives no second chance and no examiner prompt."

**Explanation.** Choosing a recorded format removes interview anxiety but adds a new demand: you must self-start, self-time and self-close every answer.

## Practice exercises

1. For each of the four tests, write the number of scored skills and the total test length from memory, then check against the table.
2. You need results in five days. Which tests realistically deliver in that window? Verify on the official sites.
3. Name one task type unique to CELPIP and one unique to DET.

## Answer key

1. DET about 1 hour, IELTS 2h45, TOEFL about 2 hours, CELPIP about 3 hours; all four report four skill areas (DET reports subscores rather than separate papers).
2. DET typically returns results fastest (usually within a couple of days); IELTS Online, TOEFL and CELPIP take longer. Confirm current turnaround before relying on it.
3. CELPIP: responding to survey questions. DET: interactive reading or interactive listening sets.`,
    },
    {
      slug: "gre-vs-english-tests",
      title: "GRE vs English proficiency tests",
      summary: "Why the GRE is a different animal, and how to plan when you need both.",
      objectives: [
        "Explain what the GRE measures and how it is scored",
        "Sequence a GRE and an English test in one application cycle",
      ],
      videos: [{ title: "ETS GRE — official channel", url: "https://www.youtube.com/@ETSGRE" }],
      content: `## Different purpose, different preparation

An English proficiency test asks: can you function in English at university? The GRE asks: can you reason with words, numbers and arguments at graduate level? A candidate with band 8 IELTS can still score poorly on GRE Quantitative Reasoning, and a strong mathematician can lose marks on Text Completion because of vocabulary.

## GRE structure (current shorter GRE)

| Measure | Questions | Time |
| --- | --- | --- |
| Analytical Writing — one "Analyze an Issue" task | 1 task | 30 minutes |
| Verbal Reasoning — section 1 | 12 questions | 18 minutes |
| Verbal Reasoning — section 2 | 15 questions | 23 minutes |
| Quantitative Reasoning — section 1 | 12 questions | 21 minutes |
| Quantitative Reasoning — section 2 | 15 questions | 26 minutes |

Total testing time is about 1 hour 58 minutes. Analytical Writing is always first; the Verbal and Quantitative sections follow in any order and are section-level adaptive — performance on the first section of a measure determines the difficulty of the second.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "I need IELTS 7.0 and GRE 320 in four months. What order do I prepare in?"

**How to approach it.** Identify which test decays fastest without practice, and which one shares skills with the other.

**Strategy.** Build vocabulary and reading stamina first — they serve IELTS Reading, IELTS Writing and GRE Verbal at once. Sit the English test first (shorter preparation, faster reporting), then give the final 8–10 weeks to GRE Quant, which needs uninterrupted drilling.

**Model answer.** "Weeks 1–6: shared reading and vocabulary work plus full IELTS practice; sit IELTS in week 7. Weeks 7–16: GRE Quant concepts and timed sets four days a week, Verbal three days a week using the vocabulary already built, two full PowerPrep tests in the last three weeks."

**Explanation.** Sequencing works because the shared component (academic reading and vocabulary) is trained once and used twice, while the non-shared component (quantitative reasoning) gets a protected block.

## Practice exercises

1. Write the GRE score scales for all three measures.
2. Explain "section-level adaptive" in one sentence.
3. Draft the order in which you will sit your own exams and justify it in three sentences.

## Answer key

1. Verbal 130–170, Quantitative 130–170 (one-point increments), Analytical Writing 0–6 (half-point increments).
2. Your performance on the first section of a measure sets the difficulty — and the scoring range — of the second section of that measure.
3. A good justification mentions deadlines, score reporting time and the overlap between reading-heavy preparation.`,
    },
    {
      slug: "registration-and-scores",
      title: "Registration, score requirements and reading a score report",
      summary: "Book the right test on the right date, and understand what the numbers on your report mean.",
      objectives: [
        "Register without the errors that void a test or a score",
        "Read the difference between overall and per-skill requirements",
        "Explain score validity and score sending",
      ],
      videos: [{ title: "ETS TOEFL iBT — prepare and register", url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html" }],
      content: `## Registration checklist

1. **Name exactly as on your passport.** Any mismatch between the ID and the registration can void your result on test day.
2. **Right module.** IELTS Academic vs General Training; CELPIP-General vs CELPIP-General LS.
3. **Right delivery.** At home requires an approved room, working camera and microphone, government photo ID and, for DET, a phone camera for the room scan.
4. **Date with margin.** Book so that results arrive at least two weeks before the deadline, and so that a retake is still possible.
5. **Score recipients.** Adding institutions at registration is usually cheaper than sending scores later.

## Reading requirements correctly

Institutions state requirements in two layers:

- **Overall**: for example "IELTS 6.5 overall".
- **Per-skill minimum**: for example "no band below 6.0", or "TOEFL writing not below 22" under the 0–120 scale.

A 7.0 overall with 5.5 in Writing fails a "no band below 6.0" rule. Plan your preparation around your weakest skill, not your average.

## Score validity and reporting

- IELTS, TOEFL and CELPIP scores are generally treated as valid for two years; GRE scores are reportable for five years. Confirm the current policy with the receiving institution.
- DET results are usually returned within a couple of days and are shared with institutions from your account, including your Writing Sample and Speaking Sample.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** A programme asks for "IELTS 7.0 with no band below 6.5" and your last result was L 7.5, R 7.5, W 6.0, S 7.0 (overall 7.0). What do you do?

**How to approach it.** Check both layers. The overall is met; the Writing band is not.

**Strategy.** Instead of retaking blindly, diagnose Writing: is the problem task response, coherence, lexical resource or grammatical range? Then decide between a full retake and, where available, a single-skill retake.

**Model answer.** "My overall band meets the requirement, but Writing 6.0 fails the 6.5 minimum. I will spend four weeks on Task 2 argument development and error correction, then book a Writing-only retake if my centre offers One Skill Retake, otherwise a full retake."

**Explanation.** Diagnosing the sub-skill before rebooking is what converts a retake into a score increase rather than a repeat of the same band.

## Practice exercises

1. Find the score-validity policy for your target test and write it down with its source.
2. Take a real requirement from one of your target programmes and rewrite it as a per-skill target table.
3. List every document and device you need on test day for your chosen delivery mode.`,
    },
    {
      slug: "study-timetable-and-mistakes",
      title: "Building a study timetable and avoiding common mistakes",
      summary: "Turn a target score into a weekly plan, and learn the errors that cost candidates half a band.",
      objectives: [
        "Convert a score gap into weekly study hours and tasks",
        "Design a week that trains all four skills without burning out",
        "Recognise and avoid the ten most common preparation mistakes",
      ],
      videos: [{ title: "IELTS Academic test format (official)", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" }],
      content: `## From score gap to timetable

1. **Diagnose.** Sit one full official practice test under exam conditions. Record per-skill results.
2. **Gap.** Subtract your diagnostic from your target for each skill. A gap of half a band or one CEFR step usually needs 4–6 weeks of consistent work; a full band usually needs 10–12 weeks.
3. **Allocate.** Give roughly 40% of your hours to your weakest skill, 30% to your second weakest, and split the rest across maintenance and full practice tests.
4. **Schedule.** Fixed slots beat "when I have time". Six focused 60-minute sessions per week outperform one six-hour Sunday.

## A workable week (8 hours)

| Day | Focus | Time |
| --- | --- | --- |
| Monday | Weakest skill — technique drill | 60 min |
| Tuesday | Reading under time + vocabulary log | 60 min |
| Wednesday | Weakest skill — timed practice + review | 90 min |
| Thursday | Listening + dictation | 60 min |
| Friday | Writing task, then self-mark against the band descriptors | 90 min |
| Saturday | Speaking: record, transcribe, correct | 60 min |
| Sunday | Full section or full mock every second week | 120 min |

## The ten most common mistakes

1. Practising without ever timing yourself.
2. Studying material for an outdated format (for example, preparing DET Read Aloud, which was removed in July 2025).
3. Doing practice tests and never reviewing the errors.
4. Memorising whole essays instead of learning structures.
5. Ignoring the weakest skill because practising it is unpleasant.
6. Writing over the word limit and losing time, or under it and losing marks.
7. Learning vocabulary as lists without collocations or context.
8. Reading every word of a passage before looking at the questions.
9. Speaking in one-clause answers with no development.
10. Booking the test before a single full-length timed rehearsal.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "My diagnostic is IELTS L 6.5, R 6.0, W 5.5, S 6.5 and I need 7.0 with no band below 6.5. I have 10 weeks and 8 hours a week."

**How to approach it.** Compute the gap per skill: Writing +1.5, Reading +1.0, Listening +0.5, Speaking +0.5.

**Strategy.** Writing takes the largest block, Reading the second. Listening and Speaking need maintenance plus targeted drills. Two full mocks: end of week 5 and end of week 9.

**Model answer.** "Weekly: Writing 3 hours (one Task 1, one Task 2, one review-and-rewrite session), Reading 2 hours (one timed passage set plus error log), Listening 1.5 hours (one section plus dictation), Speaking 1.5 hours (recorded Part 2 and Part 3 answers). Every fifth week, replace the week's practice with a full timed mock and spend the next session only on error analysis."

**Explanation.** The plan is weighted to the gaps, includes rewriting (not just writing), and treats error review as scheduled work rather than an afterthought.

## Practice exercises

1. Write your own diagnostic scores and gaps in a table.
2. Build your eight-hour week using the template above.
3. Choose the three mistakes from the list of ten that you are most guilty of and write one counter-habit for each.`,
    },
  ],
  quizzes: [
    {
      slug: "exam-selection-check",
      title: "Exam selection and format check",
      description: "Ten questions on choosing a test, formats, timings and score scales.",
      questions: [
        {
          prompt: "Which test is accepted for Canadian permanent residence applications?",
          options: ["TOEFL iBT", "CELPIP-General", "GRE General Test", "IELTS Academic"],
          correctIndex: 1,
          explanation: "CELPIP-General (and IELTS General Training) are designated for Canadian immigration purposes; IELTS Academic and TOEFL are used mainly for study.",
        },
        {
          prompt: "About how long does the Duolingo English Test take?",
          options: ["30 minutes", "About 1 hour", "2 hours 45 minutes", "About 3 hours"],
          correctIndex: 1,
          explanation: "You should set aside about an hour of uninterrupted time; the test is adaptive so the number of questions varies.",
        },
        {
          prompt: "What is the total test time for IELTS (Academic or General Training)?",
          options: ["1 hour 58 minutes", "2 hours 45 minutes", "3 hours 30 minutes", "About 2 hours"],
          correctIndex: 1,
          explanation: "Listening approximately 30 minutes, Reading 60, Writing 60, Speaking 11–14.",
        },
        {
          prompt: "From January 2026, TOEFL iBT section scores are reported on which scale?",
          options: ["0–30 per section", "1–6 per section", "Band 1–9", "Level 1–12"],
          correctIndex: 1,
          explanation: "Each of the four sections and the overall score use a 1–6 scale, with a comparable 0–120 overall score also reported during a two-year transition period.",
        },
        {
          prompt: "Which GRE measure always appears first?",
          options: ["Verbal Reasoning", "Quantitative Reasoning", "Analytical Writing", "The unscored section"],
          correctIndex: 2,
          explanation: "The Analyze an Issue task is always the first section; Verbal and Quantitative sections follow in any order.",
        },
        {
          prompt: "A university requires 'IELTS 6.5 overall with no band below 6.0'. Which result is acceptable?",
          options: [
            "L 7.0, R 7.0, W 5.5, S 6.5 (overall 6.5)",
            "L 6.5, R 6.5, W 6.0, S 6.5 (overall 6.5)",
            "L 8.0, R 7.5, W 5.0, S 6.0 (overall 6.5)",
            "L 6.0, R 6.0, W 6.0, S 6.0 (overall 6.0)",
          ],
          correctIndex: 1,
          explanation: "Only the second result meets both the overall band and the per-skill minimum.",
        },
        {
          prompt: "Which CELPIP-General component contains eight separate tasks?",
          options: ["Listening", "Reading", "Writing", "Speaking"],
          correctIndex: 3,
          explanation: "Speaking has eight tasks — from giving advice to describing an unusual situation — in about 15 minutes.",
        },
        {
          prompt: "Which statement about the DET is correct?",
          options: [
            "It uses fixed questions that are the same for everyone",
            "It is computer-adaptive and the number of questions varies",
            "It is taken only at test centres",
            "It has four separately timed papers",
          ],
          correctIndex: 1,
          explanation: "Difficulty adapts to your performance and the engine stops when it is confident of your score.",
        },
        {
          prompt: "How long is the whole GRE General Test?",
          options: ["About 1 hour 58 minutes", "About 3 hours 45 minutes", "2 hours 45 minutes", "About 1 hour"],
          correctIndex: 0,
          explanation: "The shorter GRE introduced in September 2023 runs for about 1 hour 58 minutes.",
        },
        {
          prompt: "What is the best first step in building a study timetable?",
          options: [
            "Buy three preparation books",
            "Memorise 500 vocabulary words",
            "Sit one full official practice test under exam conditions",
            "Book the exam date",
          ],
          correctIndex: 2,
          explanation: "A timed diagnostic gives per-skill gaps, and the gaps determine how hours are allocated.",
        },
      ],
    },
  ],
  assignments: [
    {
      slug: "exam-selection-plan",
      title: "Your exam selection and study plan",
      instructions: `Submit a short plan (250–400 words) containing:

1. The exam you will sit, the module or variant, and the receiving institution's exact requirement with its source URL.
2. Your diagnostic scores per skill (or your best estimate with the reason).
3. Your score gap per skill.
4. A weekly timetable of at least six sessions showing skill, activity and duration.
5. The date you will book, and the retake date you are holding in reserve.`,
      modelAnswer: `I will sit IELTS Academic. The University of Leeds MSc Data Science page requires 6.5 overall with no band below 6.0 (source: the programme's entry requirements page).

Diagnostic (official practice test, timed): Listening 6.5, Reading 6.0, Writing 5.5, Speaking 6.5. Gaps: Writing +1.0 to reach 6.5 comfortably, Reading +0.5, Listening and Speaking maintenance.

Weekly plan (8 hours): Monday 60 min Task 2 planning drills; Tuesday 60 min timed reading passage plus error log; Wednesday 90 min full Task 2 essay, then self-mark against the four band descriptors; Thursday 60 min listening section plus dictation of the parts I missed; Friday 90 min rewrite of Wednesday's essay applying the descriptor feedback; Saturday 60 min recorded Part 2 and Part 3 answers, transcribed and corrected; Sunday 120 min full mock every second week, error analysis in the alternate week.

I will book for 8 March, which leaves three weeks before my 1 April deadline, and I am holding 29 March as a retake date in case Writing lands below 6.0.`,
    },
  ],
};
