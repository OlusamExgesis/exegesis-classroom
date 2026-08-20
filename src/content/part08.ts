import type { PartContent } from "./types";

export const part08: PartContent = {
  slug: "part-8-grammar-masterclass",
  part: 8,
  exam: "SKILLS",
  title: "PART 8 — Grammar Masterclass",
  description:
    "The grammar that examiners actually score: parts of speech, the tense system, agreement, articles, prepositions, sentence structure, clauses and conditionals — each with error correction, exercises and answer keys.",
  outcomes: [
    "Control the tense system in writing and speaking",
    "Fix the agreement, article and preposition errors that most reduce scores",
    "Build complex sentences that stay grammatically accurate",
    "Use all conditional forms appropriately",
  ],
  lessons: [
    {
      slug: "parts-of-speech-and-sentence-basics",
      title: "Parts of speech and sentence basics",
      summary: "The vocabulary you need to diagnose your own errors.",
      objectives: ["Identify the function of every word in a sentence", "Distinguish phrases from clauses", "Recognise the five basic sentence patterns"],
      videos: [{ title: "British Council IELTS — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## The eight parts of speech

| Part | Job | Example |
| --- | --- | --- |
| Noun | names | *evidence, policy, Lagos* |
| Pronoun | replaces a noun | *it, they, which* |
| Verb | action or state | *increase, seem* |
| Adjective | describes a noun | *substantial* |
| Adverb | describes a verb/adjective/clause | *substantially, however* |
| Preposition | relates nouns | *in, of, despite* |
| Conjunction | joins | *and, although, because* |
| Determiner | specifies | *the, a, this, many* |

The same word changes class: *The research (n.) team researches (v.) research-based (adj.) policy.*

## Phrase versus clause

A **clause** has a subject and a finite verb: *because prices rose*. A **phrase** does not: *because of rising prices*. Getting this distinction right prevents the most common structural error — putting a clause after a preposition.

Wrong: *Despite prices rose, demand held.*
Right: *Despite rising prices, demand held.* / *Although prices rose, demand held.*

## Five basic patterns

1. S + V — *Attendance fell.*
2. S + V + O — *The council approved the plan.*
3. S + V + C — *The results were inconclusive.*
4. S + V + IO + DO — *The tutor gave the students feedback.*
5. S + V + O + C — *The board declared the trial a success.*

## Question → How to approach it → Strategy → Model answer → Explanation

**Error.** *Despite of the delay, the project finished on time.*

**Strategy.** Test what follows: a noun phrase takes *despite* or *in spite of*; a clause takes *although*.

**Model answer.** *Despite the delay, the project finished on time.* / *In spite of the delay...* / *Although the project was delayed, it finished on time.*

**Explanation.** "Despite of" mixes two correct structures. Diagnosing it requires knowing whether *the delay* is a phrase or a clause — which is why the terminology matters.

## Practice exercises

Correct each sentence.
1. Although of the cost, we proceeded.
2. She explained me the problem.
3. The committee were agreed the proposal.
4. Because of the rain delayed the match, we left.
5. He is responsible of the budget.

## Answer key

1. Despite the cost / Although it was costly, we proceeded.
2. She explained the problem to me.
3. The committee agreed to the proposal.
4. Because the rain delayed the match, we left.
5. He is responsible for the budget.`,
    },
    {
      slug: "tense-system",
      title: "The tense system",
      summary: "Twelve tenses, but only six that decide your score.",
      objectives: ["Choose between past simple and present perfect correctly", "Use perfect and continuous aspects for meaning, not decoration", "Maintain tense consistency across a paragraph"],
      videos: [{ title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" }],
      content: `## The grid

| | Simple | Continuous | Perfect | Perfect continuous |
| --- | --- | --- | --- | --- |
| Present | works | is working | has worked | has been working |
| Past | worked | was working | had worked | had been working |
| Future | will work | will be working | will have worked | will have been working |

## The six that matter

1. **Present simple** — facts, habits, general truths. *Air pollution causes respiratory disease.* This is the default tense for essays.
2. **Present perfect** — past event with present relevance, or unfinished time. *Enrolment has fallen since 2019.* Never with a finished time expression: not *has fallen last year*.
3. **Past simple** — completed events in finished time. *Enrolment fell in 2019.*
4. **Past perfect** — an event before another past event. *By the time the policy took effect, the market had already adjusted.*
5. **Present continuous** — temporary or changing situations. *Housing costs are rising faster than wages.*
6. **Future forms** — *will* (prediction), *going to* (intention/evidence), present continuous (arrangement). *I'm meeting the supervisor on Thursday.*

## Consistency

A narrative stays in the past; an argument stays in the present; a trend description moves between them deliberately:

*Between 2010 and 2020, emissions fell by a fifth (past simple). They are now rising again (present continuous), which suggests that the earlier reduction depended on a temporary factor (present simple).*

## Question → How to approach it → Strategy → Model answer → Explanation

**Error.** *I have visited Canada in 2019 and I am living there since three years.*

**Strategy.** Match tense to time reference: finished time → past simple; unfinished duration → present perfect (continuous) with *for*/*since*.

**Model answer.** *I visited Canada in 2019, and I have been living there for three years.*

**Explanation.** Two of the most heavily penalised errors appear here: present perfect with a finished time, and present continuous for a duration. Both are fixed by identifying the time reference first.

## Practice exercises

1. She ______ (work) here since March.
2. By the time we arrived, the seminar ______ (finish).
3. Air travel ______ (become) cheaper over the last decade.
4. He ______ (not reply) to my email yesterday.
5. Prices ______ (rise) steadily at the moment.

## Answer key

1. has worked / has been working. 2. had finished. 3. has become. 4. did not reply. 5. are rising.`,
    },
    {
      slug: "agreement-articles-prepositions",
      title: "Agreement, articles and prepositions",
      summary: "The three error types that appear in almost every band-6 script.",
      objectives: ["Apply subject–verb agreement with tricky subjects", "Use a/an/the/zero article systematically", "Fix dependent-preposition errors"],
      videos: [{ title: "British Council IELTS — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## Subject–verb agreement

- Ignore what comes between subject and verb: *The number of applicants **has** risen.* (subject = number)
- *A number of* takes plural: *A number of applicants **have** withdrawn.*
- Uncountables are singular: *Information **is**; research **shows**; advice **was**; equipment **is**.*
- *Each, every, either, neither, one of* take singular: *Each of the students **has** submitted.*
- *There is/are* agrees with what follows: *There **are** several reasons.*
- Collective nouns: singular in North American usage (*the team is*), variable in British usage.

## Articles

| Use | Rule | Example |
| --- | --- | --- |
| a/an | first mention, singular countable | *a solution was proposed* |
| the | second mention, unique, specified | *the solution proved costly* |
| the | superlatives, ordinals | *the highest rate* |
| zero | plurals and uncountables in general sense | *governments should fund research* |
| the | of-phrases specify | *the cost of housing* |

Common error: *The governments should reduce the pollution.* Both nouns are general → *Governments should reduce pollution.*

## Dependent prepositions

| Correct | Common error |
| --- | --- |
| depend **on** | depend of |
| responsible **for** | responsible of |
| interested **in** | interested for |
| consist **of** | consist in (different meaning) |
| result **in** (cause) / result **from** (effect) | mixed |
| an increase **in** X | increase of X (for amounts only) |
| concerned **about** (worried) / concerned **with** (relating to) | mixed |
| capable **of** | capable to |
| succeed **in** | succeed to |
| prefer X **to** Y | prefer X than Y |
| different **from** | different than (US informal) |
| access **to** | access of |
| effect **on** | effect to |
| discuss / mention / emphasise (no preposition) | discuss about, mention about |

## Question → How to approach it → Strategy → Model answer → Explanation

**Error.** *The research about the effects of the social media on the teenagers show that they are depend of it.*

**Strategy.** Fix in order: articles (is the noun general or specific?), then prepositions, then agreement.

**Model answer.** *Research on the effects of social media on teenagers shows that they depend on it.*

**Explanation.** Five errors, one sentence: unnecessary "the" three times, wrong preposition twice, and an agreement error caused by the intervening phrase. Working through the three categories in a fixed order catches all of them.

## Practice exercises

1. The quality of the products ______ (have) improved.
2. She is responsible ______ recruitment.
3. ______ education should be free for all.
4. There ______ (be) several objections to the plan.
5. The policy resulted ______ higher costs, which resulted ______ poor planning.

## Answer key

1. has. 2. for. 3. zero article (Education). 4. are. 5. in; from.`,
    },
    {
      slug: "clauses-and-sentence-structure",
      title: "Clauses, sentence structure and punctuation",
      summary: "How to write complex sentences that stay accurate.",
      objectives: ["Use relative, noun and adverbial clauses", "Avoid run-ons, comma splices and fragments", "Punctuate complex sentences correctly"],
      videos: [{ title: "TOEFL Official (ETS) — official channel", url: "https://www.youtube.com/@TOEFLOfficial" }],
      content: `## Clause types

- **Relative:** *The policy, **which was introduced in 2021**, has reduced waiting times.* Use *which* for non-defining (with commas) and *that* for defining (no commas).
- **Noun:** *That the results were replicated matters more than their size.*
- **Adverbial:** *Although the sample was small, the effect was consistent.*
- **Participle:** *Facing rising costs, the council delayed the project.* (The subject of the participle must be the subject of the main clause.)

## Sentence types

1. **Simple:** one independent clause.
2. **Compound:** two independent clauses joined by *and, but, so, yet* with a comma before the conjunction.
3. **Complex:** one independent + one or more dependent clauses.
4. **Compound-complex:** both.

Band 7+ writing requires a *mix*. Ten complex sentences in a row are as damaging as ten simple ones.

## The three structural errors

- **Comma splice:** *The plan failed, it was underfunded.* → Use a semicolon, a full stop, or *because*.
- **Run-on:** *The plan failed it was underfunded.*
- **Fragment:** *Because the plan was underfunded.* (No main clause.)

## Dangling modifiers

Wrong: *Having reviewed the data, the conclusion was revised.* (The conclusion did not review anything.)
Right: *Having reviewed the data, the authors revised the conclusion.*

## Punctuation essentials

- Semicolon joins two complete, related sentences: *Demand rose; supply did not.*
- Colon introduces a list or explanation: *One factor dominated: cost.*
- Commas after fronted adverbials: *In the long term, costs fall.*
- No comma between subject and verb: not *The students who arrived late, missed the test.*

## Question → How to approach it → Strategy → Model answer → Explanation

**Error.** *Many students struggle with academic writing, they have never been taught how to structure an argument, which is a skill that schools rarely teach it.*

**Strategy.** Identify each independent clause; then choose one joining device per boundary; then check the relative clause for a redundant object pronoun.

**Model answer.** *Many students struggle with academic writing because they have never been taught how to structure an argument, a skill that schools rarely teach.*

**Explanation.** The comma splice becomes a subordinator, the second relative clause becomes an appositive, and the redundant "it" after "teach" is removed because "that" is already the object.

## Practice exercises

Correct each.
1. The report was late, the team apologised.
2. Walking to the station, the rain started.
3. The candidates who passed, received offers.
4. Although the evidence was strong. The committee hesitated.
5. This is the article which I told you about it.

## Answer key

1. The report was late, so the team apologised. / ...late; the team apologised.
2. As we walked to the station, the rain started.
3. The candidates who passed received offers.
4. Although the evidence was strong, the committee hesitated.
5. This is the article that I told you about.`,
    },
    {
      slug: "conditionals-and-common-errors",
      title: "Conditionals and the top twenty errors",
      summary: "All conditional forms plus a correction drill of the most frequent mistakes.",
      objectives: ["Use zero, first, second, third and mixed conditionals", "Self-correct the twenty errors examiners see most"],
      videos: [{ title: "British Council IELTS — official channel", url: "https://www.youtube.com/@BCIELTS" }],
      content: `## Conditional forms

| Type | Form | Use |
| --- | --- | --- |
| Zero | If + present, present | general truth: *If demand rises, prices rise.* |
| First | If + present, will + base | real future: *If the policy passes, costs will fall.* |
| Second | If + past, would + base | hypothetical present/future: *If governments taxed carbon, emissions would fall.* |
| Third | If + past perfect, would have + participle | unreal past: *If the warning had been heeded, the failure would have been avoided.* |
| Mixed | If + past perfect, would + base | past cause, present result: *If she had studied medicine, she would be a doctor now.* |

**Variations:** *unless* (= if not), *provided that*, *as long as*, and inversion: *Had the warning been heeded...* / *Were the policy adopted...* — both raise the register in Writing Task 2 and GRE essays.

**Never** write *If I will go* or *If I would have known*.

## The top twenty errors

1. *Peoples are* → People are.
2. *An advices* → A piece of advice.
3. *Informations* → Information.
4. *He don't* → He doesn't.
5. *I am agree* → I agree.
6. *Depend of* → Depend on.
7. *In nowadays* → Nowadays.
8. *More easier* → Easier.
9. *The most biggest* → The biggest.
10. *I am living here since 2019* → I have lived here since 2019.
11. *Every students* → Every student.
12. *Discuss about* → Discuss.
13. *Married with* → Married to.
14. *Explain me* → Explain to me.
15. *Make a mistake* is right; *do a mistake* is wrong.
16. *Less people* → Fewer people.
17. *Amount of students* → Number of students.
18. *In the last years* → In recent years / over the last few years.
19. *Despite of* → Despite.
20. *Research shows* — not *researches show*.

## Question → How to approach it → Strategy → Model answer → Explanation

**Error.** *If the government would invest more in public transport, less people will use cars.*

**Strategy.** Decide whether the situation is real or hypothetical, then apply the matching pattern consistently; check countability separately.

**Model answer.** *If the government invested more in public transport, fewer people would use cars.*

**Explanation.** "Would" never appears in the if-clause of a standard conditional; the sentence is hypothetical, so second conditional applies; and *people* is countable, so *fewer*, not *less*.

## Practice exercises

1. If I ______ (know) about the deadline, I would have applied.
2. Unless costs ______ (fall), the project will be cancelled.
3. ______ the policy adopted earlier, the crisis might have been avoided. (inversion)
4. If she ______ (take) the job in 2019, she ______ (be) a manager by now.
5. Correct: "Nowadays, less students are choosing to study abroad, despite of the benefits."

## Answer key

1. had known. 2. fall. 3. Had. 4. had taken; would be. 5. "Nowadays, fewer students are choosing to study abroad, despite the benefits."`,
    },
  ],
  quizzes: [
    {
      slug: "grammar-mastery-quiz",
      title: "Grammar mastery quiz",
      description: "Fifteen error-correction and usage questions across the whole masterclass.",
      questions: [
        { prompt: "Choose the correct sentence.", options: ["Despite of the delay, we finished.", "Despite the delay, we finished.", "Although the delay, we finished.", "Despite the delay was long, we finished."], correctIndex: 1, explanation: "Despite takes a noun phrase; although takes a clause." },
        { prompt: "The number of applicants ______ risen sharply.", options: ["have", "has", "are", "were"], correctIndex: 1, explanation: "The subject is 'number', which is singular." },
        { prompt: "Which is correct?", options: ["I have visited Canada in 2019.", "I visited Canada in 2019.", "I am visiting Canada in 2019.", "I had visited Canada in 2019."], correctIndex: 1, explanation: "A finished time expression requires past simple." },
        { prompt: "She has lived here ______ three years.", options: ["since", "for", "during", "from"], correctIndex: 1, explanation: "For + duration; since + starting point." },
        { prompt: "Correct the article use: '______ education should be free.'", options: ["The", "An", "A", "No article"], correctIndex: 3, explanation: "General uncountable nouns take zero article." },
        { prompt: "He is responsible ______ the budget.", options: ["of", "for", "to", "with"], correctIndex: 1, explanation: "Responsible for is the fixed collocation." },
        { prompt: "Which sentence contains a comma splice?", options: ["The plan failed because it was underfunded.", "The plan failed, it was underfunded.", "The plan failed; it was underfunded.", "The plan failed, so it was abandoned."], correctIndex: 1, explanation: "Two independent clauses joined only by a comma." },
        { prompt: "Fix the dangling modifier: 'Having reviewed the data, the conclusion was revised.'", options: ["Having reviewed the data, the authors revised the conclusion.", "The conclusion, having reviewed the data, was revised.", "Having reviewed the data, revision of the conclusion happened.", "The data having reviewed, the conclusion was revised."], correctIndex: 0, explanation: "The participle's subject must be the main clause subject." },
        { prompt: "If the government ______ more, fewer people would drive.", options: ["will invest", "would invest", "invested", "invests"], correctIndex: 2, explanation: "Second conditional: if + past simple, would + base." },
        { prompt: "Which is correct?", options: ["less people", "fewer people", "lesser people", "few people than"], correctIndex: 1, explanation: "People is countable." },
        { prompt: "A number of applicants ______ withdrawn.", options: ["has", "have", "is", "was"], correctIndex: 1, explanation: "'A number of' takes a plural verb, unlike 'the number of'." },
        { prompt: "Choose the correct relative clause.", options: ["This is the article which I told you about it.", "This is the article that I told you about.", "This is the article what I told you about.", "This is the article, that I told you about."], correctIndex: 1, explanation: "No resumptive pronoun after the relative." },
        { prompt: "Inversion for formal register: '______ the warning been heeded, the failure would have been avoided.'", options: ["If", "Had", "Have", "Should"], correctIndex: 1, explanation: "Had + subject + past participle inverts the third conditional." },
        { prompt: "Which sentence is correct?", options: ["Research show that sleep matters.", "Researches show that sleep matters.", "Research shows that sleep matters.", "The researches shows that sleep matters."], correctIndex: 2, explanation: "Research is uncountable and takes a singular verb." },
        { prompt: "The policy resulted ______ higher costs.", options: ["from", "in", "of", "to"], correctIndex: 1, explanation: "Result in = cause; result from = be caused by." },
      ],
    },
  ],
  assignments: [
    {
      slug: "grammar-error-correction",
      title: "Grammar error-correction portfolio",
      instructions: `Take a 250-word essay you have already written (any exam task). Then:

1. Mark every error you can find and classify it: tense, agreement, article, preposition, structure, word form.
2. Rewrite the essay correcting all of them.
3. Count how many errors fell into each category and name the two categories you will drill this week.

Submit the original, the corrected version, and the error tally.`,
      modelAnswer: `Original (extract): "Nowadays, the technology have changed the way how we work. Many peoples are working from home since the pandemic, and this bring both benefits and problems. Despite of the flexibility, some workers is feeling isolated and they don't have access of proper equipment. If companies would invest in better support, less employees would suffer."

Errors marked: the technology (article — general noun), have changed (agreement), the way how (structure — redundant), peoples (word form/countability), are working since (tense), this bring (agreement), Despite of (structure), workers is (agreement), access of (preposition), If companies would invest (conditional form), less employees (countability).

Corrected: "Nowadays, technology has changed the way we work. Many people have been working from home since the pandemic, and this brings both benefits and problems. Despite the flexibility, some workers feel isolated and do not have access to proper equipment. If companies invested in better support, fewer employees would suffer."

Tally: agreement 3, article 1, preposition 1, tense 1, structure 2, countability 2, conditional 1 — eleven errors in sixty-one words.

Drill priorities: subject–verb agreement (three occurrences, all caused by an intervening phrase or a plural-looking uncountable noun) and countability (people/employees, less/fewer). I will do ten agreement transformation drills daily and re-check every plural noun in my next essay before submitting.`,
    },
  ],
};
