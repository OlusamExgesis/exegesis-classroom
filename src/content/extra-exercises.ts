import type { QuizContent } from "./types";

export const extraExercises: Record<string, QuizContent> = {
  "part-1-understanding-the-exams": {
    slug: "part-1-extra-practice",
    title: "Extra practice — 15 exam-choice and planning exercises",
    description:
      "Fifteen additional exercises on choosing a test, reading score requirements and building a realistic study plan.",
    questions: [
      {
        prompt: "A university asks for IELTS Academic 6.5 with no band below 6.0. You score 7.5, 7.0, 6.5 and 5.5. Are you admissible?",
        options: [
          "Yes — the overall band is above 6.5",
          "No — one band is below the 6.0 minimum",
          "Yes — only the overall band is checked",
          "No — the overall band is below 6.5",
        ],
        correctIndex: 1,
        explanation:
          "Your overall band is 6.5, but the sub-score condition (no band below 6.0) is broken by the 5.5. Sub-score minimums are checked separately from the overall score.",
      },
      {
        prompt: "Which test is normally the fastest to book and receive results from?",
        options: ["IELTS on paper", "TOEFL iBT at a test centre", "Duolingo English Test", "CELPIP-General"],
        correctIndex: 2,
        explanation:
          "The DET is taken at home on demand and results are typically returned within about two days, which is faster than the usual test-centre routes.",
      },
      {
        prompt: "An applicant needs proof of English for Canadian immigration (IRCC). Which of these is designed for that route?",
        options: ["TOEFL iBT", "CELPIP-General", "GRE General Test", "Duolingo English Test"],
        correctIndex: 1,
        explanation:
          "CELPIP-General is a designated test for Canadian permanent residence and citizenship; TOEFL is not accepted by IRCC for permanent residence.",
      },
      {
        prompt: "The GRE mainly measures which of the following?",
        options: [
          "English proficiency for non-native speakers",
          "Verbal, quantitative and analytical writing skills for graduate study",
          "Workplace English for immigration",
          "Subject knowledge in your degree field",
        ],
        correctIndex: 1,
        explanation:
          "The GRE General Test assesses reasoning skills expected of graduate applicants; it is not a proficiency test and rarely replaces IELTS or TOEFL.",
      },
      {
        prompt: "You have eight weeks and score 6.0 in a diagnostic IELTS test but need 7.0. What is the most effective first step?",
        options: [
          "Take a full mock test every day",
          "Analyse the diagnostic to find the weakest sub-skill and target it",
          "Memorise 1,000 new words before doing anything else",
          "Book the test for next week to create pressure",
        ],
        correctIndex: 1,
        explanation:
          "Diagnostics exist to direct practice. Targeting the weakest sub-skill produces a bigger score gain than undirected volume.",
      },
      {
        prompt: "Which statement about test-score validity is correct for most English proficiency tests?",
        options: [
          "Scores are valid indefinitely",
          "Scores are usually valid for two years",
          "Scores expire after six months",
          "Validity depends only on the university",
        ],
        correctIndex: 1,
        explanation:
          "IELTS, TOEFL, CELPIP and the DET all report a validity window of roughly two years, so timing your test against your application deadline matters.",
      },
      {
        prompt: "Which is the clearest sign you should choose TOEFL iBT rather than IELTS?",
        options: [
          "You prefer speaking to a human examiner",
          "You are comfortable typing essays and speaking into a microphone",
          "You want a paper-based reading section",
          "You need a test accepted by IRCC",
        ],
        correctIndex: 1,
        explanation:
          "TOEFL is fully computer delivered with recorded speaking; candidates who type quickly and speak comfortably to a microphone usually perform better on it than on IELTS.",
      },
      {
        prompt: "A study timetable is most likely to fail when it:",
        options: [
          "Includes fixed weekly review slots",
          "Schedules four hours a day with no rest days",
          "Starts with a diagnostic test",
          "Alternates skills across the week",
        ],
        correctIndex: 1,
        explanation:
          "Plans that ignore rest and real-life commitments collapse within two weeks. Sustainable plans schedule fewer hours and protect recovery.",
      },
      {
        prompt: "What does 'score reporting' usually mean in a test application?",
        options: [
          "Sending your official results directly to an institution",
          "Publishing your score online",
          "Asking for a re-mark",
          "Estimating your band before the test",
        ],
        correctIndex: 0,
        explanation:
          "Score reporting is the official transmission of results to the institutions you nominate; unofficial screenshots are not usually accepted.",
      },
      {
        prompt: "Which candidate mistake most often costs marks despite good English?",
        options: [
          "Using contractions in speaking",
          "Ignoring the exact task instructions and word counts",
          "Writing more than the minimum",
          "Speaking with an accent",
        ],
        correctIndex: 1,
        explanation:
          "Task-response penalties are common: answering a different question, or writing under the word limit, caps your score no matter how good your language is.",
      },
      {
        prompt: "You need a score in three weeks and your writing is far weaker than your other skills. The best plan is to:",
        options: [
          "Spend all three weeks on writing only",
          "Weight practice towards writing while keeping short maintenance sessions for the other skills",
          "Ignore writing and maximise your strong skills",
          "Repeat full mock tests only",
        ],
        correctIndex: 1,
        explanation:
          "Overall scores are averages, so lifting the weakest skill helps most — but the other skills still need short maintenance work to avoid slipping.",
      },
      {
        prompt: "Which pair of tests are both computer-adaptive?",
        options: [
          "IELTS and CELPIP",
          "Duolingo English Test and the GRE General Test",
          "TOEFL iBT and IELTS",
          "CELPIP and TOEFL iBT",
        ],
        correctIndex: 1,
        explanation:
          "The DET adapts item by item, and the GRE adapts section by section. IELTS, TOEFL and CELPIP use fixed forms.",
      },
      {
        prompt: "When comparing an IELTS band 7.0 to TOEFL, the widely used equivalent range is roughly:",
        options: ["TOEFL 45–59", "TOEFL 60–78", "TOEFL 94–101", "TOEFL 115–120"],
        correctIndex: 2,
        explanation:
          "ETS comparison tables place IELTS 7.0 at approximately TOEFL 94–101. Always confirm with the institution's own table.",
      },
      {
        prompt: "The safest way to confirm the score an institution requires is to:",
        options: [
          "Ask on a student forum",
          "Read the programme's own admissions page for the current intake",
          "Use last year's brochure",
          "Assume the national average",
        ],
        correctIndex: 1,
        explanation:
          "Requirements change per intake and per programme. The programme page for your intake year is the only authoritative source.",
      },
      {
        prompt: "Which of these is the best use of the final week before any of these tests?",
        options: [
          "Learning new grammar rules",
          "Timed rehearsal of familiar task types plus rest and logistics checks",
          "Doubling daily study hours",
          "Taking a new test format for variety",
        ],
        correctIndex: 1,
        explanation:
          "The last week should consolidate, not expand. Rehearse under exam timing, confirm ID and travel or equipment, and protect sleep.",
      },
    ],
  },

  "part-2-duolingo-english-test": {
    slug: "part-2-extra-practice",
    title: "Extra practice — 15 DET task exercises",
    description: "Fifteen additional DET exercises covering every current task type, pacing and scoring.",
    questions: [
      {
        prompt: "In 'Read and Select' you see five-second words. Which is a real English word?",
        options: ["flimsy", "brantic", "quorble", "plindle"],
        correctIndex: 0,
        explanation:
          "'Flimsy' means thin or easily damaged. The other options follow English spelling patterns but are invented distractors.",
      },
      {
        prompt: "'Read and Complete' gives partially spelled words. The best strategy is to:",
        options: [
          "Fill in the easiest blanks first, then use context for the rest",
          "Work strictly left to right without skipping",
          "Guess every blank immediately to save time",
          "Read the passage twice before typing anything",
        ],
        correctIndex: 0,
        explanation:
          "Completed words rebuild the context and make harder blanks solvable. Strict left-to-right order wastes the timer on the hardest items.",
      },
      {
        prompt: "In 'Listen and Type' you may replay the audio:",
        options: ["Unlimited times", "Up to three times", "Never", "Only if you request extra time"],
        correctIndex: 1,
        explanation:
          "The task allows up to three plays. Use the first to catch the sentence shape and later plays to fix function words and endings.",
      },
      {
        prompt: "Which response best opens a DET 'Write about the photo' answer?",
        options: [
          "This picture is nice.",
          "A young woman is sitting at a wooden desk, working on a laptop beside a window.",
          "I think the photo shows something.",
          "Photo of desk.",
        ],
        correctIndex: 1,
        explanation:
          "Strong answers identify who, where and what is happening in one accurate sentence, then add detail. Vague openers waste the short timer.",
      },
      {
        prompt: "The DET overall score is reported on a scale of:",
        options: ["0–100 in 5-point increments", "0–9 in half bands", "0–120", "1–12"],
        correctIndex: 0,
        explanation:
          "The DET reports 10–160 overall in 5-point increments alongside sub-scores; among the options given, the 5-point increment scale is the correct description.",
      },
      {
        prompt: "In Interactive Reading, the 'complete the sentences' step mainly tests:",
        options: ["Handwriting", "Vocabulary and grammatical fit in context", "Listening accuracy", "Typing speed"],
        correctIndex: 1,
        explanation:
          "You choose words that fit both the meaning of the passage and the grammar of the sentence, so it measures lexical and grammatical control.",
      },
      {
        prompt: "For 'Speak about the photo', a one-minute answer is strongest when you:",
        options: [
          "List every object you can see",
          "Describe the scene, then speculate about context and add a personal link",
          "Repeat the prompt several times",
          "Speak as fast as possible",
        ],
        correctIndex: 1,
        explanation:
          "Graders reward range and development. Description alone plateaus; speculation ('It looks as though…') and a short personal link show control.",
      },
      {
        prompt: "Which sentence would score best in the DET Writing Sample?",
        options: [
          "I like study because is good for future.",
          "I chose to study abroad because it exposes me to teaching methods I could not access at home.",
          "Study abroad good, many reason.",
          "I want study abroad, it is very very good idea for me.",
        ],
        correctIndex: 1,
        explanation:
          "It is accurate, uses a subordinate clause and precise vocabulary. The others contain missing subjects, article errors or repetition.",
      },
      {
        prompt: "Because the DET is adaptive, an early run of easy-feeling items usually means:",
        options: [
          "The test is broken",
          "Your responses so far suggest a lower ability estimate",
          "You will automatically score highly",
          "The section is untimed",
        ],
        correctIndex: 1,
        explanation:
          "Adaptive delivery targets items near your current estimate. Consistently easy items suggest the estimate has moved down — accuracy early matters.",
      },
      {
        prompt: "'Fill in the Blanks' items are best solved by:",
        options: [
          "Checking the letters given plus the grammar the sentence needs",
          "Typing any word of the right length",
          "Skipping to keep time",
          "Copying a word from earlier in the passage",
        ],
        correctIndex: 0,
        explanation:
          "The visible letters restrict the form, and the sentence restricts the word class. Combining both constraints usually yields one answer.",
      },
      {
        prompt: "Which is a legitimate DET test-day rule?",
        options: [
          "You may take notes on paper during the test",
          "Your face must remain visible and you must not read aloud from another screen",
          "You may pause the test once",
          "You may retake any task",
        ],
        correctIndex: 1,
        explanation:
          "The at-home format is proctored by video; the rules prohibit leaving the frame, external notes and off-screen reading.",
      },
      {
        prompt: "In 'Interactive Listening', the final summary step rewards:",
        options: [
          "Word-for-word repetition of the conversation",
          "An accurate, concise restatement of the speaker's main points",
          "Personal opinion only",
          "Grammar terminology",
        ],
        correctIndex: 1,
        explanation:
          "Summaries are scored for content coverage and language control; copying phrasing verbatim limits the lexical range you can demonstrate.",
      },
      {
        prompt: "Which pacing habit protects your DET score most?",
        options: [
          "Spending your remaining time on a single hard item",
          "Committing to a decision when the timer is nearly out and moving on",
          "Leaving the last question blank as a rule",
          "Answering only items you are certain about",
        ],
        correctIndex: 1,
        explanation:
          "Unanswered items score zero and there is no penalty for a considered guess, so always commit before the timer expires.",
      },
      {
        prompt: "Your DET sub-scores are Literacy 120, Comprehension 130, Conversation 95, Production 100. What should you train?",
        options: [
          "Reading only",
          "Speaking and writing production, especially fluency and development",
          "Listening only",
          "Nothing — the profile is balanced",
        ],
        correctIndex: 1,
        explanation:
          "Conversation and Production are the weak sub-scores; both depend on spoken and written output, so timed speaking and writing drills are the priority.",
      },
      {
        prompt: "Which preparation activity best mirrors real DET conditions?",
        options: [
          "Untimed vocabulary lists",
          "Timed practice on the official practice test with a webcam on and no notes",
          "Watching test-taker videos",
          "Reading grammar explanations",
        ],
        correctIndex: 1,
        explanation:
          "Fidelity matters: the same timers, the same equipment and no external aids reproduce the pressure that causes most avoidable errors.",
      },
    ],
  },

  "part-3-ielts": {
    slug: "part-3-extra-practice",
    title: "Extra practice — 15 IELTS exercises",
    description: "Fifteen additional IELTS exercises across Listening, Reading, Writing and Speaking.",
    questions: [
      {
        prompt: "A Listening answer key shows '12 pounds'. You wrote '£12'. Is it accepted?",
        options: ["Yes", "No — words must be spelled out", "Only in the General module", "Only if capitalised"],
        correctIndex: 0,
        explanation:
          "IELTS accepts the symbol or the word for currency provided the number is correct and the word limit is respected.",
      },
      {
        prompt: "An instruction says 'NO MORE THAN TWO WORDS AND/OR A NUMBER'. Which answer is safe?",
        options: ["in the main library", "main library", "the main library building", "library, main one"],
        correctIndex: 1,
        explanation:
          "'Main library' is two words. Exceeding the limit scores zero even when the content is right.",
      },
      {
        prompt: "In Reading, 'NOT GIVEN' means:",
        options: [
          "The statement contradicts the passage",
          "The passage does not provide enough information to judge the statement",
          "The statement is false in the real world",
          "The writer disagrees with the statement",
        ],
        correctIndex: 1,
        explanation:
          "NOT GIVEN concerns absence of evidence in the text. FALSE requires the passage to contradict the statement.",
      },
      {
        prompt: "Academic Writing Task 1 requires you to:",
        options: [
          "Give your opinion on the data",
          "Summarise the main features and make relevant comparisons",
          "Describe every figure in the chart",
          "Explain why the trend happened",
        ],
        correctIndex: 1,
        explanation:
          "Task 1 is a factual overview: select key features, compare them, and avoid opinion or causes not shown by the data.",
      },
      {
        prompt: "Which Task 1 overview sentence is strongest for a line graph rising then falling?",
        options: [
          "The graph shows many numbers between 2000 and 2020.",
          "Overall, the figure climbed steadily until 2012 before falling back to its starting level by 2020.",
          "I think the trend is interesting.",
          "In 2003 it was 40, in 2004 it was 45, in 2005 it was 51.",
        ],
        correctIndex: 1,
        explanation:
          "An overview states the shape of the whole trend without listing data; the listing option is detail, not an overview.",
      },
      {
        prompt: "In Task 2, the biggest cause of a low Task Response band is:",
        options: [
          "A short conclusion",
          "Answering only part of the question or drifting off topic",
          "Using informal linkers",
          "Repeating a keyword from the prompt",
        ],
        correctIndex: 1,
        explanation:
          "Task Response is judged on whether all parts of the question are addressed with a clear, developed position.",
      },
      {
        prompt: "Which sentence shows the best Coherence and Cohesion?",
        options: [
          "Firstly, secondly, thirdly, finally, in conclusion.",
          "Congestion has worsened; as a result, several cities now charge drivers to enter the centre.",
          "And also moreover the traffic is bad.",
          "Traffic bad. Charges good. People angry.",
        ],
        correctIndex: 1,
        explanation:
          "Cohesion is judged on natural, meaningful linking, not on the number of connectives used.",
      },
      {
        prompt: "In Speaking Part 2 you have how long to prepare?",
        options: ["No preparation", "One minute with notes allowed", "Three minutes", "Thirty seconds"],
        correctIndex: 1,
        explanation:
          "You get one minute to prepare and may make notes, then speak for one to two minutes.",
      },
      {
        prompt: "Which Speaking Part 1 answer is best?",
        options: [
          "Yes.",
          "Yes, I do — mainly at weekends, because it is the only time I can cook without rushing.",
          "Yes, definitely, absolutely, of course, certainly.",
          "I cannot answer this question.",
        ],
        correctIndex: 1,
        explanation:
          "Part 1 answers should be short but extended with a reason or example; single words and empty repetition limit the band.",
      },
      {
        prompt: "Band descriptors for Lexical Resource reward:",
        options: [
          "Rare words used inaccurately",
          "Flexible, precise vocabulary including some less common items used naturally",
          "Long words only",
          "Memorised idioms in every sentence",
        ],
        correctIndex: 1,
        explanation:
          "Precision and natural collocation matter more than rarity; misused advanced words lower the band.",
      },
      {
        prompt: "In Listening Section 4 (a lecture), the most common trap is:",
        options: [
          "A speaker correcting an earlier statement",
          "Two speakers talking at once",
          "Numbers being spelled out",
          "No answers in order",
        ],
        correctIndex: 0,
        explanation:
          "Distractor-then-correction ('…in 1998 — sorry, 1989') is a standard IELTS device; listen through to the corrected form.",
      },
      {
        prompt: "'Matching headings' questions are answered most reliably by:",
        options: [
          "Reading the whole passage word for word first",
          "Identifying the main idea of each paragraph, then matching",
          "Matching the first sentence of each paragraph to a heading",
          "Looking only for repeated keywords",
        ],
        correctIndex: 1,
        explanation:
          "Headings test paragraph-level main ideas; first sentences and keyword repetition are deliberately unreliable in this task.",
      },
      {
        prompt: "General Training Writing Task 1 asks you to write:",
        options: ["A report on a chart", "A letter for a given situation", "An argumentative essay", "A summary of a lecture"],
        correctIndex: 1,
        explanation:
          "GT Task 1 is a letter of at least 150 words in a tone matched to the reader (formal, semi-formal or informal).",
      },
      {
        prompt: "You finish Reading with ten minutes left. The best use of that time is:",
        options: [
          "Re-reading the passages",
          "Checking spelling, word limits and that every box on the answer sheet is filled",
          "Changing several answers on instinct",
          "Resting",
        ],
        correctIndex: 1,
        explanation:
          "Most late marks are recovered from transfer and word-limit errors, not from re-reading text.",
      },
      {
        prompt: "Which is true about the IELTS band scale?",
        options: [
          "Overall bands are rounded to the nearest half band",
          "Bands are whole numbers only",
          "Writing is scored out of 30",
          "Bands are averaged then rounded down",
        ],
        correctIndex: 0,
        explanation:
          "The mean of the four skills is rounded to the nearest half band (.25 rounds up to .5, .75 rounds up to the next whole band).",
      },
    ],
  },

  "part-4-toefl-ibt": {
    slug: "part-4-extra-practice",
    title: "Extra practice — 15 TOEFL iBT exercises",
    description: "Fifteen additional TOEFL exercises on Reading, Listening, Speaking and the writing tasks.",
    questions: [
      {
        prompt: "The current TOEFL iBT lasts approximately:",
        options: ["Three hours", "Two hours", "Under two hours", "Four hours"],
        correctIndex: 2,
        explanation:
          "Since the 2023 revision the test runs under two hours, with a shorter Reading section and the Writing for an Academic Discussion task.",
      },
      {
        prompt: "'Writing for an Academic Discussion' asks you to:",
        options: [
          "Summarise a lecture and a reading",
          "Contribute to an online class discussion with a clear, supported opinion",
          "Write a five-paragraph essay of 300 words",
          "Describe a personal experience",
        ],
        correctIndex: 1,
        explanation:
          "You read a professor's question and two student posts, then add your own reasoned contribution in about 100+ words within 10 minutes.",
      },
      {
        prompt: "In the integrated writing task, the lecture usually:",
        options: [
          "Repeats the reading",
          "Challenges or complicates the points made in the reading",
          "Is unrelated to the reading",
          "Provides the answer key",
        ],
        correctIndex: 1,
        explanation:
          "The standard relationship is opposition: each lecture point counters a reading point, and your summary must pair them.",
      },
      {
        prompt: "Speaking Task 1 (independent) gives you preparation time of:",
        options: ["15 seconds", "30 seconds", "One minute", "No preparation"],
        correctIndex: 0,
        explanation:
          "You get 15 seconds to prepare and 45 seconds to speak, so a rehearsed opening sentence is valuable.",
      },
      {
        prompt: "Effective TOEFL note-taking during lectures means recording:",
        options: [
          "Every word you hear",
          "Structure: main claim, supporting examples, contrasts and signposts",
          "Only numbers and names",
          "Nothing — notes waste time",
        ],
        correctIndex: 1,
        explanation:
          "Questions target organisation and function, so structural notes answer more items than verbatim fragments.",
      },
      {
        prompt: "A Reading 'inference' question asks for:",
        options: [
          "A statement directly written in the passage",
          "A conclusion strongly supported by the passage but not stated outright",
          "Your personal opinion",
          "Outside subject knowledge",
        ],
        correctIndex: 1,
        explanation:
          "Correct inferences must be traceable to the text; anything requiring outside knowledge is wrong by design.",
      },
      {
        prompt: "Which is the best strategy for vocabulary-in-context questions?",
        options: [
          "Choose the most common meaning of the word",
          "Substitute each option into the sentence and test the logic",
          "Pick the longest option",
          "Choose the word you know best",
        ],
        correctIndex: 1,
        explanation:
          "TOEFL tests contextual meaning, which is often a secondary sense of the word; substitution checks the fit directly.",
      },
      {
        prompt: "In Speaking Task 2 (campus announcement) you must:",
        options: [
          "Give your own opinion of the policy",
          "Report the change and the speaker's reasons for or against it",
          "Summarise a lecture",
          "Read the announcement aloud",
        ],
        correctIndex: 1,
        explanation:
          "It is an integrated task: state the change from the reading, then relay the student's stance and both reasons.",
      },
      {
        prompt: "TOEFL scores range from:",
        options: ["0–120 total, 0–30 per section", "0–9 bands", "10–160", "200–800"],
        correctIndex: 0,
        explanation:
          "Each of the four sections is scored 0–30 and the total is their sum, giving 0–120.",
      },
      {
        prompt: "Which opening is strongest for the academic discussion task?",
        options: [
          "I agree with everyone.",
          "While Ella's point about cost is fair, I side with Marco: online lectures widen access more than they dilute quality.",
          "This is a good question, thank you professor.",
          "In my opinion, in my view, I believe that…",
        ],
        correctIndex: 1,
        explanation:
          "Strong responses engage the named posts and state a clear position immediately, which raises both task fulfilment and coherence.",
      },
      {
        prompt: "During Listening, the 'function' question ('Why does the professor say this?') is testing:",
        options: ["Factual recall", "The speaker's purpose or attitude", "Vocabulary", "Note accuracy"],
        correctIndex: 1,
        explanation:
          "Function questions replay a short clip and ask about intent — clarification, correction, emphasis or irony.",
      },
      {
        prompt: "If you fall behind in Reading, you should:",
        options: [
          "Leave the remaining items blank",
          "Answer remaining questions quickly with your best judgement — there is no penalty for wrong answers",
          "Restart the passage",
          "Skip to the next section immediately",
        ],
        correctIndex: 1,
        explanation:
          "There is no negative marking, so every item should carry an answer before time expires.",
      },
      {
        prompt: "Which shows the best paraphrase for integrated writing?",
        options: [
          "The reading says the sea otter decline was caused by pollution.",
          "The passage attributes the otters' decline to contamination, whereas the lecturer blames predation by orcas.",
          "The reading and lecture are about otters.",
          "The professor said otters are eaten.",
        ],
        correctIndex: 1,
        explanation:
          "The best answers pair each reading point with the contrasting lecture point in reworded, accurate language.",
      },
      {
        prompt: "MyBest scores on a TOEFL report show:",
        options: [
          "Your most recent test only",
          "Your highest section scores across valid tests in the last two years",
          "An average of all attempts",
          "Your predicted score",
        ],
        correctIndex: 1,
        explanation:
          "MyBest combines the highest score for each section from valid tests within two years; institutions choose whether to accept it.",
      },
      {
        prompt: "The most efficient last-week TOEFL activity is:",
        options: [
          "Learning new academic subject matter",
          "Timed practice of speaking templates and one full test with review",
          "Reading grammar books",
          "Watching films in English all day",
        ],
        correctIndex: 1,
        explanation:
          "Late gains come from automating delivery under time pressure and fixing recurring errors, not from new content.",
      },
    ],
  },

  "part-5-celpip": {
    slug: "part-5-extra-practice",
    title: "Extra practice — 15 CELPIP exercises",
    description: "Fifteen additional CELPIP-General exercises on email writing, survey responses and speaking tasks.",
    questions: [
      {
        prompt: "CELPIP-General reports each skill on a scale of:",
        options: ["0–9", "Levels 1–12", "0–30", "10–160"],
        correctIndex: 1,
        explanation:
          "CELPIP reports CLB-aligned levels from 1 to 12 for Listening, Reading, Writing and Speaking.",
      },
      {
        prompt: "CELPIP-General is delivered:",
        options: [
          "On paper with a face-to-face interviewer",
          "Entirely on computer, including the speaking section",
          "By telephone",
          "At home only",
        ],
        correctIndex: 1,
        explanation:
          "All four skills are completed on a computer at a test centre; speaking responses are recorded through a headset.",
      },
      {
        prompt: "Writing Task 1 (email) requires roughly:",
        options: ["50–100 words", "150–200 words", "250–300 words", "400 words"],
        correctIndex: 1,
        explanation:
          "The email task expects 150–200 words in 27 minutes, addressing every bullet point in the prompt.",
      },
      {
        prompt: "Which greeting suits a formal complaint email to a property manager?",
        options: ["Hey there,", "Dear Mr. Okafor,", "Yo,", "Hi buddy,"],
        correctIndex: 1,
        explanation:
          "Register control is scored. A named formal salutation matches a complaint to an official.",
      },
      {
        prompt: "The 'Responding to Survey Questions' task asks you to:",
        options: [
          "Describe a chart",
          "Choose one option and justify it with reasons and examples",
          "Write a letter",
          "Summarise a conversation",
        ],
        correctIndex: 1,
        explanation:
          "You pick one of two positions and defend it; changing sides midway loses coherence marks.",
      },
      {
        prompt: "Speaking Task 1 is 'Giving Advice'. The strongest response:",
        options: [
          "Lists every possible option",
          "Gives one clear recommendation with reasons and a likely outcome",
          "Asks the listener questions",
          "Describes the problem only",
        ],
        correctIndex: 1,
        explanation:
          "Advice tasks are scored on clarity and development: a definite recommendation, why it works, and what will follow.",
      },
      {
        prompt: "In Speaking 'Describing a Scene' you should:",
        options: [
          "Speculate about the future of the people shown",
          "Describe systematically — location, people, actions and details",
          "Give your opinion of the photo",
          "Count the objects",
        ],
        correctIndex: 1,
        explanation:
          "This task rewards orderly, detailed description; prediction belongs to the following 'Making Predictions' task.",
      },
      {
        prompt: "Which is characteristic Canadian English usage rewarded in CELPIP?",
        options: ["colour, cheque, apartment", "color, check, flat", "colour, check, flat", "color, cheque, apartment"],
        correctIndex: 0,
        explanation:
          "Canadian spelling keeps British '-our' and 'cheque' while using North American vocabulary such as 'apartment'.",
      },
      {
        prompt: "A CELPIP email prompt gives three bullet points. Ignoring one will most affect:",
        options: ["Vocabulary", "Content/Coherence", "Readability", "Task type"],
        correctIndex: 1,
        explanation:
          "Content/Coherence is scored on covering the required points in a logical order; an unaddressed bullet caps the level.",
      },
      {
        prompt: "Listening Part 'Problem Solving' typically requires you to:",
        options: [
          "Follow a conversation and identify the solution agreed",
          "Take dictation",
          "Read a passage aloud",
          "Match headings",
        ],
        correctIndex: 0,
        explanation:
          "You track a customer-service style dialogue across several turns and answer about the problem, the options and the outcome.",
      },
      {
        prompt: "Which sentence best shows level 9+ writing control?",
        options: [
          "I want you fix the heater fast because is cold.",
          "I would appreciate it if the heater could be repaired this week, as the apartment has been unheated since Friday.",
          "Heater broken. Please fix.",
          "You must fix heater now!!!",
        ],
        correctIndex: 1,
        explanation:
          "It is polite, grammatically accurate and gives the necessary detail — the combination CELPIP raters reward.",
      },
      {
        prompt: "Reading Part 'Correspondence' usually tests:",
        options: [
          "Understanding of an email plus a related response",
          "Academic lecture comprehension",
          "Vocabulary lists",
          "Grammar rules",
        ],
        correctIndex: 0,
        explanation:
          "You read a message and then complete a reply, so both comprehension and appropriacy of register are involved.",
      },
      {
        prompt: "For 'Making Predictions', the most useful language is:",
        options: [
          "Past simple",
          "Future forms and hedging — 'is likely to', 'will probably', 'might'",
          "Imperatives",
          "Passive voice only",
        ],
        correctIndex: 1,
        explanation:
          "Predictions require modality; varied hedged future forms demonstrate the range this task is designed to elicit.",
      },
      {
        prompt: "Which CELPIP habit wastes the most time on test day?",
        options: [
          "Reading the prompt twice",
          "Planning an email for one to two minutes",
          "Writing a full draft then retyping it",
          "Checking spelling at the end",
        ],
        correctIndex: 2,
        explanation:
          "There is no time to write twice in 27 minutes; plan briefly, write once, and reserve two minutes for checking.",
      },
      {
        prompt: "CELPIP results are normally available:",
        options: ["Within 3–4 business days online", "After six weeks", "Immediately at the centre", "Only by post"],
        correctIndex: 0,
        explanation:
          "CELPIP publishes results online within a few business days, which makes it convenient for immigration deadlines.",
      },
    ],
  },

  "part-6-gre": {
    slug: "part-6-extra-practice",
    title: "Extra practice — 15 GRE exercises",
    description: "Fifteen additional GRE exercises on Verbal Reasoning, Quantitative Reasoning and Analytical Writing.",
    questions: [
      {
        prompt: "Text Completion: Although the results were _____, the researchers refused to overstate them.",
        options: ["equivocal", "conclusive", "trivial", "fabricated"],
        correctIndex: 1,
        explanation:
          "'Although' signals contrast: strong results, yet restraint in reporting. 'Conclusive' creates that contrast; 'equivocal' would not.",
      },
      {
        prompt: "Sentence Equivalence needs two words producing equivalent sentences. For 'Her argument was so ___ that no one could follow it', choose:",
        options: [
          "abstruse and recondite",
          "abstruse and persuasive",
          "lucid and clear",
          "concise and terse",
        ],
        correctIndex: 0,
        explanation:
          "Both words must mean 'hard to understand' and yield the same meaning; 'abstruse' and 'recondite' are near synonyms.",
      },
      {
        prompt: "Quantitative Comparison: Quantity A = 3^20, Quantity B = 9^10. Which is true?",
        options: ["A is greater", "B is greater", "They are equal", "Cannot be determined"],
        correctIndex: 2,
        explanation:
          "9^10 = (3^2)^10 = 3^20, so the quantities are equal.",
      },
      {
        prompt: "If the average of five numbers is 12 and four of them sum to 50, the fifth number is:",
        options: ["8", "10", "12", "14"],
        correctIndex: 1,
        explanation:
          "The total is 5 × 12 = 60, so the fifth number is 60 − 50 = 10.",
      },
      {
        prompt: "A shirt costs $80 after a 20% discount. The original price was:",
        options: ["$96", "$100", "$104", "$120"],
        correctIndex: 1,
        explanation:
          "80 = 0.8 × original, so the original is 80 ÷ 0.8 = $100. Adding 20% back to 80 gives the wrong answer of 96.",
      },
      {
        prompt: "The Analytical Writing section of the current GRE contains:",
        options: [
          "Two tasks: Issue and Argument",
          "One task: Analyze an Issue",
          "One task: Analyze an Argument",
          "Three tasks",
        ],
        correctIndex: 1,
        explanation:
          "Since the September 2023 shortening, only the 30-minute Analyze an Issue task remains.",
      },
      {
        prompt: "In Reading Comprehension, a question asking about 'the primary purpose of the passage' is best answered by:",
        options: [
          "The first sentence",
          "The overall function of the whole passage",
          "The most technical paragraph",
          "The author's strongest opinion",
        ],
        correctIndex: 1,
        explanation:
          "Purpose questions require the global function (to refute, to survey, to explain), not a local detail.",
      },
      {
        prompt: "If x < 0, which must be positive?",
        options: ["x^3", "x + 1", "x^2", "1/x"],
        correctIndex: 2,
        explanation:
          "Any non-zero real squared is positive; the cube and reciprocal stay negative and x + 1 depends on the magnitude.",
      },
      {
        prompt: "Data Interpretation: a bar chart shows sales of 40, 60 and 100 across three years. The percentage increase from year 1 to year 3 is:",
        options: ["60%", "100%", "150%", "250%"],
        correctIndex: 2,
        explanation:
          "(100 − 40)/40 = 1.5, that is a 150% increase. 250% is the ratio, not the increase.",
      },
      {
        prompt: "The GRE Verbal and Quantitative sections are each scored:",
        options: ["130–170 in one-point increments", "0–60", "200–800", "0–30"],
        correctIndex: 0,
        explanation:
          "Each section is reported on the 130–170 scale; Analytical Writing is reported 0–6 in half points.",
      },
      {
        prompt: "The GRE is section-adaptive, meaning:",
        options: [
          "Each question adapts to your last answer",
          "Your performance in the first section determines the difficulty of the second",
          "Difficulty is fixed for all candidates",
          "You choose the difficulty",
        ],
        correctIndex: 1,
        explanation:
          "Adaptation happens between sections, so the first Verbal and first Quant sections deserve maximum care.",
      },
      {
        prompt: "In a strong Issue essay, the second body paragraph should ideally:",
        options: [
          "Repeat the thesis",
          "Develop a distinct reason with a concrete example",
          "List counter-arguments without answering them",
          "Introduce a new topic",
        ],
        correctIndex: 1,
        explanation:
          "Graders reward developed, distinct reasoning supported by specific evidence rather than restatement.",
      },
      {
        prompt: "If 2x + 3y = 12 and x = 3, then y equals:",
        options: ["1", "2", "3", "4"],
        correctIndex: 1,
        explanation:
          "2(3) + 3y = 12 → 3y = 6 → y = 2.",
      },
      {
        prompt: "'Laconic' most nearly means:",
        options: ["Using few words", "Lazy", "Talkative", "Sad"],
        correctIndex: 0,
        explanation:
          "Laconic describes terse, concise expression — a common GRE high-frequency word.",
      },
      {
        prompt: "The most efficient GRE Quant habit under time pressure is to:",
        options: [
          "Solve every problem algebraically",
          "Use estimation, number picking and answer-choice logic where they are faster",
          "Skip all geometry",
          "Do the longest problems first",
        ],
        correctIndex: 1,
        explanation:
          "The section rewards correct answers, not elegant methods; estimation and plugging in numbers frequently reach the answer sooner.",
      },
    ],
  },

  "part-7-master-vocabulary": {
    slug: "part-7-extra-practice",
    title: "Extra practice — 15 academic vocabulary exercises",
    description: "Fifteen additional exercises on academic word meaning, collocation and contextual use.",
    questions: [
      {
        prompt: "'Mitigate' most nearly means:",
        options: ["To make less severe", "To prove", "To increase", "To postpone"],
        correctIndex: 0,
        explanation:
          "Mitigate = to lessen the seriousness of something, as in 'mitigate the impact of flooding'.",
      },
      {
        prompt: "Choose the correct collocation: '_____ research'",
        options: ["make", "conduct", "do up", "perform on"],
        correctIndex: 1,
        explanation:
          "'Conduct research' is the standard academic collocation; 'make research' is a frequent error.",
      },
      {
        prompt: "'Ubiquitous' describes something that is:",
        options: ["Rare", "Found everywhere", "Unpleasant", "Ancient"],
        correctIndex: 1,
        explanation:
          "Ubiquitous means present everywhere at once, e.g. 'smartphones are ubiquitous in urban life'.",
      },
      {
        prompt: "Which word best completes: 'The evidence was _____; the committee could not reach a decision.'",
        options: ["compelling", "inconclusive", "definitive", "abundant"],
        correctIndex: 1,
        explanation:
          "The result (no decision) requires evidence that settles nothing, i.e. inconclusive.",
      },
      {
        prompt: "'Prevalent' and 'widespread' are:",
        options: ["Antonyms", "Near synonyms", "Unrelated", "Both verbs"],
        correctIndex: 1,
        explanation:
          "Both describe something common across a population or area, though 'prevalent' is more common with conditions and attitudes.",
      },
      {
        prompt: "In academic writing, which is the most precise replacement for 'a lot of studies'?",
        options: ["Lots of studies", "Numerous studies", "Many many studies", "A big number of studies"],
        correctIndex: 1,
        explanation:
          "'Numerous' is formal and concise; the others are informal or redundant.",
      },
      {
        prompt: "'To corroborate' a finding means to:",
        options: ["Confirm it with further evidence", "Contradict it", "Publish it", "Question it"],
        correctIndex: 0,
        explanation:
          "Corroboration is independent support for an existing claim.",
      },
      {
        prompt: "Which sentence uses 'significant' correctly in its academic sense?",
        options: [
          "The difference was statistically significant at p < 0.05.",
          "He was significant tall.",
          "It was a significant of change.",
          "They significant improved.",
        ],
        correctIndex: 0,
        explanation:
          "'Significant' is an adjective; the academic sense refers to a result unlikely to be due to chance.",
      },
      {
        prompt: "'Nevertheless' signals:",
        options: ["Addition", "Contrast", "Cause", "Example"],
        correctIndex: 1,
        explanation:
          "It concedes a previous point and then contrasts with it.",
      },
      {
        prompt: "Choose the best word: 'The policy had an adverse _____ on small businesses.'",
        options: ["affect", "effect", "effort", "affection"],
        correctIndex: 1,
        explanation:
          "'Effect' is the noun; 'affect' is normally the verb. 'Adverse effect' is a fixed collocation.",
      },
      {
        prompt: "'Empirical' evidence is evidence that is:",
        options: ["Based on observation or experiment", "Based on theory", "Based on opinion", "Historical"],
        correctIndex: 0,
        explanation:
          "Empirical data come from observation or experimentation rather than pure reasoning.",
      },
      {
        prompt: "Which word is the closest antonym of 'scarce'?",
        options: ["Sparse", "Plentiful", "Limited", "Rare"],
        correctIndex: 1,
        explanation:
          "Scarce means in short supply; plentiful is the opposite. The other options are synonyms.",
      },
      {
        prompt: "'Notwithstanding the delays, the project finished on budget.' Here 'notwithstanding' means:",
        options: ["Because of", "Despite", "In addition to", "Before"],
        correctIndex: 1,
        explanation:
          "Notwithstanding is a formal equivalent of 'despite' or 'in spite of'.",
      },
      {
        prompt: "Which is the strongest paraphrase of 'The study found a strong link between exercise and mood'?",
        options: [
          "The study said exercise is good.",
          "The research identified a robust association between physical activity and emotional wellbeing.",
          "Exercise makes people happy, the study proved.",
          "There is a link, the study says, between things.",
        ],
        correctIndex: 1,
        explanation:
          "It preserves the hedged, precise meaning while changing the wording — note that 'link' is association, not proof of cause.",
      },
      {
        prompt: "The most reliable way to retain new academic vocabulary is to:",
        options: [
          "Read long word lists once",
          "Meet words repeatedly in context and use them in your own writing and speaking",
          "Translate every word into your first language",
          "Memorise definitions alphabetically",
        ],
        correctIndex: 1,
        explanation:
          "Spaced, contextual retrieval plus productive use builds durable knowledge of collocation and register, which tests actually assess.",
      },
    ],
  },

  "part-8-grammar-masterclass": {
    slug: "part-8-extra-practice",
    title: "Extra practice — 15 grammar exercises",
    description: "Fifteen additional exercises on tense, agreement, articles, clauses and common exam errors.",
    questions: [
      {
        prompt: "Choose the correct sentence.",
        options: [
          "Each of the students have submitted their essay.",
          "Each of the students has submitted an essay.",
          "Each of the students are submitting essay.",
          "Each of the student have submitted essays.",
        ],
        correctIndex: 1,
        explanation:
          "'Each' is singular, so it takes 'has'. The prepositional phrase 'of the students' does not change the subject.",
      },
      {
        prompt: "'By the time the results arrived, she _____ for three months.'",
        options: ["waited", "has waited", "had been waiting", "is waiting"],
        correctIndex: 2,
        explanation:
          "A duration continuing up to a past point requires the past perfect continuous.",
      },
      {
        prompt: "Which sentence uses articles correctly?",
        options: [
          "He is studying the engineering at university.",
          "He is studying engineering at a university in Canada.",
          "He is studying an engineering at the university.",
          "He is studying engineering at university in the Canada.",
        ],
        correctIndex: 1,
        explanation:
          "Fields of study take no article; 'a university' introduces a non-specific institution; countries like Canada take no article.",
      },
      {
        prompt: "Second conditional: 'If I _____ more time, I would take the test in June.'",
        options: ["have", "had", "would have", "will have"],
        correctIndex: 1,
        explanation:
          "The unreal present pattern is 'if + past simple, would + infinitive'.",
      },
      {
        prompt: "Identify the correct relative clause.",
        options: [
          "The candidate which passed is here.",
          "The candidate who passed the test is waiting outside.",
          "The candidate whom passed is waiting.",
          "The candidate what passed is waiting.",
        ],
        correctIndex: 1,
        explanation:
          "'Who' is the subject relative pronoun for people; 'which' is for things and 'whom' is for objects.",
      },
      {
        prompt: "Which sentence contains a dangling modifier?",
        options: [
          "Walking to class, the rain started.",
          "Walking to class, I was caught in the rain.",
          "While I was walking to class, it rained.",
          "It rained while I walked to class.",
        ],
        correctIndex: 0,
        explanation:
          "The participial phrase must describe the subject; as written, the rain is walking to class.",
      },
      {
        prompt: "Choose the correct preposition: 'The results are consistent _____ earlier findings.'",
        options: ["to", "with", "of", "for"],
        correctIndex: 1,
        explanation:
          "'Consistent with' is the fixed collocation.",
      },
      {
        prompt: "'Neither the teacher nor the students _____ ready.'",
        options: ["is", "are", "was", "has been"],
        correctIndex: 1,
        explanation:
          "With 'neither…nor', the verb agrees with the nearer subject — here the plural 'students'.",
      },
      {
        prompt: "Which is a correctly punctuated complex sentence?",
        options: [
          "Although he studied hard, he did not reach band 7.",
          "Although he studied hard he did not reach band 7",
          "Although, he studied hard he did not reach band 7.",
          "He studied hard although, he did not reach band 7.",
        ],
        correctIndex: 0,
        explanation:
          "A fronted subordinate clause is followed by a comma, and the sentence ends with a full stop.",
      },
      {
        prompt: "Passive voice of 'Researchers collected the data in 2023':",
        options: [
          "The data was collect in 2023.",
          "The data were collected in 2023.",
          "The data have collected in 2023.",
          "The data is being collected in 2023.",
        ],
        correctIndex: 1,
        explanation:
          "Past simple passive is 'was/were + past participle'; academic style commonly treats 'data' as plural.",
      },
      {
        prompt: "Which sentence avoids a run-on?",
        options: [
          "The exam was hard, I still passed.",
          "The exam was hard, but I still passed.",
          "The exam was hard I still passed.",
          "The exam was hard; but, I still passed",
        ],
        correctIndex: 1,
        explanation:
          "Two independent clauses need a coordinating conjunction with the comma, or a semicolon without 'but'.",
      },
      {
        prompt: "'I look forward to _____ from you.'",
        options: ["hear", "hearing", "heard", "be hearing"],
        correctIndex: 1,
        explanation:
          "'Look forward to' takes a gerund because 'to' here is a preposition.",
      },
      {
        prompt: "Choose the correct comparative form.",
        options: [
          "This test is more easier than the last one.",
          "This test is easier than the last one.",
          "This test is more easy as the last one.",
          "This test is easiest than the last one.",
        ],
        correctIndex: 1,
        explanation:
          "Short adjectives take '-er' and never combine with 'more'; comparison uses 'than'.",
      },
      {
        prompt: "Which sentence uses reported speech correctly?",
        options: [
          "She said she will take the test tomorrow.",
          "She said she would take the test the following day.",
          "She said she takes the test tomorrow.",
          "She said that will she take the test.",
        ],
        correctIndex: 1,
        explanation:
          "Backshift moves 'will' to 'would' and adjusts time references such as 'tomorrow' to 'the following day'.",
      },
      {
        prompt: "The most common grammar error costing marks in exam writing is:",
        options: [
          "Split infinitives",
          "Subject–verb agreement and article errors in long sentences",
          "Starting sentences with 'and'",
          "Using contractions",
        ],
        correctIndex: 1,
        explanation:
          "Examiner reports repeatedly identify agreement and article slips in complex sentences as the main accuracy limiter.",
      },
    ],
  },

  "part-9-speaking-masterclass": {
    slug: "part-9-extra-practice",
    title: "Extra practice — 15 speaking exercises",
    description: "Fifteen additional exercises on fluency, organisation, pronunciation and answer development.",
    questions: [
      {
        prompt: "Which answer best develops the question 'Do you enjoy travelling?'",
        options: [
          "Yes.",
          "Yes, especially long train journeys — they let me see how a country changes between cities.",
          "Yes I enjoy travelling very much because travelling is enjoyable.",
          "Travelling is a very popular activity worldwide.",
        ],
        correctIndex: 1,
        explanation:
          "Development means a reason, example or detail — not restating the question or drifting into a general statement.",
      },
      {
        prompt: "The PREP structure for organising a spoken answer stands for:",
        options: [
          "Point, Reason, Example, Point",
          "Prepare, Read, Explain, Pause",
          "Practice, Repeat, Enunciate, Present",
          "Problem, Result, Effect, Plan",
        ],
        correctIndex: 0,
        explanation:
          "PREP gives an instant structure: state the point, justify it, illustrate it, then restate briefly.",
      },
      {
        prompt: "Fluency in exam speaking is best described as:",
        options: [
          "Speaking as fast as possible",
          "Speaking at a natural pace with coherent flow and few unnatural pauses",
          "Never pausing",
          "Using complex vocabulary constantly",
        ],
        correctIndex: 1,
        explanation:
          "Raters listen for natural, connected speech; speed without coherence lowers rather than raises the score.",
      },
      {
        prompt: "Which filler strategy is safest when you need thinking time?",
        options: [
          "Long silence",
          "A natural phrase such as 'That's an interesting question — I'd say…'",
          "Repeating 'um' several times",
          "Switching to your first language",
        ],
        correctIndex: 1,
        explanation:
          "Natural discourse markers buy time without breaking the flow; hesitation noises and silence both cost fluency marks.",
      },
      {
        prompt: "Word stress in 'photograph', 'photographer' and 'photographic' falls on:",
        options: [
          "The first syllable in all three",
          "PHO-tograph, pho-TOG-rapher, photo-GRAPH-ic",
          "The last syllable in all three",
          "It never changes",
        ],
        correctIndex: 1,
        explanation:
          "Stress shifts with suffixes; misplaced stress is one of the most common causes of listener confusion.",
      },
      {
        prompt: "In a two-minute long turn, the strongest ending is:",
        options: [
          "Stopping mid-sentence when time is called",
          "A short concluding sentence that answers the final bullet",
          "Apologising for finishing early",
          "Repeating the whole answer",
        ],
        correctIndex: 1,
        explanation:
          "A rounded conclusion demonstrates control of the task and coherence, even when the examiner is about to stop you.",
      },
      {
        prompt: "Which sentence uses natural intonation cues in writing?",
        options: [
          "I loved it. Really. Every minute.",
          "I loved it every minute really loved.",
          "Loved. It. Every. Minute.",
          "I love it every minutes really.",
        ],
        correctIndex: 0,
        explanation:
          "Short emphatic units mirror natural stress and pausing; the others are ungrammatical or unnaturally chopped.",
      },
      {
        prompt: "To expand a short answer you should add:",
        options: [
          "More adjectives only",
          "A reason, an example, or a contrast",
          "A longer pause",
          "Extra questions to the examiner",
        ],
        correctIndex: 1,
        explanation:
          "Reason, example and contrast are the three reliable expansion moves that also demonstrate range.",
      },
      {
        prompt: "Which is most likely to lower a pronunciation score?",
        options: [
          "Having a recognisable regional accent",
          "Consistently omitting final consonants so words become unclear",
          "Speaking slowly",
          "Using simple words",
        ],
        correctIndex: 1,
        explanation:
          "Accents are accepted; loss of intelligibility, often from dropped endings, is what raters penalise.",
      },
      {
        prompt: "When you mispronounce a word mid-answer, the best response is:",
        options: [
          "Stop and apologise",
          "Self-correct briefly and continue",
          "Repeat the word five times",
          "Avoid speaking further",
        ],
        correctIndex: 1,
        explanation:
          "Efficient self-correction is a sign of control; extended apology disrupts fluency far more than the original slip.",
      },
      {
        prompt: "Which phrase best introduces a contrasting idea in speech?",
        options: ["Also, moreover,", "That said, on the other hand,", "For example,", "Finally,"],
        correctIndex: 1,
        explanation:
          "'That said' and 'on the other hand' are natural spoken contrast markers.",
      },
      {
        prompt: "In a paired discussion task, an effective turn includes:",
        options: [
          "Talking until interrupted",
          "Responding to the partner's point before adding your own",
          "Agreeing with everything",
          "Repeating the prompt",
        ],
        correctIndex: 1,
        explanation:
          "Interactive communication is assessed: acknowledging and building on the other speaker earns credit.",
      },
      {
        prompt: "Recording yourself in practice is valuable mainly because it:",
        options: [
          "Improves your accent instantly",
          "Reveals recurring errors, pauses and pacing you cannot notice while speaking",
          "Replaces the need for feedback",
          "Increases your vocabulary",
        ],
        correctIndex: 1,
        explanation:
          "Self-recording turns invisible habits into observable data you can then target deliberately.",
      },
      {
        prompt: "Which answer shows the best use of speculative language?",
        options: [
          "It is a park, definitely.",
          "It looks like a park, and judging by the coats, it's probably early spring.",
          "I don't know what it is.",
          "Maybe park maybe not park.",
        ],
        correctIndex: 1,
        explanation:
          "Hedged speculation with evidence demonstrates grammatical range and reasoning in one move.",
      },
      {
        prompt: "The most efficient daily speaking practice for exam candidates is:",
        options: [
          "Ten minutes of timed answers to real prompts, recorded and reviewed",
          "Reading a textbook aloud for an hour",
          "Memorising ten model answers",
          "Watching English television passively",
        ],
        correctIndex: 0,
        explanation:
          "Short, timed, reviewed production under exam conditions transfers to the test far better than passive input or memorisation.",
      },
    ],
  },

  "part-10-writing-masterclass": {
    slug: "part-10-extra-practice",
    title: "Extra practice — 15 writing exercises",
    description: "Fifteen additional exercises on essay structure, paragraphing, cohesion and academic style.",
    questions: [
      {
        prompt: "A thesis statement should:",
        options: [
          "Announce the topic only",
          "State your position and signal the essay's direction",
          "Ask a question",
          "Summarise the conclusion word for word",
        ],
        correctIndex: 1,
        explanation:
          "The thesis tells the reader what you argue and roughly how you will argue it.",
      },
      {
        prompt: "Which is the best topic sentence?",
        options: [
          "There are many opinions about remote work.",
          "Remote work reduces commuting costs, which matters most to lower-paid employees.",
          "In this paragraph I will discuss remote work.",
          "Remote work.",
        ],
        correctIndex: 1,
        explanation:
          "A topic sentence makes a specific, arguable claim that the paragraph then supports.",
      },
      {
        prompt: "The PEEL paragraph structure is:",
        options: [
          "Point, Evidence, Explanation, Link",
          "Plan, Edit, Extend, Length",
          "Position, Example, Effect, List",
          "Preview, Explain, Elaborate, Leave",
        ],
        correctIndex: 0,
        explanation:
          "PEEL keeps paragraphs coherent: claim, support, analysis, then a link back to the thesis or on to the next idea.",
      },
      {
        prompt: "Which sentence is most academic in style?",
        options: [
          "Loads of people reckon taxes are too high.",
          "Many taxpayers consider the current rates excessive.",
          "Everyone hates taxes!!",
          "Taxes are, like, really high.",
        ],
        correctIndex: 1,
        explanation:
          "Academic style avoids slang, exaggeration and exclamation while remaining precise.",
      },
      {
        prompt: "Overusing linking words such as 'moreover' and 'furthermore' typically:",
        options: [
          "Raises coherence marks",
          "Makes writing mechanical and can lower coherence marks",
          "Has no effect",
          "Is required by all rubrics",
        ],
        correctIndex: 1,
        explanation:
          "Rubrics reward natural cohesion; formulaic connective stacking is explicitly criticised in examiner reports.",
      },
      {
        prompt: "A conclusion in an exam essay should:",
        options: [
          "Introduce a new argument",
          "Restate the position and its main support concisely",
          "Apologise for length",
          "Quote a famous person",
        ],
        correctIndex: 1,
        explanation:
          "Conclusions consolidate; new material there is unsupported and weakens task response.",
      },
      {
        prompt: "Which shows correct hedging?",
        options: [
          "This proves that social media causes anxiety.",
          "This suggests that social media may contribute to anxiety.",
          "Social media definitely destroys mental health.",
          "Everyone knows social media is harmful.",
        ],
        correctIndex: 1,
        explanation:
          "Hedged claims match the strength of the evidence, which is a marker of academic maturity.",
      },
      {
        prompt: "In a 40-minute essay, the recommended planning time is about:",
        options: ["No planning", "3–5 minutes", "15 minutes", "20 minutes"],
        correctIndex: 1,
        explanation:
          "A brief plan of position and paragraph claims prevents mid-essay drift while leaving time to write and check.",
      },
      {
        prompt: "Which correction fixes 'Despite of the rain, the event continued'?",
        options: [
          "Despite the rain, the event continued.",
          "Despite of rain, the event continued.",
          "In despite of the rain, the event continued.",
          "Although of the rain, the event continued.",
        ],
        correctIndex: 0,
        explanation:
          "'Despite' takes a noun phrase directly; 'in spite of' is the form that uses 'of'.",
      },
      {
        prompt: "A 'both views' essay requires you to:",
        options: [
          "Discuss both sides and give your own opinion if asked",
          "Support one side only",
          "List advantages only",
          "Avoid an opinion entirely in all cases",
        ],
        correctIndex: 0,
        explanation:
          "Read the instruction: if it says 'and give your own opinion', omitting it caps the task-response band.",
      },
      {
        prompt: "Which is the most effective way to add evidence in a timed essay?",
        options: [
          "Invent detailed statistics",
          "Use plausible, concrete examples from general knowledge or experience",
          "Quote long passages",
          "Avoid examples to save time",
        ],
        correctIndex: 1,
        explanation:
          "Examiners do not fact-check, but they do reward specific, relevant illustration; fabricated precise data reads as implausible.",
      },
      {
        prompt: "Paragraph unity means:",
        options: [
          "Each paragraph is the same length",
          "Each paragraph develops one main idea",
          "Every paragraph starts with a linker",
          "Paragraphs are joined without breaks",
        ],
        correctIndex: 1,
        explanation:
          "Unity is about single-idea paragraphs; length uniformity is irrelevant to the rubric.",
      },
      {
        prompt: "Which revision improves 'The government should do something about the problem of pollution which is a big problem'?",
        options: [
          "The government should address pollution.",
          "The government should do something about pollution problems that are problematic.",
          "Pollution is a problem, the government should do something.",
          "The government should do a thing about pollution.",
        ],
        correctIndex: 0,
        explanation:
          "The revision removes repetition and vagueness while keeping the claim, which raises lexical and coherence scores.",
      },
      {
        prompt: "Writing under the minimum word count usually results in:",
        options: [
          "A small deduction only",
          "A capped task-response score regardless of quality",
          "No effect if the ideas are good",
          "Automatic failure of the whole test",
        ],
        correctIndex: 1,
        explanation:
          "Underlength responses cannot fully address the task, so the descriptor for task response caps the band.",
      },
      {
        prompt: "The most useful final step before submitting a timed essay is to:",
        options: [
          "Add a new paragraph",
          "Proofread for agreement, articles, tense and spelling",
          "Rewrite the introduction",
          "Count every word",
        ],
        correctIndex: 1,
        explanation:
          "Two minutes of targeted proofreading recovers accuracy marks that no additional content could earn.",
      },
    ],
  },

  "part-11-mock-examinations": {
    slug: "part-11-extra-practice",
    title: "Extra practice — 15 mixed mock exercises",
    description: "Fifteen additional mixed-format exercises drawn from DET, IELTS, TOEFL, CELPIP and GRE mock papers.",
    questions: [
      {
        prompt: "Mock test conditions are only useful if you:",
        options: [
          "Pause whenever you feel tired",
          "Keep exam timing, no notes and no dictionary throughout",
          "Check answers as you go",
          "Do it in sections across a week",
        ],
        correctIndex: 1,
        explanation:
          "The point of a mock is to rehearse pressure and stamina; relaxing conditions produces an inflated, unusable score.",
      },
      {
        prompt: "IELTS Listening: you hear 'the seminar has moved from Room B12 to B20'. The answer for the new room is:",
        options: ["B12", "B20", "B2", "Not given"],
        correctIndex: 1,
        explanation:
          "The correction after 'moved from…to' gives the final answer; the first number is the distractor.",
      },
      {
        prompt: "TOEFL Reading: 'The author mentions volcanic ash primarily in order to…' is which question type?",
        options: ["Rhetorical purpose", "Vocabulary", "Inference", "Summary"],
        correctIndex: 0,
        explanation:
          "'In order to' targets why a detail is included — a rhetorical purpose item.",
      },
      {
        prompt: "GRE Quant: If 5x − 4 = 21, then x =",
        options: ["3", "4", "5", "6"],
        correctIndex: 2,
        explanation:
          "5x = 25, so x = 5.",
      },
      {
        prompt: "DET: In 'Read and Select', selecting invented words as real reduces your score because the task measures:",
        options: ["Typing accuracy", "Lexical recognition and precision", "Listening", "Reading speed only"],
        correctIndex: 1,
        explanation:
          "Both false positives and missed real words count against you, so guessing every item is costly.",
      },
      {
        prompt: "CELPIP Writing: which closing suits a formal email?",
        options: ["Cheers mate,", "Sincerely,", "Later,", "Bye!"],
        correctIndex: 1,
        explanation:
          "'Sincerely' matches a formal register; informal closings clash with a complaint or request to an official.",
      },
      {
        prompt: "In a self-scored mock, the most valuable step after marking is:",
        options: [
          "Recording the score only",
          "Categorising every error by cause and choosing two fixes for the next week",
          "Repeating the same paper immediately",
          "Moving to a harder paper",
        ],
        correctIndex: 1,
        explanation:
          "Error analysis converts a score into a plan; without it the mock is just a measurement.",
      },
      {
        prompt: "IELTS Reading True/False/Not Given: passage says 'Most respondents preferred flexible hours.' Statement: 'All respondents preferred flexible hours.' The answer is:",
        options: ["True", "False", "Not Given", "Partly true"],
        correctIndex: 1,
        explanation:
          "'All' contradicts 'most', so the statement is False rather than Not Given.",
      },
      {
        prompt: "TOEFL Listening: a professor says 'Well, that's the traditional view, anyway.' This signals:",
        options: [
          "Agreement",
          "That a challenge to the view is coming",
          "The end of the lecture",
          "A definition",
        ],
        correctIndex: 1,
        explanation:
          "Hedged distancing ('the traditional view, anyway') reliably introduces a counter-position that is usually tested.",
      },
      {
        prompt: "GRE Verbal: 'The critic's review was surprisingly _____, given her reputation for severity.' Best fit:",
        options: ["caustic", "magnanimous", "scathing", "acerbic"],
        correctIndex: 1,
        explanation:
          "'Surprisingly' plus a reputation for severity requires a generous word; the other three are synonyms for harsh.",
      },
      {
        prompt: "Timing check: you are halfway through IELTS Reading with 20 of 60 minutes used and 12 answers done. You should:",
        options: [
          "Continue at the same pace",
          "Speed up slightly — 40 questions in 40 minutes is behind the required rate",
          "Stop and re-read passage 1",
          "Skip passage 3 entirely",
        ],
        correctIndex: 1,
        explanation:
          "You need 40 more answers in 40 minutes while passages 2 and 3 are harder, so a modest acceleration now prevents a rush later.",
      },
      {
        prompt: "A realistic score improvement from four well-analysed mocks over a month is typically:",
        options: [
          "Three IELTS bands",
          "Around half a band, or its equivalent on other scales",
          "No change ever",
          "Guaranteed full marks",
        ],
        correctIndex: 1,
        explanation:
          "Score gains are incremental; expecting large jumps leads candidates to book tests too early.",
      },
      {
        prompt: "CELPIP Speaking mock: your answer finishes 20 seconds early. Next time you should:",
        options: [
          "Speak more slowly to fill the time",
          "Add a supporting example or a consequence",
          "Repeat your first sentence",
          "Stay silent until the timer ends",
        ],
        correctIndex: 1,
        explanation:
          "Unused time is unused credit; developing an example demonstrates range and fills the response naturally.",
      },
      {
        prompt: "Which mock schedule is most effective in the final month?",
        options: [
          "A full mock daily",
          "One full mock per week with targeted skill work between them",
          "One mock in total",
          "Mocks only in the last three days",
        ],
        correctIndex: 1,
        explanation:
          "Weekly mocks measure progress while leaving time for the remedial work that actually raises the score.",
      },
      {
        prompt: "If your mock score is above target but your timing was over the limit, you should conclude:",
        options: [
          "You are ready",
          "The score is not valid — retest under strict timing",
          "Timing does not matter",
          "You should aim higher",
        ],
        correctIndex: 1,
        explanation:
          "An untimed score cannot predict a timed test; validity requires the same constraints as the real exam.",
      },
    ],
  },

  "part-12-final-preparation": {
    slug: "part-12-extra-practice",
    title: "Extra practice — 15 final preparation exercises",
    description: "Fifteen additional exercises on revision planning, exam-day logistics and time management.",
    questions: [
      {
        prompt: "In a 30-day plan, the final three days should focus on:",
        options: [
          "New material",
          "Light review, timing rehearsal and rest",
          "The longest study sessions of the plan",
          "A complete change of strategy",
        ],
        correctIndex: 1,
        explanation:
          "Consolidation and recovery protect performance; cramming new material late increases anxiety and forgetting.",
      },
      {
        prompt: "Which item is normally NOT permitted at an IELTS or TOEFL test centre desk?",
        options: ["Your passport", "A smartphone", "A bottle of water where allowed", "The pencil provided"],
        correctIndex: 1,
        explanation:
          "Phones and smart devices must be stored away; being caught with one can void your result.",
      },
      {
        prompt: "For an at-home DET, the essential pre-test check is:",
        options: [
          "Your camera, microphone, internet connection and a clear, quiet room",
          "A printed dictionary nearby",
          "A second monitor",
          "A friend to help",
        ],
        correctIndex: 0,
        explanation:
          "Equipment and environment failures are the most common cause of invalidated at-home tests.",
      },
      {
        prompt: "The best breakfast strategy on test morning is to:",
        options: [
          "Skip food to stay alert",
          "Eat what you normally eat, at your normal time",
          "Try a new energy supplement",
          "Drink several strong coffees",
        ],
        correctIndex: 1,
        explanation:
          "Test day is not the time to introduce variables; familiar routines reduce physiological surprises.",
      },
      {
        prompt: "A 14-day intensive plan should allocate the largest share of time to:",
        options: [
          "Your weakest scored skill and exam-format rehearsal",
          "Your strongest skill",
          "Vocabulary lists only",
          "Reading about the test",
        ],
        correctIndex: 0,
        explanation:
          "With limited time, the weakest skill offers the biggest marginal gain when combined with format familiarity.",
      },
      {
        prompt: "You arrive at the centre and realise you brought an expired passport. You should:",
        options: [
          "Try to sit the test anyway",
          "Inform staff immediately — identification rules are strict and a reschedule may be possible",
          "Borrow a friend's ID",
          "Leave without telling anyone",
        ],
        correctIndex: 1,
        explanation:
          "Valid, unexpired photo ID matching the booking is mandatory; staff can advise on rescheduling policy.",
      },
      {
        prompt: "Which time-management rule applies to almost every section of these tests?",
        options: [
          "Never guess",
          "Answer everything; there is no penalty for a wrong answer",
          "Always finish early",
          "Spend equal time on every question regardless of difficulty",
        ],
        correctIndex: 1,
        explanation:
          "None of these exams deducts marks for incorrect answers, so blank responses are pure loss.",
      },
      {
        prompt: "Test anxiety is best reduced in the last week by:",
        options: [
          "Avoiding all practice",
          "Rehearsing under realistic conditions so the format feels routine",
          "Reading forum horror stories",
          "Increasing caffeine",
        ],
        correctIndex: 1,
        explanation:
          "Familiarity is the strongest evidence-based lever on test anxiety; unfamiliarity is what drives most of it.",
      },
      {
        prompt: "A 7-day final revision plan should include a full mock:",
        options: [
          "On the last day",
          "Around day 2 or 3, leaving time to act on the results",
          "Every day",
          "Never",
        ],
        correctIndex: 1,
        explanation:
          "An early-week mock still allows remediation; a mock the day before only creates fatigue.",
      },
      {
        prompt: "Which is the correct approach if you finish a section early?",
        options: [
          "Leave the room",
          "Review flagged items, checking instructions and word limits",
          "Change many answers on instinct",
          "Start the next section",
        ],
        correctIndex: 1,
        explanation:
          "Systematic checking recovers marks; wholesale instinctive changes usually lower the score.",
      },
      {
        prompt: "How long before the reporting deadline should you sit the test?",
        options: [
          "The day before",
          "Early enough to allow score processing and a possible retake",
          "After the deadline, then request an extension",
          "It does not matter",
        ],
        correctIndex: 1,
        explanation:
          "Processing takes days to weeks and retakes need booking; planning backwards from the deadline avoids losing the application cycle.",
      },
      {
        prompt: "An exam-day checklist should include:",
        options: [
          "ID, confirmation email, directions and arrival time",
          "Study notes to read during the test",
          "A dictionary",
          "Your phone for the timer",
        ],
        correctIndex: 0,
        explanation:
          "Only identification and booking details are needed; study aids and devices are prohibited in the test room.",
      },
      {
        prompt: "During the test, if one section goes badly, the best response is to:",
        options: [
          "Dwell on it to work out what went wrong",
          "Reset and give full attention to the next section",
          "Leave early",
          "Rush the remaining sections",
        ],
        correctIndex: 1,
        explanation:
          "Sections are scored independently; carrying frustration forward damages the sections you can still influence.",
      },
      {
        prompt: "Which is the best evidence that you are ready to book the test?",
        options: [
          "You feel confident",
          "Two recent, strictly timed mocks at or above your target score",
          "You have finished a textbook",
          "A friend says you are ready",
        ],
        correctIndex: 1,
        explanation:
          "Repeated timed performance at target is the only reliable predictor; single results can be luck.",
      },
      {
        prompt: "After receiving a score slightly below target, the most rational next step is to:",
        options: [
          "Retake immediately with no change in preparation",
          "Analyse the sub-scores, target the weakest one, then rebook",
          "Give up on the application",
          "Request a re-mark for every section automatically",
        ],
        correctIndex: 1,
        explanation:
          "Sub-scores show exactly where the marks were lost; retaking without changing preparation usually reproduces the same result.",
      },
    ],
  },
};
