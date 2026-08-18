import type { PartContent } from "./types";

export const part02: PartContent = {
  slug: "part-2-duolingo-english-test",
  part: 2,
  exam: "DET",
  title: "PART 2 — Duolingo English Test (DET)",
  description:
    "The current DET format task by task: Read and Select, Fill in the Blanks, Read and Complete, Listen and Type, Interactive Reading and Listening, the photo tasks, Interactive Writing and Speaking, and the Writing and Speaking Samples — with templates, model answers and a full practice set.",
  outcomes: [
    "Name every current DET question type and how often it appears",
    "Apply a tested routine to each task type within its timer",
    "Produce a Writing Sample and Speaking Sample that show range and accuracy",
    "Score your own practice and target the sub-skill that is holding you back",
  ],
  lessons: [
    {
      slug: "det-structure-and-adaptivity",
      title: "Current test structure and adaptive testing",
      summary: "What the DET actually contains today, how adaptivity works, and what that means for pacing.",
      objectives: [
        "List the DET question types and their frequency",
        "Explain computer-adaptive testing in plain terms",
        "Plan test-day setup so no time is lost before the test starts",
      ],
      videos: [
        { title: "Duolingo English Test — official channel", url: "https://www.youtube.com/c/duolingoenglishtest" },
        { title: "Official DET practice test", url: "https://englishtest.duolingo.com/prepare" },
      ],
      content: `## Structure

The test runs in three stages: onboarding (ID, camera, phone room scan, rules), the adaptive test, and the Writing Sample and Speaking Sample that are sent to institutions along with your score.

| Question type | Frequency |
| --- | --- |
| Read and Select | 15–18 |
| Fill in the Blanks | 6–9 |
| Read and Complete | 3–6 |
| Listen and Type | 6–9 |
| Interactive Reading | 2 sets of 6 questions |
| Interactive Listening | 2 sets of 8–10 questions |
| Write About the Photo | 3 |
| Interactive Writing | 1 set of 2 questions |
| Speak About the Photo | 1 |
| Read, Then Speak | 1 |
| Interactive Speaking | 1 set of 6–8 questions |
| Writing Sample | 1 |
| Speaking Sample | 1 |

Read Aloud was removed from the test in July 2025 — if a preparation book still drills it, the book is out of date.

## Adaptivity in practice

- Item difficulty rises when you answer well and falls when you do not.
- The number of items varies: the engine stops when it is confident about your score.
- You cannot go back. Each item is scored as you leave it.

**Consequence for pacing:** never spend a long time rescuing one hard item. A hard item means you are doing well; a slow item costs you the items that follow.

## Scoring

The overall score runs from 10 to 160 in five-point increments, with subscores for Literacy, Comprehension, Conversation and Production. Because subscores combine skills, a weak typing speed can pull down more than one subscore — practise typing as a test skill, not an afterthought.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "Halfway through, the questions became noticeably harder. Should I slow down?"

**How to approach it.** Interpret difficulty as feedback, not as a problem.

**Strategy.** Keep your rhythm. Use your standard per-item time, guess decisively when unsure (there is no penalty for a wrong answer beyond the item itself), and protect the remaining items.

**Model answer.** "Harder items mean the engine has raised my estimated ability. I answer at my normal pace, take my best decision within the timer, and move on."

**Explanation.** Adaptive tests estimate ability, not raw totals. Time lost to one item lowers your performance on several later items, which costs more than the single item you rescued.

## Practice exercises

1. Write out the question-type table from memory, then check it.
2. Take the official free practice test and note which types you found slowest.
3. Time your typing: how many words per minute can you type accurately from dictation?`,
    },
    {
      slug: "det-reading-tasks",
      title: "Reading tasks: Read and Select, Fill in the Blanks, Read and Complete, Interactive Reading",
      summary: "Routines and worked examples for every DET reading task.",
      objectives: [
        "Apply a decision rule to Read and Select in under 5 seconds per word",
        "Use context and morphology to complete Fill in the Blanks and Read and Complete",
        "Work through an Interactive Reading set in the intended order",
      ],
      videos: [{ title: "Official DET preparation resources", url: "https://englishtest.duolingo.com/prepare" }],
      content: `## Read and Select

You see a single word and decide whether it is a real English word. Fake words are built to look plausible ("brastic", "delimant"). 15–18 of these appear.

**Routine.** Read the word once. If you can place it in a sentence you have actually met, select real. If you are inventing a meaning to justify it, select not-real. Do not deliberate — accuracy falls when you overthink.

**Worked example.** "flimsy" → real (a flimsy excuse). "flimsive" → not real; the suffix -ive attaches to verbs (act → active), and there is no verb "flims".

## Fill in the Blanks

A short text has words with several letters removed; you type the missing letters.

**Routine.** Read the whole sentence first, decide the part of speech, then use the visible letters as a constraint.

**Worked example.** "The committee met to dis____ the new policy." Visible letters plus a verb slot after "to" gives *discuss*.

## Read and Complete

A passage with whole words partly deleted. Grammar words (articles, prepositions, auxiliaries) are frequent answers.

**Routine.** Fill every easy grammar word first, then return to the content words with the extra context you have gained.

## Interactive Reading

Two sets of six questions built on one passage: completing a text, selecting the missing sentence, identifying the idea, completing the idea, and a highlight-the-answer task.

**Routine.** Read the whole passage once for gist before answering, then answer in order — later questions in the set reward the understanding you build in the earlier ones.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** Is "unpossible" a real English word?

**How to approach it.** Test the affix against a word you know.

**Strategy.** Negation of "possible" uses the Latin-derived prefix im- before p (impossible), not un-.

**Model answer.** Not a real word.

**Explanation.** The DET builds fake words by attaching real affixes to real stems in impossible combinations. Learning affix rules (im- before b, m, p; il- before l; ir- before r) converts guesses into decisions.

## Practice exercises

Decide real or not real: 1. *lucrative* 2. *mendacious* 3. *plentious* 4. *ubiquitous* 5. *frowsome* 6. *tenacity* 7. *disruptment* 8. *garrulous*

Fill in the blanks: 9. "She was praised for her att____ to detail." 10. "The results were incon____ive, so the trial continued."

## Answer key

1. Real. 2. Real (lying). 3. Not real (the word is *plentiful* or *plenteous*). 4. Real (everywhere). 5. Not real. 6. Real. 7. Not real (the noun is *disruption*). 8. Real (talkative). 9. attention. 10. inconclusive.`,
    },
    {
      slug: "det-listening-tasks",
      title: "Listening tasks: Listen and Type and Interactive Listening",
      summary: "Dictation accuracy and conversation comprehension under the DET timers.",
      objectives: [
        "Reach high dictation accuracy with limited replays",
        "Handle Interactive Listening sets, including the summary question",
      ],
      videos: [{ title: "Duolingo English Test — official channel", url: "https://www.youtube.com/c/duolingoenglishtest" }],
      content: `## Listen and Type

You hear a sentence and type it exactly. You have a limited number of plays.

**Routine.**
1. First play: listen only. Do not type. Hold the sentence as meaning, not as sound.
2. Type the full sentence from memory immediately.
3. Second play: repair function words (a/the, is/was, plural -s, contractions).

Typing while listening is the most common cause of half-typed sentences.

## Interactive Listening

Two sets of 8–10 questions. You hear a conversation in parts and choose the best response at each point, then finish with a summary of what you heard, written in your own words.

**Routine.** Track who wants what. Most correct responses are the polite, relevant, and specific option. For the summary, use the frame: who + situation + what was decided + why.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** You hear: "The library will remain open until midnight during the examination period."

**How to approach it.** Listen for meaning first, then reconstruct.

**Strategy.** Write the content words fast (library, open, midnight, examination period), then insert the function words on the replay.

**Model answer.** "The library will remain open until midnight during the examination period."

**Explanation.** Content words carry the meaning and are easiest to retain; function words are predictable from grammar, so reconstructing in that order maximises what you recover from one play.

## Practice exercises

1. Have a partner or a text-to-speech tool read five 12–18 word sentences. Type each after one play, then score yourself word by word.
2. Write a 40-word summary of a five-minute podcast segment using the who + situation + decision + reason frame.
3. Practise typing for accuracy for five minutes a day for two weeks and record your error rate.`,
    },
    {
      slug: "det-writing-tasks",
      title: "Writing tasks: Write About the Photo, Interactive Writing and the Writing Sample",
      summary: "Templates and model answers for all three DET writing formats.",
      objectives: [
        "Write a one-minute photo description that shows range, not just accuracy",
        "Develop an Interactive Writing response and its follow-up",
        "Produce a Writing Sample with a clear position and supporting detail",
      ],
      videos: [{ title: "Official DET writing preparation", url: "https://englishtest.duolingo.com/prepare" }],
      content: `## Write About the Photo (three of them, one minute each)

**Template.** Overview sentence + two specific details + one inference.

**Model answer.** "This photo shows a busy outdoor market on a sunny morning. In the foreground a vendor is arranging oranges on a wooden stall, and a customer in a blue jacket is pointing at the fruit. Behind them, several shoppers are walking between the stalls. The scene suggests a weekend market where people buy fresh produce."

**Explanation.** The overview earns clarity; the present-continuous details earn grammatical range; the final inference earns a complexity mark most candidates skip.

## Interactive Writing (one set of two questions)

You write a first response to a prompt, then a second, longer response that expands on a follow-up.

**Strategy.** In response one, take a clear position and give one reason with an example. In response two, add a *different* dimension — a consequence, a counter-argument, or a personal experience — rather than repeating the first idea in new words.

## The Writing Sample

Five minutes, sent to institutions with your score. Aim for four paragraphs: position, reason one with example, reason two with example, short conclusion.

**Prompt.** "Some people believe students should be required to study a second language at school. Do you agree?"

**Model answer.** "I agree that every student should study a second language, for two reasons.

First, learning another language improves how students use their own. When I learned French, I finally understood English tenses, because I had to compare two systems instead of using one automatically.

Second, a second language widens opportunity. Graduates who can work in more than one language have access to employers, scholarships and research that monolingual graduates cannot reach.

Some argue that class time would be better spent on science or mathematics. However, language study is not in competition with those subjects: it develops the memory and analytical habits that support them. For these reasons, a required second language is a sound policy."

**Explanation.** Position stated in sentence one; each body paragraph has one idea plus concrete support; the counter-argument is acknowledged and answered, which is what separates a mid score from a high one.

## Practice exercises

1. Set a one-minute timer and describe three photos using the template.
2. Write a five-minute Writing Sample on: "Is it better to work for a large company or a small one?"
3. Rewrite your sample, replacing three general words with precise ones and joining two short sentences with a subordinate clause.`,
    },
    {
      slug: "det-speaking-tasks",
      title: "Speaking tasks: Speak About the Photo, Read Then Speak, Interactive Speaking, Speaking Sample",
      summary: "How to fill the time confidently and audibly, with model responses.",
      objectives: [
        "Speak for the full time without long pauses",
        "Structure spoken answers so an examiner or engine can follow them",
        "Record, transcribe and correct your own speech",
      ],
      videos: [{ title: "Duolingo English Test — official channel", url: "https://www.youtube.com/c/duolingoenglishtest" }],
      content: `## The core problem

Most candidates lose speaking marks not through grammar but through silence and short answers. The fix is structure: a frame you can run automatically while your attention goes to content.

## Frames

- **Speak About the Photo:** what it is → who is doing what → detail → guess at context.
- **Read, Then Speak:** answer the question directly → reason → example from your life → one-sentence close.
- **Interactive Speaking:** answer + one extension per question; do not stop after one clause.
- **Speaking Sample:** 30 seconds of preparation, then position → two supports → close.

## Model response (Read, Then Speak)

*Prompt: Describe a skill you would like to learn and explain why.*

"The skill I would most like to learn is public speaking. I chose it because my work involves presenting research to people who are not specialists, and I often notice that my ideas are stronger than my delivery. For example, last year I presented a project to a group of managers, and although the analysis was good, I read from my notes and lost the room. If I could speak more confidently, my work would have more influence. That is why public speaking is my priority this year."

**Explanation.** Direct answer, reason, concrete example, and a closing sentence — about 45 seconds of natural speech with no filler.

## Fluency habits

1. Record yourself daily for 60 seconds and listen back once.
2. Transcribe one recording a week and mark every repetition and false start.
3. Replace "things", "stuff", "very good" with precise vocabulary in the rewrite.
4. Practise speaking at the volume you will use on test day; quiet, mumbled speech loses marks to transcription errors.

## Practice exercises

1. Speak for 60 seconds on: your home town, a decision you regret, a technology you rely on, a place you would like to work.
2. Record, transcribe, and rewrite one of them as an improved script; then speak the improved version without reading.
3. Take any three photos on your phone and describe each in 30 seconds using the frame.`,
    },
    {
      slug: "det-vocabulary-and-grammar",
      title: "Vocabulary and grammar strategies for the DET",
      summary: "What to learn, in what form, so it shows up in your score.",
      objectives: [
        "Build vocabulary in collocations rather than isolated words",
        "Fix the grammar errors that most often appear in DET writing samples",
      ],
      videos: [{ title: "Official DET preparation resources", url: "https://englishtest.duolingo.com/prepare" }],
      content: `## Learn words in chunks

Store *conduct research*, *raise concerns*, *a significant increase*, *widely regarded as* — not *conduct*, *raise*, *significant*, *regard*. Chunks let you produce accurate language at speed, which is exactly what a one-minute task requires.

## Word families for Read and Select

For every new word, learn the family: *analyse / analysis / analytical / analytically*. This makes fake words obvious, because you know which suffixes the stem actually takes.

## The five errors that cost DET candidates most

1. **Missing third-person -s.** "He study every evening." → "He studies every evening."
2. **Article errors.** "I want to be engineer." → "I want to be an engineer."
3. **Plural agreement.** "Many student prefers online class." → "Many students prefer online classes."
4. **Preposition slips.** "depend of" → "depend on"; "discuss about" → "discuss".
5. **Run-on sentences.** "The market was busy people were buying fruit." → "The market was busy, and people were buying fruit."

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** Improve: "The picture is about a man. He is in a kitchen. He is cooking. It is good."

**How to approach it.** Combine, specify, and add an inference.

**Strategy.** Merge the short sentences with a participle or relative clause and replace the empty evaluation.

**Model answer.** "The photo shows a man cooking in a domestic kitchen, chopping vegetables beside a pot that is already steaming on the stove. He appears to be preparing an evening meal for a family."

**Explanation.** Same content, but subordinate structures and precise nouns demonstrate the range that the scoring engine measures.

## Practice exercises

1. Build a 30-item collocation log this week; write each chunk in a sentence about your own life.
2. Correct: "She don't have no experience in that field." / "I am agree with this opinion." / "The informations was useful."

## Answer key

2. "She doesn't have any experience in that field." / "I agree with this opinion." / "The information was useful."`,
    },
  ],
  quizzes: [
    {
      slug: "det-format-and-language",
      title: "DET format and language check",
      description: "Twelve questions on the current DET format, task routines and typical language traps.",
      questions: [
        {
          prompt: "Which DET task was removed from the test in July 2025?",
          options: ["Read Aloud", "Listen and Type", "Write About the Photo", "Read and Complete"],
          correctIndex: 0,
          explanation: "Read Aloud is no longer part of the test; material that still drills it is out of date.",
        },
        {
          prompt: "How many Write About the Photo tasks appear on a typical test?",
          options: ["1", "2", "3", "5"],
          correctIndex: 2,
          explanation: "Three photo-description tasks appear, each with a short timer.",
        },
        {
          prompt: "What is the DET overall score range?",
          options: ["0–120", "10–160", "1–9", "130–170"],
          correctIndex: 1,
          explanation: "Scores run from 10 to 160 in five-point increments, with four subscores.",
        },
        {
          prompt: "In Listen and Type, what should you do during the first play?",
          options: [
            "Type as fast as you can",
            "Listen without typing and hold the meaning",
            "Write only the first three words",
            "Skip it and use the replay",
          ],
          correctIndex: 1,
          explanation: "Typing while listening breaks comprehension; listen for meaning, type from memory, then repair on the replay.",
        },
        {
          prompt: "Which of these is NOT a real English word?",
          options: ["tenacity", "garrulous", "disruptment", "lucrative"],
          correctIndex: 2,
          explanation: "The noun formed from disrupt is disruption; -ment does not attach to this stem.",
        },
        {
          prompt: "Interactive Listening ends with which task?",
          options: [
            "A pronunciation check",
            "A written summary of the conversation",
            "A vocabulary matching exercise",
            "A translation task",
          ],
          correctIndex: 1,
          explanation: "You summarise the conversation in your own words, which is scored for comprehension and production.",
        },
        {
          prompt: "Best structure for a one-minute photo description?",
          options: [
            "Five short simple sentences",
            "Overview, two specific details, one inference",
            "A list of every object visible",
            "A personal story the photo reminds you of",
          ],
          correctIndex: 1,
          explanation: "It shows organisation, specific vocabulary and a complex structure within the time.",
        },
        {
          prompt: "Why should you avoid spending extra time on a very hard item?",
          options: [
            "Hard items are worth fewer points",
            "The test penalises wrong answers twice",
            "The test is adaptive; lost time costs you later items",
            "You can return to it at the end",
          ],
          correctIndex: 2,
          explanation: "You cannot return to items, and slow work reduces the number of items you handle well.",
        },
        {
          prompt: "Which sentence is correct?",
          options: [
            "The results depend of the sample size.",
            "The results depend on the sample size.",
            "The results depend from the sample size.",
            "The results depend to the sample size.",
          ],
          correctIndex: 1,
          explanation: "Depend takes the preposition on.",
        },
        {
          prompt: "In Interactive Writing, what makes the second response strong?",
          options: [
            "Repeating the first answer with new vocabulary",
            "Adding a different dimension such as a consequence or counter-argument",
            "Writing as many words as possible",
            "Listing three unconnected opinions",
          ],
          correctIndex: 1,
          explanation: "Development, not repetition, is what raises the production subscore.",
        },
        {
          prompt: "Fill the blank: 'The trial was incon____ive, so more data was collected.'",
          options: ["inconceivable", "inconclusive", "inconvenient", "inconsistent"],
          correctIndex: 1,
          explanation: "The letters and the meaning both point to inconclusive.",
        },
        {
          prompt: "What is shared with institutions in addition to your score?",
          options: [
            "Your practice test history",
            "Your Writing Sample and Speaking Sample",
            "Your typing speed",
            "Nothing else is shared",
          ],
          correctIndex: 1,
          explanation: "Institutions receive the Writing Sample and Speaking Sample with your certified result.",
        },
      ],
    },
    {
      slug: "det-full-practice-test",
      title: "DET full practice test (scored section)",
      description: "A 15-question timed rehearsal mixing Read and Select, blanks and comprehension items.",
      timeLimit: 20,
      questions: [
        { prompt: "Real or not real: 'perfunctory'", options: ["Real", "Not real"], correctIndex: 0, explanation: "Perfunctory means done without care, as a routine duty." },
        { prompt: "Real or not real: 'ambivalate'", options: ["Real", "Not real"], correctIndex: 1, explanation: "The adjective is ambivalent; there is no verb ambivalate." },
        { prompt: "Real or not real: 'meticulous'", options: ["Real", "Not real"], correctIndex: 0, explanation: "Meticulous means very careful about detail." },
        { prompt: "Real or not real: 'strategise'", options: ["Real", "Not real"], correctIndex: 0, explanation: "Strategise (or strategize) is an accepted verb." },
        { prompt: "Real or not real: 'confusement'", options: ["Real", "Not real"], correctIndex: 1, explanation: "The noun is confusion." },
        { prompt: "Complete: 'Applicants must sub___ their documents before Friday.'", options: ["subside", "submit", "subdue", "subtract"], correctIndex: 1, explanation: "Submit collocates with documents and applications." },
        { prompt: "Complete: 'The findings were consistent ____ earlier research.'", options: ["to", "with", "of", "at"], correctIndex: 1, explanation: "Consistent with is the fixed collocation." },
        { prompt: "Complete: 'She has a remarkable ca____ity for hard work.'", options: ["capacity", "captivity", "casualty", "cavity"], correctIndex: 0, explanation: "Capacity for work is the standard phrase." },
        { prompt: "Which sentence is grammatically correct?", options: ["He suggested to postpone the meeting.", "He suggested postponing the meeting.", "He suggested postpone the meeting.", "He suggested that postponing the meeting."], correctIndex: 1, explanation: "Suggest is followed by a gerund or a that-clause, not an infinitive." },
        { prompt: "Choose the best paraphrase of: 'The policy was implemented gradually across all departments.'", options: ["The policy was cancelled in some departments.", "The policy was rolled out step by step in every department.", "Departments rejected the policy.", "The policy applied only to one department."], correctIndex: 1, explanation: "Implemented gradually across all = rolled out step by step in every." },
        { prompt: "Dictation check — which is correctly punctuated?", options: ["The lecture, which began at nine finished early.", "The lecture which began at nine, finished early.", "The lecture, which began at nine, finished early.", "The lecture which, began at nine finished early."], correctIndex: 2, explanation: "A non-defining relative clause takes a comma on both sides." },
        { prompt: "Choose the most precise word: 'The results showed a ____ increase in enrolment.'", options: ["big", "significant", "nice", "good"], correctIndex: 1, explanation: "Significant is the academic collocation with increase." },
        { prompt: "Which response best continues: 'I'm afraid I can't attend the seminar on Thursday.'", options: ["Okay.", "That's a shame — would Friday morning work instead?", "Why not?", "You must attend."], correctIndex: 1, explanation: "Polite, relevant and specific responses score highest in Interactive Listening." },
        { prompt: "Which summary sentence is best?", options: ["They talked about a lot of things.", "Two colleagues rescheduled a seminar because one had a clashing deadline, agreeing to meet Friday instead.", "It was a conversation between two people.", "Someone could not come."], correctIndex: 1, explanation: "A good summary names who, the situation, the decision and the reason." },
        { prompt: "Real or not real: 'ubiquitous'", options: ["Real", "Not real"], correctIndex: 0, explanation: "Ubiquitous means present everywhere." },
      ],
    },
  ],
  assignments: [
    {
      slug: "det-writing-sample",
      title: "DET Writing Sample under timed conditions",
      instructions: `Set a five-minute timer and answer this prompt in 120–180 words:

"Some people prefer to study online, while others prefer to attend classes in person. Which do you think is better, and why?"

Then, below your timed answer, paste a corrected version and list the three changes you made.`,
      modelAnswer: `Timed answer:

I believe in-person classes are better for most students, although online study has real advantages.

The main reason is accountability. When I studied an online statistics course last year, nobody noticed when I fell two weeks behind, and I finished the course without understanding half of it. In a classroom, a tutor sees confusion on your face and stops.

Online study is, however, better for students who work. It removes travel time and lets you replay a difficult explanation as often as you need, which a live lecture does not allow.

On balance, I would choose in-person classes for a first degree, where habits are still forming, and online study for professional courses taken alongside a job.

Three changes made in the corrected version: joined two short sentences with "although" to show contrast; replaced "very good for people who work" with "better for students who work"; added the closing sentence so the answer takes a clear final position.`,
    },
    {
      slug: "det-speaking-sample",
      title: "DET Speaking Sample: record, transcribe, improve",
      instructions: `1. Record a 60-second answer to: "Describe a decision that changed your life and explain why it mattered."
2. Transcribe your recording word for word, including repetitions and fillers.
3. Paste the transcript, then a rewritten version, then note the two habits you will fix.`,
      modelAnswer: `Transcript (raw): "So, um, a decision that changed my life is, uh, when I moved to Lagos for work... it was, like, difficult because, um, I didn't know anybody there but, uh, it was good for my career, yeah."

Rewritten: "The decision that changed my life was moving to Lagos for work three years ago. It was difficult at first, because I did not know anyone in the city and I had to rebuild my routine from nothing. But it mattered because it put me in an office where people solved problems I had only read about, and within a year I was leading a small team. Without that move, I would still be doing the same work I did at twenty-two."

Two habits to fix: (1) remove the fillers "so", "um", "like" by pausing silently instead; (2) replace vague evaluations such as "it was good for my career" with a specific outcome.`,
    },
  ],
};
