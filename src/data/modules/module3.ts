import { ModuleMeta } from '../types';
import {
  buildSampleSpace,
  eventAlgebra,
  additionTheorem,
  conditionalProbability,
  multiplicationTheorem,
  independenceCheck,
  totalProbability,
  bayesPosterior,
} from '../../lib/stats/probability';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets for Module 3 (zero hand-coded answers)
// ============================================================================

// m3-t1: Sample spaces & axiomatic probability
const coin2Space = buildSampleSpace('coin2');
const die1Space = buildSampleSpace('die1');
const die2Space = buildSampleSpace('die2');
const cardsSpace = buildSampleSpace('cards');

const t1WorkedAtLeastOneHead = coin2Space.value.filter((o) => o.includes('H')).length / coin2Space.value.length;
const t1EasyDieEven = die1Space.value.filter((o) => Number(o) % 2 === 0).length / die1Space.value.length;
const t1MedTwoDiceSum7 =
  die2Space.value.filter((o) => {
    const [a, b] = o.slice(1, -1).split(',').map(Number);
    return a + b === 7;
  }).length / die2Space.value.length;
const t1ExamAtLeastOneSix =
  die2Space.value.filter((o) => {
    const [a, b] = o.slice(1, -1).split(',').map(Number);
    return a === 6 || b === 6;
  }).length / die2Space.value.length;

// m3-t2: Algebra of Events & Addition Theorem
const t2WorkedAlg = eventAlgebra(die1Space.value, ['2', '4', '6'], ['1', '2', '3']);
const t2WorkedUnionProb = additionTheorem(
  3 / die1Space.value.length,
  3 / die1Space.value.length,
  t2WorkedAlg.value.intersection.length / die1Space.value.length,
);

const t2EasyAdd = additionTheorem(0.4, 0.5, 0.2);
const t2MedDisjointAdd = additionTheorem(0.35, 0.45, 0);
const t2ExamCompNotUnion = 1 - additionTheorem(0.6, 0.5, 0.3).value;
const t2CheckUnion = additionTheorem(0.5, 0.4, 0.1);

// m3-t3: Conditional Probability, Multiplication & Independence (Example 3.1)
const pA = 1 / 2;
const pB = 1 / 3;
const pC = 1 / 4;
const pNotA = 1 - pA;
const pNotB = 1 - pB;
const pNotC = 1 - pC;
const ex31NoneSolved =
  multiplicationTheorem(pNotA, pNotB).value * pNotC;
const ex31Solved = 1 - ex31NoneSolved;
const ex31ExactlyOne =
  multiplicationTheorem(pA, pNotB).value * pNotC +
  multiplicationTheorem(pNotA, pB).value * pNotC +
  multiplicationTheorem(pNotA, pNotB).value * pC;

const t3EasyCond = conditionalProbability(0.24, 0.6);
const t3MedMult = multiplicationTheorem(0.7, 0.8);
const t3ExamIndep = independenceCheck(0.5, 0.4, 0.2);
const t3CheckCond = conditionalProbability(0.15, 0.3);

// m3-t4: Law of Total Probability & Bayes' Theorem (Example 3.2)
const ex32Priors = [0.25, 0.35, 0.4];
const ex32Likelihoods = [0.05, 0.04, 0.02];
const ex32Labels = ['M_1', 'M_2', 'M_3'];
const ex32Total = totalProbability(ex32Priors, ex32Likelihoods);
const ex32Bayes = bayesPosterior(ex32Priors, ex32Likelihoods, ex32Labels);

const t4EasyTotal = totalProbability([0.6, 0.4], [0.05, 0.1]);
const t4MedBayes = bayesPosterior([0.4, 0.6], [0.03, 0.05], ['B_1', 'B_2']);
const t4ExamBayes = bayesPosterior([0.3, 0.5, 0.2], [0.02, 0.03, 0.05], ['S_1', 'S_2', 'S_3']);
const t4CheckBayes = bayesPosterior([0.5, 0.5], [0.04, 0.06], ['A_1', 'A_2']);

// m3-t5: Advanced CS Applications of Bayes' Theorem
const t5SpamBayes = bayesPosterior([0.2, 0.8], [0.9, 0.05], ['Spam', 'Ham']);
const t5MedScreenBayes = bayesPosterior([0.01, 0.99], [0.95, 0.05], ['Disease', 'Healthy']);
const t5FaultBayes = bayesPosterior([0.5, 0.3, 0.2], [0.01, 0.04, 0.08], ['NodeA', 'NodeB', 'NodeC']);
const t5CheckBayes = bayesPosterior([0.1, 0.9], [0.8, 0.1], ['Faulty', 'Normal']);

export const module3: ModuleMeta = {
  id: 'm3',
  number: 3,
  title: 'Probability & Conditional Probability',
  coCode: 'CO3',
  hours: 8,
  description:
    'Sample space, axiomatic probability, conditional probability, independence, and Bayes theorem.',
  topics: [
    // ========================================================================
    // m3-t1: Random Experiment, Sample Space & Axiomatic Probability
    // ========================================================================
    {
      id: 'm3-t1',
      moduleId: 'm3',
      title: 'Random Experiment, Sample Space & Axiomatic Probability',
      coCode: 'CO3',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Sample Spaces, Events, and Kolmogorov’s Three Axioms',
          bodyMarkdown:
            '- **Random Experiment:** An experiment whose outcome cannot be predicted with certainty beforehand (e.g., tossing a coin, rolling a die).\n' +
            '- **Sample Space ($S$):** The set of all possible outcomes.\n' +
            '- **Event ($A$):** Any subset $A \\subseteq S$.\n' +
            '- **Mutually Exclusive (Disjoint):** $A \\cap B = \\emptyset$ (cannot occur together).\n' +
            '- **Exhaustive Events:** $A_1 \\cup A_2 \\cup \\dots \\cup A_n = S$.\n\n' +
            '**Kolmogorov’s Axioms:** (1) Non-negativity $P(A) \\ge 0$; (2) Certainty $P(S) = 1$; (3) Countable Additivity: if $A_i$ are mutually exclusive, $P(\\bigcup A_i) = \\sum P(A_i)$.',
          analogy:
            'Think of $S$ as the complete enum/type domain of possible HTTP status outcomes, an event $A$ as a filter predicate (e.g., `status >= 500`), and $P(A)$ as the normalized probability measure over that domain.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Classical & Axiomatic Probability Rules',
          latex:
            'P(A) = \\frac{n(A)}{n(S)}, \\qquad P(A) \\ge 0, \\qquad P(S) = 1, \\qquad P(A\') = 1 - P(A)',
          variables: [
            { symbol: 'S', meaning: 'Sample space of all possible outcomes' },
            { symbol: 'n(S)', meaning: 'Total number of equally likely outcomes' },
            { symbol: 'n(A)', meaning: 'Number of favorable outcomes in event A' },
            { symbol: "A'", meaning: 'Complement of A (event that A does not occur)' },
          ],
          whenToUse:
            'Use $n(A)/n(S)$ when all outcomes in $S$ are finite and equally likely; use Kolmogorov axioms for any general probability space.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Deriving the Complement Rule from Kolmogorov’s Axioms',
          derivationSteps: [
            {
              latex: "A \\cup A' = S \\quad\\text{and}\\quad A \\cap A' = \\emptyset",
              explanation:
                'An event $A$ and its complement $A\'$ partition the sample space $S$ into two mutually exclusive parts.',
            },
            {
              latex: "P(A \\cup A') = P(A) + P(A') = P(S) = 1 \\implies P(A') = 1 - P(A)",
              explanation:
                'Applying Axiom 3 (additivity) and Axiom 2 ($P(S)=1$) immediately gives the complement rule.',
            },
          ],
          intuition:
            'When "at least one" is hard to count directly, count the complement "none" and subtract from $1$.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm3-t1-ex1',
          problem:
            'Two fair coins are tossed simultaneously. Construct the sample space $S$ and find the probability of getting at least one head.',
          steps: [
            {
              title: 'Construct Sample Space S',
              latex: `S = \\{${coin2Space.value.join(', ')}\\}, \\quad n(S) = ${coin2Space.value.length}`,
              explanation: 'All $4$ outcomes are equally likely.',
            },
            {
              title: 'Count Favorable Outcomes for Event A (At least one H)',
              latex: `A = \\{HH, HT, TH\\}, \\quad n(A) = 3 \\implies P(A) = \\frac{3}{4} = ${fmt(t1WorkedAtLeastOneHead)}`,
              explanation: 'Equivalently via complement: $1 - P(TT) = 1 - 1/4 = 0.75$.',
              highlight: true,
            },
          ],
          finalAnswer: `P(at least one H) = ${fmt(t1WorkedAtLeastOneHead)}`,
          interpretation:
            'Three out of four equally likely outcomes contain at least one Head.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'SampleSpaceExplorer',
          props: {
            experiment: 'coin2',
            title: 'Interactive Sample Space & Event Explorer',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm3-t1-p1',
              difficulty: 'easy',
              question:
                'A fair six-sided die is rolled once. Find the probability of rolling an even number.',
              answer: { value: t1EasyDieEven, tolerance: 0.005 },
              hints: [
                'Sample space $S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
                'Even outcomes: $\\{2, 4, 6\\}$, so $n(A) = 3$.',
                'Compute $P(A) = n(A)/n(S) = 3/6$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Sample Space & Event',
                  latex: `S = \\{1, 2, 3, 4, 5, 6\\}, \\; n(S) = 6; \\quad A = \\{2, 4, 6\\}, \\; n(A) = 3`,
                  explanation: 'A fair six-sided die has 6 equally likely faces, and 3 of them are even numbers.',
                },
                {
                  title: '2. State Classical Probability Formula',
                  latex: `P(A) = \\frac{n(A)}{n(S)}`,
                  explanation: 'For a finite sample space with equally likely outcomes, probability is the ratio of favorable outcomes to total outcomes.',
                },
                {
                  title: '3. Substitute Counts',
                  latex: `P(\\text{even}) = \\frac{3}{6}`,
                  explanation: 'Substitute n(A) = 3 favorable even faces and n(S) = 6 total faces.',
                },
                {
                  title: '4. Simplify & Final Answer',
                  latex: `P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2} = ${fmt(t1EasyDieEven)}`,
                  explanation: 'Exactly half of the 6 faces are even, giving a probability of 0.5.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t1-p2',
              difficulty: 'medium',
              question:
                'Two fair six-sided dice are rolled ($n(S) = 36$). Find the probability that the sum of the two faces equals $7$.',
              answer: { value: t1MedTwoDiceSum7, tolerance: 0.005 },
              hints: [
                'List pairs $(d_1, d_2)$ summing to $7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$.',
                'Count favorable pairs: $n(A) = 6$.',
                'Divide $n(A) = 6$ by $n(S) = 36$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Sample Space',
                  latex: `S = \\{(d_1, d_2) : d_1, d_2 \\in \\{1,2,3,4,5,6\\}\\}, \\quad n(S) = 6 \\times 6 = 36`,
                  explanation: 'Rolling two distinct dice produces 36 equally likely ordered pairs.',
                },
                {
                  title: '2. List Favorable Outcomes for Sum = 7',
                  latex: `A = \\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\}, \\quad n(A) = 6`,
                  explanation: 'Enumerate all ordered pairs (d_1, d_2) such that d_1 + d_2 = 7.',
                },
                {
                  title: '3. State Classical Probability Formula',
                  latex: `P(A) = \\frac{n(A)}{n(S)}`,
                  explanation: 'Divide the count of favorable pairs by the total number of ordered pairs.',
                },
                {
                  title: '4. Substitute & Final Answer',
                  latex: `P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6} = ${fmt(t1MedTwoDiceSum7, 4)}`,
                  explanation: '6 out of 36 ordered pairs sum to 7, which simplifies to 1/6 (approx. 0.1667).',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm3-t1-p3',
              difficulty: 'exam',
              question:
                'Two fair six-sided dice are rolled. Use the complement rule to find the probability of getting **at least one 6**.',
              answer: { value: t1ExamAtLeastOneSix, tolerance: 0.005 },
              hints: [
                'Complement event $A\'$: neither die shows a 6 ($5 \\times 5 = 25$ outcomes).',
                'So $P(A\') = 25/36$.',
                '$P(A) = 1 - 25/36 = 11/36$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Event & Complement',
                  latex: `A = \\{\\text{at least one } 6\\}, \\quad A' = \\{\\text{neither die shows } 6\\}`,
                  explanation: 'It is much simpler to count outcomes with no 6s and subtract from 1.',
                },
                {
                  title: '2. Count Complement Outcomes',
                  latex: `n(A') = 5 \\times 5 = 25, \\quad n(S) = 6 \\times 6 = 36`,
                  explanation: 'Each die has 5 non-6 faces ({1, 2, 3, 4, 5}), yielding 25 pairs with no 6.',
                },
                {
                  title: '3. Compute Complement Probability',
                  latex: `P(A') = \\frac{n(A')}{n(S)} = \\frac{25}{36}`,
                  explanation: 'Probability that neither die lands on 6.',
                },
                {
                  title: '4. Apply Complement Rule',
                  latex: `P(A) = 1 - P(A') = 1 - \\frac{25}{36} = \\frac{11}{36}`,
                  explanation: 'Subtract P(A\') from 1 to obtain P(A).',
                },
                {
                  title: '5. Final Answer & Interpretation',
                  latex: `P(\\text{at least one 6}) = \\frac{11}{36} = ${fmt(t1ExamAtLeastOneSix, 4)}`,
                  explanation: '11 out of 36 outcomes contain at least one 6 (approx. 30.56%).',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Treating (1, 6) and (6, 1) as a single outcome when rolling two dice.',
              why: 'Ordered pairs for two dice have 36 equally likely outcomes, not 21 unordered pairs.',
              right: 'Keep die 1 and die 2 distinct so n(S) = 36.',
            },
            {
              wrong: 'Assigning negative probability or probability > 1.',
              why: 'Violates Kolmogorov Axiom 1 (P(A) >= 0) and Axiom 2 (P(S) = 1).',
              right: 'Always verify 0 <= P(A) <= 1.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm3-t1-c1',
              type: 'mcq',
              question: 'If A and B are mutually exclusive, what is A intersection B?',
              options: ['Empty set (phi)', 'Sample space S', 'A union B', 'A complement'],
              correctIndex: 0,
              explanation: 'Mutually exclusive events cannot occur simultaneously, so $A \\cap B = \\emptyset$.',
            },
            {
              id: 'm3-t1-c2',
              type: 'numeric',
              question: 'A standard deck has 52 cards (4 suits x 13 ranks). What is the probability of drawing an Ace?',
              answer: { value: 4 / cardsSpace.value.length, tolerance: 0.002 },
              explanation: `$4 / 52 = ${fmt(4 / cardsSpace.value.length, 4)}$.`,
            },
            {
              id: 'm3-t1-c3',
              type: 'mcq',
              question: 'Which of the following CANNOT be a valid probability?',
              options: ['1.05', '0', '1', '0.001'],
              correctIndex: 0,
              explanation: 'By Kolmogorov’s axioms, $0 \\le P(A) \\le 1$ always.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m3-t2: Algebra of Events & Addition Theorem
    // ========================================================================
    {
      id: 'm3-t2',
      moduleId: 'm3',
      title: 'Algebra of Events & Addition Theorem',
      coCode: 'CO3',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Set Operations on Events & De Morgan’s Laws',
          bodyMarkdown:
            'Events are subsets of $S$, so set algebra describes compound conditions:\n\n' +
            '- $A \\cup B$: At least one of $A$ or $B$ occurs.\n' +
            '- $A \\cap B$: Both $A$ and $B$ occur.\n' +
            '- $A - B = A \\cap B\'$: $A$ occurs **only** (and not $B$).\n' +
            '- **De Morgan’s Laws:** $(A \\cup B)\' = A\' \\cap B\'$ (neither occurs) and $(A \\cap B)\' = A\' \\cup B\'$ (not both occur).',
          analogy:
            'Boolean filter expressions in SQL or firewall rules map 1-to-1 to event algebra: `OR` is $\\cup$, `AND` is $\\cap$, `NOT (A OR B)` equals `(NOT A) AND (NOT B)`.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Addition Theorem of Probability (2 and 3 Events)',
          latex:
            'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A \\cup B \\cup C) = P(A)+P(B)+P(C) - P(A\\cap B) - P(B\\cap C) - P(A\\cap C) + P(A\\cap B\\cap C)',
          variables: [
            { symbol: 'P(A \\cup B)', meaning: 'Probability that at least one of A or B occurs' },
            { symbol: 'P(A \\cap B)', meaning: 'Probability that both A and B occur simultaneously' },
          ],
          whenToUse:
            'Use whenever finding the probability of "A or B" (at least one); if mutually exclusive, $P(A \\cap B) = 0$.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Inclusion-Exclusion Principle Prevents Double Counting',
          derivationSteps: [
            {
              latex: 'A \\cup B = (A - B) \\cup (A \\cap B) \\cup (B - A)',
              explanation:
                'These three regions on a Venn diagram are pairwise disjoint.',
            },
            {
              latex: 'P(A) = P(A - B) + P(A \\cap B), \\quad P(B) = P(B - A) + P(A \\cap B)',
              explanation:
                'Adding $P(A) + P(B)$ counts the overlap $P(A \\cap B)$ twice, so subtracting it once yields $P(A \\cup B)$.',
            },
          ],
          intuition:
            'Think of counting unique users across two microservices: sum both counts and subtract users who hit both services.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm3-t2-ex1',
          problem:
            'On a single die roll ($S = \\{1,2,3,4,5,6\\}$), let $A = \\{2, 4, 6\\}$ (even) and $B = \\{1, 2, 3\\}$ ($\\le 3$). Find $A \\cup B$, $A \\cap B$, $A - B$, and $P(A \\cup B)$.',
          data: { sampleSpace: die1Space.value, eventA: ['2', '4', '6'], eventB: ['1', '2', '3'] },
          steps: [
            {
              title: 'Compute Event Algebra',
              latex: `A \\cup B = \\{${t2WorkedAlg.value.union.join(',')}\\}, \\quad A \\cap B = \\{${t2WorkedAlg.value.intersection.join(',')}\\}, \\quad A - B = \\{${t2WorkedAlg.value.differenceAB.join(',')}\\}`,
              explanation: 'Only outcome $2$ is both even and $\\le 3$.',
            },
            {
              title: 'Apply Addition Theorem',
              latex: `P(A \\cup B) = \\frac{3}{6} + \\frac{3}{6} - \\frac{1}{6} = \\frac{5}{6} = ${fmt(t2WorkedUnionProb.value, 4)}`,
              explanation: 'Subtracted $P(A \\cap B) = 1/6$ once.',
              highlight: true,
            },
          ],
          finalAnswer: `P(A U B) = ${fmt(t2WorkedUnionProb.value, 4)} (5/6)`,
          interpretation:
            'Five of the six outcomes are either even or $\\le 3$ (all except $5$).',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'VennDiagram',
          props: {
            pA: 0.5,
            pB: 0.5,
            pAandB: 1 / 6,
            title: 'Interactive Two-Event Venn Diagram & Addition Theorem',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm3-t2-p1',
              difficulty: 'easy',
              question:
                'If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cap B) = 0.2$, compute $P(A \\cup B)$.',
              answer: { value: t2EasyAdd.value, tolerance: 0.005 },
              hints: [
                'Apply $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
                'Substitute $P(A)=0.4, P(B)=0.5, P(A \\cap B)=0.2$.',
                'Compute $0.4 + 0.5 - 0.2$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities',
                  latex: `P(A) = 0.4, \\quad P(B) = 0.5, \\quad P(A \\cap B) = 0.2`,
                  explanation: 'Events A and B overlap with joint probability 0.2.',
                },
                {
                  title: '2. State Addition Theorem',
                  latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
                  explanation: 'Subtract P(A ∩ B) once so the overlap is not double-counted.',
                },
                {
                  title: '3. Substitute Values',
                  latex: `P(A \\cup B) = 0.4 + 0.5 - 0.2`,
                  explanation: 'Plug each given probability into the formula.',
                },
                {
                  title: '4. Compute & Final Answer',
                  latex: `P(A \\cup B) = 0.9 - 0.2 = ${fmt(t2EasyAdd.value)}`,
                  explanation: 'Adding P(A) + P(B) = 0.9 and subtracting the overlap 0.2 gives 0.7.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t2-p2',
              difficulty: 'medium',
              question:
                'Two mutually exclusive events $A$ and $B$ have $P(A) = 0.35$ and $P(B) = 0.45$. Compute $P(A \\cup B)$.',
              answer: { value: t2MedDisjointAdd.value, tolerance: 0.005 },
              hints: [
                'Mutually exclusive means $P(A \\cap B) = 0$.',
                'Apply $P(A \\cup B) = P(A) + P(B) - 0$.',
                'Compute $0.35 + 0.45$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities & Disjointness',
                  latex: `P(A) = 0.35, \\quad P(B) = 0.45, \\quad P(A \\cap B) = 0`,
                  explanation: 'Mutually exclusive (disjoint) events cannot occur together, so their intersection has probability 0.',
                },
                {
                  title: '2. State Addition Theorem',
                  latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
                  explanation: 'General addition rule simplifies to P(A) + P(B) when P(A ∩ B) = 0.',
                },
                {
                  title: '3. Substitute Values',
                  latex: `P(A \\cup B) = 0.35 + 0.45 - 0`,
                  explanation: 'Substitute P(A) = 0.35, P(B) = 0.45, and P(A ∩ B) = 0.',
                },
                {
                  title: '4. Final Answer',
                  latex: `P(A \\cup B) = ${fmt(t2MedDisjointAdd.value)}`,
                  explanation: 'With zero overlap, the probability that A or B occurs is 0.8.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t2-p3',
              difficulty: 'exam',
              question:
                'Given $P(A) = 0.6$, $P(B) = 0.5$, and $P(A \\cap B) = 0.3$, find $P(A\' \\cap B\')$ (neither $A$ nor $B$ occurs).',
              answer: { value: t2ExamCompNotUnion, tolerance: 0.005 },
              hints: [
                'By De Morgan’s Law, $A\' \\cap B\' = (A \\cup B)\'$.',
                'First find $P(A \\cup B) = 0.6 + 0.5 - 0.3 = 0.8$.',
                'Then $P((A \\cup B)\') = 1 - P(A \\cup B)$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities & Target Event',
                  latex: `P(A) = 0.6, \\quad P(B) = 0.5, \\quad P(A \\cap B) = 0.3`,
                  explanation: 'The event "neither A nor B occurs" is represented by A\' ∩ B\'.',
                },
                {
                  title: '2. Apply De Morgan’s Law',
                  latex: `A' \\cap B' = (A \\cup B)' \\implies P(A' \\cap B') = 1 - P(A \\cup B)`,
                  explanation: 'De Morgan’s Law converts the intersection of complements into the complement of the union.',
                },
                {
                  title: '3. State Addition Theorem & Substitute',
                  latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.6 + 0.5 - 0.3`,
                  explanation: 'Compute P(A ∪ B) first using the Addition Theorem.',
                },
                {
                  title: '4. Compute Union Probability',
                  latex: `P(A \\cup B) = 1.1 - 0.3 = 0.8`,
                  explanation: 'Probability that at least one of A or B occurs is 0.8.',
                },
                {
                  title: '5. Final Answer via Complement',
                  latex: `P(A' \\cap B') = 1 - 0.8 = ${fmt(t2ExamCompNotUnion)}`,
                  explanation: 'Subtracting P(A ∪ B) = 0.8 from 1 gives 0.2 as the probability neither occurs.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Computing P(A U B) = P(A) + P(B) when events overlap.',
              why: 'If P(A) + P(B) > 1, failing to subtract P(A n B) produces an impossible probability > 1.',
              right: 'Always subtract P(A n B) unless events are explicitly mutually exclusive.',
            },
            {
              wrong: "Confusing (A U B)' with A' U B'.",
              why: "De Morgan's Law flips union to intersection under complement.",
              right: "Use (A U B)' = A' n B' and (A n B)' = A' U B'.",
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm3-t2-c1',
              type: 'mcq',
              question: "By De Morgan's Law, (A U B)' is equal to:",
              options: ["A' n B'", "A' U B'", 'A - B', 'A n B'],
              correctIndex: 0,
              explanation: '"Neither A nor B" means "not A AND not B".',
            },
            {
              id: 'm3-t2-c2',
              type: 'numeric',
              question: 'If P(A) = 0.5, P(B) = 0.4, and P(A n B) = 0.1, find P(A U B).',
              answer: { value: t2CheckUnion.value, tolerance: 0.005 },
              explanation: `$0.5 + 0.4 - 0.1 = ${fmt(t2CheckUnion.value)}$.`,
            },
            {
              id: 'm3-t2-c3',
              type: 'mcq',
              question: 'Which expression represents "A occurs, but B does not"?',
              options: ["A n B'", 'A U B', "(A U B)'", "A' n B"],
              correctIndex: 0,
              explanation: '$A - B = A \\cap B\'$ represents $A$ only.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m3-t3: Conditional Probability, Multiplication Theorem & Independence
    // ========================================================================
    {
      id: 'm3-t3',
      moduleId: 'm3',
      title: 'Conditional Probability, Multiplication Theorem & Independence',
      coCode: 'CO3',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Updating Probabilities When Partial Information Is Known',
          bodyMarkdown:
            '- **Conditional Probability:** $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$) restricts the sample space to $B$.\n' +
            '- **Multiplication Theorem:** $P(A \\cap B) = P(A) \\cdot P(B \\mid A) = P(B) \\cdot P(A \\mid B)$.\n' +
            '- **Independent Events:** $A$ and $B$ are independent iff $P(A \\cap B) = P(A) \\cdot P(B)$ (equivalently $P(A \\mid B) = P(A)$). If $A, B$ are independent, then $(A, B\')$, $(A\', B)$, and $(A\', B\')$ are also independent.\n\n' +
            '**Critical Distinction:** Mutually Exclusive $\\ne$ Independent! If $P(A)>0$ and $P(B)>0$, mutually exclusive events ($P(A \\cap B)=0$) are **never** independent because $P(A)P(B) > 0 \\ne 0$.',
          analogy:
            'In distributed systems, two servers in different availability zones fail independently ($P(A \\cap B) = P(A)P(B)$), whereas two threads deadlocking on the same mutex are strongly dependent.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Conditional Probability, Multiplication & Independence',
          latex:
            'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cap B) = P(A)\\cdot P(B \\mid A), \\qquad A \\perp B \\iff P(A \\cap B) = P(A)P(B)',
          variables: [
            { symbol: 'P(A \\mid B)', meaning: 'Probability of A given B has occurred' },
            { symbol: 'P(A \\cap B)', meaning: 'Joint probability of A and B' },
          ],
          whenToUse:
            'Use Multiplication Theorem for sequential/dependent stages (e.g., drawing without replacement); use product rule $P(A)P(B)$ only when events are independent.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Independence of (A, B) Implies Independence of (A\', B\')',
          derivationSteps: [
            {
              latex: "P(A' \\cap B') = P((A \\cup B)') = 1 - P(A \\cup B)",
              explanation:
                'By De Morgan’s Law and the Complement Rule.',
            },
            {
              latex: "1 - [P(A) + P(B) - P(A)P(B)] = (1 - P(A))(1 - P(B)) = P(A')P(B')",
              explanation:
                'Using $P(A \\cap B) = P(A)P(B)$ factors cleanly into $P(A\')P(B\')$, which is the key to solving "at least one" problems like Example 3.1.',
            },
          ],
          intuition:
            'Knowing $A$ did not occur gives no information about $B$ if $A$ and $B$ are independent.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm3-t3-ex1',
          problem:
            'Example 3.1 (Notes — Tutorial 5): A bug in code can be solved by three developers $A, B, C$ independently with $P(A) = 1/2, P(B) = 1/3, P(C) = 1/4$. Find the probability that: (i) the bug is solved, (ii) exactly one solves it.',
          steps: [
            {
              title: 'Compute Complements',
              latex: `P(A') = ${fmt(pNotA, 4)}, \\quad P(B') = ${fmt(pNotB, 4)}, \\quad P(C') = ${fmt(pNotC, 4)}`,
              explanation: 'Independent complements remain independent.',
            },
            {
              title: '(i) Probability Bug Is Solved',
              latex: `P(\\text{solved}) = 1 - P(A')P(B')P(C') = 1 - \\left(\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{3}{4}\\right) = 1 - ${fmt(ex31NoneSolved)} = ${fmt(ex31Solved)}`,
              explanation: 'At least one developer solves it = $1 - \\text{none solves it}$.',
            },
            {
              title: '(ii) Probability Exactly One Solves It',
              latex: `P(\\text{exactly one}) = P(A)P(B')P(C') + P(A')P(B)P(C') + P(A')P(B')P(C) = \\frac{6+3+2}{24} = ${fmt(ex31ExactlyOne, 4)}`,
              explanation: 'Sum the three mutually exclusive single-solver cases ($11/24$).',
              highlight: true,
            },
          ],
          finalAnswer: `(i) P(solved) = ${fmt(ex31Solved)} (3/4), (ii) P(exactly one) = ${fmt(ex31ExactlyOne, 4)} (11/24)`,
          interpretation:
            'Independent redundancy raises bug-resolution probability from $50\\%$ (A alone) to $75\\%$ (team of three).',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'ProbabilityTree',
          props: {
            title: 'Interactive Probability Tree & Independence Explorer',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm3-t3-p1',
              difficulty: 'easy',
              question:
                'Given $P(A \\cap B) = 0.24$ and $P(B) = 0.6$, compute $P(A \\mid B)$.',
              answer: { value: t3EasyCond.value, tolerance: 0.005 },
              hints: [
                'Use $P(A \\mid B) = P(A \\cap B) / P(B)$.',
                'Substitute $P(A \\cap B) = 0.24$ and $P(B) = 0.6$.',
                'Compute $0.24 / 0.6$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities',
                  latex: `P(A \\cap B) = 0.24, \\quad P(B) = 0.6 > 0`,
                  explanation: 'We are given the joint probability of A and B and the probability of the conditioning event B.',
                },
                {
                  title: '2. State Conditional Probability Formula',
                  latex: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`,
                  explanation: 'Conditioning on B restricts the sample space to B and divides the joint probability by P(B).',
                },
                {
                  title: '3. Substitute Values',
                  latex: `P(A \\mid B) = \\frac{0.24}{0.6}`,
                  explanation: 'Plug in P(A ∩ B) = 0.24 in the numerator and P(B) = 0.6 in the denominator.',
                },
                {
                  title: '4. Final Answer',
                  latex: `P(A \\mid B) = ${fmt(t3EasyCond.value)}`,
                  explanation: 'Given that B occurred, there is a 0.4 (40%) probability that A also occurred.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t3-p2',
              difficulty: 'medium',
              question:
                'If $P(A) = 0.7$ and $P(B \\mid A) = 0.8$, compute the joint probability $P(A \\cap B)$.',
              answer: { value: t3MedMult.value, tolerance: 0.005 },
              hints: [
                'Use Multiplication Theorem: $P(A \\cap B) = P(A) \\cdot P(B \\mid A)$.',
                'Substitute $P(A)=0.7$ and $P(B \\mid A)=0.8$.',
                'Compute $0.7 \\times 0.8$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities',
                  latex: `P(A) = 0.7, \\quad P(B \\mid A) = 0.8`,
                  explanation: 'We know the prior probability of A and the conditional probability of B given A.',
                },
                {
                  title: '2. State Multiplication Theorem',
                  latex: `P(A \\cap B) = P(A) \\cdot P(B \\mid A)`,
                  explanation: 'Rearranging P(B | A) = P(A ∩ B) / P(A) yields the Multiplication Theorem.',
                },
                {
                  title: '3. Substitute Values',
                  latex: `P(A \\cap B) = 0.7 \\times 0.8`,
                  explanation: 'Multiply the prior P(A) = 0.7 by the conditional P(B | A) = 0.8.',
                },
                {
                  title: '4. Final Answer',
                  latex: `P(A \\cap B) = ${fmt(t3MedMult.value)}`,
                  explanation: 'The joint probability that both A and B occur is 0.56.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t3-p3',
              difficulty: 'exam',
              question:
                'Two events have $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cap B) = 0.2$. Compute $P(A) \\cdot P(B)$ to check if they are independent.',
              answer: { value: t3ExamIndep.value.product, tolerance: 0.005 },
              hints: [
                'Events are independent iff $P(A \\cap B) = P(A) \\cdot P(B)$.',
                'Compute $P(A) \\cdot P(B) = 0.5 \\times 0.4$.',
                'Compare with $P(A \\cap B) = 0.2$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Probabilities',
                  latex: `P(A) = 0.5, \\quad P(B) = 0.4, \\quad P(A \\cap B) = 0.2`,
                  explanation: 'We have both marginal probabilities and the joint probability.',
                },
                {
                  title: '2. State Independence Condition',
                  latex: `A \\perp B \\iff P(A \\cap B) = P(A) \\cdot P(B)`,
                  explanation: 'Two events are statistically independent if and only if their joint probability equals the product of their marginals.',
                },
                {
                  title: '3. Compute Product P(A)·P(B)',
                  latex: `P(A) \\cdot P(B) = 0.5 \\times 0.4 = ${fmt(t3ExamIndep.value.product)}`,
                  explanation: 'Multiply the individual probabilities P(A) and P(B).',
                },
                {
                  title: '4. Compare & Conclude',
                  latex: `P(A) \\cdot P(B) = ${fmt(t3ExamIndep.value.product)} = P(A \\cap B) = 0.2`,
                  explanation: 'Since P(A)·P(B) = 0.2 matches P(A ∩ B) = 0.2, events A and B are independent.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Assuming mutually exclusive events are independent.',
              why: 'If P(A) > 0 and P(B) > 0 and A n B = phi, then P(A n B) = 0 != P(A)P(B), so they are maximally dependent!',
              right: 'Mutually exclusive events with positive probabilities are NEVER independent.',
            },
            {
              wrong: 'Confusing P(A | B) with P(B | A).',
              why: 'P(A | B) = P(A n B)/P(B) divides by P(B), whereas P(B | A) divides by P(A).',
              right: 'Always put the GIVEN (conditioning) event in the denominator.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm3-t3-c1',
              type: 'mcq',
              question: 'If P(A) = 0.4 and P(B) = 0.5 and A, B are mutually exclusive, are they independent?',
              options: [
                'No, never',
                'Yes, always',
                'Only if P(A U B) = 1',
                'Cannot be determined',
              ],
              correctIndex: 0,
              explanation: '$P(A \\cap B) = 0 \\ne 0.4 \\times 0.5 = 0.2$, so they are not independent.',
            },
            {
              id: 'm3-t3-c2',
              type: 'numeric',
              question: 'Given P(A n B) = 0.15 and P(B) = 0.30, compute P(A | B).',
              answer: { value: t3CheckCond.value, tolerance: 0.005 },
              explanation: `$0.15 / 0.30 = ${fmt(t3CheckCond.value)}$.`,
            },
            {
              id: 'm3-t3-c3',
              type: 'mcq',
              question: 'If A and B are independent, which of the following is ALSO true?',
              options: [
                'P(A | B) = P(A)',
                'P(A n B) = 0',
                'P(A U B) = P(A) + P(B)',
                'P(A) = P(B)',
              ],
              correctIndex: 0,
              explanation: 'Independence means knowing $B$ occurred does not change the probability of $A$.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m3-t4: Law of Total Probability & Bayes' Theorem
    // ========================================================================
    {
      id: 'm3-t4',
      moduleId: 'm3',
      title: "Law of Total Probability & Bayes' Theorem",
      coCode: 'CO3',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Reversing Conditional Probability from Causes to Effects',
          bodyMarkdown:
            'Let $B_1, B_2, \\dots, B_n$ form a **partition** of $S$ (mutually exclusive and exhaustive, $\\sum P(B_j) = 1, P(B_j) > 0$). For any observed event $A$:\n\n' +
            '- **Law of Total Probability:** $P(A) = \\sum_{j=1}^n P(B_j)\\,P(A \\mid B_j)$ sums the probability of $A$ across all causal pathways.\n' +
            '- **Bayes’ Theorem:** Computes the **posterior probability** $P(B_i \\mid A)$ of cause $B_i$ given observed effect $A$.',
          analogy:
            'When an alert fires ($A$ = HTTP 500 error) in a multi-cluster server farm, the Law of Total Probability computes the overall error rate $P(A)$, and Bayes’ Theorem diagnoses which cluster $M_i$ most likely caused the failure.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: "Law of Total Probability & Bayes' Theorem",
          latex:
            'P(A) = \\sum_{j=1}^{n} P(B_j)\\,P(A \\mid B_j), \\qquad P(B_i \\mid A) = \\frac{P(B_i)\\,P(A \\mid B_i)}{\\sum_{j=1}^{n} P(B_j)\\,P(A \\mid B_j)}',
          variables: [
            { symbol: 'P(B_i)', meaning: 'Prior probability of partition event B_i' },
            { symbol: 'P(A \\mid B_i)', meaning: 'Likelihood of observing A given B_i' },
            { symbol: 'P(A)', meaning: 'Total probability of A (normalizing constant)' },
            { symbol: 'P(B_i \\mid A)', meaning: 'Posterior probability of B_i given A occurred' },
          ],
          whenToUse:
            'Use when a sample space is partitioned into causes $B_i$ with known priors $P(B_i)$ and forward likelihoods $P(A \\mid B_i)$, and you need $P(A)$ or the reverse $P(B_i \\mid A)$.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Deriving Bayes’ Theorem in Two Lines',
          derivationSteps: [
            {
              latex: 'P(B_i \\mid A) = \\frac{P(B_i \\cap A)}{P(A)} = \\frac{P(B_i)\\,P(A \\mid B_i)}{P(A)}',
              explanation:
                'Apply conditional probability in both directions to the numerator.',
            },
            {
              latex: 'P(A) = \\sum_{j=1}^{n} P(B_j \\cap A) = \\sum_{j=1}^{n} P(B_j)\\,P(A \\mid B_j)',
              explanation:
                'Expand $A$ across the disjoint partition $B_1, \\dots, B_n$ to obtain the denominator.',
            },
          ],
          intuition:
            'Posterior is proportional to Prior $\\times$ Likelihood, normalized by Total Probability so posteriors sum to $1$.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'm3-t4-ex1',
          problem:
            'Example 3.2 (Notes — Tutorial 6): In a server farm, three clusters $M_1, M_2, M_3$ handle $25\\%, 35\\%, 40\\%$ of requests respectively. Error rates are $5\\%, 4\\%, 2\\%$. A request fails ($A$). Find $P(A)$ and the probability it came from $M_2$, i.e., $P(M_2 \\mid A)$.',
          data: { priors: ex32Priors, likelihoods: ex32Likelihoods, labels: ex32Labels },
          steps: [
            {
              title: 'Compute Joint Probabilities P(M_i) * P(A | M_i)',
              latex: `M_1: ${fmt(ex32Bayes.value.joints[0], 4)}, \\quad M_2: ${fmt(ex32Bayes.value.joints[1], 4)}, \\quad M_3: ${fmt(ex32Bayes.value.joints[2], 4)}`,
              explanation: 'Multiplied each cluster traffic share by its error rate.',
            },
            {
              title: 'Compute Total Probability P(A)',
              latex: `P(A) = 0.0125 + 0.0140 + 0.0080 = ${fmt(ex32Total.value, 4)}`,
              explanation: 'Overall failure rate across the entire server farm is $3.45\\%$.',
            },
            {
              title: 'Apply Bayes’ Theorem for M_2',
              latex: `P(M_2 \\mid A) = \\frac{0.0140}{0.0345} = \\frac{28}{69} \\approx ${fmt(ex32Bayes.value.posteriors[1], 4)}`,
              explanation: 'Given a failure occurred, $M_2$ is the most likely source ($40.58\\%$).',
              highlight: true,
            },
          ],
          finalAnswer: `P(A) = ${fmt(ex32Total.value, 4)}, P(M_2 | A) = ${fmt(ex32Bayes.value.posteriors[1], 4)}`,
          interpretation:
            'Even though $M_1$ has the highest error rate ($5\\%$), $M_2$ accounts for more total failures because it handles $35\\%$ of traffic.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'BayesLab',
          props: {
            priors: ex32Priors,
            likelihoods: ex32Likelihoods,
            labels: ['M1', 'M2', 'M3'],
            title: "Bayes' Theorem & Posterior Table Lab",
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm3-t4-p1',
              difficulty: 'easy',
              question:
                'Two suppliers $B_1, B_2$ supply $60\\%$ and $40\\%$ of chips with defect rates $5\\%$ and $10\\%$. Find the total probability $P(A)$ that a randomly chosen chip is defective.',
              answer: { value: t4EasyTotal.value, tolerance: 0.002 },
              hints: [
                'Identify priors $[0.6, 0.4]$ and likelihoods $[0.05, 0.10]$.',
                'Use Law of Total Probability: $P(A) = 0.60(0.05) + 0.40(0.10)$.',
                'Sum $0.03 + 0.04$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Partition & Likelihoods',
                  latex: `P(B_1) = 0.6, \\; P(B_2) = 0.4; \\quad P(A \\mid B_1) = 0.05, \\; P(A \\mid B_2) = 0.10`,
                  explanation: 'Suppliers B_1 and B_2 form a mutually exclusive, exhaustive partition (0.6 + 0.4 = 1), and A is the event "chip is defective".',
                },
                {
                  title: '2. State Law of Total Probability',
                  latex: `P(A) = P(B_1)P(A \\mid B_1) + P(B_2)P(A \\mid B_2)`,
                  explanation: 'Sum the weighted defect rates across all suppliers in the partition.',
                },
                {
                  title: '3. Substitute Values',
                  latex: `P(A) = (0.6)(0.05) + (0.4)(0.10)`,
                  explanation: 'Multiply each supplier\'s share by its defect rate.',
                },
                {
                  title: '4. Compute Joint Contributions',
                  latex: `P(B_1 \\cap A) = 0.03, \\quad P(B_2 \\cap A) = 0.04`,
                  explanation: '3% of all chips are defective from B_1, and 4% are defective from B_2.',
                },
                {
                  title: '5. Final Answer',
                  latex: `P(A) = 0.03 + 0.04 = ${fmt(t4EasyTotal.value)}`,
                  explanation: 'The overall probability of selecting a defective chip is 0.07 (7%).',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm3-t4-p2',
              difficulty: 'medium',
              question:
                'Machines $B_1, B_2$ produce $40\\%$ and $60\\%$ of items with defect rates $3\\%$ and $5\\%$. Given a defective item, find $P(B_2 \\mid \\text{Defective})$.',
              answer: { value: t4MedBayes.value.posteriors[1], tolerance: 0.005 },
              hints: [
                'Joints: $0.4(0.03) = 0.012$ and $0.6(0.05) = 0.030$.',
                'Total $P(A) = 0.012 + 0.030 = 0.042$.',
                'Divide $0.030 / 0.042$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Partition & Likelihoods',
                  latex: `P(B_1) = 0.4, \\; P(B_2) = 0.6; \\quad P(A \\mid B_1) = 0.03, \\; P(A \\mid B_2) = 0.05`,
                  explanation: 'Machines B_1 and B_2 form a partition (0.4 + 0.6 = 1), and A denotes the event "item is defective".',
                },
                {
                  title: '2. State Bayes’ Theorem',
                  latex: `P(B_2 \\mid A) = \\frac{P(B_2)P(A \\mid B_2)}{P(B_1)P(A \\mid B_1) + P(B_2)P(A \\mid B_2)}`,
                  explanation: 'Divide the joint probability of B_2 and A by the total probability P(A).',
                },
                {
                  title: '3. Compute Joint Probabilities',
                  latex: `P(B_1 \\cap A) = 0.4(0.03) = 0.012, \\quad P(B_2 \\cap A) = 0.6(0.05) = 0.030`,
                  explanation: 'Compute prior × likelihood for each machine.',
                },
                {
                  title: '4. Compute Total Probability P(A)',
                  latex: `P(A) = 0.012 + 0.030 = ${fmt(t4MedBayes.value.totalProb, 4)}`,
                  explanation: 'Sum the joint probabilities to get the Bayes denominator P(A) = 0.042.',
                },
                {
                  title: '5. Compute Posterior & Interpret',
                  latex: `P(B_2 \\mid A) = \\frac{0.030}{0.042} = ${fmt(t4MedBayes.value.posteriors[1], 4)}`,
                  explanation: 'Given a defective item, there is about a 71.43% chance it came from machine B_2.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm3-t4-p3',
              difficulty: 'exam',
              question:
                'Three servers $S_1, S_2, S_3$ process $30\\%, 50\\%, 20\\%$ of jobs with crash rates $2\\%, 3\\%, 5\\%$. A job crashes ($A$). Find $P(S_3 \\mid A)$.',
              answer: { value: t4ExamBayes.value.posteriors[2], tolerance: 0.005 },
              hints: [
                'Joints: $0.3(0.02)=0.006$, $0.5(0.03)=0.015$, $0.2(0.05)=0.010$.',
                'Total $P(A) = 0.006 + 0.015 + 0.010 = 0.031$.',
                'Divide $0.010 / 0.031$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Partition & Likelihoods',
                  latex: `P(S_1)=0.3, \\; P(S_2)=0.5, \\; P(S_3)=0.2; \\quad P(A\\mid S_1)=0.02, \\; P(A\\mid S_2)=0.03, \\; P(A\\mid S_3)=0.05`,
                  explanation: 'Servers S_1, S_2, S_3 partition the job traffic (0.3 + 0.5 + 0.2 = 1), and A is the event "job crashes".',
                },
                {
                  title: '2. State Bayes’ Theorem',
                  latex: `P(S_3 \\mid A) = \\frac{P(S_3)P(A \\mid S_3)}{\\sum_{i=1}^{3} P(S_i)P(A \\mid S_i)}`,
                  explanation: 'Posterior probability of S_3 equals its joint crash probability divided by total crash probability P(A).',
                },
                {
                  title: '3. Compute Each Joint Probability',
                  latex: `P(S_1 \\cap A) = 0.3(0.02) = 0.006, \\; P(S_2 \\cap A) = 0.5(0.03) = 0.015, \\; P(S_3 \\cap A) = 0.2(0.05) = 0.010`,
                  explanation: 'Multiply each server\'s traffic share by its crash rate.',
                },
                {
                  title: '4. Compute Total Probability P(A)',
                  latex: `P(A) = 0.006 + 0.015 + 0.010 = ${fmt(t4ExamBayes.value.totalProb, 4)}`,
                  explanation: 'Overall crash probability across all three servers is 0.031 (3.1%).',
                },
                {
                  title: '5. Compute Posterior & Interpret',
                  latex: `P(S_3 \\mid A) = \\frac{0.010}{0.031} = ${fmt(t4ExamBayes.value.posteriors[2], 4)}`,
                  explanation: 'Even though S_3 handles only 20% of jobs, its higher 5% crash rate gives it a 32.26% posterior share of crashes.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Using P(A | B_i) directly as the answer instead of P(B_i | A).',
              why: 'P(A | B_i) is the forward likelihood, not the inverse posterior probability.',
              right: 'Apply Bayes’ Theorem: divide P(B_i)P(A | B_i) by sum P(B_j)P(A | B_j).',
            },
            {
              wrong: 'Forgetting to normalize by P(A), leaving posteriors that do not sum to 1.',
              why: 'Joint probabilities sum to P(A), whereas posteriors must sum to 1.',
              right: 'Verify sum P(B_i | A) = 1 after computing all posteriors.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm3-t4-c1',
              type: 'mcq',
              question: 'In Bayes’ Theorem, what must be true about B_1, B_2, ..., B_n?',
              options: [
                'They must be mutually exclusive and exhaustive (a partition of S)',
                'They must all have equal probabilities',
                'They must be independent of A',
                'Their probabilities must sum to P(A)',
              ],
              correctIndex: 0,
              explanation: 'A valid partition requires $B_i \\cap B_j = \\emptyset$ ($i \\ne j$) and $\\sum P(B_i) = 1$.',
            },
            {
              id: 'm3-t4-c2',
              type: 'numeric',
              question: 'If P(A_1)=0.5, P(A_2)=0.5, P(E|A_1)=0.04, P(E|A_2)=0.06, find P(A_1 | E).',
              answer: { value: t4CheckBayes.value.posteriors[0], tolerance: 0.005 },
              explanation: `P(E) = 0.02 + 0.03 = 0.05; P(A_1 | E) = 0.02 / 0.05 = ${fmt(t4CheckBayes.value.posteriors[0])}.`,
            },
            {
              id: 'm3-t4-c3',
              type: 'mcq',
              question: 'What is the sum of all posterior probabilities P(B_i | A) across a partition?',
              options: ['1', 'P(A)', '0', '0.5'],
              correctIndex: 0,
              explanation: 'Normalized posteriors always sum to $1$.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m3-t5 (selfLearning: true): Advanced Applications of Bayes' Theorem
    // ========================================================================
    {
      id: 'm3-t5',
      moduleId: 'm3',
      title: "Advanced Applications of Bayes' Theorem",
      coCode: 'CO3',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Naive Bayes Spam Filters, Medical Screening & Fault Localization',
          bodyMarkdown:
            'In Computer Science and Data Science, Bayes’ Theorem powers real-world decision systems:\n\n' +
            '- **Naive Bayes Spam Filters:** Compute $P(\\text{Spam} \\mid \\text{Words})$ from prior spam rate $P(\\text{Spam})$ and keyword likelihoods $P(\\text{Words} \\mid \\text{Spam})$.\n' +
            '- **Medical Screening (Base-Rate Fallacy):** A test with $95\\%$ sensitivity and $5\\%$ false-positive rate on a rare disease ($1\\%$ prevalence) still yields a low posterior $P(\\text{Disease} \\mid +)$ because false positives outnumber true positives.\n' +
            '- **Fault Localization:** Pinpoint failing microservices or hardware nodes from telemetry alerts.',
          analogy:
            'Ignoring the prior $P(\\text{Disease}) = 0.01$ is like assuming every anomaly alert in a $99.9\\%$ healthy cluster is a real outage—most alerts from a noisy detector are false positives!',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Binary Classification Posterior (Spam / Medical / Anomaly)',
          latex:
            'P(H \\mid E) = \\frac{P(H)\\,P(E \\mid H)}{P(H)\\,P(E \\mid H) + P(H\')\\,P(E \\mid H\')}',
          variables: [
            { symbol: 'P(H)', meaning: 'Base rate / prior probability of hypothesis H (e.g. Spam or Disease)' },
            { symbol: 'P(E \\mid H)', meaning: 'True positive rate (sensitivity)' },
            { symbol: "P(E \\mid H')", meaning: 'False positive rate (1 - specificity)' },
            { symbol: 'P(H \\mid E)', meaning: 'Posterior probability given positive evidence E' },
          ],
          whenToUse:
            'Use whenever evaluating diagnostic tests, spam classifiers, or intrusion-detection alerts where base rates differ from $50\\%$.',
          sourceTag: 'extra',
        },
        {
          type: 'whyItWorks',
          title: 'Why Rare Base Rates Dominate False Positives',
          derivationSteps: [
            {
              latex: 'P(\\text{True Pos}) = 0.01 \\times 0.95 = 0.0095',
              explanation:
                'Out of $10,000$ people, $100$ have the disease and $95$ test positive.',
            },
            {
              latex: 'P(\\text{False Pos}) = 0.99 \\times 0.05 = 0.0495',
              explanation:
                'Out of $9,900$ healthy people, $495$ falsely test positive—more than $5\\times$ the true positives!',
            },
          ],
          intuition:
            'Because $P(H\')$ is $99\\times$ larger than $P(H)$, even a small $5\\%$ false-positive rate overwhelms the true positives.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm3-t5-ex1',
          problem:
            'A spam filter knows $20\\%$ of incoming emails are Spam. The word "urgent" appears in $90\\%$ of Spam emails and $5\\%$ of Ham (non-spam) emails. Given an email contains "urgent", find $P(\\text{Spam} \\mid \\text{urgent})$.',
          data: { priors: [0.2, 0.8], likelihoods: [0.9, 0.05], labels: ['Spam', 'Ham'] },
          steps: [
            {
              title: 'Compute Joint Probabilities',
              latex: `P(\\text{Spam} \\cap E) = 0.20 \\times 0.90 = ${fmt(t5SpamBayes.value.joints[0], 4)}, \\quad P(\\text{Ham} \\cap E) = 0.80 \\times 0.05 = ${fmt(t5SpamBayes.value.joints[1], 4)}`,
              explanation: 'Prior times keyword likelihood for each class.',
            },
            {
              title: 'Compute Posterior P(Spam | urgent)',
              latex: `P(\\text{Spam} \\mid E) = \\frac{0.18}{0.18 + 0.04} = \\frac{0.18}{0.22} = ${fmt(t5SpamBayes.value.posteriors[0], 4)}`,
              explanation: 'Posterior rises from $20\\%$ prior to $81.82\\%$ after seeing "urgent".',
              highlight: true,
            },
          ],
          finalAnswer: `P(Spam | urgent) = ${fmt(t5SpamBayes.value.posteriors[0], 4)} (81.82%)`,
          interpretation:
            'Bayes’ rule updates belief from $0.20$ to $0.8182$ upon observing a strong spam indicator.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'BayesLab',
          props: {
            priors: [0.01, 0.99],
            likelihoods: [0.95, 0.05],
            labels: ['Disease', 'Healthy'],
            title: 'Base-Rate & Medical/Spam Bayes Simulator',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm3-t5-p1',
              difficulty: 'easy',
              question:
                'A rare disease affects $1\\%$ of a population ($P(D)=0.01$). A test has $95\\%$ sensitivity ($P(+\\mid D)=0.95$) and $5\\%$ false-positive rate ($P(+\\mid H)=0.05$). Find $P(D \\mid +)$.',
              answer: { value: t5MedScreenBayes.value.posteriors[0], tolerance: 0.005 },
              hints: [
                'Compute $0.01(0.95) = 0.0095$ and $0.99(0.05) = 0.0495$.',
                'Total positive rate $P(+) = 0.0095 + 0.0495 = 0.0590$.',
                'Divide $0.0095 / 0.0590$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Events, Priors & Likelihoods',
                  latex: `P(D) = 0.01, \\; P(H) = 1 - 0.01 = 0.99; \\quad P(+ \\mid D) = 0.95, \\; P(+ \\mid H) = 0.05`,
                  explanation: 'D = diseased, H = healthy (complement), and + = positive test result.',
                },
                {
                  title: '2. State Bayes’ Theorem',
                  latex: `P(D \\mid +) = \\frac{P(D)P(+ \\mid D)}{P(D)P(+ \\mid D) + P(H)P(+ \\mid H)}`,
                  explanation: 'Positive predictive value is the true-positive joint probability divided by total positive rate P(+).',
                },
                {
                  title: '3. Compute True-Positive & False-Positive Joints',
                  latex: `P(D \\cap +) = 0.01(0.95) = 0.0095, \\quad P(H \\cap +) = 0.99(0.05) = 0.0495`,
                  explanation: 'Notice that false positives (0.0495) outnumber true positives (0.0095) because the disease is rare.',
                },
                {
                  title: '4. Compute Total Positive Rate P(+)',
                  latex: `P(+) = 0.0095 + 0.0495 = ${fmt(t5MedScreenBayes.value.totalProb, 4)}`,
                  explanation: '5.9% of all tested individuals test positive.',
                },
                {
                  title: '5. Compute Posterior & Interpret',
                  latex: `P(D \\mid +) = \\frac{0.0095}{0.0590} = ${fmt(t5MedScreenBayes.value.posteriors[0], 4)}`,
                  explanation: 'Only ~16.1% of positive tests are true cases (the base-rate fallacy), despite 95% test sensitivity.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t5-p2',
              difficulty: 'medium',
              question:
                'In a distributed system, Node A, B, C handle $50\\%, 30\\%, 20\\%$ of requests with timeout rates $1\\%, 4\\%, 8\\%$. Given a timeout occurred, find $P(\\text{Node B} \\mid \\text{Timeout})$.',
              answer: { value: t5FaultBayes.value.posteriors[1], tolerance: 0.005 },
              hints: [
                'Joints: $0.5(0.01)=0.005$, $0.3(0.04)=0.012$, $0.2(0.08)=0.016$.',
                'Total $P(\\text{Timeout}) = 0.005 + 0.012 + 0.016 = 0.033$.',
                'Divide $0.012 / 0.033$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Define Partition & Likelihoods',
                  latex: `P(A)=0.5, \\; P(B)=0.3, \\; P(C)=0.2; \\quad P(T\\mid A)=0.01, \\; P(T\\mid B)=0.04, \\; P(T\\mid C)=0.08`,
                  explanation: 'Nodes A, B, C partition all requests (0.5 + 0.3 + 0.2 = 1), and T denotes a timeout event.',
                },
                {
                  title: '2. State Bayes’ Theorem',
                  latex: `P(B \\mid T) = \\frac{P(B)P(T \\mid B)}{P(A)P(T \\mid A) + P(B)P(T \\mid B) + P(C)P(T \\mid C)}`,
                  explanation: 'Divide Node B\'s joint timeout probability by the total timeout probability P(T).',
                },
                {
                  title: '3. Compute Each Joint Probability',
                  latex: `P(A \\cap T) = 0.5(0.01) = 0.005, \\; P(B \\cap T) = 0.3(0.04) = 0.012, \\; P(C \\cap T) = 0.2(0.08) = 0.016`,
                  explanation: 'Multiply each node\'s traffic share by its timeout rate.',
                },
                {
                  title: '4. Compute Total Timeout Probability P(T)',
                  latex: `P(T) = 0.005 + 0.012 + 0.016 = ${fmt(t5FaultBayes.value.totalProb, 4)}`,
                  explanation: 'Overall timeout rate across the distributed system is 0.033 (3.3%).',
                },
                {
                  title: '5. Compute Posterior & Interpret',
                  latex: `P(\\text{Node B} \\mid \\text{Timeout}) = \\frac{0.012}{0.033} = ${fmt(t5FaultBayes.value.posteriors[1], 4)}`,
                  explanation: 'Given a timeout occurred, Node B is responsible 36.36% of the time.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm3-t5-p3',
              difficulty: 'exam',
              question:
                'Using the same distributed system ($P(A,B,C) = [0.5, 0.3, 0.2]$, timeout rates $[0.01, 0.04, 0.08]$), which node is MOST likely responsible for a timeout, and what is its posterior probability?',
              answer: { value: t5FaultBayes.value.posteriors[2], tolerance: 0.005 },
              hints: [
                'Compare the three joints: $0.005$, $0.012$, $0.016$.',
                'Node C has the largest joint ($0.016$), so it is the MAP cause.',
                'Divide $0.016 / 0.033$.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. List Priors & Likelihoods',
                  latex: `P(A)=0.5, \\; P(B)=0.3, \\; P(C)=0.2; \\quad P(T\\mid A)=0.01, \\; P(T\\mid B)=0.04, \\; P(T\\mid C)=0.08`,
                  explanation: 'Each node has a traffic prior and a conditional timeout rate.',
                },
                {
                  title: '2. State MAP (Maximum A Posteriori) Criterion',
                  latex: `\\arg\\max_{i \\in \\{A,B,C\\}} P(i \\mid T) = \\arg\\max_{i \\in \\{A,B,C\\}} P(i)P(T \\mid i)`,
                  explanation: 'Because P(T) is the same denominator for all nodes, the node with the largest joint numerator is the MAP cause.',
                },
                {
                  title: '3. Compute & Compare Joint Probabilities',
                  latex: `P(A \\cap T) = 0.005 < P(B \\cap T) = 0.012 < P(C \\cap T) = 0.016`,
                  explanation: 'Node C has the largest joint probability (0.016), so Node C is the most likely cause.',
                },
                {
                  title: '4. Compute Total Probability P(T)',
                  latex: `P(T) = 0.005 + 0.012 + 0.016 = ${fmt(t5FaultBayes.value.totalProb, 4)}`,
                  explanation: 'Sum all three joint probabilities to obtain the normalizing denominator 0.033.',
                },
                {
                  title: '5. Compute MAP Posterior & Interpret',
                  latex: `P(\\text{Node C} \\mid \\text{Timeout}) = \\frac{0.016}{0.033} = ${fmt(t5FaultBayes.value.posteriors[2], 4)}`,
                  explanation: 'Node C is the MAP root cause with posterior probability ~48.48%.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Assuming P(Disease | +) = P(+ | Disease) = 95%.',
              why: 'This is the base-rate fallacy: ignoring low prior prevalence P(Disease) = 0.01.',
              right: 'Always combine prior P(H) with both true-positive and false-positive likelihoods.',
            },
            {
              wrong: 'Using equal priors (50/50) when class imbalance exists.',
              why: 'In spam filtering or anomaly detection, class priors are heavily skewed.',
              right: 'Plug actual domain priors into Bayes’ Theorem.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm3-t5-c1',
              type: 'mcq',
              question: 'Why can a positive medical test with 95% sensitivity still indicate a low probability of disease?',
              options: [
                'When the disease is rare, false positives from the large healthy population outnumber true positives',
                'Because sensitivity is subtracted from 1',
                'Because priors must equal 0.5',
                'Because Bayes’ Theorem ignores false positives',
              ],
              correctIndex: 0,
              explanation: 'Low base rate $P(D)$ makes $P(H) \\cdot P(+ \\mid H)$ large relative to $P(D) \\cdot P(+ \\mid D)$.',
            },
            {
              id: 'm3-t5-c2',
              type: 'numeric',
              question: '10% of servers are faulty. An alert triggers for 80% of faulty servers and 10% of normal servers. Find P(Faulty | Alert).',
              answer: { value: t5CheckBayes.value.posteriors[0], tolerance: 0.005 },
              explanation: `P(Alert) = 0.1(0.8) + 0.9(0.1) = 0.17; P(Faulty | Alert) = 0.08 / 0.17 = ${fmt(t5CheckBayes.value.posteriors[0], 4)}.`,
            },
            {
              id: 'm3-t5-c3',
              type: 'mcq',
              question: 'In a Naive Bayes spam classifier, P(Spam) before reading any words of an email is called:',
              options: ['Prior probability', 'Posterior probability', 'Likelihood', 'Total probability'],
              correctIndex: 0,
              explanation: '$P(\\text{Spam})$ is the prior probability before observing evidence.',
            },
          ],
        },
      ],
    },
  ],
};
