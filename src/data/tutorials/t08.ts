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
          title: '1. Given Joint PDF & Support',
          latex: `f(x,y) = k\\,x\\,y \\quad \\text{for } 0 \\le x \\le 2, \\; 0 \\le y \\le 1`,
          explanation: 'Identify the unnormalized joint PDF and its rectangular support [0, 2] × [0, 1].',
        },
        {
          title: '2. Normalization Formula',
          latex: `\\int_{0}^{2} \\int_{0}^{1} f(x,y)\\,dy\\,dx = 1`,
          explanation: 'Any valid continuous joint PDF must integrate to 1 over its entire support.',
        },
        {
          title: '3. Substitute & Separate Iterated Integrals',
          latex: `k \\left(\\int_{0}^{2} x\\,dx\\right) \\left(\\int_{0}^{1} y\\,dy\\right) = 1`,
          explanation: 'Because the limits are constants and the integrand factors into x and y, separate the double integral into a product of two 1D integrals.',
        },
        {
          title: '4. Evaluate Each Integral',
          latex: `\\int_{0}^{2} x\\,dx = \\left[\\frac{x^2}{2}\\right]_{0}^{2} = \\frac{4}{2} - 0 = 2, \\quad \\int_{0}^{1} y\\,dy = \\left[\\frac{y^2}{2}\\right]_{0}^{1} = \\frac{1}{2} - 0 = 0.5 \\implies k \\cdot (${r(p1Base)}) = 1`,
          explanation: 'Multiply the two integral values: 2 × 0.5 = 1.0 (confirmed numerically via Simpson integration).',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `k = \\frac{1}{${r(p1Base)}} = ${r(p1K)}`,
          explanation: 'Setting k = 1 ensures the total probability volume under f(x,y) = xy over [0,2]×[0,1] equals 1.',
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
          title: '1. Given Joint PDF & Support',
          latex: `f(x,y) = \\frac{1}{4} = 0.25 \\quad \\text{for } 0 \\le x \\le 2, \\; 0 \\le y \\le 2`,
          explanation: 'The joint distribution is uniform over the 2×2 square [0, 2] × [0, 2] (area = 4, height = 1/4).',
        },
        {
          title: '2. Marginal PDF Formula',
          latex: `f_X(x) = \\int_{-\\infty}^{\\infty} f(x,y)\\,dy = \\int_{0}^{2} f(x,y)\\,dy`,
          explanation: 'To find the marginal density f_X(x) at x = 1, integrate out y across its entire support [0, 2].',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `f_X(1) = \\int_{0}^{2} \\frac{1}{4}\\,dy`,
          explanation: 'Substitute f(1, y) = 1/4 for 0 ≤ y ≤ 2 into the marginal integral.',
        },
        {
          title: '4. Evaluate the Definite Integral',
          latex: `f_X(1) = \\left[\\frac{y}{4}\\right]_{0}^{2} = \\frac{2}{4} - \\frac{0}{4} = 0.5`,
          explanation: 'Evaluate the antiderivative y/4 at the upper limit y = 2 and lower limit y = 0.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `f_X(1) = ${r(p2Fx1)}`,
          explanation: 'The marginal PDF of X is Uniform(0, 2) with constant density 0.5 on [0, 2], so f_X(1) = 0.5.',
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
          title: '1. Given Joint PDF & Evaluation Point',
          latex: `f(x,y) = x + y \\; \\text{on } [0,1]\\times[0,1]; \\quad f(0.2, 0.2) = 0.2 + 0.2 = 0.40`,
          explanation: 'We want to compute f_X(0.2)·f_Y(0.2) and compare it to the joint density f(0.2, 0.2) = 0.40.',
        },
        {
          title: '2. Marginal & Independence Formulas',
          latex: `f_X(x) = \\int_{0}^{1} (x + y)\\,dy, \\quad f_Y(y) = \\int_{0}^{1} (x + y)\\,dx, \\quad \\text{check } f_X(x)f_Y(y) \\stackrel{?}{=} f(x,y)`,
          explanation: 'Continuous X and Y are independent iff f(x,y) = f_X(x)f_Y(y) everywhere on the support.',
        },
        {
          title: '3. Evaluate Both Marginal Integrals at 0.2',
          latex: `f_X(0.2) = \\int_{0}^{1} (0.2 + y)\\,dy = \\left[0.2y + \\frac{y^2}{2}\\right]_{0}^{1} = 0.2 + 0.5 = ${r(p3Fx02)}; \\quad f_Y(0.2) = \\left[\\frac{x^2}{2} + 0.2x\\right]_{0}^{1} = 0.5 + 0.2 = ${r(p3Fy02)}`,
          explanation: 'Integrate out y for f_X(0.2) and integrate out x for f_Y(0.2).',
        },
        {
          title: '4. Multiply Marginals & Compare with Joint PDF',
          latex: `f_X(0.2)\\cdot f_Y(0.2) = ${r(p3Fx02)} \\times ${r(p3Fy02)} = ${r(p3Prod02)} \\ne f(0.2, 0.2) = 0.40`,
          explanation: `The marginal product 0.49 differs from 0.40 by 0.09 (max grid error across [0,1]×[0,1] is ${r(p3Check.value.maxError)}).`,
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `f_X(0.2)f_Y(0.2) = ${r(p3Prod02)} \\quad (\\text{Independent} = ${p3Check.value.isIndependent})`,
          explanation: 'Because f_X(0.2)f_Y(0.2) = 0.49 ≠ f(0.2, 0.2) = 0.40, X and Y are stochastically dependent.',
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
          title: '1. Given Joint PDF & Event Region',
          latex: `f(x,y) = 6xy^2 \\; \\text{on } [0,1]\\times[0,1]; \\quad A = \\{0 \\le X \\le 0.5, \\; 0 \\le Y \\le 0.5\\}`,
          explanation: 'Identify the joint PDF on the unit square and the rectangular event region [0, 0.5] × [0, 0.5].',
        },
        {
          title: '2. Marginalization & Independence Formula',
          latex: `f_X(x) = \\int_{0}^{1} 6xy^2\\,dy = 6x\\left[\\frac{y^3}{3}\\right]_{0}^{1} = 2x, \\quad f_Y(y) = \\int_{0}^{1} 6xy^2\\,dx = 6y^2\\left[\\frac{x^2}{2}\\right]_{0}^{1} = 3y^2`,
          explanation: `Since f_X(x)f_Y(y) = (2x)(3y²) = 6xy² = f(x,y) on [0,1]×[0,1] (max grid error = ${p4Check.value.maxError.toExponential(2)}), X and Y are independent.`,
        },
        {
          title: '3. Substitute into Joint Probability Integral',
          latex: `P(0 \\le X \\le 0.5, 0 \\le Y \\le 0.5) = \\left(\\int_{0}^{0.5} 2x\\,dx\\right) \\left(\\int_{0}^{0.5} 3y^2\\,dy\\right)`,
          explanation: 'By independence, the double integral over [0, 0.5] × [0, 0.5] factors into P(0 ≤ X ≤ 0.5) · P(0 ≤ Y ≤ 0.5).',
        },
        {
          title: '4. Intermediate Arithmetic',
          latex: `P(0 \\le X \\le 0.5) = \\left[x^2\\right]_{0}^{0.5} = 0.25, \\quad P(0 \\le Y \\le 0.5) = \\left[y^3\\right]_{0}^{0.5} = 0.125 \\implies 0.25 \\times 0.125 = 0.03125`,
          explanation: 'Evaluate each 1D integral and multiply: 0.25 × 0.125 = 0.03125 (matching 2D Simpson integration).',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(0 \\le X \\le 0.5, \\; 0 \\le Y \\le 0.5) = ${r(p4Prob)}`,
          explanation: 'There is a 3.13% probability that both X and Y fall in [0, 0.5].',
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
          title: '1. Given Joint PDF & Triangular Support',
          latex: `f(x,y) = 8xy \\quad \\text{for } 0 \\le x \\le y \\le 1`,
          explanation: 'Note that the support is NOT a rectangle: for any fixed x ∈ [0, 1], y only varies from x to 1.',
        },
        {
          title: '2. Marginal PDF Formula with Coupled Limits',
          latex: `f_X(x) = \\int_{x}^{1} f(x,y)\\,dy = \\int_{x}^{1} 8xy\\,dy`,
          explanation: 'Integrate over the active y-interval [x, 1] rather than [0, 1], because f(x,y) = 0 when y < x.',
        },
        {
          title: '3. Full Numerical Substitution at x = 0.5',
          latex: `f_X(0.5) = \\int_{0.5}^{1} 8(0.5)y\\,dy = \\int_{0.5}^{1} 4y\\,dy`,
          explanation: 'Substitute x = 0.5 into both the integrand 8xy and the lower integration limit y = x = 0.5.',
        },
        {
          title: '4. Evaluate Antiderivative & Limits',
          latex: `f_X(0.5) = \\left[2y^2\\right]_{0.5}^{1} = 2(1)^2 - 2(0.5)^2 = 2(1 - 0.25) = 2(0.75) = 1.5`,
          explanation: 'Compute 2(1) - 2(0.25) = 2 - 0.5 = 1.5 (also f_X(x) = 4x(1 - x²) in general).',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `f_X(0.5) = ${r(p5Fx05)}`,
          explanation: 'Even though 8xy looks factorable, the triangular domain 0 ≤ x ≤ y ≤ 1 couples the limits, so X and Y are dependent.',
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
          title: '1. Given Joint PDF & Support',
          latex: `f(x,y) = e^{-(x+y)} = e^{-x}e^{-y} \\quad \\text{for } x \\ge 0, \\; y \\ge 0`,
          explanation: 'The support [0, ∞) × [0, ∞) is a product set (rectangular), and the joint density factors cleanly into g(x)h(y).',
        },
        {
          title: '2. Marginal PDFs & Independence Formula',
          latex: `f_X(x) = \\int_{0}^{\\infty} e^{-(x+y)}\\,dy = e^{-x}, \\quad f_Y(y) = \\int_{0}^{\\infty} e^{-(x+y)}\\,dx = e^{-y} \\implies f_X(x)f_Y(y) = f(x,y)`,
          explanation: `Both marginals are Exponential(1) and their product equals f(x,y) everywhere (numerical grid error = ${p6Check.value.maxError.toExponential(2)}), confirming independence.`,
        },
        {
          title: '3. Substitute into Joint Probability',
          latex: `P(0 \\le X \\le 1, \\; 0 \\le Y \\le 1) = \\left(\\int_{0}^{1} e^{-x}\\,dx\\right) \\left(\\int_{0}^{1} e^{-y}\\,dy\\right)`,
          explanation: 'Use independence to split the 2D probability over [0, 1] × [0, 1] into the product of two identical 1D integrals.',
        },
        {
          title: '4. Intermediate Arithmetic Breakdown',
          latex: `\\int_{0}^{1} e^{-x}\\,dx = \\left[-e^{-x}\\right]_{0}^{1} = 1 - e^{-1} \\approx 1 - 0.3679 = 0.6321 \\implies (0.6321)^2 = ${r(p6Prob)}`,
          explanation: 'Compute 1 - e^{-1} ≈ 0.63212 and square it to obtain 0.3996.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(0 \\le X \\le 1, \\; 0 \\le Y \\le 1) = (1 - e^{-1})^2 = ${r(p6Prob)} \\quad (\\text{Independent} = ${p6Check.value.isIndependent})`,
          explanation: 'There is a 39.96% probability that both independent Exponential(1) variables fall in [0, 1].',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't08-exponential-joint',
    },
  ],
};
