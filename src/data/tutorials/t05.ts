import { TutorialLab } from '../types';
import {
  additionTheorem,
  conditionalProbability,
  multiplicationTheorem,
  independenceCheck,
} from '../../lib/stats/probability';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets (all numeric answers derived via src/lib/stats/probability)
// ============================================================================

// Worked Model: Example 3.1 from MCA11_notes.tex
const pA = 1 / 2;
const pB = 1 / 3;
const pC = 1 / 4;
const pNotA = 1 - pA;
const pNotB = 1 - pB;
const pNotC = 1 - pC;
const modelNoneAB = multiplicationTheorem(pNotA, pNotB);
const modelNoneABC = multiplicationTheorem(modelNoneAB.value, pNotC);
const modelSolved = 1 - modelNoneABC.value;
const modelOnlyA = multiplicationTheorem(multiplicationTheorem(pA, pNotB).value, pNotC).value;
const modelOnlyB = multiplicationTheorem(multiplicationTheorem(pNotA, pB).value, pNotC).value;
const modelOnlyC = multiplicationTheorem(multiplicationTheorem(pNotA, pNotB).value, pC).value;
const modelExactlyOne = modelOnlyA + modelOnlyB + modelOnlyC;

// P1 (easy): Addition theorem
const p1Add = additionTheorem(0.45, 0.35, 0.15);

// P2 (easy): Multiplication theorem
const p2Mul = multiplicationTheorem(0.6, 0.4);

// P3 (medium): Conditional probability
const p3Cond = conditionalProbability(0.18, 0.45);

// P4 (medium): Independent union P(A U B) = P(A) + P(B) - P(A)*P(B)
const p4Joint = multiplicationTheorem(0.9, 0.85);
const p4Union = additionTheorem(0.9, 0.85, p4Joint.value);

// P5 (exam): At least one of three independent servers fails
const p5Fail = [0.1, 0.2, 0.15];
const p5None12 = multiplicationTheorem(1 - p5Fail[0], 1 - p5Fail[1]);
const p5None123 = multiplicationTheorem(p5None12.value, 1 - p5Fail[2]);
const p5AtLeastOne = 1 - p5None123.value;

// P6 (exam): Given P(A)=0.4, P(B)=0.5, P(A U B)=0.7 -> find P(A n B) and check independence
const p6A = 0.4;
const p6B = 0.5;
const p6Union = 0.7;
const p6Joint = p6A + p6B - p6Union;
const p6Ind = independenceCheck(p6A, p6B, p6Joint);
const p6AddCheck = additionTheorem(p6A, p6B, p6Joint);

export const t05: TutorialLab = {
  id: 't05',
  number: 5,
  title: 'Addition and Multiplication Theorem',
  aim: 'Apply the Addition Theorem for unions of events, Conditional Probability, the Multiplication Theorem for joint events, and Independence checks to multi-component systems.',
  prerequisites: [
    {
      moduleId: 'm3',
      topicId: 'm3-t1',
      label: 'Random Experiment, Sample Space & Axiomatic Probability',
    },
    {
      moduleId: 'm3',
      topicId: 'm3-t2',
      label: 'Algebra of Events & Addition Theorem',
    },
    {
      moduleId: 'm3',
      topicId: 'm3-t3',
      label: 'Conditional Probability, Multiplication Theorem & Independence',
    },
  ],
  workedModel: {
    id: 't05-model',
    problem:
      'Example 3.1 (Notes): A bug in code can be solved by three developers A, B, C independently with probabilities P(A) = 1/2, P(B) = 1/3, P(C) = 1/4. Find the probability that: (i) the bug is solved, (ii) exactly one developer solves it.',
    data: { pA, pB, pC },
    steps: [
      {
        title: 'Compute Complement Probabilities',
        latex: `P(A') = \\frac{1}{2}, \\quad P(B') = \\frac{2}{3}, \\quad P(C') = \\frac{3}{4}`,
        explanation: 'Complement rule P(E\') = 1 - P(E).',
      },
      {
        title: '(i) Probability Bug Is Solved',
        latex: `P(\\text{solved}) = 1 - P(A')P(B')P(C') = 1 - \\left(${fmt(pNotA)}\\cdot ${fmt(pNotB)}\\cdot ${fmt(pNotC)}\\right) = 1 - ${fmt(modelNoneABC.value)} = ${fmt(modelSolved)}`,
        explanation: 'Used independence and the complement "at least one solves = 1 - none solves".',
      },
      {
        title: '(ii) Probability Exactly One Solves It',
        latex: `P(\\text{only } A) + P(\\text{only } B) + P(\\text{only } C) = ${fmt(modelOnlyA)} + ${fmt(modelOnlyB)} + ${fmt(modelOnlyC)} = ${fmt(modelExactlyOne)}`,
        explanation: 'Summed the three mutually exclusive single-solver configurations.',
      },
    ],
    finalAnswer: `(i) P(solved) = ${fmt(modelSolved)} (3/4), (ii) P(exactly one) = ${fmt(modelExactlyOne)} (11/24)`,
    interpretation:
      'Independent redundancy boosts the chance of solving the bug from 50% (A alone) to 75% (at least one of A, B, C).',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't05-p1',
      difficulty: 'easy',
      question:
        'Given P(A) = 0.45, P(B) = 0.35, and P(A ∩ B) = 0.15, compute P(A ∪ B) using the Addition Theorem.',
      data: { pA: 0.45, pB: 0.35, pAandB: 0.15 },
      answer: { value: Number(p1Add.value.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Apply P(A U B) = P(A) + P(B) - P(A n B).',
        'Add 0.45 + 0.35 = 0.80.',
        'Subtract the overlap 0.15.',
      ],
      fullSolutionSteps: p1Add.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'addition-theorem',
    },
    {
      id: 't05-p2',
      difficulty: 'easy',
      question:
        'If P(A) = 0.6 and P(B | A) = 0.4, compute the joint probability P(A ∩ B) using the Multiplication Theorem.',
      data: { pA: 0.6, pBGivenA: 0.4 },
      answer: { value: Number(p2Mul.value.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Use P(A n B) = P(A) * P(B | A).',
        'Multiply 0.6 * 0.4.',
        'Result is 0.24.',
      ],
      fullSolutionSteps: p2Mul.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'multiplication-theorem',
    },
    {
      id: 't05-p3',
      difficulty: 'medium',
      question:
        'In a system audit, P(A ∩ B) = 0.18 and P(B) = 0.45. Compute the conditional probability P(A | B).',
      data: { pAandB: 0.18, pB: 0.45 },
      answer: { value: Number(p3Cond.value.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Use P(A | B) = P(A n B) / P(B).',
        'Divide 0.18 by 0.45.',
        'Simplify 18 / 45 = 2 / 5.',
      ],
      fullSolutionSteps: p3Cond.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'conditional-probability',
    },
    {
      id: 't05-p4',
      difficulty: 'medium',
      question:
        'Two independent microservices A and B have uptime probabilities P(A) = 0.90 and P(B) = 0.85. Find the probability that at least one service is up, i.e. P(A ∪ B).',
      data: { pA: 0.9, pB: 0.85 },
      answer: { value: Number(p4Union.value.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Since A and B are independent, P(A n B) = P(A) * P(B) = 0.90 * 0.85.',
        'Apply the Addition Theorem: P(A U B) = P(A) + P(B) - P(A n B).',
        'Alternatively, 1 - P(A\')*P(B\') = 1 - (0.10)*(0.15).',
      ],
      fullSolutionSteps: [
        ...p4Joint.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
        ...p4Union.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
      ],
      sourceTag: 'extra',
      generatorKey: 'independent-union',
    },
    {
      id: 't05-p5',
      difficulty: 'exam',
      question:
        'Three independent servers fail with probabilities 0.10, 0.20, and 0.15 respectively during a peak window. Find the probability that at least one server fails.',
      data: { failureProbs: p5Fail },
      answer: { value: Number(p5AtLeastOne.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Use the complement: P(at least one fails) = 1 - P(none fails).',
        'Reliability of each server: 0.90, 0.80, 0.85.',
        'Multiply 0.90 * 0.80 * 0.85 and subtract from 1.',
      ],
      fullSolutionSteps: [
        {
          title: 'Compute P(none fails)',
          latex: `P(\\text{none}) = (1 - 0.10)(1 - 0.20)(1 - 0.15) = 0.90 \\times 0.80 \\times 0.85 = ${fmt(p5None123.value)}`,
          explanation: 'By independence, multiply individual survival probabilities.',
        },
        {
          title: 'Subtract from 1',
          latex: `P(\\text{at least one fails}) = 1 - ${fmt(p5None123.value)} = ${fmt(p5AtLeastOne)}`,
          explanation: 'Complement of no failures is at least one failure.',
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'three-independent-at-least-one',
    },
    {
      id: 't05-p6',
      difficulty: 'exam',
      question:
        'Given P(A) = 0.4, P(B) = 0.5, and P(A ∪ B) = 0.7, compute P(A ∩ B) and verify whether A and B are independent.',
      data: { pA: p6A, pB: p6B, pUnion: p6Union },
      answer: { value: Number(p6Joint.toFixed(4)), tolerance: 0.005 },
      hints: [
        'Rearrange the Addition Theorem: P(A n B) = P(A) + P(B) - P(A U B).',
        'Compare P(A n B) with P(A) * P(B) = 0.4 * 0.5 = 0.20.',
        'If P(A n B) = P(A) * P(B), the events are independent.',
      ],
      fullSolutionSteps: [
        {
          title: 'Solve for P(A ∩ B)',
          latex: `P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.4 + 0.5 - 0.7 = ${fmt(p6Joint)}`,
          explanation: p6AddCheck.steps[0].note,
        },
        ...p6Ind.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
      ],
      sourceTag: 'extra',
      generatorKey: 'independence-check',
    },
  ],
};
