import { ModuleMeta } from '../types';
import {
  continuousCDF,
  continuousExpectation,
  continuousVariance,
  discreteExpectation,
  jointContinuousIndependenceCheck,
  jointDiscreteAnalysis,
  linearTransformEV,
  simpsonIntegrate,
  solveDiscreteK,
} from '../../lib/stats/randomVariables';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Precomputed values for Module 4 via src/lib/stats/randomVariables.ts

// Topic 1: Example 4.1 & Practice
const ex41K = solveDiscreteK([0, 1, 2, 3], [1, 2, 3, 4]);
const ex41EV = discreteExpectation([0, 1, 2, 3], ex41K.value.probs);

const p41Easy = solveDiscreteK([1, 2, 3, 4], [1, 2, 2, 5]);
const p41Med = discreteExpectation([0, 1, 2, 3], [0.5, 0.3, 0.15, 0.05]);
const p41ExamK = solveDiscreteK([-1, 0, 1, 2], [1, 2, 2, 3]);
const p41ExamEV = discreteExpectation([-1, 0, 1, 2], p41ExamK.value.probs);
const cp41Num = discreteExpectation([1, 2, 3], [0.2, 0.5, 0.3]);

// Topic 2: Example 4.2 & Practice
const ex42Base = simpsonIntegrate((x) => x * (1 - x), 0, 1, 100);
const ex42K = 1 / ex42Base;
const ex42Mean = continuousExpectation((x) => ex42K * x * (1 - x), 0, 1, 100);
const ex42CdfHalf = continuousCDF((x) => ex42K * x * (1 - x), 0, 0.5, 100);

const p42EasyBase = simpsonIntegrate((x) => x, 0, 2, 100);
const p42EasyK = 1 / p42EasyBase;
const p42Med = continuousCDF((x) => 3 * x * x, 0, 0.5, 100);
const p42Exam = continuousVariance((x) => 2 * (1 - x), 0, 1, 100);
const cp42Num = continuousExpectation((x) => 2 * x, 0, 1, 100);

// Topic 3: Expectation, Variance & Linear Transformations
const ex43Base = discreteExpectation([1, 2, 4], [0.2, 0.5, 0.3]);
const ex43Trans = linearTransformEV(ex43Base.value.mean, ex43Base.value.variance, 3, 5);

const p43Easy = linearTransformEV(10, 4, 2, 3);
const p43Med = linearTransformEV(5, 9, -2, 7);
const p43ExamBase = discreteExpectation([0, 2, 4], [0.25, 0.5, 0.25]);
const p43ExamTrans = linearTransformEV(p43ExamBase.value.mean, p43ExamBase.value.variance, 4, -1);
const cp43Num = linearTransformEV(12, 16, 0.5, 4);

// Topic 4: 2D RVs (Examples 4.3 & 4.4)
const ex43Joint = jointDiscreteAnalysis(
  [1, 2],
  [1, 2],
  [
    [0.18, 0.42],
    [0.12, 0.28],
  ]
);
const ex44Joint = jointContinuousIndependenceCheck((x, y) => 4 * x * y, [0, 1], [0, 1], 5, 100);

const p44Easy = jointDiscreteAnalysis(
  [0, 1],
  [0, 1],
  [
    [0.2, 0.3],
    [0.1, 0.4],
  ]
);
const p44Med = jointDiscreteAnalysis(
  [1, 2],
  [1, 3],
  [
    [0.1, 0.2],
    [0.3, 0.4],
  ]
);
const p44Exam = jointDiscreteAnalysis(
  [0, 2],
  [1, 3],
  [
    [0.25, 0.15],
    [0.15, 0.45],
  ]
);
const cp44Num = jointDiscreteAnalysis(
  [1, 2],
  [0, 1],
  [
    [0.1, 0.3],
    [0.4, 0.2],
  ]
);

export const module4: ModuleMeta = {
  id: 'm4',
  number: 4,
  title: 'Random Variable and Expectation',
  coCode: 'CO4',
  hours: 8,
  description:
    'Discrete and continuous RVs, expectation, variance, joint distributions, independence, and covariance.',
  topics: [
    {
      id: 'm4-t1',
      moduleId: 'm4',
      title: 'Discrete Random Variables & PMF',
      coCode: 'CO4',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'What is a Discrete Random Variable?',
          bodyMarkdown:
            'A **Random Variable (RV)** $X$ is a real-valued function $X: S \\to \\mathbb{R}$ assigning a numerical value to each outcome in the sample space $S$. A **Discrete Random Variable** takes countable values $x_1, x_2, \\dots$, and its **Probability Mass Function (PMF)** $p(x_i) = P(X = x_i)$ assigns a non-negative probability to each value such that the total probability equals $1$.',
          analogy:
            'Think of a discrete RV as a hash map / dictionary mapping each discrete event (like HTTP status codes or retry counts `0, 1, 2, 3`) to its probability weight, where all weights must be $\\ge 0$ and sum to `1.0`.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'PMF Normalization & Cumulative Distribution Function (CDF)',
          latex:
            'p(x_i) = P(X = x_i) \\ge 0, \\qquad \\sum_i p(x_i) = 1, \\qquad F(x) = P(X \\le x) = \\sum_{x_i \\le x} p(x_i)',
          variables: [
            { symbol: 'x_i', meaning: 'Countable values taken by discrete RV X' },
            { symbol: 'p(x_i)', meaning: 'Probability Mass Function at x_i' },
            { symbol: 'F(x)', meaning: 'Cumulative Distribution Function up to x' },
          ],
          whenToUse:
            'Use for countable outcomes (number of failed packets, defective items, server retries) to validate a PMF, solve for an unknown constant k, or compute interval probabilities P(a ≤ X ≤ b).',
          whenNotToUse:
            'Do not use sums for continuous measurements (latency, height, temperature) where P(X = c) = 0; use a continuous PDF and integrals instead.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Normalization Fixes Unknown Constant k',
          derivationSteps: [
            {
              latex: 'S = \\{ \\text{all possible outcomes} \\} \\implies P(S) = 1',
              explanation: 'By the second axiom of probability, the total probability over the entire sample space is 1.',
            },
            {
              latex: '\\sum_{i} p(x_i) = \\sum_{i} w_i k = k \\sum_{i} w_i = 1',
              explanation: 'Since the events {X = x_i} are mutually exclusive and exhaustive, their probabilities sum to 1.',
            },
            {
              latex: 'k = \\frac{1}{\\sum_i w_i}',
              explanation: 'Dividing 1 by the sum of weights uniquely determines the normalizing constant k.',
            },
          ],
          intuition:
            'Normalization guarantees that the probabilities form a valid partition of 100% of all possible outcomes.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-4-1',
          problem:
            'Example 4.1 (Notes): A discrete RV $X$ has PMF $x = (0, 1, 2, 3)$ with $p(x) = (k, 2k, 3k, 4k)$. Find $k$, $E[X]$, and $\\text{Var}(X)$.',
          data: { values: [0, 1, 2, 3], weights: [1, 2, 3, 4] },
          steps: [
            {
              title: '1. Solve for k using normalization',
              latex: `\\sum p(x) = k + 2k + 3k + 4k = 10k = 1 \\implies k = ${r(ex41K.value.k)}`,
              explanation: 'Set the sum of all PMF values equal to 1.',
              highlight: true,
            },
            {
              title: '2. Compute E[X]',
              latex: `E[X] = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = ${r(ex41EV.value.mean)}`,
              explanation: 'Multiply each value x_i by its probability p(x_i) and sum.',
            },
            {
              title: '3. Compute E[X²] and Var(X)',
              latex: `E[X^2] = 0^2(0.1) + 1^2(0.2) + 2^2(0.3) + 3^2(0.4) = ${r(ex41EV.value.ex2)}, \\quad \\text{Var}(X) = ${r(ex41EV.value.ex2)} - (${r(ex41EV.value.mean)})^2 = ${r(ex41EV.value.variance)}`,
              explanation: 'Apply Var(X) = E[X²] - (E[X])².',
              highlight: true,
            },
          ],
          finalAnswer: `k = ${r(ex41K.value.k)}, E[X] = ${r(ex41EV.value.mean)}, Var(X) = ${r(ex41EV.value.variance)}`,
          interpretation:
            'Each unit step in X increases probability linearly up to 0.4, centering the distribution at 2.0 with unit variance.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'DiscreteRVBuilder',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm4-t1-p1',
              difficulty: 'easy',
              question:
                'A discrete RV $X$ takes values $1, 2, 3, 4$ with probabilities $k, 2k, 2k, 5k$. Find the value of $k$.',
              answer: { value: r(p41Easy.value.k), tolerance: 0.005 },
              hints: [
                'For a valid PMF, the sum of all probabilities must equal 1.',
                'Add the coefficients of k: 1 + 2 + 2 + 5.',
                'Solve 10k = 1.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Support & PMF Weights',
                  latex: `X \\in \\{1, 2, 3, 4\\}, \\quad p(1)=k, \\; p(2)=2k, \\; p(3)=2k, \\; p(4)=5k`,
                  explanation: 'Each probability weight is expressed as a multiple of the unknown constant k ≥ 0.',
                },
                {
                  title: '2. State PMF Normalization Axiom',
                  latex: `\\sum_{x} p(x) = 1`,
                  explanation: 'For a valid discrete probability mass function, the sum of probabilities across all support values must equal 1.',
                },
                {
                  title: '3. Substitute & Combine Like Terms',
                  latex: `k + 2k + 2k + 5k = 1 \\implies 10k = 1`,
                  explanation: 'Add the coefficients of k: 1 + 2 + 2 + 5 = 10.',
                },
                {
                  title: '4. Solve for k & Final Answer',
                  latex: `k = \\frac{1}{10} = ${r(p41Easy.value.k)}`,
                  explanation: 'With k = 0.1, the PMF values are (0.1, 0.2, 0.2, 0.5), which are all non-negative and sum to 1.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm4-t1-p2',
              difficulty: 'medium',
              question:
                'The number of API retries $X \\in \\{0, 1, 2, 3\\}$ for a request has PMF $p(0)=0.5, p(1)=0.3, p(2)=0.15, p(3)=0.05$. Find the expected number of retries $E[X]$.',
              answer: { value: r(p41Med.value.mean), tolerance: 0.01 },
              hints: [
                'Use E[X] = Σ x_i · p(x_i).',
                'Compute 0(0.5) + 1(0.3) + 2(0.15) + 3(0.05).',
                'Sum the products: 0 + 0.3 + 0.3 + 0.15.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Support & PMF',
                  latex: `X \\in \\{0, 1, 2, 3\\}, \\quad p(0)=0.5, \\; p(1)=0.3, \\; p(2)=0.15, \\; p(3)=0.05`,
                  explanation: 'Verify normalization: 0.5 + 0.3 + 0.15 + 0.05 = 1.0.',
                },
                {
                  title: '2. State Expectation Formula',
                  latex: `E[X] = \\sum_{i} x_i \\cdot p(x_i)`,
                  explanation: 'The expected value is the probability-weighted sum of all possible values of X.',
                },
                {
                  title: '3. Substitute Term-by-Term',
                  latex: `E[X] = 0(0.5) + 1(0.3) + 2(0.15) + 3(0.05)`,
                  explanation: 'Multiply each retry count x_i by its probability p(x_i).',
                },
                {
                  title: '4. Compute Individual Products',
                  latex: `E[X] = 0 + 0.30 + 0.30 + 0.15`,
                  explanation: 'Evaluate each term before summing.',
                },
                {
                  title: '5. Final Answer',
                  latex: `E[X] = ${r(p41Med.value.mean)}`,
                  explanation: 'An API request averages 0.75 retries in the long run.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t1-p3',
              difficulty: 'exam',
              question:
                'A discrete RV $X$ has values $(-1, 0, 1, 2)$ with PMF $(k, 2k, 2k, 3k)$. Find $\\text{Var}(X)$.',
              answer: { value: r(p41ExamEV.value.variance), tolerance: 0.01 },
              hints: [
                'First find k from k + 2k + 2k + 3k = 1.',
                'Compute E[X] and E[X²] using p(x) = (0.125, 0.25, 0.25, 0.375).',
                'Apply Var(X) = E[X²] - (E[X])².',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Normalize PMF to Find k',
                  latex: `k + 2k + 2k + 3k = 8k = 1 \\implies k = ${r(p41ExamK.value.k)}, \\quad p = (0.125, 0.25, 0.25, 0.375)`,
                  explanation: 'Solve 8k = 1 to get k = 0.125 and substitute into (k, 2k, 2k, 3k).',
                },
                {
                  title: '2. State Variance Formula',
                  latex: `\\text{Var}(X) = E[X^2] - (E[X])^2`,
                  explanation: 'Compute the first moment E[X] and second moment E[X²] separately, then subtract (E[X])².',
                },
                {
                  title: '3. Compute First Moment E[X]',
                  latex: `E[X] = (-1)(0.125) + 0(0.25) + 1(0.25) + 2(0.375) = -0.125 + 0 + 0.25 + 0.75 = ${r(p41ExamEV.value.mean)}`,
                  explanation: 'Weighted sum of x_i · p(x_i) gives E[X] = 0.875.',
                },
                {
                  title: '4. Compute Second Moment E[X²]',
                  latex: `E[X^2] = (-1)^2(0.125) + 0^2(0.25) + 1^2(0.25) + 2^2(0.375) = 0.125 + 0 + 0.25 + 1.5 = ${r(p41ExamEV.value.ex2)}`,
                  explanation: 'Square each support value x_i before multiplying by p(x_i) to get E[X²] = 1.875.',
                },
                {
                  title: '5. Compute Var(X) & Final Answer',
                  latex: `\\text{Var}(X) = ${r(p41ExamEV.value.ex2)} - (${r(p41ExamEV.value.mean)})^2 = 1.875 - 0.7656 = ${r(p41ExamEV.value.variance)}`,
                  explanation: 'Subtracting (0.875)² = 0.765625 from 1.875 yields Var(X) ≈ 1.1094.',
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
              wrong: 'Allowing negative p(x_i) as long as Σ p(x_i) = 1.',
              why: 'Probabilities can never be negative.',
              right: 'Verify BOTH conditions: p(x_i) ≥ 0 for all i AND Σ p(x_i) = 1.',
            },
            {
              wrong: 'Computing E[X] by averaging x_i without multiplying by p(x_i).',
              why: 'Outcomes are not necessarily equally likely.',
              right: 'Always weight each x_i by its probability p(x_i): E[X] = Σ x_i p(x_i).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm4-t1-c1',
              type: 'mcq',
              question: 'Which two conditions must a function $p(x_i)$ satisfy to be a valid PMF?',
              options: [
                'p(x_i) ≥ 0 for all i and Σ p(x_i) = 1',
                'p(x_i) ≤ 1 for all i and Σ x_i p(x_i) = 1',
                'p(x_i) > 0 for all i and ∫ p(x) dx = 1',
                'Σ p(x_i) = 0 and p(x_i) ≥ 0',
              ],
              correctIndex: 0,
              explanation: 'A discrete PMF must be non-negative at every point and sum to 1 over all values.',
            },
            {
              id: 'm4-t1-c2',
              type: 'numeric',
              question: 'If $X \\in \\{1, 2, 3\\}$ has PMF $p(1)=0.2, p(2)=0.5, p(3)=0.3$, compute $E[X]$.',
              answer: { value: r(cp41Num.value.mean), tolerance: 0.01 },
              explanation: `E[X] = 1(0.2) + 2(0.5) + 3(0.3) = ${r(cp41Num.value.mean)}.`,
            },
            {
              id: 'm4-t1-c3',
              type: 'mcq',
              question: 'For a discrete RV $X$, what does the CDF $F(x)$ represent?',
              options: [
                'P(X = x)',
                'P(X ≤ x) = Σ_{x_i ≤ x} p(x_i)',
                'P(X > x)',
                'The derivative of p(x)',
              ],
              correctIndex: 1,
              explanation: 'F(x) is the cumulative probability P(X ≤ x) summed over all x_i ≤ x.',
            },
          ],
        },
      ],
    },
    {
      id: 'm4-t2',
      moduleId: 'm4',
      title: 'Continuous Random Variables & PDF',
      coCode: 'CO4',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Continuous Random Variables and Density',
          bodyMarkdown:
            'A **Continuous Random Variable** $X$ can take uncountably many values in an interval $(a, b)$. Because there are infinitely many points, the probability at any exact single point is zero: $P(X = c) = 0$. Instead, probability is measured as the **area under the Probability Density Function (PDF)** $f(x)$ over an interval.',
          analogy:
            'Think of $f(x)$ like a CPU latency histogram whose bin widths shrink toward zero: the height $f(x)$ can exceed $1$, but the total area under the curve across all latencies must equal `1.0`.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'PDF Properties, Interval Probability & CDF',
          latex:
            'f(x) \\ge 0, \\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1, \\quad P(a \\le X \\le b) = \\int_{a}^{b} f(x)\\,dx, \\quad F(x) = \\int_{-\\infty}^{x} f(t)\\,dt, \\quad f(x) = \\frac{d}{dx}F(x)',
          variables: [
            { symbol: 'f(x)', meaning: 'Probability Density Function (PDF)' },
            { symbol: 'F(x)', meaning: 'Cumulative Distribution Function (CDF)' },
            { symbol: 'a, b', meaning: 'Interval endpoints' },
          ],
          whenToUse:
            'Use when X is measured on a continuous scale (response time, voltage, duration) to find normalizing constant k, interval probabilities, or moments E[X] and E[X²].',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why P(X = c) = 0 Yet P(a ≤ X ≤ b) > 0',
          derivationSteps: [
            {
              latex: 'P(c \\le X \\le c) = \\int_{c}^{c} f(x)\\,dx = 0',
              explanation: 'The integral over a zero-width interval [c, c] is always 0.',
            },
            {
              latex: 'P(a \\le X \\le b) = P(a < X < b) = F(b) - F(a)',
              explanation: 'Because single endpoints carry zero probability, ≤ and < give identical probabilities for continuous RVs.',
            },
          ],
          intuition:
            'A single geometric point has zero width, so only intervals with non-zero width accumulate positive area under the density curve.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-4-2',
          problem:
            'Example 4.2 (Notes): Let $f(x) = kx(1-x)$ for $0 \\le x \\le 1$, and $0$ otherwise. Find $k$, $E[X]$, and $P(X \\le 0.5)$.',
          data: { a: 0, b: 1 },
          steps: [
            {
              title: '1. Solve for k',
              latex: `\\int_{0}^{1} kx(1-x)\\,dx = k\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = k\\left(${r(ex42Base, 6)}\\right) = 1 \\implies k = ${r(ex42K)}`,
              explanation: 'Integrate f(x) over its support [0, 1] and equate to 1.',
              highlight: true,
            },
            {
              title: '2. Compute E[X]',
              latex: `E[X] = \\int_{0}^{1} ${r(ex42K)}x^2(1-x)\\,dx = ${r(ex42Mean.value)}`,
              explanation: 'Integrate x·f(x) over [0, 1].',
            },
            {
              title: '3. Compute P(X ≤ 0.5)',
              latex: `P(X \\le 0.5) = \\int_{0}^{0.5} ${r(ex42K)}(x - x^2)\\,dx = ${r(ex42CdfHalf.value)}`,
              explanation: 'Evaluate the CDF F(0.5) from 0 to 0.5.',
              highlight: true,
            },
          ],
          finalAnswer: `k = ${r(ex42K)}, E[X] = ${r(ex42Mean.value)}, P(X ≤ 0.5) = ${r(ex42CdfHalf.value)}`,
          interpretation:
            'Because f(x) = 6x(1-x) is symmetric around x = 0.5, the mean is 0.5 and exactly half the area lies below 0.5.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'ContinuousPDFLab',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm4-t2-p1',
              difficulty: 'easy',
              question: 'A continuous RV has PDF $f(x) = kx$ for $0 \\le x \\le 2$ and $0$ otherwise. Find $k$.',
              answer: { value: r(p42EasyK), tolerance: 0.01 },
              hints: [
                'Integrate f(x) from 0 to 2 and set equal to 1.',
                '∫_0^2 x dx = [x²/2]_0^2 = 2.',
                'Solve 2k = 1.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify PDF & Support Domain',
                  latex: `f(x) = kx \\; \\text{for } 0 \\le x \\le 2, \\quad f(x) = 0 \\; \\text{otherwise}`,
                  explanation: 'Only the interval [0, 2] has non-zero probability density.',
                },
                {
                  title: '2. State PDF Normalization Condition',
                  latex: `\\int_{-\\infty}^{\\infty} f(x)\\,dx = \\int_{0}^{2} kx\\,dx = 1`,
                  explanation: 'The total area under any valid probability density function must equal 1.',
                },
                {
                  title: '3. Evaluate Definite Integral',
                  latex: `k \\int_{0}^{2} x\\,dx = k \\left[\\frac{x^2}{2}\\right]_{0}^{2} = k \\left(\\frac{4}{2} - 0\\right) = ${r(p42EasyBase)}k`,
                  explanation: 'Integrating x from 0 to 2 yields 2.',
                },
                {
                  title: '4. Solve for k & Final Answer',
                  latex: `${r(p42EasyBase)}k = 1 \\implies k = \\frac{1}{2} = ${r(p42EasyK)}`,
                  explanation: 'With k = 0.5, f(x) = 0.5x ≥ 0 on [0, 2] and integrates to 1.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t2-p2',
              difficulty: 'medium',
              question: 'Given $f(x) = 3x^2$ for $0 \\le x \\le 1$ (and $0$ elsewhere), find $P(X \\le 0.5)$.',
              answer: { value: r(p42Med.value), tolerance: 0.005 },
              hints: [
                'Integrate f(x) from 0 to 0.5.',
                'Antiderivative of 3x² is x³.',
                'Evaluate (0.5)³ - 0³.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify PDF Domain & Target Interval',
                  latex: `f(x) = 3x^2 \\; \\text{on } [0, 1]; \\quad \\text{target: } P(X \\le 0.5) = F(0.5)`,
                  explanation: 'Since f(x) = 0 for x < 0, we only integrate from 0 to 0.5.',
                },
                {
                  title: '2. State CDF Integral Formula',
                  latex: `P(X \\le 0.5) = \\int_{-\\infty}^{0.5} f(x)\\,dx = \\int_{0}^{0.5} 3x^2\\,dx`,
                  explanation: 'For a continuous RV, P(X ≤ b) is the area under f(x) up to b.',
                },
                {
                  title: '3. Find Antiderivative',
                  latex: `\\int 3x^2\\,dx = x^3 + C`,
                  explanation: 'By the power rule, the antiderivative of 3x² is x³.',
                },
                {
                  title: '4. Evaluate Limits & Final Answer',
                  latex: `P(X \\le 0.5) = \\left[x^3\\right]_{0}^{0.5} = (0.5)^3 - 0^3 = ${r(p42Med.value)}`,
                  explanation: 'There is a 12.5% probability that X falls in [0, 0.5].',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t2-p3',
              difficulty: 'exam',
              question: 'For $f(x) = 2(1-x)$ on $0 \\le x \\le 1$, compute $\\text{Var}(X)$.',
              answer: { value: r(p42Exam.value.variance), tolerance: 0.005 },
              hints: [
                'Compute E[X] = ∫_0^1 x · 2(1-x) dx.',
                'Compute E[X²] = ∫_0^1 x² · 2(1-x) dx.',
                'Use Var(X) = E[X²] - (E[X])².',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify PDF & Domain',
                  latex: `f(x) = 2(1 - x) = 2 - 2x \\; \\text{for } 0 \\le x \\le 1`,
                  explanation: 'The PDF is supported on [0, 1] and 0 elsewhere.',
                },
                {
                  title: '2. State Continuous Variance Formulas',
                  latex: `E[X] = \\int_{0}^{1} x f(x)\\,dx, \\quad E[X^2] = \\int_{0}^{1} x^2 f(x)\\,dx, \\quad \\text{Var}(X) = E[X^2] - (E[X])^2`,
                  explanation: 'Compute the first and second moments by integrating over [0, 1].',
                },
                {
                  title: '3. Compute First Moment E[X]',
                  latex: `E[X] = \\int_{0}^{1} (2x - 2x^2)\\,dx = \\left[x^2 - \\frac{2x^3}{3}\\right]_{0}^{1} = 1 - \\frac{2}{3} = \\frac{1}{3} \\approx ${r(p42Exam.value.mean)}`,
                  explanation: 'Integrating x·f(x) over [0, 1] gives E[X] = 1/3.',
                },
                {
                  title: '4. Compute Second Moment E[X²]',
                  latex: `E[X^2] = \\int_{0}^{1} (2x^2 - 2x^3)\\,dx = \\left[\\frac{2x^3}{3} - \\frac{x^4}{2}\\right]_{0}^{1} = \\frac{2}{3} - \\frac{1}{2} = \\frac{1}{6} \\approx ${r(p42Exam.value.ex2)}`,
                  explanation: 'Integrating x²·f(x) over [0, 1] gives E[X²] = 1/6.',
                },
                {
                  title: '5. Compute Var(X) & Final Answer',
                  latex: `\\text{Var}(X) = ${r(p42Exam.value.ex2)} - (${r(p42Exam.value.mean)})^2 = \\frac{1}{6} - \\frac{1}{9} = \\frac{1}{18} \\approx ${r(p42Exam.value.variance)}`,
                  explanation: 'Subtracting (1/3)² = 1/9 from 1/6 gives 1/18 ≈ 0.0556.',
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
              wrong: 'Evaluating f(x) at a point and calling it P(X = x).',
              why: 'f(x) is a density, not a probability; it can even be greater than 1.',
              right: 'Probabilities for continuous RVs come only from integrating f(x) over an interval [a, b].',
            },
            {
              wrong: 'Integrating from -∞ to +∞ instead of the support [a, b].',
              why: 'Outside the support, f(x) = 0, which changes the bounds of integration.',
              right: 'Restrict every integral to the interval where f(x) > 0.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm4-t2-c1',
              type: 'mcq',
              question: 'For a continuous RV $X$, what is $P(X = 0.5)$?',
              options: ['f(0.5)', 'F(0.5)', '0', '1'],
              correctIndex: 2,
              explanation: 'For any continuous RV, the probability at a single exact point is 0.',
            },
            {
              id: 'm4-t2-c2',
              type: 'numeric',
              question: 'If $f(x) = 2x$ on $0 \\le x \\le 1$, find $E[X]$.',
              answer: { value: r(cp42Num.value), tolerance: 0.01 },
              explanation: `E[X] = ∫_0^1 x(2x) dx = 2/3 ≈ ${r(cp42Num.value)}.`,
            },
            {
              id: 'm4-t2-c3',
              type: 'mcq',
              question: 'How is the PDF $f(x)$ related to the CDF $F(x)$?',
              options: [
                'f(x) = ∫ F(t) dt',
                'f(x) = d/dx F(x)',
                'f(x) = 1 - F(x)',
                'f(x) = [F(x)]²',
              ],
              correctIndex: 1,
              explanation: 'The PDF is the first derivative of the CDF wherever F(x) is differentiable.',
            },
          ],
        },
      ],
    },
    {
      id: 'm4-t3',
      moduleId: 'm4',
      title: 'Expectation, Variance & Basic Properties',
      coCode: 'CO4',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Expectation and Variance Rules',
          bodyMarkdown:
            'Expectation $E[X]$ measures the center of gravity of a distribution, while **Variance** $\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$ measures spread. **Linearity of Expectation** $E[aX + b] = aE[X] + b$ and $E[X \\pm Y] = E[X] \\pm E[Y]$ **ALWAYS holds** (even when $X$ and $Y$ are dependent). Variance, however, ignores additive constants ($b$) and scales by $a^2$.',
          analogy:
            'Converting server latency from seconds $X$ to milliseconds plus a fixed `5 ms` network overhead ($Y = 1000X + 5$) shifts the mean by $+5$, while the variance scales by $1000^2$ and ignores the $+5$ constant.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Linearity of Expectation & Variance Transformation',
          latex:
            'E[aX + b] = aE[X] + b, \\qquad \\text{Var}(aX + b) = a^2\\text{Var}(X), \\qquad \\text{Var}(aX \\pm bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y) \\pm 2ab\\,\\text{Cov}(X,Y)',
          variables: [
            { symbol: 'a, b', meaning: 'Real constants' },
            { symbol: 'E[X]', meaning: 'Mean (first moment) of X' },
            { symbol: 'Var(X)', meaning: 'Variance E[X²] - (E[X])²' },
            { symbol: 'Cov(X,Y)', meaning: 'Covariance between X and Y (0 if independent)' },
          ],
          whenToUse:
            'Use whenever transforming an RV linearly (Y = aX + b) or combining two RVs (X ± Y).',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Additive Constants Vanish in Variance',
          derivationSteps: [
            {
              latex: '\\text{Var}(aX + b) = E[(aX + b - (a\\mu + b))^2]',
              explanation: 'Substitute E[aX + b] = aμ + b into the definition of variance.',
            },
            {
              latex: '= E[(a(X - \\mu))^2] = a^2 E[(X - \\mu)^2] = a^2 \\text{Var}(X)',
              explanation: 'The +b and -b cancel out; squaring pulls out a².',
            },
          ],
          intuition:
            'Shifting every data point by the same constant moves the entire distribution rigidly without changing how spread out it is.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-4-3-props',
          problem:
            'A discrete RV $X \\in \\{1, 2, 4\\}$ has PMF $p(1)=0.2, p(2)=0.5, p(4)=0.3$. Find $E[3X + 5]$ and $\\text{Var}(3X + 5)$.',
          data: { values: [1, 2, 4], probs: [0.2, 0.5, 0.3], a: 3, b: 5 },
          steps: [
            {
              title: '1. Compute E[X] and Var(X)',
              latex: `E[X] = ${r(ex43Base.value.mean)}, \\quad E[X^2] = ${r(ex43Base.value.ex2)}, \\quad \\text{Var}(X) = ${r(ex43Base.value.variance)}`,
              explanation: 'Evaluate the mean and variance of X first.',
            },
            {
              title: '2. Apply linear rules for Y = 3X + 5',
              latex: `E[3X + 5] = 3(${r(ex43Base.value.mean)}) + 5 = ${r(ex43Trans.value.mean)}, \\quad \\text{Var}(3X + 5) = 3^2(${r(ex43Base.value.variance)}) = ${r(ex43Trans.value.variance)}`,
              explanation: 'Scale mean by 3 and add 5; scale variance by 3² = 9.',
              highlight: true,
            },
          ],
          finalAnswer: `E[3X + 5] = ${r(ex43Trans.value.mean)}, Var(3X + 5) = ${r(ex43Trans.value.variance)}`,
          interpretation:
            'Linear transformation rules avoid recomputing the entire PMF for Y = 3X + 5.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'DiscreteRVBuilder',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm4-t3-p1',
              difficulty: 'easy',
              question: 'Given $E[X] = 10$ and $\\text{Var}(X) = 4$, find $E[2X + 3]$.',
              answer: { value: r(p43Easy.value.mean), tolerance: 0.01 },
              hints: [
                'Use linearity of expectation: E[aX + b] = aE[X] + b.',
                'Substitute a = 2, b = 3, E[X] = 10.',
                'Compute 2(10) + 3.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Moments & Linear Transform',
                  latex: `E[X] = 10, \\; \\text{Var}(X) = 4; \\quad Y = aX + b \\; \\text{with } a = 2, \\; b = 3`,
                  explanation: 'We want E[Y] = E[2X + 3]; Var(X) is not needed for the mean.',
                },
                {
                  title: '2. State Linearity of Expectation',
                  latex: `E[aX + b] = aE[X] + b`,
                  explanation: 'Expectation scales linearly by a and shifts by the constant b.',
                },
                {
                  title: '3. Substitute Values',
                  latex: `E[2X + 3] = 2(10) + 3`,
                  explanation: 'Plug in a = 2, E[X] = 10, and b = 3.',
                },
                {
                  title: '4. Final Answer',
                  latex: `E[2X + 3] = 20 + 3 = ${r(p43Easy.value.mean)}`,
                  explanation: 'Doubling X and adding 3 shifts the expected value from 10 to 23.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t3-p2',
              difficulty: 'medium',
              question: 'Given $E[X] = 5$ and $\\text{Var}(X) = 9$, find $\\text{Var}(-2X + 7)$.',
              answer: { value: r(p43Med.value.variance), tolerance: 0.01 },
              hints: [
                'Use Var(aX + b) = a² Var(X).',
                'The constant +7 does not affect variance.',
                'Compute (-2)² × 9.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Given Moments & Linear Transform',
                  latex: `E[X] = 5, \\; \\text{Var}(X) = 9; \\quad Y = aX + b \\; \\text{with } a = -2, \\; b = 7`,
                  explanation: 'We want Var(Y) = Var(-2X + 7); E[X] is not needed for variance.',
                },
                {
                  title: '2. State Variance Scaling Property',
                  latex: `\\text{Var}(aX + b) = a^2 \\cdot \\text{Var}(X)`,
                  explanation: 'Adding constant b = 7 shifts the distribution without changing its spread, while scaling by a multiplies variance by a².',
                },
                {
                  title: '3. Substitute Values',
                  latex: `\\text{Var}(-2X + 7) = (-2)^2 \\cdot 9`,
                  explanation: 'Square the negative coefficient a = -2 and multiply by Var(X) = 9.',
                },
                {
                  title: '4. Final Answer',
                  latex: `\\text{Var}(-2X + 7) = 4 \\times 9 = ${r(p43Med.value.variance)}`,
                  explanation: 'Because (-2)² = 4 > 0, variance remains non-negative and equals 36.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t3-p3',
              difficulty: 'exam',
              question:
                'A discrete RV $X \\in \\{0, 2, 4\\}$ has $p(0)=0.25, p(2)=0.50, p(4)=0.25$. Compute $\\text{Var}(4X - 1)$.',
              answer: { value: r(p43ExamTrans.value.variance), tolerance: 0.01 },
              hints: [
                'First compute E[X] and E[X²] to get Var(X).',
                'Here E[X] = 2 and E[X²] = 6, so Var(X) = 2.',
                'Compute 4² × Var(X).',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Support, PMF & Linear Transform',
                  latex: `X \\in \\{0, 2, 4\\}, \\; p = (0.25, 0.50, 0.25); \\quad Y = 4X - 1 \\; (a = 4, \\; b = -1)`,
                  explanation: 'First find Var(X) from the PMF, then apply the linear variance scaling rule.',
                },
                {
                  title: '2. Compute First & Second Moments of X',
                  latex: `E[X] = 0(0.25) + 2(0.50) + 4(0.25) = ${r(p43ExamBase.value.mean)}, \\quad E[X^2] = 0^2(0.25) + 2^2(0.50) + 4^2(0.25) = 0 + 2 + 4 = ${r(p43ExamBase.value.ex2)}`,
                  explanation: 'Evaluate E[X] = 2 and E[X²] = 6.',
                },
                {
                  title: '3. Compute Baseline Variance Var(X)',
                  latex: `\\text{Var}(X) = E[X^2] - (E[X])^2 = ${r(p43ExamBase.value.ex2)} - (${r(p43ExamBase.value.mean)})^2 = 6 - 4 = ${r(p43ExamBase.value.variance)}`,
                  explanation: 'The baseline variance of X is 2.',
                },
                {
                  title: '4. State Variance Scaling Formula',
                  latex: `\\text{Var}(4X - 1) = 4^2 \\cdot \\text{Var}(X)`,
                  explanation: 'Subtracting 1 does not affect variance; scaling by 4 multiplies variance by 4² = 16.',
                },
                {
                  title: '5. Substitute & Final Answer',
                  latex: `\\text{Var}(4X - 1) = 16 \\times ${r(p43ExamBase.value.variance)} = ${r(p43ExamTrans.value.variance)}`,
                  explanation: 'Multiplying Var(X) = 2 by 16 gives Var(4X - 1) = 32.',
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
              wrong: 'Computing Var(aX + b) as a·Var(X) + b.',
              why: 'Variance is quadratic in X and invariant to shifts.',
              right: 'Always use Var(aX + b) = a² Var(X).',
            },
            {
              wrong: 'Writing Var(X - Y) = Var(X) - Var(Y) for independent X, Y.',
              why: 'For independent RVs, variances ADD even when subtracting: a=1, b=-1 gives (-1)² = +1.',
              right: 'When X and Y are independent, Var(X - Y) = Var(X) + Var(Y).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm4-t3-c1',
              type: 'mcq',
              question: 'If $X$ and $Y$ are independent, what is $\\text{Var}(X - Y)$?',
              options: [
                'Var(X) - Var(Y)',
                'Var(X) + Var(Y)',
                'Var(X) + Var(Y) - 2Cov(X,Y)',
                '0',
              ],
              correctIndex: 1,
              explanation: 'Because b = -1 is squared in b²Var(Y), variances add for independent RVs.',
            },
            {
              id: 'm4-t3-c2',
              type: 'numeric',
              question: 'If $\\text{Var}(X) = 16$, what is $\\text{Var}(0.5X + 4)$?',
              answer: { value: r(cp43Num.value.variance), tolerance: 0.01 },
              explanation: `Var(0.5X + 4) = (0.5)² × 16 = ${r(cp43Num.value.variance)}.`,
            },
            {
              id: 'm4-t3-c3',
              type: 'mcq',
              question: 'Does $E[X + Y] = E[X] + E[Y]$ require $X$ and $Y$ to be independent?',
              options: [
                'Yes, always',
                'No, linearity of expectation ALWAYS holds',
                'Only for continuous RVs',
                'Only if Cov(X,Y) > 0',
              ],
              correctIndex: 1,
              explanation: 'Linearity of expectation holds regardless of dependence.',
            },
          ],
        },
      ],
    },
    {
      id: 'm4-t4',
      moduleId: 'm4',
      title: '2D Random Variables, Joint Distribution, Independence & Covariance',
      coCode: 'CO4',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Joint, Marginal, Conditional Distributions & Covariance',
          bodyMarkdown:
            'For two random variables $(X, Y)$, the **Joint PMF** $p(x,y) = P(X=x, Y=y)$ (or **Joint PDF** $f(x,y)$) describes their simultaneous behavior. Summing or integrating out one variable yields the **Marginal Distributions** $p_X(x), p_Y(y)$. $X$ and $Y$ are **stochastically independent** iff $p(x,y) = p_X(x)p_Y(y)$ for ALL pairs $(x,y)$ (or $f(x,y) = f_X(x)f_Y(y)$). **Covariance** $\\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$ measures linear co-movement.',
          analogy:
            'A discrete joint distribution is like a 2D SQL pivot table where row sums give $p_X(x)$, column sums give $p_Y(y)$, and independence means every cell equals `(row_sum * col_sum)`.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Marginals, Independence & Covariance',
          latex:
            'p_X(x) = \\sum_y p(x,y), \\quad p(x,y) = p_X(x)\\,p_Y(y) \\; (\\text{indep.}), \\quad \\text{Cov}(X,Y) = E[XY] - E[X]E[Y]',
          variables: [
            { symbol: 'p(x,y)', meaning: 'Joint probability mass at (x, y)' },
            { symbol: 'p_X(x), p_Y(y)', meaning: 'Marginal PMFs of X and Y' },
            { symbol: 'Cov(X,Y)', meaning: 'Covariance; 0 if X and Y are independent (converse not always true)' },
          ],
          whenToUse:
            'Use to test independence of two discrete or continuous RVs, compute conditional distributions p(x|y) = p(x,y)/p_Y(y), and measure covariance.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Independence Implies Zero Covariance (But Not Vice Versa)',
          derivationSteps: [
            {
              latex: 'E[XY] = \\sum_x \\sum_y xy\\,p_X(x)p_Y(y) = \\left(\\sum_x x\\,p_X(x)\\right)\\left(\\sum_y y\\,p_Y(y)\\right) = E[X]E[Y]',
              explanation: 'When p(x,y) factors into p_X(x)p_Y(y), the double sum separates into E[X]·E[Y].',
            },
            {
              latex: '\\text{Cov}(X,Y) = E[XY] - E[X]E[Y] = 0',
              explanation: 'Thus independent RVs always have zero covariance.',
            },
          ],
          intuition:
            'Covariance only detects linear relationships; two variables can have Cov(X,Y) = 0 yet still be nonlinearly dependent (e.g. Y = X² for symmetric X).',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'ex-4-3',
          problem:
            'Example 4.3 (Notes — Tutorial 7): Given joint PMF for $X \\in \\{1, 2\\}$ and $Y \\in \\{1, 2\\}$: $p(1,1)=0.18, p(1,2)=0.42, p(2,1)=0.12, p(2,2)=0.28$. Check independence and find $\\text{Cov}(X,Y)$.',
          data: {
            xValues: [1, 2],
            yValues: [1, 2],
            table: [
              [0.18, 0.42],
              [0.12, 0.28],
            ],
          },
          steps: [
            {
              title: '1. Compute Marginals',
              latex: `p_X = (${ex43Joint.value.pX.map((v) => r(v)).join(', ')}), \\quad p_Y = (${ex43Joint.value.pY.map((v) => r(v)).join(', ')})`,
              explanation: 'Sum across rows for p_X(x) and across columns for p_Y(y).',
            },
            {
              title: '2. Check every cell p(x,y) = p_X(x)p_Y(y)',
              latex: `0.18 = 0.60(0.30), \\; 0.42 = 0.60(0.70), \\; 0.12 = 0.40(0.30), \\; 0.28 = 0.40(0.70)`,
              explanation: `All cells match (${ex43Joint.value.isIndependent ? 'Independent' : 'Dependent'}).`,
              highlight: true,
            },
            {
              title: '3. Compute Covariance',
              latex: `E[X] = ${r(ex43Joint.value.ex)}, \\; E[Y] = ${r(ex43Joint.value.ey)}, \\; E[XY] = ${r(ex43Joint.value.exy)} \\implies \\text{Cov}(X,Y) = ${r(ex43Joint.value.cov)}`,
              explanation: 'Since X and Y are independent, Cov(X,Y) = 0.',
            },
          ],
          finalAnswer: `Independent = ${ex43Joint.value.isIndependent}, Cov(X,Y) = ${r(ex43Joint.value.cov)}`,
          interpretation:
            'Every joint cell equals the product of its marginals, confirming stochastic independence and zero covariance.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'ex-4-4',
          problem:
            'Example 4.4 (Notes — Tutorial 8): Let $f(x,y) = 4xy$ for $0 \\le x \\le 1, 0 \\le y \\le 1$, and $0$ otherwise. Check whether $X$ and $Y$ are independent.',
          steps: [
            {
              title: '1. Find Marginal PDFs',
              latex: `f_X(x) = \\int_{0}^{1} 4xy\\,dy = 2x, \\qquad f_Y(y) = \\int_{0}^{1} 4xy\\,dx = 2y`,
              explanation: 'Integrate out y for f_X(x) and integrate out x for f_Y(y).',
            },
            {
              title: '2. Check Product f_X(x)·f_Y(y)',
              latex: `f_X(x)f_Y(y) = (2x)(2y) = 4xy = f(x,y) \\quad (\\text{max grid error } = ${ex44Joint.value.maxError.toExponential(2)})`,
              explanation: `Verified on grid: independent = ${ex44Joint.value.isIndependent}.`,
              highlight: true,
            },
          ],
          finalAnswer: `X and Y are ${ex44Joint.value.isIndependent ? 'independent' : 'dependent'}`,
          interpretation:
            'Because the joint PDF factors cleanly into f_X(x)·f_Y(y) over a rectangular support, X and Y are independent.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'JointDistributionTable',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm4-t4-p1',
              difficulty: 'easy',
              question:
                'Given joint PMF $p(0,0)=0.2, p(0,1)=0.3, p(1,0)=0.1, p(1,1)=0.4$, find the marginal probability $p_X(0)$.',
              answer: { value: r(p44Easy.value.pX[0]), tolerance: 0.005 },
              hints: [
                'Sum across the row for X = 0.',
                'p_X(0) = p(0,0) + p(0,1).',
                'Compute 0.2 + 0.3.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Joint PMF Table',
                  latex: `X \\in \\{0, 1\\}, \\; Y \\in \\{0, 1\\}; \\quad p(0,0)=0.2, \\; p(0,1)=0.3, \\; p(1,0)=0.1, \\; p(1,1)=0.4`,
                  explanation: 'All four joint probabilities are non-negative and sum to 1.0.',
                },
                {
                  title: '2. State Marginal PMF Formula',
                  latex: `p_X(x) = \\sum_{y} p(x, y)`,
                  explanation: 'The marginal probability p_X(0) is found by summing across all y values in the row X = 0.',
                },
                {
                  title: '3. Substitute Row X = 0',
                  latex: `p_X(0) = p(0, 0) + p(0, 1) = 0.2 + 0.3`,
                  explanation: 'Add the two joint probabilities where X = 0.',
                },
                {
                  title: '4. Final Answer',
                  latex: `p_X(0) = ${r(p44Easy.value.pX[0])}`,
                  explanation: 'The marginal probability that X = 0 (regardless of Y) is 0.5.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t4-p2',
              difficulty: 'medium',
              question:
                'For $X \\in \\{1, 2\\}$ and $Y \\in \\{1, 3\\}$ with $p(1,1)=0.1, p(1,3)=0.2, p(2,1)=0.3, p(2,3)=0.4$, find $E[XY]$.',
              answer: { value: r(p44Med.value.exy), tolerance: 0.01 },
              hints: [
                'Use E[XY] = Σ_x Σ_y x·y·p(x,y).',
                'Compute (1)(1)(0.1) + (1)(3)(0.2) + (2)(1)(0.3) + (2)(3)(0.4).',
                'Sum 0.1 + 0.6 + 0.6 + 2.4.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify Support & Joint PMF',
                  latex: `X \\in \\{1, 2\\}, \\; Y \\in \\{1, 3\\}; \\quad p(1,1)=0.1, \\; p(1,3)=0.2, \\; p(2,1)=0.3, \\; p(2,3)=0.4`,
                  explanation: 'Check normalization: 0.1 + 0.2 + 0.3 + 0.4 = 1.0.',
                },
                {
                  title: '2. State Joint Expectation Formula',
                  latex: `E[XY] = \\sum_{x} \\sum_{y} x \\cdot y \\cdot p(x, y)`,
                  explanation: 'Sum the product x·y·p(x,y) over every cell (x, y) in the joint table.',
                },
                {
                  title: '3. Substitute All 4 Cells',
                  latex: `E[XY] = (1)(1)(0.1) + (1)(3)(0.2) + (2)(1)(0.3) + (2)(3)(0.4)`,
                  explanation: 'Plug each (x, y) pair and its corresponding joint probability into the sum.',
                },
                {
                  title: '4. Compute Cell Contributions',
                  latex: `E[XY] = 0.1 + 0.6 + 0.6 + 2.4`,
                  explanation: 'Evaluate each term: 1·0.1 = 0.1, 3·0.2 = 0.6, 2·0.3 = 0.6, and 6·0.4 = 2.4.',
                },
                {
                  title: '5. Final Answer',
                  latex: `E[XY] = ${r(p44Med.value.exy)}`,
                  explanation: 'Summing all four contributions gives E[XY] = 3.7.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm4-t4-p3',
              difficulty: 'exam',
              question:
                'For $X \\in \\{0, 2\\}$ and $Y \\in \\{1, 3\\}$ with $p(0,1)=0.25, p(0,3)=0.15, p(2,1)=0.15, p(2,3)=0.45$, compute $\\text{Cov}(X, Y)$.',
              answer: { value: r(p44Exam.value.cov), tolerance: 0.01 },
              hints: [
                'Compute marginals p_X = (0.4, 0.6) and p_Y = (0.4, 0.6).',
                'Find E[X], E[Y], and E[XY].',
                'Apply Cov(X,Y) = E[XY] - E[X]E[Y].',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Compute Marginal PMFs',
                  latex: `p_X(0) = 0.25+0.15 = 0.4, \\; p_X(2) = 0.15+0.45 = 0.6; \\quad p_Y(1) = 0.25+0.15 = 0.4, \\; p_Y(3) = 0.15+0.45 = 0.6`,
                  explanation: 'Sum rows to obtain p_X and sum columns to obtain p_Y.',
                },
                {
                  title: '2. Compute Individual Expectations E[X] and E[Y]',
                  latex: `E[X] = 0(0.4) + 2(0.6) = ${r(p44Exam.value.ex)}, \\quad E[Y] = 1(0.4) + 3(0.6) = 0.4 + 1.8 = ${r(p44Exam.value.ey)}`,
                  explanation: 'Use the marginal PMFs to find E[X] = 1.2 and E[Y] = 2.2.',
                },
                {
                  title: '3. Compute Joint Expectation E[XY]',
                  latex: `E[XY] = (0)(1)(0.25) + (0)(3)(0.15) + (2)(1)(0.15) + (2)(3)(0.45) = 0 + 0 + 0.3 + 2.7 = ${r(p44Exam.value.exy)}`,
                  explanation: 'Multiply x·y·p(x,y) across all four cells to get E[XY] = 3.',
                },
                {
                  title: '4. State Covariance Formula',
                  latex: `\\text{Cov}(X, Y) = E[XY] - E[X]E[Y]`,
                  explanation: 'Covariance measures the linear association between X and Y.',
                },
                {
                  title: '5. Substitute & Final Answer',
                  latex: `\\text{Cov}(X, Y) = ${r(p44Exam.value.exy)} - (${r(p44Exam.value.ex)})(${r(p44Exam.value.ey)}) = 3 - 2.64 = ${r(p44Exam.value.cov)}`,
                  explanation: 'Positive covariance (0.36) indicates that X and Y tend to increase together.',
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
              wrong: 'Checking p(x,y) = p_X(x)p_Y(y) for only one cell and concluding independence.',
              why: 'Independence requires the equality to hold for EVERY pair (x, y).',
              right: 'Verify all r × c cells in the joint table.',
            },
            {
              wrong: 'Assuming Cov(X,Y) = 0 guarantees X and Y are independent.',
              why: 'Zero covariance only implies no linear relationship.',
              right: 'Independence implies Cov(X,Y) = 0, but the converse is NOT always true.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm4-t4-c1',
              type: 'mcq',
              question: 'If $X$ and $Y$ are independent discrete random variables, which statement MUST hold?',
              options: [
                'p(x,y) = p_X(x) + p_Y(y) for all (x,y)',
                'p(x,y) = p_X(x) · p_Y(y) for all (x,y)',
                'E[X] = E[Y]',
                'Var(X) = Var(Y)',
              ],
              correctIndex: 1,
              explanation: 'Stochastic independence means the joint PMF factors into the product of marginals everywhere.',
            },
            {
              id: 'm4-t4-c2',
              type: 'numeric',
              question:
                'Given $X \\in \\{1, 2\\}, Y \\in \\{0, 1\\}$ with $p(1,0)=0.1, p(1,1)=0.3, p(2,0)=0.4, p(2,1)=0.2$, compute $E[X]$.',
              answer: { value: r(cp44Num.value.ex), tolerance: 0.01 },
              explanation: `p_X(1) = 0.4, p_X(2) = 0.6, so E[X] = 1(0.4) + 2(0.6) = ${r(cp44Num.value.ex)}.`,
            },
            {
              id: 'm4-t4-c3',
              type: 'mcq',
              question: 'If $\\text{Cov}(X,Y) = 0$, are $X$ and $Y$ guaranteed to be independent?',
              options: [
                'Yes, always',
                'No, zero covariance only rules out linear correlation',
                'Yes, if X and Y are discrete',
                'Only if E[X] = 0',
              ],
              correctIndex: 1,
              explanation: 'Covariance measures linear association; nonlinear dependence can still exist with Cov(X,Y) = 0.',
            },
          ],
        },
      ],
    },
  ],
};
