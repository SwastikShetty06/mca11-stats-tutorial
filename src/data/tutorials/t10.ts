import { TutorialLab } from '../types';
import {
  normalCDF,
  normalIntervalProb,
  normalInverseCDF,
  standardiseZ,
} from '../../lib/stats/distributions';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 5.3 from MCA11_notes.tex
const ex53Z1 = standardiseZ(60, 70, 10);
const ex53Z2 = standardiseZ(85, 70, 10);
const ex53Part1 = normalIntervalProb(60, 85, 70, 10);
const ex53Z3 = standardiseZ(90, 70, 10);
const ex53Part2 = 1 - normalCDF(90, 70, 10).value;

// Graded Problems (2 easy, 2 medium, 2 exam)
const p1Z = standardiseZ(82, 70, 8);
const p2Cdf = normalCDF(115, 100, 15);
const p3Interval = normalIntervalProb(45, 65, 50, 10);
const p4Tail = 1 - normalCDF(560, 500, 40).value;
const p5Inv = normalInverseCDF(0.95, 100, 15);
const p6Interval = normalIntervalProb(75, 95, 80, 12);
const p6ExpectedCount = Math.round(1000 * p6Interval.value);

export const t10: TutorialLab = {
  id: 't10',
  number: 10,
  title: 'Normal Distribution & Standard Normal Variate',
  aim: 'Standardize normal random variables X ~ N(μ, σ²) via Z = (X - μ)/σ, evaluate interval and tail probabilities using Φ(z), and solve inverse percentile problems.',
  prerequisites: [
    {
      moduleId: 'm5',
      topicId: 'm5-t3',
      label: 'Normal Distribution',
    },
  ],
  workedModel: {
    id: 't10-model',
    problem:
      'Example 5.3 (Notes — Tutorial 10): Exam scores follow N(μ = 70, σ² = 100), so σ = 10. Find: (i) P(60 ≤ X ≤ 85), and (ii) P(X > 90).',
    data: { mean: 70, sd: 10 },
    steps: [
      {
        title: '1. (i) Standardise X = 60 and X = 85',
        latex: `z_1 = \\frac{60 - 70}{10} = ${r(ex53Z1.value)}, \\qquad z_2 = \\frac{85 - 70}{10} = ${r(ex53Z2.value)}`,
        explanation: 'Convert both endpoints to standard normal Z-scores.',
      },
      {
        title: '2. (i) Interval Probability P(60 ≤ X ≤ 85)',
        latex: `P(-1 \\le Z \\le 1.5) = \\Phi(1.5) - \\Phi(-1) = ${r(ex53Part1.value)}`,
        explanation: 'Equivalently, P(0 ≤ Z ≤ 1) + P(0 ≤ Z ≤ 1.5) = 0.3413 + 0.4332 = 0.7745.',
        highlight: true,
      },
      {
        title: '3. (ii) Upper Tail P(X > 90)',
        latex: `z = \\frac{90 - 70}{10} = ${r(ex53Z3.value)} \\implies P(Z > 2) = 1 - \\Phi(2) = ${r(ex53Part2)}`,
        explanation: 'About 2.28% of scores exceed 90.',
        highlight: true,
      },
    ],
    finalAnswer: `(i) ${r(ex53Part1.value)}, (ii) ${r(ex53Part2)}`,
    interpretation:
      'Roughly 77.45% of students score between 60 and 85, while only 2.28% score above 90.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't10-p1',
      difficulty: 'easy',
      question:
        'A normal distribution has mean μ = 70 and standard deviation σ = 8. Find the standard normal variate Z corresponding to X = 82.',
      answer: { value: r(p1Z.value), tolerance: 0.01 },
      hints: [
        'Use Z = (X - μ) / σ.',
        'Substitute X = 82, μ = 70, σ = 8.',
        '(82 - 70) / 8 = 12 / 8 = 1.5.',
      ],
      fullSolutionSteps: [
        {
          title: 'Standardise X to Z',
          latex: `Z = \\frac{82 - 70}{8} = \\frac{12}{8} = ${r(p1Z.value)}`,
          explanation: 'X = 82 lies 1.5 standard deviations above the mean.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-standardise-z',
    },
    {
      id: 't10-p2',
      difficulty: 'easy',
      question:
        'IQ scores follow N(μ = 100, σ² = 225) (so σ = 15). Find P(X ≤ 115).',
      answer: { value: r(p2Cdf.value), tolerance: 0.002 },
      hints: [
        'Standardise X = 115: Z = (115 - 100) / 15 = 1.',
        'Φ(1) = 0.5 + P(0 ≤ Z ≤ 1).',
        '0.5 + 0.3413 = 0.8413.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Standardise',
          latex: `Z = \\frac{115 - 100}{15} = 1.0`,
          explanation: 'Convert X = 115 to Z = 1.',
        },
        {
          title: '2. Evaluate Φ(1)',
          latex: `P(X \\le 115) = \\Phi(1) = ${r(p2Cdf.value)}`,
          explanation: 'Cumulative probability up to +1 standard deviation.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-normal-cdf',
    },
    {
      id: 't10-p3',
      difficulty: 'medium',
      question:
        'Server response times are normally distributed with μ = 50 ms and σ = 10 ms. Find P(45 ≤ X ≤ 65).',
      answer: { value: r(p3Interval.value), tolerance: 0.003 },
      hints: [
        'Compute z₁ = (45 - 50)/10 = -0.5 and z₂ = (65 - 50)/10 = 1.5.',
        'Use Φ(1.5) - Φ(-0.5) = P(0 ≤ Z ≤ 0.5) + P(0 ≤ Z ≤ 1.5).',
        '0.1915 + 0.4332 = 0.6247.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Standardise Endpoints',
          latex: `z_1 = \\frac{45 - 50}{10} = -0.5, \\qquad z_2 = \\frac{65 - 50}{10} = 1.5`,
          explanation: 'Map [45, 65] to [-0.5, 1.5].',
        },
        {
          title: '2. Compute Interval Probability',
          latex: `P(-0.5 \\le Z \\le 1.5) = \\Phi(1.5) - \\Phi(-0.5) = ${r(p3Interval.value)}`,
          explanation: 'Area under the normal curve between z₁ and z₂.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-interval-prob',
    },
    {
      id: 't10-p4',
      difficulty: 'medium',
      question:
        'SAT Math scores follow N(500, 40²). What proportion of students score above 560, i.e., P(X > 560)?',
      answer: { value: r(p4Tail), tolerance: 0.002 },
      hints: [
        'Standardise X = 560: Z = (560 - 500) / 40 = 1.5.',
        'P(Z > 1.5) = 1 - Φ(1.5) = 0.5 - 0.4332.',
        '0.0668.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Standardise',
          latex: `Z = \\frac{560 - 500}{40} = 1.5`,
          explanation: 'Compute the Z-score.',
        },
        {
          title: '2. Upper Tail',
          latex: `P(X > 560) = 1 - \\Phi(1.5) = ${r(p4Tail)}`,
          explanation: 'About 6.68% of students score above 560.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-upper-tail',
    },
    {
      id: 't10-p5',
      difficulty: 'exam',
      question:
        'Battery lifetimes follow N(μ = 100 hrs, σ = 15 hrs). Find the 95th percentile lifetime x (such that P(X ≤ x) = 0.95).',
      answer: { value: r(p5Inv.value, 2), tolerance: 0.2, unit: 'hrs' },
      hints: [
        'Find z_{0.95} such that Φ(z) = 0.95: z ≈ 1.6449.',
        'Invert Z = (x - μ)/σ to x = μ + z·σ.',
        'x = 100 + 1.6449 × 15.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Find Critical Z for 0.95',
          latex: `\\Phi(z) = 0.95 \\implies z = 1.6449`,
          explanation: 'Inverse standard normal CDF at p = 0.95.',
        },
        {
          title: '2. Convert Back to X',
          latex: `x = \\mu + z\\sigma = 100 + 1.6449(15) = ${r(p5Inv.value, 2)}\\text{ hrs}`,
          explanation: '95% of batteries last at most this long.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-inverse-percentile',
    },
    {
      id: 't10-p6',
      difficulty: 'exam',
      question:
        'In a class of N = 1000 students, marks follow N(80, 12²). Estimate the expected number of students scoring between 75 and 95 (round to nearest integer).',
      answer: { value: p6ExpectedCount, tolerance: 2, unit: 'students' },
      hints: [
        'First find P(75 ≤ X ≤ 95) using z₁ = (75 - 80)/12 ≈ -0.4167 and z₂ = (95 - 80)/12 = 1.25.',
        'P(75 ≤ X ≤ 95) = Φ(1.25) - Φ(-0.4167).',
        'Multiply the probability by N = 1000 and round.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Interval Probability',
          latex: `z_1 = -0.4167, \\; z_2 = 1.25 \\implies P(75 \\le X \\le 95) = ${r(p6Interval.value)}`,
          explanation: 'Evaluate Φ(1.25) - Φ(-0.4167).',
        },
        {
          title: '2. Expected Student Count',
          latex: `\\text{Expected Count} = 1000 \\times ${r(p6Interval.value)} \\approx ${p6ExpectedCount}\\text{ students}`,
          explanation: 'Multiply probability by total cohort size N = 1000.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-expected-count',
    },
  ],
};
