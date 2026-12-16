import { TutorialLab } from '../types';
import {
  jointContinuousIndependenceCheck,
  simpsonIntegrate,
} from '../../lib/stats/randomVariables';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 4.4 from MCA11_notes.tex
const modelEx44 = jointContinuousIndependenceCheck(
  (x, y) => 4 * x * y,
  [0, 1],
  [0, 1],
  5,
  100
);

// Graded Problems (2 easy, 2 medium, 2 exam)
// P1: Normalize f(x,y) = k*x*y on [0,2] x [0,1]
const p1Base = simpsonIntegrate(
  (x) => simpsonIntegrate((y) => x * y, 0, 1, 100),
  0,
  2,
  100
);
const p1K = 1 / p1Base;

// P2: f(x,y) = 1/4 on [0,2] x [0,2], find marginal f_X(1)
const p2Fx1 = simpsonIntegrate((_y) => 0.25, 0, 2, 100);

// P3: f(x,y) = x + y on [0,1] x [0,1] -> dependent; find f_X(0.2) * f_Y(0.2)
const p3Check = jointContinuousIndependenceCheck(
  (x, y) => x + y,
  [0, 1],
  [0, 1],
  5,
  100
);
const p3Fx02 = simpsonIntegrate((y) => 0.2 + y, 0, 1, 100);
const p3Fy02 = simpsonIntegrate((x) => x + 0.2, 0, 1, 100);
const p3Prod02 = p3Fx02 * p3Fy02;

// P4: f(x,y) = 6*x*y^2 on [0,1] x [0,1] -> independent; find P(0<=X<=0.5, 0<=Y<=0.5)
const p4Check = jointContinuousIndependenceCheck(
  (x, y) => 6 * x * y * y,
  [0, 1],
  [0, 1],
  5,
  100
);
const p4Prob = simpsonIntegrate(
  (x) => simpsonIntegrate((y) => 6 * x * y * y, 0, 0.5, 100),
  0,
  0.5,
  100
);

// P5: f(x,y) = 8*x*y on 0 <= x <= y <= 1 (triangular support -> dependent); find f_X(0.5)
const p5Fx05 = simpsonIntegrate((y) => 8 * 0.5 * y, 0.5, 1, 100);

// P6: f(x,y) = e^{-(x+y)} on x>=0, y>=0 (independent); compute P(0<=X<=1, 0<=Y<=1)
const p6Check = jointContinuousIndependenceCheck(
  (x, y) => Math.exp(-(x + y)),
  [0, 12],
  [0, 12],
  5,
  120
);
const p6Prob = simpsonIntegrate(
  (x) => simpsonIntegrate((y) => Math.exp(-(x + y)), 0, 1, 100),
  0,
  1,
  100
);

export const t08: TutorialLab = {
  id: 't08',
  number: 8,
  title: 'Independence of Continuous Random Variables',
  aim: 'Compute marginal PDFs f_X(x) and f_Y(y) by integrating the joint PDF f(x,y), verify stochastic independence f(x,y) = f_X(x)f_Y(y) over the support, and evaluate 2D joint probabilities.',
  prerequisites: [
    {
      moduleId: 'm4',
      topicId: 'm4-t2',
      label: 'Continuous Random Variables & PDF',
    },
    {
      moduleId: 'm4',
      topicId: 'm4-t4',
      label: '2D Random Variables, Joint Distribution, Independence & Covariance',
    },
  ],
  workedModel: {
    id: 't08-model',
    problem:
      'Example 4.4 (Notes — Tutorial 8): Let f(x,y) = 4xy for 0 ≤ x ≤ 1, 0 ≤ y ≤ 1, and 0 otherwise. Check whether X and Y are independent.',
    steps: [
      {
        title: '1. Find Marginal PDFs',
        latex: `f_X(x) = \\int_{0}^{1} 4xy\\,dy = 4x\\left[\\frac{y^2}{2}\\right]_{0}^{1} = 2x, \\qquad f_Y(y) = \\int_{0}^{1} 4xy\\,dx = 2y`,
        explanation: 'Integrate out y to obtain f_X(x), and integrate out x to obtain f_Y(y).',
      },
      {
        title: '2. Check Product f_X(x) · f_Y(y)',
        latex: `f_X(x)f_Y(y) = (2x)(2y) = 4xy = f(x,y) \\quad (\\text{max grid error } = ${modelEx44.value.maxError.toExponential(2)})`,
        explanation: `Verified numerically across the 5×5 grid: independent = ${modelEx44.value.isIndependent}.`,
        highlight: true,
      },
    ],
    finalAnswer: `X and Y are ${modelEx44.value.isIndependent ? 'independent' : 'dependent'}`,
    interpretation:
      'Since f(x,y) = f_X(x)f_Y(y) for all (x,y) in the rectangular support [0,1]×[0,1], X and Y are independent.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't08-p1',
      difficulty: 'easy',
      question:
        'A continuous joint PDF is defined as f(x,y) = k·x·y for 0 ≤ x ≤ 2 and 0 ≤ y ≤ 1, and 0 otherwise. Find the normalization constant k.',
      answer: { value: r(p1K), tolerance: 0.01 },
      hints: [
        'Total probability over the support must equal 1: ∬ f(x,y) dx dy = 1.',
        'Integrate ∫₀² x dx = 2 and ∫₀¹ y dy = 0.5.',
        'k × 2 × 0.5 = 1 ⇒ k = 1.',
      ],
      fullSolutionSteps: [
        {
          title: 'Normalize Joint PDF',
          latex: `k \\int_{0}^{2} x\\,dx \\int_{0}^{1} y\\,dy = k \\cdot ${r(p1Base)} = 1 \\implies k = ${r(p1K)}`,
          explanation: 'Evaluate the double integral over [0,2]×[0,1] and set equal to 1.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-normalize-k',
    },
    {
      id: 't08-p2',
      difficulty: 'easy',
      question:
        'Let f(x,y) = 1/4 for 0 ≤ x ≤ 2 and 0 ≤ y ≤ 2 (uniform on a 2×2 square). Find the marginal density f_X(1).',
      answer: { value: r(p2Fx1), tolerance: 0.01 },
      hints: [
        'f_X(x) = ∫₀² f(x,y) dy.',
        'Integrate 1/4 with respect to y from 0 to 2.',
        '(1/4) × 2 = 0.5.',
      ],
      fullSolutionSteps: [
        {
          title: 'Integrate Out y',
          latex: `f_X(1) = \\int_{0}^{2} \\frac{1}{4}\\,dy = \\left[\\frac{y}{4}\\right]_{0}^{2} = ${r(p2Fx1)}`,
          explanation: 'Marginal distribution of X is Uniform(0, 2).',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-uniform-marginal',
    },
    {
      id: 't08-p3',
      difficulty: 'medium',
      question:
        'For f(x,y) = x + y on 0 ≤ x ≤ 1, 0 ≤ y ≤ 1, compute the marginal product f_X(0.2)·f_Y(0.2) to compare against f(0.2, 0.2) = 0.4.',
      answer: { value: r(p3Prod02), tolerance: 0.005 },
      hints: [
        'Find f_X(x) = ∫₀¹ (x + y) dy = x + 0.5, and similarly f_Y(y) = y + 0.5.',
        'Evaluate f_X(0.2) = 0.7 and f_Y(0.2) = 0.7.',
        'Multiply 0.7 × 0.7 = 0.49 (≠ 0.40, so X and Y are dependent).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Marginal PDFs',
          latex: `f_X(0.2) = \\int_{0}^{1} (0.2 + y)\\,dy = ${r(p3Fx02)}, \\quad f_Y(0.2) = \\int_{0}^{1} (x + 0.2)\\,dx = ${r(p3Fy02)}`,
          explanation: 'Compute both marginals at x = 0.2 and y = 0.2.',
        },
        {
          title: '2. Product vs Joint PDF',
          latex: `f_X(0.2)f_Y(0.2) = ${r(p3Prod02)} \\ne f(0.2, 0.2) = 0.40 \\quad (\\text{max grid error } = ${r(p3Check.value.maxError)})`,
          explanation: 'Because f_X(x)f_Y(y) ≠ f(x,y), X and Y are dependent.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-dependent-product',
    },
    {
      id: 't08-p4',
      difficulty: 'medium',
      question:
        'Let f(x,y) = 6xy² for 0 ≤ x ≤ 1, 0 ≤ y ≤ 1. Verify X and Y are independent and compute P(0 ≤ X ≤ 0.5, 0 ≤ Y ≤ 0.5).',
      answer: { value: r(p4Prob), tolerance: 0.005 },
      hints: [
        'Since f(x,y) = (2x)(3y²) on [0,1]×[0,1], X and Y are independent.',
        'Compute P(0 ≤ X ≤ 0.5) = ∫₀⁰·⁵ 2x dx = 0.25.',
        'Compute P(0 ≤ Y ≤ 0.5) = ∫₀⁰·⁵ 3y² dy = 0.125, then multiply.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Independence Check',
          latex: `f_X(x) = 2x, \\; f_Y(y) = 3y^2 \\implies f_X(x)f_Y(y) = 6xy^2 = f(x,y) \\; (\\text{max err } = ${p4Check.value.maxError.toExponential(2)})`,
          explanation: 'X and Y are independent.',
        },
        {
          title: '2. Joint Probability',
          latex: `P(0 \\le X \\le 0.5, 0 \\le Y \\le 0.5) = \\int_{0}^{0.5} \\int_{0}^{0.5} 6xy^2\\,dy\\,dx = ${r(p4Prob)}`,
          explanation: 'Equals P(X ≤ 0.5) · P(Y ≤ 0.5) = 0.25 × 0.125 = 0.03125.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-factorable-prob',
    },
    {
      id: 't08-p5',
      difficulty: 'exam',
      question:
        'Suppose f(x,y) = 8xy on the triangular region 0 ≤ x ≤ y ≤ 1, and 0 elsewhere. Compute the marginal PDF value f_X(0.5).',
      answer: { value: r(p5Fx05), tolerance: 0.01 },
      hints: [
        'For a fixed x, y ranges from x to 1 (NOT 0 to 1!).',
        'f_X(0.5) = ∫_{0.5}^{1} 8(0.5)y dy = ∫_{0.5}^{1} 4y dy.',
        '[2y²]_{0.5}^{1} = 2(1 - 0.25) = 1.5.',
      ],
      fullSolutionSteps: [
        {
          title: 'Integrate over Triangular Support',
          latex: `f_X(0.5) = \\int_{0.5}^{1} 8(0.5)y\\,dy = \\left[2y^2\\right]_{0.5}^{1} = ${r(p5Fx05)}`,
          explanation:
            'Because the support limits depend on x (x ≤ y ≤ 1), X and Y are NOT independent even though 8xy looks factorable.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-triangular-support',
    },
    {
      id: 't08-p6',
      difficulty: 'exam',
      question:
        'Let f(x,y) = e^{-(x+y)} for x ≥ 0, y ≥ 0, and 0 otherwise. Verify independence and compute P(0 ≤ X ≤ 1, 0 ≤ Y ≤ 1).',
      answer: { value: r(p6Prob), tolerance: 0.005 },
      hints: [
        'f(x,y) = e^{-x} · e^{-y} factors cleanly over [0,∞) × [0,∞).',
        'P(0 ≤ X ≤ 1) = 1 - e^{-1} ≈ 0.6321.',
        'By independence, P(0 ≤ X ≤ 1, 0 ≤ Y ≤ 1) = (1 - e^{-1})².',
      ],
      fullSolutionSteps: [
        {
          title: '1. Independence Verification',
          latex: `f_X(x) = e^{-x}, \\; f_Y(y) = e^{-y} \\implies f_X(x)f_Y(y) = e^{-(x+y)} \\; (\\text{max err } = ${p6Check.value.maxError.toExponential(2)})`,
          explanation: 'X and Y are independent Exponential(1) random variables.',
        },
        {
          title: '2. Joint Probability',
          latex: `P(0 \\le X \\le 1, 0 \\le Y \\le 1) = (1 - e^{-1})^2 = ${r(p6Prob)}`,
          explanation: 'Product of the two marginal probabilities.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-exponential-joint',
    },
  ],
};
