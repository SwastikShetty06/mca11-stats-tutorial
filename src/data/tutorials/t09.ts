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
          title: '1. Given Distribution & Parameter',
          latex: `X \\sim \\text{Poisson}(\\lambda), \\quad \\mu = E[X] = \\lambda = 4.5`,
          explanation: 'Identify that X follows a Poisson distribution with mean μ = λ = 4.5.',
        },
        {
          title: '2. Poisson Variance & SD Formula',
          latex: `\\text{Var}(X) = \\sigma^2 = \\lambda, \\qquad \\sigma = \\sqrt{\\sigma^2} = \\sqrt{\\lambda}`,
          explanation: 'A defining property of the Poisson distribution is that its mean and variance are both equal to λ.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `\\sigma^2 = 4.5 \\implies \\sigma = \\sqrt{4.5}`,
          explanation: 'Substitute λ = 4.5 into the standard deviation formula.',
        },
        {
          title: '4. Intermediate Arithmetic',
          latex: `4.5 = \\frac{9}{2} \\implies \\sqrt{4.5} = \\frac{3}{\\sqrt{2}} \\approx \\frac{3}{1.4142} = 2.1213`,
          explanation: 'Note that 2.12² = 4.4944 and 2.13² = 4.5369, so √4.5 ≈ 2.1213.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `\\sigma = ${r(p1Stats.value.sd)}`,
          explanation: 'The standard deviation of X is approximately 2.1213.',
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
          title: '1. Given Distribution & Event',
          latex: `X \\sim \\text{Poisson}(\\lambda = 2), \\quad \\text{find } P(X = 3)`,
          explanation: 'X counts API requests per second with average rate λ = 2, and we want the probability of exactly r = 3 requests.',
        },
        {
          title: '2. Poisson PMF Formula',
          latex: `P(X = r) = \\frac{e^{-\\lambda} \\lambda^r}{r!}`,
          explanation: 'Use the Poisson probability mass function for an exact count r.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `P(X = 3) = \\frac{e^{-2} \\cdot 2^3}{3!}`,
          explanation: 'Substitute λ = 2 and r = 3 into the Poisson PMF.',
        },
        {
          title: '4. Intermediate Arithmetic Breakdown',
          latex: `e^{-2} \\approx ${r(Math.exp(-2))}, \\; 2^3 = 8, \\; 3! = 6 \\implies \\frac{${r(Math.exp(-2))} \\times 8}{6} = \\frac{${r(Math.exp(-2) * 8)}}{6} = ${r(p2Pmf.value)}`,
          explanation: 'Evaluate e^{-2}, 2³ = 8, and 3! = 6, then divide 8·e^{-2} by 6.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X = 3) = ${r(p2Pmf.value)}`,
          explanation: 'There is an 18.04% probability of receiving exactly 3 API requests in a given second.',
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
          title: '1. Given Distribution & Cumulative Event',
          latex: `X \\sim \\text{Poisson}(\\lambda = 4), \\quad \\text{find } P(X \\le 2)`,
          explanation: 'X is the number of tickets per hour with λ = 4; "at most 2" means k ∈ {0, 1, 2}.',
        },
        {
          title: '2. Poisson CDF Formula',
          latex: `P(X \\le 2) = P(X=0) + P(X=1) + P(X=2) = \\sum_{k=0}^{2} \\frac{e^{-\\lambda} \\lambda^k}{k!}`,
          explanation: 'Sum the Poisson PMF over all integer counts from k = 0 to k = 2.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `P(X \\le 2) = \\frac{e^{-4} 4^0}{0!} + \\frac{e^{-4} 4^1}{1!} + \\frac{e^{-4} 4^2}{2!} = e^{-4}\\left(1 + 4 + \\frac{16}{2}\\right)`,
          explanation: 'Substitute λ = 4 for k = 0, 1, 2 and factor out the common e^{-4} term.',
        },
        {
          title: '4. Term-by-Term Arithmetic Breakdown',
          latex: `e^{-4} \\approx ${r(Math.exp(-4))}; \\quad P(0) = ${r(poissonPMF(4, 0).value)}, \\; P(1) = ${r(poissonPMF(4, 1).value)}, \\; P(2) = ${r(poissonPMF(4, 2).value)} \\implies 13 \\times ${r(Math.exp(-4))} = ${r(p3Cdf.value)}`,
          explanation: 'Sum the inner polynomial 1 + 4 + 8 = 13 and multiply by e^{-4} ≈ 0.0183.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X \\le 2) = ${r(p3Cdf.value)}`,
          explanation: 'There is a 23.81% probability that the helpdesk receives at most 2 tickets in an hour.',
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
          title: '1. Given Distribution & Event',
          latex: `X \\sim \\text{Poisson}(\\lambda = 1.5), \\quad \\text{find } P(X \\ge 1)`,
          explanation: 'X counts paper jams per day with mean λ = 1.5; "at least 1" means X ∈ {1, 2, 3, ...}.',
        },
        {
          title: '2. Complement Rule Formula',
          latex: `P(X \\ge 1) = 1 - P(X = 0) = 1 - \\frac{e^{-\\lambda} \\lambda^0}{0!}`,
          explanation: 'Instead of summing infinitely many terms for k ≥ 1, subtract the single complementary event X = 0 from 1.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `P(X \\ge 1) = 1 - \\frac{e^{-1.5} \\cdot (1.5)^0}{0!} = 1 - e^{-1.5}`,
          explanation: 'Substitute λ = 1.5 and r = 0 (note 1.5⁰ = 1 and 0! = 1).',
        },
        {
          title: '4. Intermediate Arithmetic',
          latex: `P(X = 0) = e^{-1.5} \\approx ${r(Math.exp(-1.5))} \\implies 1 - ${r(Math.exp(-1.5))} = ${r(p4AtLeast1)}`,
          explanation: 'Evaluate e^{-1.5} ≈ 0.2231 and subtract from 1.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X \\ge 1) = ${r(p4AtLeast1)}`,
          explanation: 'There is a 77.69% probability of experiencing at least one paper jam tomorrow.',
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
          title: '1. Given Binomial Parameters & Approximation Criteria',
          latex: `X \\sim \\text{Binomial}(n = 200, \\; p = 0.01), \\quad \\text{find } P(X = 3)`,
          explanation: 'Since n = 200 is large (n ≥ 20) and p = 0.01 is small (p ≤ 0.05), the Poisson approximation to the Binomial applies.',
        },
        {
          title: '2. Poisson Approximation Formula',
          latex: `\\lambda = n \\cdot p, \\qquad P(X = r) \\approx \\frac{e^{-\\lambda} \\lambda^r}{r!}`,
          explanation: 'Match the Poisson mean λ to the Binomial mean np, then apply the Poisson PMF.',
        },
        {
          title: '3. Compute λ and Substitute',
          latex: `\\lambda = 200 \\times 0.01 = ${p5Lambda} \\implies P(X = 3) \\approx \\frac{e^{-2} \\cdot 2^3}{3!}`,
          explanation: 'Substitute λ = 2 and r = 3 into the Poisson PMF.',
        },
        {
          title: '4. Intermediate Arithmetic & Exact Comparison',
          latex: `e^{-2} \\approx ${r(Math.exp(-2))}, \\; 2^3 = 8, \\; 3! = 6 \\implies \\frac{${r(Math.exp(-2))} \\times 8}{6} = ${r(p5Pois.value)} \\quad (\\text{Exact Binomial} = ${r(p5Binom.value)})`,
          explanation: 'Evaluate (0.1353 × 8) / 6 = 0.1804; notice it agrees with the exact Binomial value 0.1814 to within 0.001.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X = 3) \\approx ${r(p5Pois.value)}`,
          explanation: 'Using the Poisson approximation, there is an 18.04% probability of finding exactly 3 defective microchips in the batch.',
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
          title: '1. Given Distribution & Event',
          latex: `X \\sim \\text{Poisson}(\\lambda = 5), \\quad \\text{find } P(X \\ge 4)`,
          explanation: 'X counts database deadlocks per day with λ = 5; "at least 4" means X ∈ {4, 5, 6, ...}.',
        },
        {
          title: '2. Complement & Cumulative Formula',
          latex: `P(X \\ge 4) = 1 - P(X \\le 3) = 1 - \\sum_{k=0}^{3} \\frac{e^{-\\lambda} \\lambda^k}{k!}`,
          explanation: 'Use the complement rule so we only need to sum the four finite terms k = 0, 1, 2, 3.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `P(X \\le 3) = e^{-5}\\left(\\frac{5^0}{0!} + \\frac{5^1}{1!} + \\frac{5^2}{2!} + \\frac{5^3}{3!}\\right) = e^{-5}\\left(1 + 5 + \\frac{25}{2} + \\frac{125}{6}\\right)`,
          explanation: 'Substitute λ = 5 for k = 0, 1, 2, 3 and factor out e^{-5}.',
        },
        {
          title: '4. Term-by-Term Arithmetic Breakdown',
          latex: `P(0)=${r(poissonPMF(5, 0).value)}, \\; P(1)=${r(poissonPMF(5, 1).value)}, \\; P(2)=${r(poissonPMF(5, 2).value)}, \\; P(3)=${r(poissonPMF(5, 3).value)} \\implies P(X \\le 3) = ${r(p6Cdf.value)}`,
          explanation: 'Sum the four terms (1 + 5 + 12.5 + 20.8333 = 39.3333) multiplied by e^{-5} ≈ 0.006738 to get P(X ≤ 3) = 0.2650.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X \\ge 4) = 1 - ${r(p6Cdf.value)} = ${r(p6AtLeast4)}`,
          explanation: 'There is a 73.50% probability of experiencing at least 4 database deadlocks in a day.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't09-tail-complement',
    },
  ],
};
