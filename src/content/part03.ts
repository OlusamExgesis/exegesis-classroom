import type { PartContent } from "./types";

export const part03: PartContent = {
  slug: "part-3-ielts",
  part: 3,
  exam: "IELTS",
  title: "PART 3 — IELTS Academic & General Training",
  description:
    "The full IELTS paper: Listening, Reading, Writing Task 1 and Task 2, and Speaking Parts 1–3, with question-type strategies, band descriptors, model essays and a complete practice test.",
  outcomes: [
    "Describe the IELTS format, timing and band scale accurately",
    "Apply a strategy to every major question type in Listening and Reading",
    "Write Task 1 and Task 2 responses that meet the band descriptors",
    "Answer Speaking Parts 1, 2 and 3 with appropriate length and development",
  ],
  lessons: [
    {
      slug: "ielts-structure-and-bands",
      title: "Complete exam structure and band scores",
      summary: "What the paper contains, how long each part lasts, and how bands are calculated.",
      objectives: [
        "State the timing and question count of each IELTS section",
        "Explain how raw scores convert to bands and how the overall band is rounded",
        "Distinguish Academic from General Training",
      ],
      videos: [
        { title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" },
        { title: "IELTS Academic test format (official)", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" },
      ],
      content: `## Structure

| Paper | Content | Time |
| --- | --- | --- |
| Listening | 40 questions, four recordings | Approximately 30 minutes (plus 10 minutes transfer time on paper) |
| Reading | 40 questions, three sections (2,150–2,750 words in total for Academic) | 60 minutes, no extra transfer time |
| Writing | Task 1 (150 words) and Task 2 (250 words) | 60 minutes |
| Speaking | Three parts, face-to-face or by video call | 11–14 minutes |

Total test time is 2 hours 45 minutes. Listening and Speaking are identical for Academic and General Training; Reading and Writing differ.

## Academic vs General Training

- **Academic Reading**: three long texts from journals, books and newspapers.
- **General Training Reading**: everyday materials (notices, advertisements), workplace texts, then one longer general-interest text.
- **Academic Writing Task 1**: describe a graph, table, chart, map or process.
- **General Training Writing Task 1**: write a letter (formal, semi-formal or informal).
- **Task 2 in both**: an essay, but Academic prompts are more abstract.

## Bands

Each correct Listening or Reading answer earns one mark out of 40; the raw score converts to a band from 1 to 9 in half bands. Writing and Speaking are marked against four criteria each:

- **Writing:** Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy.
- **Speaking:** Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation.

The overall band is the average of the four papers, rounded to the nearest half band (an average of 6.25 becomes 6.5; 6.125 becomes 6.0).

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** You score L 7.0, R 6.5, W 6.0, S 6.5. What is your overall band, and what is the cheapest way to reach 7.0?

**How to approach it.** Average, then look for the smallest total gain that moves the average up.

**Strategy.** (7.0 + 6.5 + 6.0 + 6.5) ÷ 4 = 6.5. To reach 7.0 you need an average of 6.75 or above, that is 27 points total instead of 26 — a single half-band rise in any paper.

**Model answer.** "My overall band is 6.5. Raising Writing from 6.0 to 6.5 or Reading from 6.5 to 7.0 lifts the average to 6.75, which rounds to 7.0. Reading is usually the faster half band because it is a technique gain, so I will target Reading while maintaining Writing."

**Explanation.** Because rounding works on the average, half a band anywhere can move the overall score — so choose the paper where technique, not language ability, is the limit.

## Practice exercises

1. Calculate the overall band for L 6.0, R 7.5, W 6.5, S 7.0.
2. Which paper gives no extra transfer time, and what does that mean for how you work?
3. List the four Writing assessment criteria from memory.

## Answer key

1. 27 ÷ 4 = 6.75 → band 7.0.
2. Reading. You must write answers straight onto the answer sheet as you go.
3. Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy.`,
    },
    {
      slug: "ielts-listening",
      title: "Listening: question types and strategy",
      summary: "Predict, track, and recover — a system for all four recordings.",
      objectives: [
        "Predict answer type and word form before the recording starts",
        "Recover quickly after losing your place",
        "Avoid spelling and word-limit errors that cancel correct answers",
      ],
      videos: [{ title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## The four recordings

1. A conversation in an everyday social context (often a booking or an enquiry).
2. A monologue in an everyday context (a talk about a facility or an event).
3. A conversation of up to four people in an educational or training context.
4. A monologue on an academic subject.

## Core routine

**Before the audio:** read the questions and mark for each gap (a) the part of speech required, (b) whether it is a number, name, date or noun, (c) the word limit.

**During the audio:** follow the speaker, not the question. Answers come in order. Distractors are usually corrections — "It's on Tuesday... sorry, actually Thursday."

**After each section:** never leave a blank; a guess costs nothing.

## Question types

- **Form/note/table completion:** watch for spelled-out names and numbers.
- **Multiple choice:** read the stem, then the options; the recording paraphrases them.
- **Matching:** underline the criterion; several options will be mentioned but only one satisfies it.
- **Map/plan labelling:** orient yourself first ("you are standing at the entrance") and track direction words.
- **Sentence completion:** obey NO MORE THAN TWO WORDS AND/OR A NUMBER exactly.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** Gap: "The workshop costs £____ per person." You hear: "It's forty pounds, although members pay thirty-two fifty."

**How to approach it.** Identify the referent — the gap says *per person*, not *members*.

**Strategy.** Match the qualifier in the question to the qualifier in the audio before you write.

**Model answer.** 40

**Explanation.** The lower number is a distractor attached to a different category. Most listening errors are category errors, not hearing errors.

## Practice exercises

1. Take one Section 3 recording and write, before listening, the expected word type for every gap.
2. Dictate and transcribe a two-minute academic talk; count the words you miss.
3. Spell these correctly from dictation: accommodation, questionnaire, itinerary, receipt, February, Wednesday.`,
    },
    {
      slug: "ielts-reading",
      title: "Reading: question types and time control",
      summary: "Sixty minutes, forty questions, no transfer time — a passage-level plan.",
      objectives: [
        "Allocate 20 minutes per passage and hold to it",
        "Apply the right technique to each question type",
        "Handle True/False/Not Given and Yes/No/Not Given without guessing blindly",
      ],
      videos: [{ title: "IELTS Academic test format (official)", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" }],
      content: `## Time plan

20 minutes per passage: 2 minutes skimming, 15 minutes answering, 3 minutes transferring and checking. If a question takes more than 90 seconds, mark it, guess, and return only if time remains.

## Technique by question type

- **Matching headings:** read the first and last sentence of each paragraph; headings summarise the whole paragraph, not one detail.
- **True / False / Not Given (facts):** *True* = the text states it; *False* = the text contradicts it; *Not Given* = the text is silent. If you are arguing from outside knowledge, the answer is Not Given.
- **Yes / No / Not Given (opinions):** same logic applied to the writer's view.
- **Summary completion:** decide the grammar of the gap first, then scan for the paraphrase.
- **Matching features / names:** scan for capital letters; researchers' names are easy anchors.
- **Multiple choice:** eliminate options containing absolutes (always, never, all) unless the text is equally absolute.

## Question → How to approach it → Strategy → Model answer → Explanation

**Text.** "Although solar capacity has grown rapidly since 2010, storage technology has advanced more slowly, which limits how much solar power grids can absorb."

**Statement.** "Storage technology has developed faster than solar capacity." True, False or Not Given?

**How to approach it.** Isolate the comparison in the text and in the statement.

**Strategy.** The text says storage advanced *more slowly* than solar capacity; the statement says the opposite.

**Model answer.** False.

**Explanation.** A direct contradiction gives False. Not Given would apply only if the text made no comparison at all — the commonest error is choosing Not Given when the contradiction is implied by a comparative.

## Practice exercises

Read: "Urban rooftop farms produce vegetables close to consumers, cutting transport emissions. However, researchers at Delft found that the energy used to heat rooftop greenhouses in northern climates can exceed the emissions saved."

1. TFNG: Rooftop farms always reduce total emissions.
2. TFNG: Delft researchers studied rooftop greenhouses.
3. TFNG: Rooftop farms are more profitable than rural farms.

## Answer key

1. False — the text says heating can exceed the savings.
2. True — stated directly.
3. Not Given — profitability is never mentioned.`,
    },
    {
      slug: "ielts-writing-task-1",
      title: "Writing Task 1: data, maps, processes and letters",
      summary: "A twenty-minute template that satisfies Task Achievement.",
      objectives: [
        "Write an overview that identifies the main trends",
        "Group data instead of listing every number",
        "Adapt the structure for maps, processes and General Training letters",
      ],
      videos: [{ title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## Academic Task 1 structure (150 words, 20 minutes)

1. **Paraphrase the prompt** (one sentence).
2. **Overview** (two sentences): the biggest changes or clearest contrasts. No numbers here.
3. **Body 1**: one group of data with figures.
4. **Body 2**: the second group with figures.

An answer with no overview cannot reach band 6 for Task Achievement, however good the language is.

## Model answer (line graph)

*The chart shows the percentage of households with internet access in three countries between 2000 and 2020.*

"The line graph compares the proportion of households with internet access in Nigeria, Brazil and South Korea over a twenty-year period from 2000 to 2020.

Overall, access rose substantially in all three countries, but South Korea remained far ahead throughout, while Nigeria started from the lowest base and grew fastest in the final decade.

In 2000, South Korea already had internet access in roughly half of households (50%), compared with about 10% in Brazil and under 2% in Nigeria. South Korean access climbed steadily to around 95% by 2010 and then levelled off, with only marginal gains thereafter.

Brazil's figure grew more gradually, reaching approximately 40% in 2010 before accelerating to about 75% by 2020. Nigeria, by contrast, showed almost no growth until 2010, after which access rose sharply from under 5% to roughly 45%, narrowing the gap with Brazil."

**Explanation.** The overview names the pattern without figures; each body paragraph groups countries by behaviour rather than listing every data point; approximations ("roughly", "approximately") are used correctly.

## Language for change

*rose / climbed / surged / edged up / levelled off / plateaued / fell / declined / dropped sharply / fluctuated*, with adverbs *steadily, gradually, sharply, marginally*.

## General Training letters

Open with the purpose, use three body paragraphs matching the three bullet points, and match register: *Dear Sir or Madam / Yours faithfully* (formal), *Dear Mr Okafor / Yours sincerely* (semi-formal), *Dear Ada / Best wishes* (informal).

## Practice exercises

1. Write an overview only (two sentences) for a chart you find online; time yourself at three minutes.
2. Rewrite this weak overview: "The graph shows many changes and some countries went up and some went down."
3. Write a full Task 1 in 20 minutes and count your words.

## Answer key

2. Suggested: "Overall, internet access increased in every country surveyed, although the pace of growth varied widely, with the lowest-starting country showing the steepest rise."`,
    },
    {
      slug: "ielts-writing-task-2",
      title: "Writing Task 2: essays that reach band 7 and above",
      summary: "Planning, paragraph architecture and a full model essay with commentary.",
      objectives: [
        "Identify the essay type and answer all parts of the question",
        "Plan in five minutes and write in thirty",
        "Develop ideas with reasons and examples rather than repetition",
      ],
      videos: [{ title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## Essay types

1. Opinion (To what extent do you agree?)
2. Discussion (Discuss both views and give your opinion)
3. Problem/solution or cause/solution
4. Advantages and disadvantages
5. Two-part question

Misreading the type is the fastest route to a low Task Response score: a discussion prompt answered as a one-sided opinion loses marks even if the writing is excellent.

## Architecture (250+ words, 40 minutes)

- **Introduction (2 sentences):** paraphrase + clear position or roadmap.
- **Body 1 (5–6 sentences):** topic sentence → explanation → example → link.
- **Body 2 (5–6 sentences):** same shape, different idea.
- **Conclusion (2 sentences):** restate the position and its main reason. No new ideas.

## Model essay (opinion)

*Some people think governments should invest in public transport rather than building new roads. To what extent do you agree or disagree?*

"Congestion in growing cities has forced governments to choose between expanding road networks and improving public transport. I strongly agree that investment should favour public transport, because it addresses the causes of congestion rather than its symptoms.

The central argument is that new roads generate the traffic they are meant to relieve. When a highway is widened, journeys by car become temporarily faster, which encourages more people to drive until congestion returns to its previous level — a pattern transport economists call induced demand. Lagos illustrates this clearly: successive road expansions have been absorbed within a few years, while journey times have not improved. Money spent on asphalt therefore buys a short-lived benefit.

Public transport, by contrast, increases the number of people a corridor can carry. A single bus lane can move several times as many passengers per hour as a general traffic lane, and rail systems multiply that capacity again. Investment also has distributional benefits: households that cannot afford a car gain access to jobs and education, which road building does nothing to provide.

Opponents argue that public transport requires ongoing subsidy while roads are a one-off cost. This is misleading, since roads demand continuous maintenance and impose external costs through accidents and air pollution that are rarely counted in the comparison.

In conclusion, governments should prioritise public transport, because it expands capacity durably and distributes access more fairly, whereas road building tends to recreate the problem it was intended to solve."

**Commentary.** Position in the introduction; each body paragraph has one idea, an explanation, and a concrete example; the counter-argument is answered rather than listed; the conclusion adds no new content. Vocabulary is topic-specific (induced demand, corridor, subsidy, external costs) rather than decorative.

## Practice exercises

1. Plan (do not write) three essays in 15 minutes total, producing a position and two topic sentences for each.
2. Write one full essay in 40 minutes, then mark it against the four criteria and note the lowest.
3. Rewrite two body sentences from your essay to add a specific example.`,
    },
    {
      slug: "ielts-speaking",
      title: "Speaking Parts 1, 2 and 3",
      summary: "Length, development and the cue card, with model answers.",
      objectives: [
        "Give Part 1 answers of the right length",
        "Use the one-minute preparation to structure a two-minute Part 2 talk",
        "Answer Part 3 abstractly, with reasons and comparisons",
      ],
      videos: [{ title: "TakeIELTS Official — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## Part 1 (4–5 minutes)

Familiar topics: home, work, study, hobbies. Give two to three sentences: answer + reason or example. One-word answers lower Fluency; two-minute monologues lower it too, because you are not managing the interaction.

**Model.** *Do you enjoy cooking?* "Not really, to be honest. I cook because I have to rather than because I enjoy it, so my repertoire is about five meals on rotation. My sister is the opposite — she finds it relaxing after work."

## Part 2 (the cue card: 1 minute preparation, up to 2 minutes speaking)

Use the four bullets as your paragraph plan and add a fifth section: how you felt or what changed.

**Cue card.** *Describe a teacher who influenced you. You should say: who the teacher was; what subject they taught; what they were like; and explain why they influenced you.*

**Model answer.** "I'd like to talk about Mrs Adeyemi, who taught me chemistry in my final two years of secondary school. She was in her fifties, extremely precise, and slightly intimidating at first — she never repeated an instruction twice.

What made her unusual was that she refused to let us memorise. If you gave her a definition from the textbook, she would ask you to explain the same idea using something in the room. I remember spending an entire lesson explaining equilibrium using a bucket of water and a jug.

She influenced me because she changed what I thought studying was. Before her class, studying meant reading until I could repeat things. Afterwards, it meant being able to explain something in a way I had never rehearsed. That shift is the reason I coped with university, where nobody tells you what to memorise.

Looking back, I also appreciate that she was demanding without being unkind, which is a balance I try to keep with the junior colleagues I now train."

## Part 3 (4–5 minutes)

Abstract discussion linked to the Part 2 topic. Answers should be longer and more analytical: claim → reason → example → qualification.

**Model.** *Should teachers be role models as well as instructors?* "To a large extent, yes, although I'd qualify that. Students copy behaviour more readily than they absorb instructions, so a teacher who is punctual and fair teaches those habits without mentioning them. That said, it's unrealistic to expect teachers to be exemplary in every part of their private lives; the responsibility should be professional rather than personal."

## Practice exercises

1. Answer ten Part 1 questions on record, aiming for two to three sentences each.
2. Do three cue cards with a strict one-minute preparation and two-minute recording.
3. Take one Part 3 question and answer it twice: once in 20 seconds, once in 60 with an example and a qualification.`,
    },
    {
      slug: "ielts-common-errors",
      title: "Common grammar and vocabulary mistakes in IELTS",
      summary: "The recurring errors examiners see, and the fixes.",
      objectives: ["Eliminate the ten highest-frequency errors", "Replace memorised phrases with natural academic language"],
      videos: [{ title: "IELTS Academic test format (official)", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test" }],
      content: `## Ten recurring errors

1. "Nowadays, in this modern world of today" — redundant openings. Start with the topic.
2. "I am agree" → "I agree".
3. "Peoples are" → "People are".
4. "Research/advice/information" used as countables → they are uncountable.
5. "Discuss about" → "discuss".
6. Overusing "Firstly, Secondly, Moreover, In a nutshell" in a 250-word essay.
7. Using idioms wrongly in Writing ("every coin has two sides").
8. Confusing "affect" (verb) and "effect" (noun).
9. Missing articles before singular countable nouns.
10. Writing 400 words and running out of time on Task 2 checking.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** Improve: "Nowadays, in this modern era, many peoples are think that governments should give more monies to educations."

**How to approach it.** Remove filler, fix countability, fix verb form.

**Strategy.** One idea, correct nouns, one verb.

**Model answer.** "Many people believe that governments should increase spending on education."

**Explanation.** The rewrite is shorter, fully accurate, and would score higher: examiners reward precision, not decoration.

## Practice exercises

Correct: 1. "The informations was very helpful." 2. "He explained me the rule." 3. "Despite of the rain, we continued." 4. "One of my friend live in Canada." 5. "It depends of the situation."

## Answer key

1. "The information was very helpful." 2. "He explained the rule to me." 3. "Despite the rain, we continued." 4. "One of my friends lives in Canada." 5. "It depends on the situation."`,
    },
  ],
  quizzes: [
    {
      slug: "ielts-strategy-check",
      title: "IELTS format and strategy check",
      description: "Twelve questions on format, band calculation and question-type technique.",
      questions: [
        { prompt: "How much extra transfer time is given in IELTS Reading?", options: ["10 minutes", "5 minutes", "None", "2 minutes"], correctIndex: 2, explanation: "Answers must be written on the answer sheet within the 60 minutes." },
        { prompt: "How many questions are in the Listening paper?", options: ["30", "36", "40", "45"], correctIndex: 2, explanation: "Four recordings with 40 questions in total." },
        { prompt: "An average of 6.25 across the four papers rounds to which overall band?", options: ["6.0", "6.5", "7.0", "6.25"], correctIndex: 1, explanation: "Averages are rounded to the nearest half band; .25 rounds up to .5." },
        { prompt: "Which is NOT an IELTS Writing assessment criterion?", options: ["Coherence and Cohesion", "Lexical Resource", "Pronunciation", "Grammatical Range and Accuracy"], correctIndex: 2, explanation: "Pronunciation is a Speaking criterion only." },
        { prompt: "In Academic Task 1, what must every answer include to reach band 6 or above?", options: ["An opinion", "An overview", "A conclusion with recommendations", "At least five paragraphs"], correctIndex: 1, explanation: "Task Achievement requires an overview of the main features." },
        { prompt: "The text says a policy 'has had limited success'. The statement says 'the policy failed completely'. The answer is:", options: ["True", "False", "Not Given", "Partly true"], correctIndex: 1, explanation: "Limited success contradicts complete failure, so the statement is False." },
        { prompt: "How long is the Part 2 speaking talk?", options: ["Up to 1 minute", "Up to 2 minutes", "3 to 4 minutes", "5 minutes"], correctIndex: 1, explanation: "One minute to prepare, up to two minutes to speak." },
        { prompt: "Which of these Task 2 prompts requires you to cover two sides?", options: ["To what extent do you agree or disagree?", "Discuss both views and give your own opinion.", "What problems does this cause and how can they be solved?", "Describe the advantages of remote work."], correctIndex: 1, explanation: "A discussion prompt requires both views plus your own position." },
        { prompt: "Best response to a Part 1 question?", options: ["One word", "Two to three sentences with a reason", "A two-minute monologue", "A question back to the examiner"], correctIndex: 1, explanation: "Part 1 rewards natural, developed but concise answers." },
        { prompt: "Which sentence is correct?", options: ["I am agree with the statement.", "I agree with the statement.", "I am agreeing with the statement.", "I do agreement with the statement."], correctIndex: 1, explanation: "Agree is a verb and does not take the verb to be." },
        { prompt: "The Listening recording says 'It's on Tuesday... sorry, Thursday'. Which do you write?", options: ["Tuesday", "Thursday", "Both", "Neither"], correctIndex: 1, explanation: "Self-correction by the speaker is a standard distractor; the corrected information is the answer." },
        { prompt: "How many words should Task 2 be, at minimum?", options: ["150", "200", "250", "300"], correctIndex: 2, explanation: "Task 2 requires at least 250 words; under-length answers are penalised." },
      ],
    },
    {
      slug: "ielts-full-practice-test",
      title: "IELTS full practice test (Reading and Listening skills)",
      description: "A 15-question timed set covering True/False/Not Given, matching, completion and listening logic.",
      timeLimit: 25,
      questions: [
        { prompt: "Text: 'The museum opens at 09:00 on weekdays and 10:00 at weekends.' Statement: 'The museum opens later on Saturdays.'", options: ["True", "False", "Not Given"], correctIndex: 0, explanation: "Saturday is a weekend day, so opening is at 10:00 — later." },
        { prompt: "Text: 'Few studies have examined the long-term effects.' Statement: 'No studies have examined the long-term effects.'", options: ["True", "False", "Not Given"], correctIndex: 1, explanation: "Few is not none, so the statement contradicts the text." },
        { prompt: "Text: 'The scheme was introduced in 2015 and extended in 2019.' Statement: 'The scheme was popular with residents.'", options: ["True", "False", "Not Given"], correctIndex: 2, explanation: "Popularity is not mentioned." },
        { prompt: "Which heading best fits a paragraph explaining why a policy failed and what replaced it?", options: ["The origins of the policy", "Reasons for failure and its successor", "A statistical overview", "International comparisons"], correctIndex: 1, explanation: "The heading must cover the whole paragraph, both the failure and the replacement." },
        { prompt: "Complete (NO MORE THAN TWO WORDS): 'Students must submit the form to the ____ before Friday.' Audio: 'Hand it in at the admissions office, not the faculty desk.'", options: ["faculty desk", "admissions office", "admissions", "office before Friday"], correctIndex: 1, explanation: "Two words, and the speaker explicitly corrects the alternative." },
        { prompt: "Audio: 'The tour costs twelve pounds fifty, or nine pounds for students.' Gap: 'Student price: £____'", options: ["12.50", "9", "21.50", "9.50"], correctIndex: 1, explanation: "Match the qualifier: the gap asks for the student price." },
        { prompt: "Which option is most likely wrong in a multiple-choice reading question?", options: ["An option using 'may'", "An option using 'often'", "An option using 'always'", "An option using 'some'"], correctIndex: 2, explanation: "Absolutes rarely match academic texts, which are usually hedged." },
        { prompt: "Text: 'Although the drug reduced symptoms, side effects led to high withdrawal rates.' Statement: 'The drug had no benefit.'", options: ["True", "False", "Not Given"], correctIndex: 1, explanation: "It reduced symptoms, so it had a benefit." },
        { prompt: "In matching-features questions, what is the fastest anchor to scan for?", options: ["Verbs", "Capitalised names", "Adjectives", "Prepositions"], correctIndex: 1, explanation: "Researcher and place names stand out visually and locate the paragraph quickly." },
        { prompt: "How long should you spend on each Reading passage?", options: ["10 minutes", "15 minutes", "20 minutes", "30 minutes"], correctIndex: 2, explanation: "Three passages in 60 minutes means 20 minutes each including transfer." },
        { prompt: "Summary completion: 'Rooftop greenhouses may ____ the emissions they save when heating is required.' Text: 'the energy used to heat rooftop greenhouses can exceed the emissions saved'", options: ["reduce", "exceed", "measure", "double"], correctIndex: 1, explanation: "Direct paraphrase of exceed." },
        { prompt: "Which is the best paraphrase of 'The initiative was largely funded by private donors'?", options: ["The government paid for most of the initiative.", "Most of the money came from private sources.", "Donors refused to fund the initiative.", "The initiative had no funding."], correctIndex: 1, explanation: "Largely funded by private donors = most money from private sources." },
        { prompt: "Audio: 'Registration closes on the fifteenth of March, though late entries may be accepted until the twenty-second.' Gap: 'Registration deadline: ____ March'", options: ["15", "22", "15 or 22", "March"], correctIndex: 0, explanation: "The deadline is the fifteenth; the twenty-second is a concession, not the deadline." },
        { prompt: "Text: 'Critics claim the reform will increase inequality; the government disputes this.' Statement (Yes/No/Not Given): 'The writer believes the reform will increase inequality.'", options: ["Yes", "No", "Not Given"], correctIndex: 2, explanation: "The writer reports both views without endorsing either." },
        { prompt: "You have 3 minutes left and 6 unanswered questions. What do you do?", options: ["Leave them blank", "Guess all six immediately, then check", "Answer one carefully", "Re-read the passage"], correctIndex: 1, explanation: "There is no penalty for wrong answers, so never leave blanks." },
      ],
    },
  ],
  assignments: [
    {
      slug: "ielts-task-2-essay",
      title: "IELTS Writing Task 2 under timed conditions",
      instructions: `Write a full Task 2 essay of at least 250 words in 40 minutes:

"In many countries, young people are leaving rural areas to work in cities. What are the causes of this trend, and what measures could reduce it?"

Then self-assess: give yourself a band for each of the four criteria and justify each band in one sentence.`,
      modelAnswer: `Rural depopulation among young people is driven mainly by economic opportunity and the concentration of services, and it can be slowed by policies that move both to smaller towns.

The primary cause is the wage gap. Agricultural and small-scale rural work pays less and offers less security than urban employment, so a graduate who stays behind accepts a lower income for the same effort. A second cause is the concentration of services: universities, hospitals and internet infrastructure are clustered in cities, which means that even young people who prefer rural life must migrate to obtain training or healthcare. Social factors reinforce both — once a cohort leaves, those remaining lose the peer networks that make rural life attractive.

Two measures are likely to work. The first is to relocate services rather than subsidise residence. Establishing satellite campuses, reliable broadband and district hospitals in rural centres removes the necessity to migrate, and evidence from decentralisation programmes suggests that service provision retains population more effectively than cash transfers do. The second is to support rural enterprise beyond primary agriculture, particularly processing and logistics, because these create the salaried, year-round jobs that young workers actually want.

Neither measure is quick, and both require sustained public investment at a time when urban infrastructure also demands funding. Nevertheless, the alternative is more expensive: unmanaged migration produces informal settlements and overloaded urban services.

In conclusion, young people leave rural areas because income and services are concentrated in cities, and the trend can be reduced only by distributing both more evenly rather than by discouraging migration itself.

Self-assessment: Task Response 8 (both parts answered with developed reasons); Coherence and Cohesion 8 (clear progression, no mechanical linkers); Lexical Resource 7 (precise but not wide-ranging); Grammatical Range and Accuracy 8 (varied structures, no errors).`,
    },
    {
      slug: "ielts-speaking-part-2",
      title: "IELTS Speaking Part 2 recording",
      instructions: `Record a two-minute answer to this cue card after exactly one minute of preparation:

"Describe a piece of technology you find difficult to use. You should say: what it is; when you started using it; how you use it; and explain why you find it difficult."

Paste your notes from the preparation minute, then a transcript of your recording, then two things you would change.`,
      modelAnswer: `Preparation notes: hospital records system / started 2023 when I changed jobs / use it daily to log patient visits / difficult = designed for administrators not clinicians, 11 clicks to do one thing, no search.

Transcript: "I want to talk about the electronic records system we use at work, which I have never managed to like. I started using it in 2023, when I moved to a larger clinic that had just digitised its records.

I use it every day, mainly to log consultations and to check what a colleague recorded on a previous visit. In principle that should take thirty seconds; in practice it takes several minutes, because the system was clearly designed by people who never watched a clinician work. To record one visit I have to move through five screens, and each screen reloads.

The main reason I find it difficult is that it has no useful search. If I want to find a patient's last blood pressure reading, I cannot search for it — I have to open each consultation in turn. So the difficulty is not that the software is complicated; it is that it makes simple things slow, which matters when there are twelve people waiting.

If it were redesigned around the tasks we actually repeat, I think most of us would use it happily."

Two changes: add one more discourse marker to signal the shift to the final bullet; slow the opening sentence, which I rushed.`,
    },
  ],
};
