import type { PartContent } from "./types";

export const part06: PartContent = {
  slug: "part-6-gre",
  part: 6,
  exam: "GRE",
  title: "PART 6 — GRE",
  description:
    "The GRE General Test: Verbal Reasoning (Text Completion, Sentence Equivalence, Reading Comprehension), Quantitative Reasoning (problem solving, quantitative comparison, data interpretation) and Analytical Writing, with worked solutions and a full practice set.",
  outcomes: [
    "State the current GRE structure, timing and scoring",
    "Solve Text Completion and Sentence Equivalence by prediction rather than by translation",
    "Apply quantitative comparison and data interpretation techniques",
    "Write an Analyze an Issue essay with a defensible position and real examples",
  ],
  lessons: [
    {
      slug: "gre-overview",
      title: "Understanding the GRE",
      summary: "Structure, adaptivity, scoring and what a competitive score looks like.",
      objectives: [
        "State the section order, item counts and timings",
        "Explain section-level adaptivity and its consequences",
        "Set a target score per measure based on your programmes",
      ],
      videos: [
        { title: "ETS GRE — official channel", url: "https://www.youtube.com/@ETSGRE" },
        { title: "ETS — prepare for the GRE (official)", url: "https://www.ets.org/gre/test-takers/general-test/prepare.html" },
      ],
      content: `## Structure

| Measure | Questions | Time |
| --- | --- | --- |
| Analytical Writing — Analyze an Issue | 1 task | 30 minutes |
| Verbal Reasoning — section 1 | 12 | 18 minutes |
| Verbal Reasoning — section 2 | 15 | 23 minutes |
| Quantitative Reasoning — section 1 | 12 | 21 minutes |
| Quantitative Reasoning — section 2 | 15 | 26 minutes |

Total time is about 1 hour 58 minutes. Analytical Writing is always first; the Verbal and Quantitative sections can appear in any order afterwards.

## Adaptivity

The Verbal and Quantitative measures are **section-level adaptive**: your performance on the first section of a measure determines the difficulty of the second section of that measure, and therefore the score range you can reach. Within a section you may skip, return and change answers freely — use that flexibility.

## Scoring

Verbal 130–170, Quantitative 130–170 (one-point increments), Analytical Writing 0–6 (half points). Scores are reportable for five years.

## Consequences for strategy

1. **The first section of each measure matters disproportionately.** Start carefully and do not rush the opening questions.
2. **Within a section, do the easy questions first.** All questions are worth the same; hunting them out raises your raw score.
3. **Never leave a blank.** There is no penalty for a wrong answer.

## Question → How to approach it → Strategy → Model answer → Explanation

**Question.** "I finished Verbal section 1 with four guesses and section 2 felt easy. Is that good?"

**How to approach it.** Interpret difficulty as feedback about section 1 performance.

**Strategy.** An easier second section usually indicates weaker performance in the first, so plan the retake around opening-section accuracy: slow the first four questions, and bank the easy points before attacking hard ones.

**Model answer.** "An easy second Verbal section suggests my first section score was low, which caps my range. Next time I will spend the first five minutes securing accurate answers on the questions I can do quickly, then return to the hard ones."

**Explanation.** With section-level adaptivity, a rushed opening section costs twice: the points missed, and the lower ceiling of the second section.

## Practice exercises

1. Write the five sections in order with their times.
2. Find the average GRE scores for three programmes you are applying to.
3. Take one timed Verbal section and record how many questions you answered in the first 8 minutes.`,
    },
    {
      slug: "gre-text-completion-sentence-equivalence",
      title: "Text Completion and Sentence Equivalence",
      summary: "Predict the meaning before you look at the options — with worked examples.",
      objectives: [
        "Find the clue and the signal word in every sentence",
        "Predict a blank in your own words before reading options",
        "Choose two options that produce the same meaning in Sentence Equivalence",
      ],
      videos: [{ title: "ETS — prepare for the GRE (official)", url: "https://www.ets.org/gre/test-takers/general-test/prepare.html" }],
      content: `## The method

1. **Read the whole sentence** without looking at the options.
2. **Find the clue**: the words that describe the blank.
3. **Find the signal**: although, however, because, moreover, despite, since — these tell you whether the blank agrees with or opposes the clue.
4. **Predict** a simple word of your own.
5. **Match** the closest option; eliminate rather than admire.

## Worked example — Text Completion (one blank)

*Although the committee's report was widely praised for its thoroughness, several economists found its conclusions surprisingly ______.*

**Clue:** praised for thoroughness. **Signal:** Although → contrast. **Prediction:** shallow / unsupported.

Options: (a) rigorous (b) superficial (c) exhaustive (d) prescient (e) meticulous

**Answer:** (b) superficial. Every other option agrees with thoroughness, which the contrast forbids.

## Worked example — Text Completion (three blanks)

*Far from being (i)______, the author's prose is so (ii)______ that readers often finish a chapter unable to say what claim has been advanced; her admirers call this (iii)______, but the charge of evasiveness is difficult to dismiss.*

Blank (i): options — turgid / limpid / hostile. Blank (ii): allusive / blunt / repetitive. Blank (iii): subtlety / dogmatism / brevity.

**Reasoning.** "Far from being (i)" is negated by the result in (ii): readers cannot identify the claim, so the prose is *allusive*, and (i) must be its opposite: *limpid* (clear). Admirers would frame allusiveness positively: *subtlety*.

**Answer:** limpid / allusive / subtlety.

## Sentence Equivalence

Six options, choose **two** that produce sentences alike in meaning. The two answers are usually near-synonyms — but the test rewards meaning, not synonym-hunting: a pair of synonyms that does not fit the sentence is a trap.

*Despite decades of research, the mechanism remains ______, resisting every model proposed so far.*

Options: (a) elusive (b) enigmatic (c) trivial (d) documented (e) obsolete (f) marginal

**Answer:** (a) and (b) — both mean hard to grasp and both fit "resisting every model".

## Practice exercises

1. *The senator's habitually ______ remarks made even her allies uneasy, since no one could predict which position she would defend.* (a) consistent (b) mercurial (c) tedious (d) conciliatory (e) laconic
2. *The results were far from ______; three independent laboratories failed to reproduce them.* (a) conclusive (b) preliminary (c) definitive (d) tentative (e) hostile (f) ambiguous — choose two.
3. *Although initially ______ by critics, the novel is now regarded as the defining work of its decade.* (a) lauded (b) disparaged (c) ignored (d) revered (e) subsidised

## Answer key

1. (b) mercurial — the clue is unpredictability.
2. (a) and (c) — conclusive and definitive are alike in meaning and fit the failure to reproduce.
3. (b) disparaged — "Although ... now regarded as defining" requires an initially negative reception. (c) ignored is tempting, but the contrast is with critical judgement, and "disparaged" is the direct opposite of the later esteem.`,
    },
    {
      slug: "gre-reading-comprehension",
      title: "Reading Comprehension and argument questions",
      summary: "Structure-first reading for dense academic passages.",
      objectives: [
        "Map a passage by function rather than by content",
        "Answer main idea, inference, and strengthen/weaken questions",
      ],
      videos: [{ title: "ETS GRE — official channel", url: "https://www.youtube.com/@ETSGRE" }],
      content: `## Read for structure

For each paragraph, note its *job*: presents a theory, raises an objection, gives evidence, qualifies a claim. Content details can be looked up; structure cannot.

## Question types

- **Main idea:** the answer covers the whole passage, not one paragraph.
- **Detail:** find the line; do not rely on memory.
- **Inference:** must follow necessarily; if it needs one extra assumption, it is wrong.
- **Function ("the author mentions X in order to"):** answer with the *job* of the sentence.
- **Strengthen / weaken:** identify the argument's assumption; the credited answer attacks or supports that assumption.

## Worked example

*Passage.* "Advocates of the four-day week point to a large trial in which productivity per employee rose after hours were cut. Yet the trial recruited firms that volunteered, and volunteering firms were disproportionately those already confident of maintaining output."

**Question.** Which best describes the second sentence?

**Options.** (a) It provides additional support for the advocates. (b) It identifies a selection effect that weakens the evidence. (c) It proposes an alternative policy. (d) It defines a term.

**Answer:** (b).

**Explanation.** The word "Yet" plus the description of who volunteered signals a methodological objection — a selection effect. Function questions are answered by the sentence's role, not by its subject matter.

## Practice exercises

Passage: "Historians once attributed the city's decline to the collapse of its textile trade. Recent excavation, however, shows that population fell for two generations before the trade contracted, suggesting that migration driven by repeated flooding was the primary cause."

1. What is the main point?
2. Which finding, if true, would most weaken the new explanation?
3. The phrase "for two generations before" is used to establish what?

## Answer key

1. That flooding-driven migration, not textile decline, best explains the city's fall.
2. Evidence that the population figures came from a district unaffected by flooding, or that flood records were misdated — anything that breaks the timeline the argument depends on.
3. A chronological order that reverses the assumed causation.`,
    },
    {
      slug: "gre-quant-problem-solving",
      title: "Quantitative Reasoning: problem solving and quantitative comparison",
      summary: "Arithmetic, algebra, geometry and data analysis under tight timing.",
      objectives: [
        "Apply the four quantitative comparison answer choices correctly",
        "Use number-picking and estimation instead of full algebra when it is faster",
        "Avoid the standard traps: zero, one, negatives and fractions",
      ],
      videos: [{ title: "ETS — official GRE POWERPREP practice", url: "https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html" }],
      content: `## Quantitative comparison

You compare Quantity A and Quantity B and choose:
(A) A is greater; (B) B is greater; (C) they are equal; (D) the relationship cannot be determined.

**Method.** Simplify both quantities using the same operation, then test boundary values: 0, 1, −1, a fraction between 0 and 1, and a large number. If two different results appear, the answer is (D).

**Worked example.** x ≠ 0. Quantity A: x². Quantity B: x³.

Test x = 2 → A = 4, B = 8, so B is greater. Test x = 0.5 → A = 0.25, B = 0.125, so A is greater. **Answer (D).**

**Trap:** assuming variables are positive integers. They rarely are unless stated.

## Problem solving essentials

- **Percentages:** a rise from 40 to 50 is a 25% increase (10/40), not 10%.
- **Averages:** total = average × count. Most average problems are solved by working with totals.
- **Rates:** distance = rate × time; for two-part journeys, add the times, never average the speeds.
- **Ratios:** convert to a common multiplier: 3:4 becomes 3k and 4k.
- **Exponents:** same base, add exponents when multiplying; power of a power multiplies.
- **Geometry:** the triangle inequality, similar triangles, area formulas, and the circle relationships.

**Worked example.** A train covers 120 km at 60 km/h and returns at 40 km/h. What is the average speed for the whole journey?

Time out = 2 h; time back = 3 h; total distance 240 km; total time 5 h; average = 48 km/h — not 50. Averaging speeds is the classic error.

## Data interpretation

Graph and table sets, usually three questions.

**Method.** Read the axis labels and units first (thousands? percentages?). Answer the easy retrieval question first, then the percentage-change question, then the multi-step one. Estimate before calculating: most options are far apart.

**Worked example.** Sales were 250 units in 2019 and 310 in 2021. Percentage increase?

(310 − 250)/250 = 60/250 = 24%.

## Practice exercises

1. QC: a > 0. Quantity A: a + 1/a. Quantity B: 2.
2. If 3 workers build a wall in 12 days, how long do 4 workers take, at the same rate?
3. A shirt is discounted 20% and then a further 25% on the reduced price. What single discount is that?
4. QC: Quantity A: the average of 4, 8 and 15. Quantity B: the median of 4, 8 and 15.

## Answer key

1. (A) for a ≠ 1 and (C) at a = 1 — so overall the relationship is A ≥ B, and since a = 1 gives equality while other values give A greater, the answer is (D) only if a can vary; as stated (a > 0, unspecified), the answer is (D). If the question fixed a ≠ 1, the answer would be (A).
2. 9 days (3 × 12 = 36 worker-days; 36 ÷ 4 = 9).
3. 40% total (0.8 × 0.75 = 0.6, so 40% off).
4. Average = 9, median = 8, so (A).`,
    },
    {
      slug: "gre-analytical-writing",
      title: "Analytical Writing: Analyze an Issue",
      summary: "A 30-minute essay plan and a full model response.",
      objectives: [
        "Take a defensible position with a stated criterion",
        "Use real examples rather than invented statistics",
        "Address the strongest opposing view",
      ],
      videos: [{ title: "ETS — prepare for the GRE (official)", url: "https://www.ets.org/gre/test-takers/general-test/prepare.html" }],
      content: `## Plan (5 minutes)

1. Restate the claim in your own words.
2. Decide your position and the *criterion* that justifies it ("this depends on whether X").
3. Choose two supporting reasons with concrete examples.
4. Choose the strongest objection and your reply.

## Write (22 minutes), review (3 minutes)

Four to five paragraphs, roughly 500–600 words. Graders reward reasoning and development, not length or vocabulary.

## Prompt

*"Governments should focus on solving immediate social problems rather than funding basic scientific research whose benefits are uncertain."*

## Model essay

"The claim assumes that immediate social problems and basic research compete for the same resources and that the value of research can be judged by its foreseeable benefits. Both assumptions are questionable, and the second is demonstrably false in important cases. Governments should fund basic research precisely because its returns cannot be predicted, though the claim is right that funding must be justified publicly rather than treated as an entitlement.

The strongest argument against the claim is historical. The technologies that now address immediate social problems were produced by research whose applications were unclear at the time. Work on nuclear magnetic resonance in the 1940s was pure physics; it produced magnetic resonance imaging decades later. Research on bacterial immune systems, undertaken to understand yoghurt cultures, produced CRISPR gene editing. Had these programmes been assessed by the criterion the claim proposes — visible benefit within a political cycle — none would have been funded, and the immediate problems we can now address would still be unsolved.

A second consideration is that 'immediate social problems' are frequently constrained by knowledge rather than by money. A government facing an antibiotic-resistant infection cannot solve it by reallocating research funds to hospitals; the missing input is a class of drugs that no one has discovered. Spending on delivery without spending on discovery eventually exhausts what delivery can achieve.

The claim nevertheless identifies a real problem. Public research budgets are not self-justifying, and the argument that any inquiry might someday prove useful can excuse waste. The reasonable response is not to choose between the two categories but to require that basic research be governed by scientific merit and periodic review, while accepting that a portion of it will produce nothing. A portfolio in which every project succeeds is a portfolio that was not ambitious enough.

I would therefore reject the claim as stated while accepting its underlying anxiety. Governments should fund both, and should evaluate basic research by the quality of its questions rather than by the certainty of its answers — a criterion that protects the public purse without demanding foresight that nobody possesses."

**Commentary.** The essay names the assumptions, states a criterion, uses two verifiable historical examples, concedes the strongest objection, and ends with a refined position rather than a restatement. That structure, not vocabulary, is what a 5.5–6.0 essay demonstrates.

## Practice exercises

1. Write a five-minute plan for: "Universities should require every student to take courses outside their field."
2. Identify the two assumptions in that claim.
3. Write the full essay in 30 minutes and then mark it for: position, criterion, examples, counter-argument.`,
    },
    {
      slug: "gre-high-frequency-vocabulary",
      title: "High-frequency GRE vocabulary",
      summary: "Words that appear repeatedly, grouped so they stick.",
      objectives: ["Learn 60 high-value words in meaning groups", "Use them in sentences that reveal their connotation"],
      videos: [{ title: "ETS GRE — official channel", url: "https://www.youtube.com/@ETSGRE" }],
      content: `## Praise and blame

**Praise:** laud, extol, venerate, esteem, acclaim, tout.
**Blame:** disparage, denigrate, censure, castigate, excoriate, deprecate, impugn.

## Certainty and doubt

**Certain:** categorical, unequivocal, dogmatic, adamant, resolute.
**Doubtful:** equivocal, tentative, ambivalent, sceptical, dubious, provisional.

## Clarity and obscurity

**Clear:** limpid, lucid, perspicuous, cogent, salient.
**Obscure:** abstruse, opaque, recondite, arcane, allusive, oblique.

## Abundance and scarcity

**Abundant:** copious, prolific, profuse, plethora, surfeit.
**Scarce:** paucity, dearth, exiguous, sparse, meagre.

## Temperament

**Calm:** phlegmatic, equanimous, imperturbable, stoic.
**Volatile:** mercurial, capricious, irascible, querulous, truculent.

## Speech

**Talkative:** garrulous, loquacious, voluble, prolix.
**Brief:** laconic, terse, succinct, taciturn (reserved rather than brief).

## Using them properly

Write each word in a sentence that shows its connotation, not just its definition:

- *Her praise was so unequivocal that even her rivals stopped hedging.*
- *The paper's central claim is cogent; its supporting data are meagre.*
- *He remained phlegmatic while the rest of the department panicked.*

## Practice exercises

1. Group these by meaning: obdurate, malleable, intransigent, pliant, recalcitrant, tractable.
2. Choose the correct word: The report's conclusions were so ______ that both sides claimed support. (unequivocal / equivocal)
3. Write five sentences using laconic, plethora, dearth, capricious and abstruse.

## Answer key

1. Stubborn: obdurate, intransigent, recalcitrant. Yielding: malleable, pliant, tractable.
2. equivocal — ambiguity is what allows both sides to claim support.`,
    },
  ],
  quizzes: [
    {
      slug: "gre-verbal-quant-check",
      title: "GRE verbal and quantitative check",
      description: "Twelve mixed questions on format, verbal reasoning and quantitative technique.",
      questions: [
        { prompt: "What is the GRE Verbal score range?", options: ["0–6", "130–170", "0–120", "1–12"], correctIndex: 1, explanation: "Verbal and Quantitative both use 130–170 in one-point increments." },
        { prompt: "How many questions are in the second Quantitative section?", options: ["12", "15", "20", "27"], correctIndex: 1, explanation: "Quant section 1 has 12 questions in 21 minutes; section 2 has 15 in 26 minutes." },
        { prompt: "'Although the committee's report was praised for its thoroughness, economists found its conclusions surprisingly ______.'", options: ["rigorous", "superficial", "exhaustive", "meticulous"], correctIndex: 1, explanation: "Although signals contrast with thoroughness." },
        { prompt: "In Sentence Equivalence, how many options do you select?", options: ["One", "Two", "Three", "As many as fit"], correctIndex: 1, explanation: "Two options that produce sentences alike in meaning." },
        { prompt: "x ≠ 0. Quantity A: x²; Quantity B: x³. The answer is:", options: ["A is greater", "B is greater", "They are equal", "Cannot be determined"], correctIndex: 3, explanation: "x = 2 gives B greater; x = 0.5 gives A greater." },
        { prompt: "A train goes 120 km at 60 km/h and returns at 40 km/h. Average speed?", options: ["50 km/h", "48 km/h", "45 km/h", "52 km/h"], correctIndex: 1, explanation: "240 km ÷ 5 hours = 48 km/h; never average the speeds." },
        { prompt: "Sales rose from 250 to 310. Percentage increase?", options: ["19%", "24%", "60%", "6%"], correctIndex: 1, explanation: "60/250 = 0.24." },
        { prompt: "A 20% discount followed by a further 25% equals a single discount of:", options: ["45%", "40%", "35%", "5%"], correctIndex: 1, explanation: "0.8 × 0.75 = 0.6, so 40% off." },
        { prompt: "Which measure always appears first on the GRE?", options: ["Verbal", "Quantitative", "Analytical Writing", "It varies"], correctIndex: 2, explanation: "The Analyze an Issue task opens the test." },
        { prompt: "Best first move on a Text Completion item?", options: ["Read the options", "Translate the sentence", "Predict a word for the blank from the clue and signal", "Choose the hardest word"], correctIndex: 2, explanation: "Prediction prevents option-driven rationalisation." },
        { prompt: "'The results were far from ______; three laboratories failed to reproduce them.' Choose the pair.", options: ["conclusive / definitive", "preliminary / tentative", "hostile / ambiguous", "novel / recent"], correctIndex: 0, explanation: "Both mean settled or final, and both fit the failure to replicate." },
        { prompt: "In an Analyze an Issue essay, what most raises the score?", options: ["Rare vocabulary", "Length above 800 words", "A defensible position with a criterion, examples and a counter-argument", "Quoting philosophers"], correctIndex: 2, explanation: "Graders reward the quality of the reasoning and its development." },
      ],
    },
    {
      slug: "gre-full-practice-test",
      title: "GRE full practice test (Verbal and Quant)",
      description: "A 15-question timed set mixing verbal reasoning and quantitative problem solving.",
      timeLimit: 30,
      questions: [
        { prompt: "'The senator's habitually ______ remarks unsettled even her allies, who could never predict her position.'", options: ["consistent", "mercurial", "tedious", "conciliatory"], correctIndex: 1, explanation: "Mercurial means changeable and unpredictable." },
        { prompt: "'Although initially ______ by critics, the novel is now considered the defining work of its decade.'", options: ["lauded", "disparaged", "subsidised", "revered"], correctIndex: 1, explanation: "The contrast requires an initially negative reception." },
        { prompt: "Choose the word closest in meaning to 'paucity':", options: ["abundance", "dearth", "clarity", "volatility"], correctIndex: 1, explanation: "Both mean scarcity." },
        { prompt: "'Her explanation was so ______ that even non-specialists followed the argument.'", options: ["abstruse", "lucid", "recondite", "oblique"], correctIndex: 1, explanation: "Lucid means clear; the other three mean obscure." },
        { prompt: "If 3 workers build a wall in 12 days, how long do 4 workers take?", options: ["16 days", "9 days", "8 days", "10 days"], correctIndex: 1, explanation: "36 worker-days ÷ 4 = 9." },
        { prompt: "The average of 4, 8 and 15 compared with their median:", options: ["Average is greater", "Median is greater", "Equal", "Cannot be determined"], correctIndex: 0, explanation: "Average 9 versus median 8." },
        { prompt: "If 2x + 6 = 20, what is x² ?", options: ["7", "49", "14", "196"], correctIndex: 1, explanation: "x = 7, so x² = 49." },
        { prompt: "A jacket costs $80 after a 20% discount. What was the original price?", options: ["$96", "$100", "$104", "$120"], correctIndex: 1, explanation: "80 ÷ 0.8 = 100." },
        { prompt: "QC: a is a positive integer. Quantity A: a²; Quantity B: 2a.", options: ["A is greater", "B is greater", "Equal", "Cannot be determined"], correctIndex: 3, explanation: "a = 1 gives B greater; a = 2 equal; a = 3 A greater." },
        { prompt: "The ratio of staff to students is 3:20. If there are 240 students, how many staff?", options: ["30", "36", "40", "45"], correctIndex: 1, explanation: "240 ÷ 20 = 12; 12 × 3 = 36." },
        { prompt: "Data interpretation: a chart in thousands shows 4.5 for 2020 and 6.0 for 2022. The increase is:", options: ["1,500", "150", "15,000", "1.5%"], correctIndex: 0, explanation: "The units are thousands, so 1.5 thousand = 1,500." },
        { prompt: "Which most weakens: 'Firms that adopted the four-day week became more productive, so shorter weeks raise productivity'?", options: ["Some firms kept five days", "The firms that adopted it volunteered and were already confident of maintaining output", "Productivity is hard to define", "Employees preferred four days"], correctIndex: 1, explanation: "It identifies a selection effect that explains the correlation without the causal claim." },
        { prompt: "The author mentions a 1940s physics programme in order to:", options: ["Show that research is expensive", "Illustrate that unforeseeable research produced a later applied benefit", "Criticise governments", "Define nuclear magnetic resonance"], correctIndex: 1, explanation: "Function questions ask what job the example does in the argument." },
        { prompt: "If the probability of an event is 0.3, the probability it does not occur is:", options: ["0.3", "0.7", "3", "0.03"], correctIndex: 1, explanation: "Complement = 1 − 0.3." },
        { prompt: "Simplify: (3²)³", options: ["3⁵", "3⁶", "9³ = 3⁵", "27"], correctIndex: 1, explanation: "A power of a power multiplies the exponents: 3^(2×3) = 3⁶." },
      ],
    },
  ],
  assignments: [
    {
      slug: "gre-issue-essay",
      title: "GRE Analyze an Issue essay",
      instructions: `Write a full Analyze an Issue essay in 30 minutes:

"Universities should require every student to take courses outside their own field of study."

Your essay must state a position, identify the assumptions in the claim, use at least two concrete examples, and address the strongest objection. Then add a three-line self-assessment against those four requirements.`,
      modelAnswer: `The claim assumes that breadth and depth compete only for credits, and that exposure to another field reliably produces the intellectual benefits its advocates describe. I agree with the requirement, but only under a condition the claim leaves unstated: the outside courses must be taught as ways of reasoning rather than as surveys of content.

The case for the requirement is that most consequential problems are not organised by department. A public health team designing a vaccination campaign needs epidemiology, but it fails without an understanding of communication and of political incentives; the pandemic response in several countries failed at exactly that junction, where the science was correct and the messaging was not. Similarly, engineers who have never encountered ethics or law build systems whose harms surface only after deployment, as the debates over algorithmic sentencing tools have shown.

A second argument is epistemic. A student who has only ever practised one method cannot see its limits. Historians learn from statistics that anecdote is not evidence; statisticians learn from history that data are produced by institutions with interests. Neither lesson is available inside the discipline.

The strongest objection is that requirements produce compliance rather than learning: students select the easiest available course, attend minimally, and gain nothing but a credit. This objection is empirically well founded, and it is the reason the condition matters. A general education requirement satisfied by a large lecture with a multiple-choice examination will indeed produce nothing; the same requirement satisfied by a small course in which students must argue in the outside discipline's terms produces the benefits described above.

I therefore endorse the requirement in the form that few universities implement: a small number of demanding courses, taught by the outside department, assessed by work in that department's method. Without that condition, the claim describes an administrative gesture rather than an education.

Self-assessment: position stated with an explicit condition; assumptions named in the first paragraph; two concrete examples used (public health messaging, algorithmic sentencing); the strongest objection is conceded and answered rather than dismissed.`,
    },
    {
      slug: "gre-error-log",
      title: "GRE error log",
      instructions: `Complete one timed Verbal section and one timed Quantitative section from official practice material. Then submit an error log with one row per missed question containing:

1. The question type.
2. What you chose and what was correct.
3. The cause: knowledge gap, misread, timing, or careless error.
4. The specific fix.

Finish with the single change you will make to your next timed section.`,
      modelAnswer: `1. Text Completion (two blanks) — chose "prosaic/derivative", correct "inventive/derivative". Cause: misread the signal word "yet". Fix: circle every contrast marker before predicting.
2. Quantitative comparison — chose (A), correct (D). Cause: assumed the variable was a positive integer. Fix: test 0, 1, −1 and a fraction on every QC item with a variable.
3. Reading Comprehension inference — chose the option that was true in the real world but not supported by the passage. Cause: outside knowledge. Fix: point to the line that proves the option before selecting it.
4. Data interpretation — chose 150 instead of 1,500. Cause: ignored the "in thousands" axis label. Fix: write the unit at the top of my scratch page before answering the set.
5. Problem solving — ran out of time and guessed on the final two questions. Cause: spent four minutes on one geometry item. Fix: two-minute cap per question, mark and move.

The one change for the next section: do a first pass answering everything I can finish in under 90 seconds, then return to the marked items with the time remaining.`,
    },
  ],
};
