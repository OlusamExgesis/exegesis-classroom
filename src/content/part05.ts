import type { PartContent } from "./types";

export const part05: PartContent = {
  slug: "part-5-celpip",
  part: 5,
  exam: "CELPIP",
  title: "PART 5 — CELPIP",
  description:
    "CELPIP-General component by component: Listening (six parts), Reading (four parts), Writing (email and survey response) and the eight Speaking tasks, with Canadian English vocabulary, model answers and a full practice set.",
  outcomes: [
    "State the structure and timing of each CELPIP-General component",
    "Write a CELPIP email and survey response to the expected structure and length",
    "Deliver all eight speaking tasks with appropriate register and content",
    "Use Canadian workplace and daily-life vocabulary accurately",
  ],
  lessons: [
    {
      slug: "celpip-structure",
      title: "CELPIP-General structure and levels",
      summary: "The four components, their parts, timings and the 1–12 level scale.",
      objectives: [
        "List the parts of each component and their question counts",
        "Explain CELPIP levels and how they map to immigration requirements",
        "Plan the three-hour test day",
      ],
      videos: [{ title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" }],
      content: `## Components

**Listening — 46–55 minutes**

| Questions | Part |
| --- | --- |
| 8 | Part 1: Listening to Problem Solving |
| 5 | Part 2: Listening to a Daily Life Conversation |
| 6 | Part 3: Listening for Information |
| 5 | Part 4: Listening to a News Item |
| 8 | Part 5: Listening to a Discussion |
| 6 | Part 6: Listening to Viewpoints |

**Reading — 43–56 minutes**

| Questions | Part |
| --- | --- |
| 11 | Part 1: Reading Correspondence |
| 8 | Part 2: Reading to Apply a Diagram |
| 9 | Part 3: Reading for Information |
| 10 | Part 4: Reading for Viewpoints |

**Writing — 53 minutes**: Task 1 Writing an Email; Task 2 Responding to Survey Questions.

**Speaking — about 15 minutes**: eight tasks — Giving Advice, Talking about a Personal Experience, Describing a Scene, Making Predictions, Comparing and Persuading, Dealing with a Difficult Situation, Expressing Opinions, Describing an Unusual Situation.

There are also unscored items, which you cannot identify — treat everything as scored.

## Levels

Each component receives a CELPIP level from 1 to 12. Levels map to Canadian Language Benchmarks, and immigration programmes state requirements in CLB terms, so a CELPIP level 9 in each skill corresponds to CLB 9.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "Express Entry gives extra points at CLB 9. My last CELPIP was L 9, R 7, W 8, S 9. What now?"

**How to approach it.** Immigration points are calculated per skill, not on an average.

**Strategy.** Target Reading specifically: Reading for Viewpoints and Reading to Apply a Diagram are the parts where trained candidates gain fastest, because both are technique-heavy.

**Model answer.** "Only Reading is below the threshold, so I will spend six weeks on Reading parts 2 and 4 with timed sets, then retake the full test."

**Explanation.** Per-skill scoring means a single weak component caps your points; diagnosing which *part* of that component costs you marks is what makes the retake worth booking.

## Practice exercises

1. Write out the six Listening parts and four Reading parts from memory.
2. Find your immigration programme's CLB requirement and convert it to CELPIP levels.
3. Plan your test-day timing, including breaks and the order of components.`,
    },
    {
      slug: "celpip-listening-reading",
      title: "Listening and Reading strategies",
      summary: "Part-by-part technique for the two receptive components.",
      objectives: [
        "Handle problem-solving and viewpoint listening parts",
        "Apply a diagram efficiently in Reading Part 2",
        "Separate opinions from facts in viewpoint tasks",
      ],
      videos: [{ title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" }],
      content: `## Listening

- **Part 1 Problem Solving:** a conversation where someone has a problem. Track: what is wrong → what is proposed → what is agreed. Answers follow that sequence.
- **Part 2 Daily Life Conversation:** informal register, idioms, small talk. Focus on the relationship and the plan.
- **Part 3 Information:** factual details; note numbers, dates and names as you hear them.
- **Part 4 News Item:** who, what, where, when, why, and the consequence.
- **Part 5 Discussion:** multiple speakers with differing views; label each speaker's position in one word.
- **Part 6 Viewpoints:** a monologue with an argument; note claim, support and the concession.

You hear each recording once. You can read the answer options only for some parts, so make notes as you listen.

## Reading

- **Part 1 Correspondence:** a letter or email plus a response to complete. Identify sender, recipient, purpose and tone first.
- **Part 2 Apply a Diagram:** match text to a schedule, floor plan or table. Read the *question's constraint* (time, price, availability) before hunting through the diagram.
- **Part 3 Information:** a short article with paragraph-matching. Summarise each paragraph in three words before answering.
- **Part 4 Viewpoints:** an article plus a reader's comment. Distinguish the author's claim from the commenter's, and watch for "not given in this text" style options.

## Question → How to approach it → Strategy → Model answer → Explanation

**Diagram.** A community centre timetable shows Yoga Mon/Wed 18:00, Swimming Tue/Thu 07:00, Pottery Sat 10:00.

**Question.** A shift worker free only on weekday mornings wants a class. Which fits?

**Model answer.** Swimming, Tuesday and Thursday at 07:00.

**Explanation.** The constraint (weekday mornings) eliminates evening and weekend options immediately. Reading the constraint before the diagram is what keeps Part 2 inside its time budget.

## Practice exercises

1. Listen to a five-minute Canadian news podcast and note who/what/where/when/why/consequence.
2. Take any timetable and write five constraint-based questions for a partner.
3. Read an opinion column and separate, in two columns, the author's claims and the commenters' claims.`,
    },
    {
      slug: "celpip-writing",
      title: "Writing Task 1 (Email) and Task 2 (Survey Response)",
      summary: "Structure, length and register for both writing tasks, with model answers.",
      objectives: [
        "Write a 150–200 word email with the correct tone",
        "Write a 150–200 word survey response that justifies a choice",
        "Self-check for the errors that most reduce CELPIP writing levels",
      ],
      videos: [{ title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" }],
      content: `## Task 1 — Writing an Email (27 minutes, 150–200 words)

**Structure.** Greeting → purpose → context → the three bullet points from the prompt → requested action → close.

**Prompt.** You recently moved into an apartment. The heating has failed twice in two weeks. Write to the building manager. Explain the problem, describe how it has affected you, and say what you want done.

**Model answer.**
"Dear Mr. Tremblay,

I am writing about the heating in apartment 407, which has stopped working twice in the past two weeks.

The first failure was on March 3rd and lasted about eighteen hours; the second began yesterday evening and the unit is still cold this morning. On both occasions the thermostat showed the system as running, so the fault appears to be with the boiler rather than with the controls in the apartment.

This has been more than an inconvenience. My daughter is fifteen months old, and we have had to stay with relatives for two nights because the apartment dropped below fifteen degrees. I have also had to buy two space heaters, which has increased my electricity costs.

I would appreciate it if you could arrange for a technician to inspect the boiler this week, rather than resetting it again, and confirm in writing what repair has been carried out. Please also let me know whether the building will reimburse the cost of the heaters.

Thank you for your attention to this.

Sincerely,
Ngozi Eze"

**Explanation.** Purpose first; specific dates and facts; consequences described concretely; two clear, reasonable requests; polite but firm register — exactly what the CELPIP email task rewards.

## Task 2 — Responding to Survey Questions (26 minutes, 150–200 words)

You choose one of two options and justify it, usually to a municipal or workplace survey.

**Prompt.** Your city is deciding how to use a vacant lot: (A) a community garden, or (B) a paid parking lot. Choose one and explain.

**Model answer.**
"I support option A, a community garden.

The main reason is that the neighbourhood already has parking capacity that is underused outside business hours. The lot on Wellesley Street is rarely more than half full after 18:00, so a second paid lot would generate limited revenue while permanently removing the only open space on the block.

A community garden, by contrast, addresses a need that residents have raised repeatedly at council meetings. Most buildings here have no balconies, and families with young children currently walk fifteen minutes to the nearest green space. A garden would also be cheaper to maintain than a paved lot, since volunteer groups in this neighbourhood have already offered to manage plots.

I recognise that parking revenue is attractive, and I would support a compromise in which a small number of paid spaces are kept along the street edge, with the remainder of the lot converted to garden plots.

Thank you for considering residents' views."

**Explanation.** Clear choice, evidence-based reasons, acknowledgement of the alternative, and a workable compromise — this demonstrates the reasoning level that separates level 9+ from level 7.

## Practice exercises

1. Write an email complaining about a delayed delivery in 27 minutes, then count your words.
2. Write a survey response choosing between longer library hours and a new bus route.
3. Proofread both for the four common errors: article use, verb tense consistency, run-on sentences, and preposition choice.`,
    },
    {
      slug: "celpip-speaking",
      title: "The eight Speaking tasks",
      summary: "What each task asks, how long you get, and a model response for the hardest ones.",
      objectives: [
        "Recall the eight tasks and their order",
        "Use a frame for each task type",
        "Fill the response time without repeating yourself",
      ],
      videos: [{ title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" }],
      content: `## The tasks

1. Giving Advice
2. Talking about a Personal Experience
3. Describing a Scene
4. Making Predictions
5. Comparing and Persuading
6. Dealing with a Difficult Situation
7. Expressing Opinions
8. Describing an Unusual Situation

Each has a short preparation window (about 30 seconds) and a response of 60–90 seconds depending on the task.

## Frames

- **Giving advice:** name the problem → recommend → reason → likely outcome.
- **Personal experience:** set the scene → what happened → what you did → what it meant.
- **Describing a scene:** general impression → left/centre/right detail → people and actions → inference.
- **Predictions:** state what will happen → why → the consequence.
- **Comparing and persuading:** describe both options → choose → give the two strongest reasons for your listener.
- **Difficult situation:** acknowledge → explain → propose a solution → confirm goodwill.
- **Opinions:** position → two reasons → one concession.
- **Unusual situation:** describe what you see → note what is odd → ask the specific question you need answered.

## Model answer — Task 6 (Dealing with a Difficult Situation)

*You booked a hotel room with a king bed and a quiet location. On arrival you are given a small room next to the elevator. Speak to the front desk manager.*

"Good evening. I checked in about twenty minutes ago, and I'd like to sort out a problem with my room, if possible.

I booked a king room away from the elevator, and I have the confirmation email here showing that. The room I've been given is a double, and it's directly beside the elevator shaft — I can hear it clearly from the bed. I'm here for three nights for a conference, so a full night's sleep genuinely matters.

I understand the hotel may be full tonight, so I'm not expecting miracles. What I'd like is either a move to the room type I booked, tonight if there's availability, or first thing tomorrow if there isn't — and in that case, a refund of the difference for tonight would seem fair.

I'd rather resolve this with you now than raise it with the booking site, so I appreciate whatever you can do."

**Explanation.** It states the facts calmly, offers evidence, acknowledges the constraint, proposes two acceptable outcomes, and closes cooperatively — the combination that scores highest on this task.

## Practice exercises

1. Record all eight tasks in one sitting with strict timers.
2. Transcribe task 6 and task 8, and mark where you hesitated.
3. Redo the two weakest tasks the next day using the frame.`,
    },
    {
      slug: "celpip-canadian-vocabulary",
      title: "Canadian English vocabulary and register",
      summary: "The everyday Canadian terms and workplace phrasing the test expects.",
      objectives: ["Use Canadian terms naturally", "Match register to workplace and community contexts"],
      videos: [{ title: "CELPIP Test — official channel", url: "https://www.youtube.com/CELPIPOfficial" }],
      content: `## Everyday terms

| Canadian usage | Equivalent elsewhere |
| --- | --- |
| washroom | toilet / restroom |
| runners | trainers / sneakers |
| toque | woolly hat |
| hydro (bill) | electricity |
| pop | fizzy drink / soda |
| loonie / toonie | one-dollar / two-dollar coin |
| chesterfield (older usage) | sofa |
| write a test | take a test |
| grade 10 | year 11 / tenth grade |
| eavestrough | gutter |

## Workplace and civic language

- *statutory holiday, shift premium, pay stub, direct deposit, SIN (Social Insurance Number)*
- *tenant, landlord, superintendent (super), lease, damage deposit*
- *municipality, city council, by-law, snow-clearing schedule*
- *family doctor, walk-in clinic, health card, referral*

## Register

CELPIP tasks are practical, so aim for polite, plain, direct English:

- Prefer "I'd appreciate it if you could..." to "It would be highly obligatory that you...".
- Prefer "Thanks for looking into this" to "I remain, yours most obediently".
- Use contractions in Speaking; use fewer in Writing but do not become stiff.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** Rewrite for a Canadian workplace email: "Kindly do the needful and revert back to me at the earliest."

**Strategy.** Replace the formula with a specific request and a specific time.

**Model answer.** "Could you update the shift schedule and let me know by Thursday?"

**Explanation.** CELPIP rewards clarity and appropriateness. Formulaic phrases that are common in other varieties of English sound opaque in Canadian workplace correspondence and can lower the task-fulfilment score.

## Practice exercises

1. Rewrite five formulaic sentences into plain Canadian workplace English.
2. Write a short note to a building superintendent using at least four terms from the tables.
3. Listen to a Canadian radio programme and log ten unfamiliar expressions with meanings.`,
    },
  ],
  quizzes: [
    {
      slug: "celpip-format-check",
      title: "CELPIP format and language check",
      description: "Twelve questions on components, task structure and Canadian usage.",
      questions: [
        { prompt: "How many tasks are in CELPIP Speaking?", options: ["4", "6", "8", "10"], correctIndex: 2, explanation: "Eight tasks, from Giving Advice to Describing an Unusual Situation, in about 15 minutes." },
        { prompt: "Which is CELPIP Writing Task 2?", options: ["Writing an essay", "Responding to Survey Questions", "Describing a chart", "Writing a report"], correctIndex: 1, explanation: "Task 1 is an email; Task 2 is a survey response." },
        { prompt: "How many parts does CELPIP Listening have?", options: ["Four", "Five", "Six", "Eight"], correctIndex: 2, explanation: "Six parts, ending with Listening to Viewpoints." },
        { prompt: "CELPIP results are reported as:", options: ["Bands 1–9", "Levels 1–12", "Scores 0–120", "Percentiles"], correctIndex: 1, explanation: "Each component receives a level from 1 to 12, aligned to the Canadian Language Benchmarks." },
        { prompt: "Which Reading part requires you to use a schedule or floor plan?", options: ["Part 1", "Part 2", "Part 3", "Part 4"], correctIndex: 1, explanation: "Part 2 is Reading to Apply a Diagram." },
        { prompt: "In Canada, the electricity bill is commonly called the:", options: ["power tab", "hydro bill", "current bill", "energy note"], correctIndex: 1, explanation: "Hydro is the standard Canadian term for electricity service." },
        { prompt: "Best opening for the CELPIP email task?", options: ["Hi there!", "I am writing about the heating in apartment 407, which has failed twice in two weeks.", "How are you today?", "To whom it may concern, greetings."], correctIndex: 1, explanation: "State the purpose and the specific issue immediately." },
        { prompt: "In Task 2, what strengthens a survey response most?", options: ["Choosing both options", "Choosing one option with concrete reasons and acknowledging the alternative", "Listing many unrelated benefits", "Writing over 300 words"], correctIndex: 1, explanation: "A clear choice with reasoning and a fair concession scores highest." },
        { prompt: "How long is the CELPIP Writing component?", options: ["30 minutes", "43 minutes", "53 minutes", "70 minutes"], correctIndex: 2, explanation: "53 minutes covering both tasks." },
        { prompt: "'Write a test' in Canadian English means:", options: ["Create an exam paper", "Take an exam", "Mark an exam", "Register for an exam"], correctIndex: 1, explanation: "Students write tests; teachers set or mark them." },
        { prompt: "In Listening Part 1, what sequence should your notes follow?", options: ["Names, dates, numbers", "Problem, proposals, agreement", "Opinions only", "Vocabulary"], correctIndex: 1, explanation: "Problem-solving conversations move through problem, options and resolution." },
        { prompt: "Which sentence best fits Canadian workplace register?", options: ["Kindly do the needful at the earliest.", "Could you update the schedule and let me know by Thursday?", "You must fix this immediately.", "It is requested that the schedule be updated."], correctIndex: 1, explanation: "Plain, specific and polite." },
      ],
    },
    {
      slug: "celpip-full-practice-test",
      title: "CELPIP full practice test (Listening and Reading)",
      description: "A 12-item timed set on problem solving, diagrams, correspondence and viewpoints.",
      timeLimit: 20,
      questions: [
        { prompt: "Conversation: 'The delivery didn't arrive.' 'I can refund you or resend it with express shipping.' 'Resend it, but I need it by Friday.' What was agreed?", options: ["A refund", "A resend with express shipping", "Cancellation", "Nothing"], correctIndex: 1, explanation: "The customer chose the resend option with a deadline." },
        { prompt: "Timetable: Yoga Mon/Wed 18:00; Swim Tue/Thu 07:00; Pottery Sat 10:00. A weekday-morning-only worker can attend:", options: ["Yoga", "Swimming", "Pottery", "None"], correctIndex: 1, explanation: "Only swimming falls on weekday mornings." },
        { prompt: "Notice: 'Recycling is collected on alternate Tuesdays; garbage weekly on Fridays.' When is recycling collected?", options: ["Every Tuesday", "Every second Tuesday", "Every Friday", "Twice a week"], correctIndex: 1, explanation: "Alternate Tuesdays means every second week." },
        { prompt: "Email: 'Please note the office will close at 13:00 on December 24 and reopen January 2.' Is the office open December 31?", options: ["Yes", "No", "Only in the morning", "Not stated"], correctIndex: 1, explanation: "It reopens January 2, so it is closed on December 31." },
        { prompt: "News item: 'Council approved the bike lane despite objections from local businesses.' Who objected?", options: ["Council", "Local businesses", "Cyclists", "The province"], correctIndex: 1, explanation: "Stated directly." },
        { prompt: "Viewpoint: 'While remote work saves commuting time, junior staff report weaker mentoring.' The writer's position is:", options: ["Fully against remote work", "Fully in favour", "Balanced, noting a trade-off", "Undecided about commuting"], correctIndex: 2, explanation: "The concession structure signals a balanced view." },
        { prompt: "Correspondence: a tenant writes 'the damage deposit has not been returned six weeks after move-out'. The purpose is to:", options: ["Give notice", "Request the return of the deposit", "Renew the lease", "Complain about neighbours"], correctIndex: 1, explanation: "Purpose is identified by the requested action." },
        { prompt: "Diagram: Bus 12 runs every 20 minutes from 06:00. What time is the fourth bus?", options: ["06:40", "07:00", "07:20", "06:20"], correctIndex: 1, explanation: "06:00, 06:20, 06:40, 07:00 — the fourth departure." },
        { prompt: "Discussion: Speaker A wants earlier meetings, B wants later, C suggests alternating. C's role is:", options: ["Opposing both", "Proposing a compromise", "Agreeing with A", "Changing the subject"], correctIndex: 1, explanation: "Alternating combines both preferences." },
        { prompt: "Which sentence is most appropriate in a message to a building superintendent?", options: ["Fix the leak now.", "I'd appreciate it if you could arrange a plumber this week for the leak under the kitchen sink.", "The leak is your problem.", "Kindly revert."], correctIndex: 1, explanation: "Polite, specific, actionable." },
        { prompt: "Reading for information: paragraph summarised as 'costs and funding sources' would answer which question?", options: ["Who designed the programme?", "How is the programme paid for?", "When did it start?", "Where is it located?"], correctIndex: 1, explanation: "Match the paragraph summary to the question focus." },
        { prompt: "Listening for information: 'Registration is $40, or $25 for members, plus a $5 late fee after March 1.' A member registering March 5 pays:", options: ["$25", "$30", "$40", "$45"], correctIndex: 1, explanation: "$25 member rate plus the $5 late fee." },
      ],
    },
  ],
  assignments: [
    {
      slug: "celpip-email-task",
      title: "CELPIP Writing Task 1: email",
      instructions: `Write an email of 150–200 words in 27 minutes.

Situation: Your employer has changed the shift schedule with two days' notice, which conflicts with a childcare arrangement you cannot change. Write to your supervisor.

Cover: what the change is, why it is a problem, and what you are asking for. Then state, in two sentences, the register choices you made.`,
      modelAnswer: `Dear Ms. Laurent,

I am writing about the revised shift schedule posted yesterday, which moves me from days to evenings starting Monday.

The change is difficult for me because my daughter's daycare closes at 18:00 and I am her only pickup. The notice period is two days, so I have not been able to arrange an alternative; the waiting list for evening care in our area is several weeks long.

I want to make this work rather than simply decline the shifts. I could take the evening shifts on Tuesdays and Thursdays, when my sister is available to collect her, and I would be glad to cover early mornings on the other days, which few people want. If evening coverage is essential all week, I could start the evening rotation from the first week of May, once my daycare place is confirmed.

Could we discuss this before the schedule is finalised on Friday? I am available any time tomorrow.

Thank you for considering it.

Sincerely,
Fatima Bello

Register: I used a polite but direct tone with a named recipient and "Sincerely", because this is a workplace request to a supervisor; I offered alternatives rather than refusing, which keeps the message cooperative while still stating a firm constraint.`,
    },
    {
      slug: "celpip-speaking-eight-tasks",
      title: "CELPIP Speaking: record all eight tasks",
      instructions: `Record yourself completing all eight CELPIP speaking tasks with realistic timings (about 30 seconds preparation, 60–90 seconds response). Use any prompts you like, but cover each task type.

Submit: a list of the eight prompts you used, your self-rating out of 12 for each, and the two tasks you will redo first with the reason.`,
      modelAnswer: `Prompts used: (1) advise a friend who wants to quit a stable job for freelance work; (2) a time I had to apologise professionally; (3) a photo of a busy transit station; (4) predict how the neighbourhood will change in ten years; (5) persuade a colleague to choose the training course rather than the conference; (6) a delivery company left a package in the rain; (7) opinion on four-day work weeks; (8) an unusual situation — a locked gym with the lights on and someone's bag inside.

Self-rating: 1) 9 — clear structure, thin reasoning at the end. 2) 10 — natural and specific. 3) 8 — I described objects but not the atmosphere. 4) 8 — predictions were vague. 5) 10. 6) 9. 7) 9. 8) 7 — I described but forgot to ask the specific question the task requires.

I will redo task 8 first, because I missed the task requirement rather than the language, and then task 4, where I need concrete predictions with reasons instead of general statements.`,
    },
  ],
};
