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
      fullSolutionSteps: [
        {
          title: 'Given Event Probabilities',
          latex: `P(A) = 0.45, \\quad P(B) = 0.35, \\quad P(A \\cap B) = 0.15`,
          explanation: 'Identify the individual probabilities of events A and B along with their joint overlap P(A ∩ B).',
        },
        {
          title: 'Addition Theorem of Probability',
          latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
          explanation: 'Subtracting P(A ∩ B) prevents double-counting outcomes that belong to both A and B.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(A \\cup B) = 0.45 + 0.35 - 0.15`,
          explanation: 'Substitute the three given probabilities into the Addition Theorem.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `0.45 + 0.35 = 0.80 \\implies 0.80 - 0.15 = 0.65`,
          explanation: 'First add P(A) + P(B) = 0.80, then subtract the overlap 0.15.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(A \\cup B) = ${fmt(p1Add.value)}`,
          explanation: `The probability that at least one of A or B occurs is ${fmt(p1Add.value)} (65%).`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Marginal & Conditional Probabilities',
          latex: `P(A) = 0.6, \\qquad P(B \\mid A) = 0.4`,
          explanation: 'Identify the marginal probability of event A and the conditional probability of B given A.',
        },
        {
          title: 'Multiplication Theorem Formula',
          latex: `P(A \\cap B) = P(A) \\cdot P(B \\mid A)`,
          explanation: 'The joint probability of both A and B occurring equals the probability of A times the probability of B given A has occurred.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(A \\cap B) = 0.6 \\times 0.4`,
          explanation: 'Substitute P(A) = 0.6 and P(B | A) = 0.4.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `0.6 \\times 0.4 = \\frac{6}{10} \\times \\frac{4}{10} = \\frac{24}{100} = 0.24`,
          explanation: 'Multiply the two decimals: 6 tenths times 4 tenths equals 24 hundredths.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(A \\cap B) = ${fmt(p2Mul.value)}`,
          explanation: `The joint probability that both A and B occur is ${fmt(p2Mul.value)} (24%).`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Joint & Conditioning Probabilities',
          latex: `P(A \\cap B) = 0.18, \\qquad P(B) = 0.45 \\;(> 0)`,
          explanation: 'Identify the joint probability P(A ∩ B) and the conditioning event probability P(B).',
        },
        {
          title: 'Conditional Probability Formula',
          latex: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`,
          explanation: 'Conditioning on B restricts the sample space to B, so we divide the joint probability by P(B).',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(A \\mid B) = \\frac{0.18}{0.45}`,
          explanation: 'Substitute P(A ∩ B) = 0.18 in the numerator and P(B) = 0.45 in the denominator.',
        },
        {
          title: 'Intermediate Fraction Simplification',
          latex: `\\frac{0.18}{0.45} = \\frac{18}{45} = \\frac{2}{5} = 0.4`,
          explanation: 'Multiply numerator and denominator by 100 to get 18/45, then divide both by 9 to obtain 2/5 = 0.4.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(A \\mid B) = ${fmt(p3Cond.value)}`,
          explanation: `Given that event B occurred in the audit, the probability of event A is ${fmt(p3Cond.value)} (40%).`,
          highlight: true,
        },
      ],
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
        {
          title: 'Given Independent Events',
          latex: `P(A) = 0.90, \\qquad P(B) = 0.85, \\qquad A \\perp B \\text{ (independent)}`,
          explanation: 'Identify the uptime probabilities of the two independent microservices A and B.',
        },
        {
          title: 'Independence & Addition Theorem Formulas',
          latex: `P(A \\cap B) = P(A) \\cdot P(B), \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
          explanation: 'Independence allows multiplying marginals for P(A ∩ B), which is then used in the Addition Theorem for P(A ∪ B).',
        },
        {
          title: 'Compute Joint Probability P(A ∩ B)',
          latex: `P(A \\cap B) = 0.90 \\times 0.85 = ${fmt(p4Joint.value)}`,
          explanation: 'Multiply 0.90 by 0.85 to get 0.765 (the probability both services are up simultaneously).',
        },
        {
          title: 'Union Substitution & Arithmetic',
          latex: `P(A \\cup B) = 0.90 + 0.85 - ${fmt(p4Joint.value)} = 1.75 - ${fmt(p4Joint.value)} = ${fmt(p4Union.value)}`,
          explanation: 'Add 0.90 + 0.85 = 1.75 and subtract 0.765. (Equivalently, 1 - 0.10 * 0.15 = 1 - 0.015 = 0.985.)',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(A \\cup B) = ${fmt(p4Union.value)}`,
          explanation: `The probability that at least one microservice is up is ${fmt(p4Union.value)} (98.5%).`,
          highlight: true,
        },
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
          title: 'Define Failure Events & Complements',
          latex: `P(F_1) = 0.10,\\; P(F_2) = 0.20,\\; P(F_3) = 0.15 \\implies P(F_1') = 0.90,\\; P(F_2') = 0.80,\\; P(F_3') = 0.85`,
          explanation: 'Let F_i be the event that server i fails; its survival probability is P(F_i\') = 1 - P(F_i).',
        },
        {
          title: 'Complement & Independence Formula',
          latex: `P(\\text{at least one fails}) = 1 - P(\\text{none fails}) = 1 - P(F_1')P(F_2')P(F_3')`,
          explanation: 'Using the complement avoids summing 7 separate failure combinations; independence factors the joint survival probability.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(\\text{none fails}) = 0.90 \\times 0.80 \\times 0.85`,
          explanation: 'Multiply the three individual survival probabilities.',
        },
        {
          title: 'Intermediate Multiplication & Subtraction',
          latex: `0.90 \\times 0.80 = 0.72,\\quad 0.72 \\times 0.85 = ${fmt(p5None123.value)} \\implies 1 - ${fmt(p5None123.value)} = ${fmt(p5AtLeastOne)}`,
          explanation: 'First 0.90 * 0.80 = 0.72, then 0.72 * 0.85 = 0.612 (probability all three survive), and 1 - 0.612 = 0.388.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(\\text{at least one fails}) = ${fmt(p5AtLeastOne)}`,
          explanation: `There is a ${fmt(p5AtLeastOne)} (38.8%) probability that at least one of the three servers fails during the peak window.`,
          highlight: true,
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
          title: 'Given Probabilities',
          latex: `P(A) = 0.4, \\quad P(B) = 0.5, \\quad P(A \\cup B) = 0.7`,
          explanation: 'List the given marginal probabilities and the union probability.',
        },
        {
          title: 'Rearranged Addition Theorem & Independence Criterion',
          latex: `P(A \\cap B) = P(A) + P(B) - P(A \\cup B), \\qquad A \\perp B \\iff P(A \\cap B) = P(A) \\cdot P(B)`,
          explanation: 'Solve the Addition Theorem for the intersection, then compare it to the product P(A)*P(B) to test independence.',
        },
        {
          title: 'Compute P(A ∩ B)',
          latex: `P(A \\cap B) = 0.4 + 0.5 - 0.7 = 0.9 - 0.7 = ${fmt(p6Joint)}`,
          explanation: `${p6AddCheck.steps[0].note} Add 0.4 + 0.5 = 0.9 and subtract 0.7 to get P(A ∩ B) = 0.2.`,
        },
        {
          title: 'Compare P(A ∩ B) with P(A) · P(B)',
          latex: `P(A) \\cdot P(B) = 0.4 \\times 0.5 = 0.20 = P(A \\cap B)`,
          explanation: 'The product P(A)*P(B) = 0.20 matches P(A ∩ B) = 0.20 exactly.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(A \\cap B) = ${fmt(p6Joint)} \\quad (\\text{Events } A \\text{ and } B \\text{ are } ${p6Ind.value.isIndependent ? '\\text{independent}' : '\\text{dependent}'})`,
          explanation: `P(A ∩ B) = ${fmt(p6Joint)}, and since P(A ∩ B) = P(A)·P(B), events A and B are ${p6Ind.value.isIndependent ? 'statistically independent' : 'dependent'}.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'independence-check',
    },
  ],
};
