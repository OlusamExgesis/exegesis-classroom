import type { PartContent } from "./types";

export const part04: PartContent = {
  slug: "part-4-toefl-ibt",
  part: 4,
  exam: "TOEFL",
  title: "PART 4 — TOEFL iBT",
  description:
    "The TOEFL iBT as it is delivered today after the 2026 update: Reading, Listening, Speaking and Writing task by task, with note-taking systems, response templates, model answers and a full practice set.",
  outcomes: [
    "State the current TOEFL iBT section structure, item counts and timing",
    "Take notes that support Listening and integrated tasks",
    "Produce Write an Email and Write for an Academic Discussion responses to template",
    "Handle Listen and Repeat and the interview-style Speaking tasks",
  ],
  lessons: [
    {
      slug: "toefl-current-format",
      title: "Current test format and scoring",
      summary: "What changed in the 2026 update and what the test looks like now.",
      objectives: [
        "List each section, its task types, item count and base time",
        "Explain the 1–6 scoring scale and the transition to it",
        "Plan a two-hour test-day schedule",
      ],
      videos: [
        { title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" },
        { title: "ETS — prepare for the TOEFL iBT", url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html" },
      ],
      content: `## Sections

| Section | Task types | Items | Approx. base time |
| --- | --- | --- | --- |
| Reading | Complete the Words; Read in Daily Life; Read an Academic Passage | 50 | 30 minutes |
| Listening | Listen and Choose a Response; Listen to a Conversation; Listen to an Announcement; Listen to an Academic Talk | 47 | 29 minutes |
| Writing | Build a Sentence; Write an Email; Write for an Academic Discussion | 12 | 23 minutes |
| Speaking | Listen and Repeat; Take an Interview | 11 | 8 minutes |

Allow about two hours in total including directions. The test adapts, so timing and item counts can vary slightly.

## Scoring

From January 2026 you receive four section scores and an overall score on a 1–6 scale. The overall score is the average of the four sections rounded to the nearest half band. For a two-year transition period a comparable overall score on the familiar 0–120 scale is also reported, so institutions can still read requirements written in the old scale.

If you do not complete at least one Reading question, one Listening question, one Speaking task and one Writing task, nothing is scored.

## What the update means for preparation

- **More items, shorter items.** Reading has 50 items in about 30 minutes, so pace matters more than deep analysis of one passage.
- **Everyday as well as academic English.** Read in Daily Life and Write an Email test practical language, not only lecture-hall register.
- **Speaking is short and fast.** Eleven items in about eight minutes, including repetition and interview-style responses, so hesitation is expensive.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "My university's page still says 'TOEFL 90'. My score report shows 4.5 overall. Do I qualify?"

**How to approach it.** Read both scales on the report during the transition period.

**Strategy.** Use the comparable 0–120 overall score printed on the report, and if the institution has not updated its requirement, contact admissions with both figures.

**Model answer.** "My report shows an overall band on the 1–6 scale and a comparable 0–120 overall score. I will quote both to admissions and ask them to confirm which they are applying."

**Explanation.** During a scale transition the safest action is to present both numbers rather than to convert them yourself.

## Practice exercises

1. Write the four sections with item counts and times from memory.
2. Explain the 1–6 scale to a friend in three sentences.
3. Plan your test-day timetable, including arrival and the check-in process.`,
    },
    {
      slug: "toefl-reading",
      title: "Reading: daily-life texts and academic passages",
      summary: "Fifty items in half an hour — a pacing and technique system.",
      objectives: [
        "Move quickly through Complete the Words and Read in Daily Life items",
        "Attack an academic passage by question type",
        "Recognise inference and vocabulary-in-context traps",
      ],
      videos: [{ title: "ETS — prepare for the TOEFL iBT", url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html" }],
      content: `## Pacing

With about 50 items in roughly 30 minutes you have an average of 30–40 seconds per item. Short items (Complete the Words) should take a few seconds; the academic passage deserves the remaining time.

## Complete the Words

A short text with partially deleted words. Use the same routine as any cloze: part of speech first, visible letters second, meaning third.

## Read in Daily Life

Notices, emails, schedules, product pages. Questions ask for specific practical information: what to do, when, who to contact, what is excluded. Read the question first, then locate.

## Read an Academic Passage

Question types: factual information, negative factual ("all EXCEPT"), vocabulary in context, inference, rhetorical purpose, sentence simplification, insert-a-sentence, and a summary item.

**Technique.**
- **Factual:** scan for the paraphrase, not the exact word.
- **Negative factual:** verify three options in the text; the unverifiable one is the answer.
- **Vocabulary in context:** substitute each option into the sentence; ignore your dictionary definition.
- **Inference:** the answer must follow necessarily from the text, with no extra assumption.
- **Sentence simplification:** keep the main clause and the logical connector; wrong options usually drop a contrast or reverse cause and effect.

## Question → How to approach it → Strategy → Model answer → Explanation

**Passage sentence.** "Because coral polyps depend on symbiotic algae for most of their energy, prolonged warming — which expels these algae — leaves reefs vulnerable even when temperatures later return to normal."

**Question.** Which best simplifies this sentence?

**Options.** (a) Coral reefs recover quickly once temperatures fall. (b) Warming removes the algae corals rely on for energy, so reefs remain at risk after temperatures normalise. (c) Coral polyps produce their own energy. (d) Algae are harmed by cold water.

**Model answer.** (b)

**Explanation.** It keeps the causal chain (warming → algae expelled → continuing vulnerability). Option (a) reverses the point, (c) contradicts the dependency, and (d) invents a claim.

## Practice exercises

1. Time yourself on a 700-word academic passage: aim to read it in under four minutes and still answer accurately.
2. For five vocabulary-in-context items, write why each wrong option fails in the sentence.
3. Practise three negative factual questions by locating and ticking the three true options first.`,
    },
    {
      slug: "toefl-listening",
      title: "Listening and note-taking",
      summary: "Conversations, announcements and academic talks — plus a note system that works under time pressure.",
      objectives: [
        "Take structured notes without transcribing",
        "Answer function and attitude questions correctly",
        "Handle Listen and Choose a Response items quickly",
      ],
      videos: [{ title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" }],
      content: `## The note system

Split your page into two columns: **main idea / detail**. Use symbols consistently: → (leads to), ↑ (increase), ↓ (decrease), ≠ (contrast), ex (example), ? (problem), ! (professor emphasises).

Never transcribe. Notes capture structure — problem, cause, solution, example, opinion — because that is what the questions ask about.

## Question types

- **Gist-content:** what is the talk mainly about?
- **Gist-purpose:** why did the student visit the office?
- **Detail:** specific facts, usually two or three per talk.
- **Function:** why does the speaker say X? (Listen for tone and the sentence before.)
- **Attitude:** how does the speaker feel? (Hedging, sarcasm, emphasis.)
- **Organisation and connecting content:** how ideas relate.

## Listen and Choose a Response

You hear a short utterance and pick the natural reply. The correct answer is relevant, appropriately polite, and answers what was actually asked. Distractors repeat words from the prompt.

**Example.** You hear: "Would you mind if I moved our meeting to Thursday?" Correct: "Not at all — Thursday works better for me anyway." Distractor: "Yes, I moved the meeting."

## Question → How to approach it → Strategy → Model answer → Explanation

**Audio.** Professor: "Now, most textbooks say the migration was driven by climate. That's... partly true."

**Question.** What does the professor imply?

**Strategy.** The pause and the hedge signal disagreement with the textbook account.

**Model answer.** She believes climate was only one factor and intends to present others.

**Explanation.** Function and attitude questions are answered by intonation and hedging, not by content words — which is why transcription-style notes miss them.

## Practice exercises

1. Take notes on a 5-minute academic podcast using the two-column system, then reconstruct the talk from notes alone.
2. Write five "why does the speaker say X" questions on that podcast and answer them.
3. Practise ten short response items with a study partner reading prompts aloud.`,
    },
    {
      slug: "toefl-writing",
      title: "Writing: Build a Sentence, Write an Email, Write for an Academic Discussion",
      summary: "Templates and model answers for all three writing task types.",
      objectives: [
        "Complete Build a Sentence items accurately",
        "Write a complete, correctly registered email fast",
        "Write an academic discussion post that contributes rather than repeats",
      ],
      videos: [{ title: "ETS — prepare for the TOEFL iBT", url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html" }],
      content: `## Build a Sentence

You reconstruct sentences with correct grammar. Identify the verb first, then the subject, then place modifiers. Read the assembled sentence back before submitting — word order errors are easier to hear than to see.

## Write an Email

**Template.**
1. Greeting appropriate to the recipient.
2. Purpose in the first sentence.
3. Context or explanation (one or two sentences).
4. The specific request or response, with a clear next step.
5. Polite close.

**Prompt.** Your professor has announced that the deadline for the term paper is next Friday. You need an extension because you were ill. Write an email.

**Model answer.**
"Dear Professor Ahmed,

I am writing to request a short extension for the term paper due next Friday.

I was ill for most of last week and spent two days in hospital, so I lost the time I had scheduled for drafting. I have completed the research and the outline, and I can provide the medical note from the clinic if that is helpful.

Would it be possible to submit by Wednesday 12 March instead? If an extension is not possible, I would appreciate your advice on which sections to prioritise so that I can submit something complete on Friday.

Thank you for considering this.

Best regards,
Chidi Okafor"

**Explanation.** Purpose first, evidence offered, a specific alternative date, and a fallback question — this shows control of register and of function, both of which are scored.

## Write for an Academic Discussion

You read a professor's question and two student responses, then add your own post (usually about 100–130 words in the time available).

**Template.** Position → reason → evidence or example → one sentence engaging with a classmate.

**Prompt.** Professor: "Should cities charge drivers to enter congested areas?" Student A argues it is unfair to low-income drivers. Student B argues it reduces pollution.

**Model answer.**
"I side with Student B, but the fairness objection Student A raises can be answered rather than dismissed. Congestion charges work because they price a scarce resource — road space at peak hours — and cities such as London and Stockholm recorded traffic reductions of roughly a fifth after introducing them. The distributional problem is real, since low-income drivers have fewer alternatives, but that is an argument for spending the revenue on bus frequency and exemptions for shift workers, not for abandoning the charge. A flat tax on fuel, which Student A's position implies, spreads the cost more thinly but does nothing about when and where people drive."

**Explanation.** It takes a position, names a mechanism, gives evidence, engages directly with both classmates, and uses academic register without inflated vocabulary.

## Practice exercises

1. Write three emails in ten minutes each: request an extension, complain about a faulty product, decline an invitation.
2. Write two discussion posts of 110 words, each engaging with a named classmate.
3. Rewrite one of your posts, cutting 20% of the words without losing content.`,
    },
    {
      slug: "toefl-speaking",
      title: "Speaking: Listen and Repeat and the interview tasks",
      summary: "Eleven items in about eight minutes — accuracy and speed together.",
      objectives: [
        "Reproduce sentences accurately in Listen and Repeat",
        "Answer interview-style questions with structure in 30–45 seconds",
      ],
      videos: [{ title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" }],
      content: `## Listen and Repeat

You hear a sentence and repeat it. This measures pronunciation, rhythm and short-term retention.

**Routine.** Listen to the whole sentence, then repeat at a natural pace with the same stress pattern. Do not slow down artificially — rhythm is part of the score. If you miss a word, keep the sentence intact rather than stopping.

## Take an Interview

Questions build on a scenario. Answers are short, so structure matters more than length.

**Template (30–45 seconds).** Direct answer → one reason → one specific detail → short close.

**Question.** "Some students prefer group projects, others prefer working alone. Which do you prefer, and why?"

**Model answer.** "I prefer group projects, mainly because they force me to explain my reasoning. When I worked alone on my final-year analysis, I made an assumption about the data that nobody challenged, and I only found the error after submission. In a group, someone asks 'why did you do it that way?' within the first hour. Group work is slower, but the result is usually more reliable."

**Explanation.** Direct answer in the first four words, one reason, a concrete personal example, and a closing concession — about 40 seconds without filler.

## Delivery habits

1. Start speaking within one second of the beep; hesitation eats a short response window.
2. Keep volume steady and finish sentences — trailing off costs clarity marks.
3. Use natural contractions ("I'd", "it's"); over-formal speech sounds rehearsed.
4. Never memorise whole answers; memorise frames.

## Practice exercises

1. Repeat twenty recorded sentences of 10–15 words, scoring yourself on completeness and stress.
2. Answer eight interview questions with a 45-second timer.
3. Record one answer, transcribe it, and count the fillers.`,
    },
  ],
  quizzes: [
    {
      slug: "toefl-format-and-technique",
      title: "TOEFL iBT format and technique check",
      description: "Twelve questions on the current format, scoring and task strategy.",
      questions: [
        { prompt: "Approximately how many Reading items does the current TOEFL iBT contain?", options: ["20", "30", "50", "70"], correctIndex: 2, explanation: "About 50 Reading items in roughly 30 minutes of base time." },
        { prompt: "From January 2026, section scores are reported on which scale?", options: ["0–30", "1–6", "0–120", "1–9"], correctIndex: 1, explanation: "Four section scores and an overall score on a 1–6 scale, with a comparable 0–120 overall during the transition." },
        { prompt: "How is the overall TOEFL score calculated?", options: ["Sum of the four sections", "Average of the four sections rounded to the nearest half band", "Highest section score", "Reading and Writing only"], correctIndex: 1, explanation: "For example, an average of 5.125 is reported as 5." },
        { prompt: "Which is a current TOEFL Writing task?", options: ["Integrated Reading-Listening summary of 225 words", "Write for an Academic Discussion", "Independent 300-word essay", "Describe a graph"], correctIndex: 1, explanation: "Writing now contains Build a Sentence, Write an Email and Write for an Academic Discussion." },
        { prompt: "What happens if you skip an entire section?", options: ["That section scores zero", "Nothing is scored", "You get an estimated score", "You may retake it free"], correctIndex: 1, explanation: "You must attempt at least one item in each section for the test to be scored." },
        { prompt: "In Listen and Choose a Response, the correct answer usually...", options: ["repeats words from the prompt", "is the longest option", "is relevant, polite and answers what was asked", "asks a question back"], correctIndex: 2, explanation: "Distractors typically recycle vocabulary from the prompt." },
        { prompt: "Best first step for a vocabulary-in-context question?", options: ["Recall the dictionary definition", "Substitute each option into the sentence", "Choose the most academic-sounding word", "Skip it"], correctIndex: 1, explanation: "The tested meaning is the one that fits this sentence, not the most common meaning." },
        { prompt: "Which note-taking approach suits TOEFL Listening?", options: ["Transcribe as much as possible", "Write only numbers", "Record structure: problem, cause, solution, example, opinion", "Write nothing and rely on memory"], correctIndex: 2, explanation: "Questions target structure and function, not verbatim wording." },
        { prompt: "A professor says: 'Most textbooks say X. That's... partly true.' This signals:", options: ["Agreement", "A coming qualification or counter-explanation", "A change of topic", "A joke"], correctIndex: 1, explanation: "Hedging plus a pause signals that the professor will complicate the textbook account." },
        { prompt: "What should a Write an Email response include in its first sentence?", options: ["A greeting only", "The purpose of the email", "Background history", "An apology"], correctIndex: 1, explanation: "Stating purpose immediately is what the task rewards." },
        { prompt: "In an academic discussion post, what raises the score most?", options: ["Repeating the professor's question", "Engaging with a classmate's argument and adding evidence", "Using rare vocabulary", "Writing the longest post"], correctIndex: 1, explanation: "Contribution to the discussion is the criterion." },
        { prompt: "How long is the Speaking section approximately?", options: ["8 minutes", "17 minutes", "23 minutes", "29 minutes"], correctIndex: 0, explanation: "About 8 minutes of base time for 11 items." },
      ],
    },
    {
      slug: "toefl-full-practice-test",
      title: "TOEFL iBT full practice test (Reading and Listening)",
      description: "A 15-item timed set built on the current question types.",
      timeLimit: 25,
      questions: [
        { prompt: "Complete the word: 'The committee will rev____ the proposal next week.'", options: ["revise", "revive", "reveal", "revolve"], correctIndex: 0, explanation: "Revise collocates with proposal." },
        { prompt: "Notice: 'Library workstations may be booked for a maximum of two hours per day.' Question: What is the daily limit?", options: ["One hour", "Two hours", "Four hours", "No limit"], correctIndex: 1, explanation: "Stated explicitly." },
        { prompt: "Email: 'Please return the form by Friday; late submissions will be processed the following month.' What happens if you submit on Monday?", options: ["It is rejected", "It is processed next month", "It is processed immediately", "You pay a fine"], correctIndex: 1, explanation: "Late means processing moves to the following month." },
        { prompt: "Passage: 'Unlike earlier surveys, which relied on self-reporting, this study used direct measurement.' What was true of earlier surveys?", options: ["They used direct measurement", "They relied on self-reporting", "They had larger samples", "They were unpublished"], correctIndex: 1, explanation: "The contrast marker unlike assigns self-reporting to earlier surveys." },
        { prompt: "Vocabulary in context: 'The results were robust across samples.' Robust here means:", options: ["Physically strong", "Consistent and reliable", "Aggressive", "Expensive"], correctIndex: 1, explanation: "In research contexts robust describes findings that hold up across conditions." },
        { prompt: "Negative factual: The passage mentions all of the following as causes EXCEPT one. Which is most likely the answer?", options: ["A cause stated in paragraph 2", "A cause stated in paragraph 3", "A plausible cause not mentioned anywhere", "A cause restated in the conclusion"], correctIndex: 2, explanation: "Verify the three that appear; the unverifiable option is correct." },
        { prompt: "Inference: 'Enrolment fell every year after the fee increase, though the university denied any connection.' What can be inferred?", options: ["The fee increase certainly caused the fall", "There is a correlation the university disputes", "Enrolment rose", "Fees were reduced"], correctIndex: 1, explanation: "Inference must follow from the text: correlation plus denial." },
        { prompt: "Sentence simplification: 'Although the treatment reduced symptoms in most patients, its cost prevented widespread adoption.'", options: ["The treatment failed clinically.", "The treatment worked for most patients but was too expensive to be widely used.", "The treatment was cheap and popular.", "Most patients refused the treatment."], correctIndex: 1, explanation: "Keeps both the concession and the main clause." },
        { prompt: "You hear: 'Do you have a moment to look at my draft?' Best response:", options: ["Yes, I have a draft.", "Sure — is now good, or shall I come by after the seminar?", "A moment is sixty seconds.", "I looked at the draft yesterday."], correctIndex: 1, explanation: "Relevant, polite, and offers a specific next step." },
        { prompt: "Gist-purpose: A student visits the registrar to ask why a course does not appear on her schedule. The purpose is:", options: ["To register for a new course", "To resolve a missing course on her schedule", "To complain about a professor", "To pay fees"], correctIndex: 1, explanation: "Gist-purpose = the reason for the conversation." },
        { prompt: "Which note is most useful for a function question?", options: ["Full transcript of one sentence", "prof ≠ textbook view → will give other factors", "List of dates", "Nothing"], correctIndex: 1, explanation: "It records stance and direction, which function questions test." },
        { prompt: "Build a Sentence: choose the correct order — 'rarely / the results / were / replicated / in later studies'", options: ["The results rarely were replicated in later studies.", "The results were rarely replicated in later studies.", "Rarely the results were replicated in later studies.", "The results were replicated rarely in later studies."], correctIndex: 1, explanation: "Mid-position adverbs follow the auxiliary." },
        { prompt: "Which email opening best states purpose?", options: ["I hope this email finds you well.", "I am writing to request an extension for the term paper due on Friday.", "How are you?", "Sorry to bother you."], correctIndex: 1, explanation: "Purpose-first is the scored behaviour." },
        { prompt: "In a discussion post, which sentence engages a classmate best?", options: ["I agree with everyone.", "Student A's fairness objection is real, but it argues for spending the revenue differently rather than abandoning the policy.", "Student A is wrong.", "As Student A said, congestion is bad."], correctIndex: 1, explanation: "It names the objection and answers it." },
        { prompt: "How long should an interview-style speaking answer be?", options: ["10 seconds", "30–45 seconds", "2 minutes", "As long as possible"], correctIndex: 1, explanation: "Short structured answers fit the eight-minute section." },
      ],
    },
  ],
  assignments: [
    {
      slug: "toefl-email-task",
      title: "TOEFL Write an Email task",
      instructions: `Write an email in 10 minutes.

Situation: You ordered a laptop stand online. It arrived damaged and the seller's returns page does not cover damaged goods. Write to customer service.

Include: purpose in the first sentence, what happened, what you want, and a clear next step. Then list the register choices you made and why.`,
      modelAnswer: `Dear Customer Service Team,

I am writing to request a replacement for a laptop stand that arrived damaged (order 4482-91, delivered 14 March).

The package was intact, but the stand's hinge is bent and the height adjustment no longer locks, so the product cannot be used safely. I have photographs of the damage and of the packaging, which I can send on request.

Your returns page covers unwanted items but does not mention damaged goods, so I would like to confirm the process. My preference is a replacement rather than a refund, as I still need the product.

Could you confirm within five working days whether you will send a replacement, and whether you require the damaged unit to be returned first? I am happy to arrange collection at a convenient time.

Thank you for your help.

Yours faithfully,
Amara Nwosu

Register choices: "Dear Customer Service Team" and "Yours faithfully" because the recipient is unnamed and institutional; modal questions ("Could you confirm") rather than imperatives, because I am requesting rather than instructing; a specific deadline to make the request actionable without sounding aggressive.`,
    },
    {
      slug: "toefl-discussion-post",
      title: "TOEFL Write for an Academic Discussion",
      instructions: `Professor: "Should universities require all students to take at least one course in statistics, regardless of their subject?"

Student A: "Yes — data literacy is now essential in every profession."
Student B: "No — students should use limited credits for depth in their own field."

Write your own post of 100–130 words in 10 minutes. Take a position, give a reason with evidence or an example, and engage with at least one classmate by name.`,
      modelAnswer: `I agree with Student A, though the requirement should be discipline-specific rather than a single generic course. Almost every field now consumes quantitative claims: history students read demographic data, and nursing students read trial results. A student who cannot distinguish a correlation from a causal claim is not merely missing a skill, but is unable to evaluate the literature in their own subject. Student B is right that credits are scarce, yet that argues for embedding statistics inside the major — a statistics-for-historians course — rather than for dropping the requirement. When my department replaced its general methods course with a subject-specific one, failure rates fell and students actually used the methods in their dissertations.`,
    },
  ],
};
