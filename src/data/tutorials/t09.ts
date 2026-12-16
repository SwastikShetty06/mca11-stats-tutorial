import { TutorialLab } from '../types';
import {
  binomialPMF,
  poissonCDF,
  poissonPMF,
  poissonStats,
} from '../../lib/stats/distributions';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 5.2 from MCA11_notes.tex
const ex52P0 = poissonPMF(3, 0);
const ex52P1 = poissonPMF(3, 1);
const ex52Cdf1 = poissonCDF(3, 1);
const ex52AtLeast2 = 1 - ex52Cdf1.value;

// Graded Problems (2 easy, 2 medium, 2 exam)
const p1Stats = poissonStats(4.5);
const p2Pmf = poissonPMF(2, 3);
const p3Cdf = poissonCDF(4, 2);
const p4AtLeast1 = 1 - poissonPMF(1.5, 0).value;
const p5Lambda = 200 * 0.01; // n=200, p=0.01 => lambda=2
const p5Pois = poissonPMF(p5Lambda, 3);
const p5Binom = binomialPMF(200, 0.01, 3);
const p6Cdf = poissonCDF(5, 3);
const p6AtLeast4 = 1 - p6Cdf.value;

export const t09: TutorialLab = {
  id: 't09',
  number: 9,
  title: 'Poisson Distribution',
  aim: 'Model rare-event counts using X ~ Poisson(λ), compute exact and cumulative probabilities P(X = r) and P(X ≤ r), use Mean = Variance = λ, and apply the Poisson approximation to Binomial(n, p).',
  prerequisites: [
    {
      moduleId: 'm5',
      topicId: 'm5-t1',
      label: 'Binomial Distribution',
    },
    {
      moduleId: 'm5',
      topicId: 'm5-t2',
      label: 'Poisson Distribution',
    },
  ],
  workedModel: {
    id: 't09-model',
    problem:
      'Example 5.2 (Notes — Tutorial 9): A web server receives an average of λ = 3 error logs per hour. Find the probability of receiving (i) no errors, and (ii) at least 2 errors in an hour.',
    data: { lambda: 3 },
    steps: [
      {
        title: '1. (i) No errors: P(X = 0)',
        latex: `P(X = 0) = \\frac{e^{-3} 3^0}{0!} = e^{-3} = ${r(ex52P0.value)}`,
        explanation: 'Substitute λ = 3 and r = 0 into the Poisson PMF.',
      },
      {
        title: '2. Compute P(X = 1)',
        latex: `P(X = 1) = \\frac{e^{-3} 3^1}{1!} = 3 e^{-3} = ${r(ex52P1.value)}`,
        explanation: 'Needed for the complement P(X ≥ 2) = 1 - P(X ≤ 1).',
      },
      {
        title: '3. (ii) At least 2 errors: P(X ≥ 2)',
        latex: `P(X \\ge 2) = 1 - [P(X=0) + P(X=1)] = 1 - ${r(ex52Cdf1.value)} = ${r(ex52AtLeast2)}`,
        explanation: 'Apply the complement rule to P(X ≤ 1).',
        highlight: true,
      },
    ],
    finalAnswer: `(i) P(X = 0) = ${r(ex52P0.value)}, (ii) P(X ≥ 2) = ${r(ex52AtLeast2)}`,
    interpretation:
      'There is about a 4.98% chance of zero error logs and an 80.09% chance of at least 2 error logs in a given hour.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't09-p1',
      difficulty: 'easy',
      question:
        'A Poisson random variable X has mean μ = 4.5. What is its standard deviation σ?',
      answer: { value: r(p1Stats.value.sd), tolerance: 0.01 },
      hints: [
        'For X ~ Poisson(λ), Mean = Variance = λ.',
        'Standard deviation σ = √(Variance) = √λ.',
        'Compute √4.5.',
      ],
      fullSolutionSteps: [
        {
          title: 'Poisson Standard Deviation',
          latex: `\\sigma^2 = \\lambda = 4.5 \\implies \\sigma = \\sqrt{4.5} = ${r(p1Stats.value.sd)}`,
          explanation: 'Use the fundamental Poisson property Mean = Variance = λ.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-poisson-sd',
    },
    {
      id: 't09-p2',
      difficulty: 'easy',
      question:
        'API requests arrive at a microservice at an average rate of λ = 2 per second. Find P(X = 3) requests in a randomly chosen second.',
      answer: { value: r(p2Pmf.value), tolerance: 0.002 },
      hints: [
        'Use P(X = r) = (e^{-λ} λ^r) / r!.',
        'Substitute λ = 2 and r = 3.',
        'Compute (e^{-2} × 8) / 6.',
      ],
      fullSolutionSteps: [
        {
          title: 'Evaluate Poisson PMF',
          latex: `P(X = 3) = \\frac{e^{-2} \\cdot 2^3}{3!} = \\frac{${r(Math.exp(-2))} \\times 8}{6} = ${r(p2Pmf.value)}`,
          explanation: 'Direct substitution into the Poisson PMF.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-poisson-pmf',
    },
    {
      id: 't09-p3',
      difficulty: 'medium',
      question:
        'A helpdesk receives λ = 4 tickets per hour on average. Find the probability of receiving at most 2 tickets in an hour, P(X ≤ 2).',
      answer: { value: r(p3Cdf.value), tolerance: 0.005 },
      hints: [
        'P(X ≤ 2) = P(X = 0) + P(X = 1) + P(X = 2).',
        'Factor out e^{-4}: e^{-4}(1 + 4 + 16/2) = 13 e^{-4}.',
        'Evaluate 13 × e^{-4}.',
      ],
      fullSolutionSteps: [
        {
          title: 'Sum PMF for k = 0, 1, 2',
          latex: `P(X \\le 2) = e^{-4}\\left(1 + 4 + \\frac{4^2}{2!}\\right) = 13 e^{-4} = ${r(p3Cdf.value)}`,
          explanation: 'Sum the first three Poisson probabilities.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-poisson-cdf',
    },
    {
      id: 't09-p4',
      difficulty: 'medium',
      question:
        'If a printer averages λ = 1.5 paper jams per day, what is the probability of at least 1 paper jam tomorrow, P(X ≥ 1)?',
      answer: { value: r(p4AtLeast1), tolerance: 0.005 },
      hints: [
        'Use the complement rule: P(X ≥ 1) = 1 - P(X = 0).',
        'P(X = 0) = e^{-1.5}.',
        'Compute 1 - e^{-1.5}.',
      ],
      fullSolutionSteps: [
        {
          title: 'Apply Complement Rule',
          latex: `P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-1.5} = ${r(p4AtLeast1)}`,
          explanation: 'At least 1 jam is the complement of 0 jams.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-at-least-one',
    },
    {
      id: 't09-p5',
      difficulty: 'exam',
      question:
        'In a batch of n = 200 manufactured microchips, each has defect probability p = 0.01. Using the Poisson approximation, find P(X = 3) defective chips.',
      answer: { value: r(p5Pois.value), tolerance: 0.005 },
      hints: [
        'Compute λ = n · p = 200 × 0.01 = 2.',
        'Apply Poisson PMF with λ = 2 and r = 3.',
        'P(X = 3) = (e^{-2} · 2³) / 3! (compare exact Binomial = 0.1814).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Compute λ = np',
          latex: `\\lambda = np = 200 \\times 0.01 = ${p5Lambda}`,
          explanation: 'Large n and small p justify the Poisson approximation.',
        },
        {
          title: '2. Evaluate Poisson PMF',
          latex: `P(X = 3) \\approx \\frac{e^{-2} \\cdot 2^3}{3!} = ${r(p5Pois.value)} \\quad (\\text{Exact Binomial} = ${r(p5Binom.value)})`,
          explanation: 'Very close to the exact Binomial probability.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-poisson-approx',
    },
    {
      id: 't09-p6',
      difficulty: 'exam',
      question:
        'Database deadlocks occur according to a Poisson process with mean λ = 5 per day. Find the probability of at least 4 deadlocks in a day, P(X ≥ 4).',
      answer: { value: r(p6AtLeast4), tolerance: 0.005 },
      hints: [
        'Use P(X ≥ 4) = 1 - P(X ≤ 3).',
        'Sum P(X = 0) + P(X = 1) + P(X = 2) + P(X = 3) with λ = 5.',
        '1 - e^{-5}(1 + 5 + 12.5 + 20.8333).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Compute Cumulative P(X ≤ 3)',
          latex: `P(X \\le 3) = \\sum_{k=0}^{3} \\frac{e^{-5} 5^k}{k!} = ${r(p6Cdf.value)}`,
          explanation: 'Sum probabilities for k = 0, 1, 2, 3.',
        },
        {
          title: '2. Apply Complement',
          latex: `P(X \\ge 4) = 1 - ${r(p6Cdf.value)} = ${r(p6AtLeast4)}`,
          explanation: 'Subtract P(X ≤ 3) from 1.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-tail-complement',
    },
  ],
};
