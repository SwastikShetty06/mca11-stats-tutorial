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
          title: '1. Given Normal Parameters & Value',
          latex: `X \\sim N(\\mu = 70, \\; \\sigma^2 = 8^2), \\quad \\sigma = 8, \\quad X = 82`,
          explanation: 'Identify the population mean μ = 70, standard deviation σ = 8, and observed value X = 82.',
        },
        {
          title: '2. Standardization Formula',
          latex: `Z = \\frac{X - \\mu}{\\sigma}`,
          explanation: 'The Z-score measures how many standard deviations X lies above or below the mean μ.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `Z = \\frac{82 - 70}{8}`,
          explanation: 'Substitute X = 82, μ = 70, and σ = 8 into the Z-score formula.',
        },
        {
          title: '4. Intermediate Arithmetic',
          latex: `Z = \\frac{12}{8} = \\frac{3}{2} = 1.5`,
          explanation: 'Subtract 82 - 70 = 12 in the numerator, then divide 12 by 8.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `Z = ${r(p1Z.value)}`,
          explanation: 'An observation of X = 82 lies 1.5 standard deviations above the mean of 70.',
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
          title: '1. Given Distribution & Event',
          latex: `X \\sim N(\\mu = 100, \\; \\sigma^2 = 225) \\implies \\sigma = \\sqrt{225} = 15, \\quad \\text{find } P(X \\le 115)`,
          explanation: 'Extract μ = 100 and σ = √225 = 15 from N(100, 225).',
        },
        {
          title: '2. Standardization & CDF Formula',
          latex: `Z = \\frac{X - \\mu}{\\sigma}, \\qquad P(X \\le x) = \\Phi\\!\\left(\\frac{x - \\mu}{\\sigma}\\right)`,
          explanation: 'Convert X ≤ 115 to an equivalent standard normal cumulative probability Φ(z).',
        },
        {
          title: '3. Compute the Z-Score',
          latex: `z = \\frac{115 - 100}{15} = \\frac{15}{15} = 1.0`,
          explanation: 'Substitute X = 115, μ = 100, σ = 15 to get z = 1.0.',
        },
        {
          title: '4. Standard Normal CDF Lookup',
          latex: `\\Phi(1.0) = P(Z \\le 0) + P(0 \\le Z \\le 1.0) = 0.5000 + 0.3413 = ${r(p2Cdf.value)}`,
          explanation: 'By symmetry around 0, Φ(0) = 0.5000; adding the standard normal table area P(0 ≤ Z ≤ 1) = 0.3413 gives 0.8413.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X \\le 115) = ${r(p2Cdf.value)}`,
          explanation: 'About 84.13% of the population has an IQ score of 115 or less.',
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
          title: '1. Given Normal Parameters & Interval',
          latex: `X \\sim N(\\mu = 50, \\; \\sigma = 10), \\quad \\text{find } P(45 \\le X \\le 65)`,
          explanation: 'Identify μ = 50 ms, σ = 10 ms, and the two-sided interval [45, 65].',
        },
        {
          title: '2. Interval Probability Formula',
          latex: `P(a \\le X \\le b) = \\Phi(z_2) - \\Phi(z_1), \\quad z_1 = \\frac{a - \\mu}{\\sigma}, \\; z_2 = \\frac{b - \\mu}{\\sigma}`,
          explanation: 'Standardize both endpoints and subtract the lower CDF from the upper CDF.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `z_1 = \\frac{45 - 50}{10} = \\frac{-5}{10} = -0.5, \\qquad z_2 = \\frac{65 - 50}{10} = \\frac{15}{10} = 1.5`,
          explanation: 'Map X = 45 to z₁ = -0.5 and X = 65 to z₂ = 1.5.',
        },
        {
          title: '4. CDF Lookup & Arithmetic Breakdown',
          latex: `\\Phi(1.5) = ${r(normalCDF(1.5, 0, 1).value)}, \\; \\Phi(-0.5) = 1 - \\Phi(0.5) = ${r(normalCDF(-0.5, 0, 1).value)} \\implies ${r(normalCDF(1.5, 0, 1).value)} - ${r(normalCDF(-0.5, 0, 1).value)} = ${r(p3Interval.value)}`,
          explanation: 'Equivalently, P(0 ≤ Z ≤ 0.5) + P(0 ≤ Z ≤ 1.5) = 0.1915 + 0.4332 = 0.6247.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(45 \\le X \\le 65) = ${r(p3Interval.value)}`,
          explanation: 'About 62.47% of server response times fall between 45 ms and 65 ms.',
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
          title: '1. Given Distribution & Upper-Tail Event',
          latex: `X \\sim N(\\mu = 500, \\; \\sigma = 40), \\quad \\text{find } P(X > 560)`,
          explanation: 'Identify μ = 500, σ = 40, and the upper-tail threshold X = 560.',
        },
        {
          title: '2. Upper-Tail Complement Formula',
          latex: `P(X > x) = 1 - P(X \\le x) = 1 - \\Phi\\!\\left(\\frac{x - \\mu}{\\sigma}\\right)`,
          explanation: 'Since Φ(z) gives the left-tail area P(Z ≤ z), the right-tail area is 1 - Φ(z).',
        },
        {
          title: '3. Compute the Z-Score',
          latex: `z = \\frac{560 - 500}{40} = \\frac{60}{40} = 1.5`,
          explanation: 'Substitute X = 560, μ = 500, σ = 40 to get z = 1.5.',
        },
        {
          title: '4. CDF Lookup & Complement Arithmetic',
          latex: `\\Phi(1.5) = 0.5000 + 0.4332 = ${r(normalCDF(1.5, 0, 1).value)} \\implies P(Z > 1.5) = 1 - ${r(normalCDF(1.5, 0, 1).value)} = ${r(p4Tail)}`,
          explanation: 'Subtract Φ(1.5) = 0.9332 from 1 (equivalently 0.5 - 0.4332 = 0.0668).',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `P(X > 560) = ${r(p4Tail)}`,
          explanation: 'Approximately 6.68% of students score above 560 on SAT Math.',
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
          title: '1. Given Distribution & Target Percentile',
          latex: `X \\sim N(\\mu = 100, \\; \\sigma = 15), \\quad P(X \\le x) = 0.95`,
          explanation: 'We want the 95th percentile cutoff x in hours for battery lifetimes.',
        },
        {
          title: '2. Inverse Normal Transformation Formula',
          latex: `\\Phi(z_{0.95}) = 0.95, \\qquad x = \\mu + z_{0.95}\\cdot \\sigma`,
          explanation: 'Solve Z = (x - μ)/σ for x once the standard normal quantile z_{0.95} is found.',
        },
        {
          title: '3. Inverse CDF Lookup for p = 0.95',
          latex: `\\Phi(z) = 0.95 \\implies P(0 \\le Z \\le z) = 0.4500 \\implies z_{0.95} = ${r(normalInverseCDF(0.95, 0, 1).value)}`,
          explanation: 'From the standard normal table, Φ(1.64) = 0.9495 and Φ(1.65) = 0.9505, giving z_{0.95} ≈ 1.6449.',
        },
        {
          title: '4. Substitute & Compute x',
          latex: `x = 100 + (${r(normalInverseCDF(0.95, 0, 1).value)})(15) = 100 + ${r(normalInverseCDF(0.95, 0, 1).value * 15, 2)} = ${r(p5Inv.value, 2)}`,
          explanation: 'Multiply 1.6449 × 15 = 24.67 and add to the mean μ = 100.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `x = ${r(p5Inv.value, 2)}\\text{ hrs}`,
          explanation: '95% of batteries last at most 124.67 hours (and only 5% last longer than 124.67 hours).',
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
          title: '1. Given Cohort Size, Parameters & Interval',
          latex: `N = 1000, \\quad X \\sim N(\\mu = 80, \\; \\sigma = 12), \\quad \\text{find } E[\\text{count in } 75 \\le X \\le 95]`,
          explanation: 'Identify cohort size N = 1000, mean μ = 80, standard deviation σ = 12, and interval [75, 95].',
        },
        {
          title: '2. Expected Count Formula',
          latex: `P(75 \\le X \\le 95) = \\Phi(z_2) - \\Phi(z_1), \\qquad \\text{Expected Count} = N \\cdot P(75 \\le X \\le 95)`,
          explanation: 'Find the probability of a score falling in [75, 95], then multiply by N = 1000.',
        },
        {
          title: '3. Standardize Both Endpoints',
          latex: `z_1 = \\frac{75 - 80}{12} = \\frac{-5}{12} = ${r(-5 / 12)}, \\qquad z_2 = \\frac{95 - 80}{12} = \\frac{15}{12} = 1.25`,
          explanation: 'Convert X = 75 to z₁ ≈ -0.4167 and X = 95 to z₂ = 1.25.',
        },
        {
          title: '4. CDF Lookup & Interval Probability',
          latex: `\\Phi(1.25) = ${r(normalCDF(1.25, 0, 1).value)}, \\; \\Phi(-0.4167) = ${r(normalCDF(-5 / 12, 0, 1).value)} \\implies P = ${r(normalCDF(1.25, 0, 1).value)} - ${r(normalCDF(-5 / 12, 0, 1).value)} = ${r(p6Interval.value)}`,
          explanation: 'Subtract Φ(-0.4167) ≈ 0.3385 from Φ(1.25) ≈ 0.8944 to get P(75 ≤ X ≤ 95) = 0.5559.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `\\text{Expected Count} = 1000 \\times ${r(p6Interval.value)} = ${r(1000 * p6Interval.value, 1)} \\approx ${p6ExpectedCount}\\text{ students}`,
          explanation: 'Out of 1000 students, approximately 556 students are expected to score between 75 and 95.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't10-expected-count',
    },
  ],
};
