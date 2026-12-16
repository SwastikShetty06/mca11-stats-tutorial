import { TutorialLab } from '../types';
import {
  chiSquareGoodnessOfFit,
  chiSquareIndependence,
} from '../../lib/stats/hypothesis';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 6.2 from MCA11_notes.tex (Chi-Square Test of Independence)
const modelEx62 = chiSquareIndependence({
  observedTable: [
    [30, 10],
    [30, 30],
  ],
  alpha: 0.05,
});

// Graded Problems (2 easy, 2 medium, 2 exam) — includes BOTH Goodness-of-Fit and Independence
// P1 (Easy - Goodness of Fit): Fair 6-sided die rolled 60 times
const p1Gof = chiSquareGoodnessOfFit({
  observed: [8, 12, 9, 11, 13, 7],
  expected: [10, 10, 10, 10, 10, 10],
  m: 0,
  alpha: 0.05,
});

// P2 (Easy - Independence): 2x2 table
const p2Indep = chiSquareIndependence({
  observedTable: [
    [25, 15],
    [15, 45],
  ],
  alpha: 0.05,
});

// P3 (Medium - Goodness of Fit): Mendelian 9:3:3:1 ratio out of N = 160
const p3Gof = chiSquareGoodnessOfFit({
  observed: [95, 25, 32, 8],
  expected: [90, 30, 30, 10],
  m: 0,
  alpha: 0.05,
});

// P4 (Medium - Independence): 2x3 contingency table
const p4Indep = chiSquareIndependence({
  observedTable: [
    [20, 30, 50],
    [30, 20, 50],
  ],
  alpha: 0.05,
});

// P5 (Exam - Goodness of Fit with m=1 estimated parameter and pooling E_i < 5)
// Suppose Poisson(lambda_hat = 1.2) fitted to N = 100: raw counts for x = 0,1,2,>=3
// E = [30.12, 36.14, 21.69, 12.05] (already >= 5 after pooling x >= 3) with m = 1 => df = 4 - 1 - 1 = 2
const p5Gof = chiSquareGoodnessOfFit({
  observed: [34, 32, 20, 14],
  expected: [30.12, 36.14, 21.69, 12.05],
  m: 1,
  alpha: 0.05,
});

// P6 (Exam - Independence): 3x3 contingency table
const p6Indep = chiSquareIndependence({
  observedTable: [
    [40, 20, 10],
    [25, 35, 20],
    [15, 25, 10],
  ],
  alpha: 0.05,
});

export const t12: TutorialLab = {
  id: 't12',
  number: 12,
  title: 'Chi-Square Test (Goodness of Fit & Independence)',
  aim: 'Perform χ² goodness-of-fit tests (including parameter estimation df = k - 1 - m and pooling E_i < 5) and χ² tests of independence on r × c contingency tables with explicit expected-frequency tables E_ij = (R_i × C_j)/N.',
  prerequisites: [
    {
      moduleId: 'm6',
      topicId: 'm6-t1',
      label: 'Hypothesis Testing, Type I & Type II Errors',
    },
    {
      moduleId: 'm6',
      topicId: 'm6-t4',
      label: 'Chi-Square Test (Goodness of Fit & Independence)',
    },
  ],
  workedModel: {
    id: 't12-model',
    problem:
      'Example 6.2 (Notes — Tutorial 12): Test if algorithm preference is independent of OS at α = 0.05. Observed counts: Linux = [30, 10] (row total 40), Windows = [30, 30] (row total 60); Col totals = [60, 40], N = 100.',
    data: {
      observedTable: [
        [30, 10],
        [30, 30],
      ],
      alpha: 0.05,
    },
    steps: [
      {
        title: '1. Expected Frequency Table E_ij = (R_i × C_j) / N',
        latex: `E_{11}=\\frac{40\\times 60}{100}=24, \\; E_{12}=\\frac{40\\times 40}{100}=16, \\; E_{21}=\\frac{60\\times 60}{100}=36, \\; E_{22}=\\frac{60\\times 40}{100}=24`,
        explanation: 'Compute expected cell counts under the null hypothesis of independence.',
      },
      {
        title: '2. Compute χ² Statistic',
        latex: `\\chi^2 = \\frac{(30-24)^2}{24} + \\frac{(10-16)^2}{16} + \\frac{(30-36)^2}{36} + \\frac{(30-24)^2}{24} = 1.5 + 2.25 + 1.0 + 1.5 = ${r(modelEx62.value.statistic)}`,
        explanation: `Degrees of freedom df = (2 - 1)(2 - 1) = ${modelEx62.value.df}.`,
        highlight: true,
      },
      {
        title: '3. Compare with Critical Value',
        latex: `\\chi^2_{\\text{calc}} = ${r(modelEx62.value.statistic)} > \\chi^2_{0.05, 1} = ${r(modelEx62.value.criticalValue, 3)} \\implies \\text{Reject } H_0`,
        explanation: modelEx62.value.decisionText,
      },
    ],
    finalAnswer: `χ² = ${r(modelEx62.value.statistic)} (${modelEx62.value.rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀'})`,
    interpretation:
      'Since χ² = 6.25 > 3.841, we reject H₀ at α = 0.05; algorithm preference depends on operating system.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't12-p1',
      difficulty: 'easy',
      question:
        'Goodness of Fit: A 6-sided die is rolled 60 times with observed counts O = [8, 12, 9, 11, 13, 7]. Compute the χ² statistic to test whether the die is fair (E_i = 10 for each face).',
      data: {
        observed: [8, 12, 9, 11, 13, 7],
        expected: [10, 10, 10, 10, 10, 10],
      },
      answer: { value: r(p1Gof.value.statistic), tolerance: 0.01 },
      hints: [
        'Each expected frequency is E_i = 60 / 6 = 10.',
        'Compute (O_i - 10)² / 10 for each face: (4 + 4 + 1 + 1 + 9 + 9) / 10.',
        'χ² = 28 / 10 = 2.8.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Expected Frequencies',
          latex: `E_i = \\frac{60}{6} = 10 \\; \\forall i \\in \\{1..6\\}, \\quad df = 6 - 1 = ${p1Gof.value.df}`,
          explanation: 'Uniform expected frequencies under H₀.',
        },
        {
          title: '2. Compute χ² Statistic',
          latex: `\\chi^2 = \\frac{4 + 4 + 1 + 1 + 9 + 9}{10} = ${r(p1Gof.value.statistic)}`,
          explanation: p1Gof.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-gof-fair-die',
    },
    {
      id: 't12-p2',
      difficulty: 'easy',
      question:
        'Test of Independence: A 2×2 survey of N = 100 users gives Row 1 = [25, 15] and Row 2 = [15, 45]. Compute the χ² statistic after building the expected-frequency table.',
      data: {
        observedTable: [
          [25, 15],
          [15, 45],
        ],
      },
      answer: { value: r(p2Indep.value.statistic), tolerance: 0.02 },
      hints: [
        'Row totals = [40, 60]; Col totals = [40, 60]; N = 100.',
        'Expected table: E₁₁ = 16, E₁₂ = 24, E₂₁ = 24, E₂₂ = 36.',
        'Sum (O_ij - E_ij)² / E_ij across all 4 cells.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Expected Frequency Table E_ij = (R_i × C_j) / N',
          latex: `E = \\begin{pmatrix} 16 & 24 \\\\ 24 & 36 \\end{pmatrix}, \\quad df = (2-1)(2-1) = ${p2Indep.value.df}`,
          explanation: 'Row totals [40, 60] and Col totals [40, 60] over N = 100.',
        },
        {
          title: '2. Compute χ² Statistic',
          latex: `\\chi^2 = \\frac{9^2}{16} + \\frac{(-9)^2}{24} + \\frac{(-9)^2}{24} + \\frac{9^2}{36} = ${r(p2Indep.value.statistic)}`,
          explanation: p2Indep.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-indep-2x2',
    },
    {
      id: 't12-p3',
      difficulty: 'medium',
      question:
        'Goodness of Fit: In a genetics experiment with N = 160 observations, observed counts in 4 categories are O = [95, 25, 32, 8]. Test fit to the theoretical 9:3:3:1 ratio by computing χ².',
      data: {
        observed: [95, 25, 32, 8],
        expected: [90, 30, 30, 10],
      },
      answer: { value: r(p3Gof.value.statistic), tolerance: 0.02 },
      hints: [
        'Sum of ratio parts = 9 + 3 + 3 + 1 = 16.',
        'Expected counts: E = [160×9/16, 160×3/16, 160×3/16, 160×1/16] = [90, 30, 30, 10].',
        'χ² = 25/90 + 25/30 + 4/30 + 4/10.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Expected Frequencies from 9:3:3:1',
          latex: `E = (90, 30, 30, 10), \\quad df = 4 - 1 = ${p3Gof.value.df}`,
          explanation: 'Multiply N = 160 by each ratio fraction.',
        },
        {
          title: '2. Compute χ² Statistic',
          latex: `\\chi^2 = \\frac{25}{90} + \\frac{25}{30} + \\frac{4}{30} + \\frac{4}{10} = ${r(p3Gof.value.statistic)}`,
          explanation: p3Gof.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-gof-ratio',
    },
    {
      id: 't12-p4',
      difficulty: 'medium',
      question:
        'Test of Independence: A 2×3 table of N = 200 developers (Backend vs Frontend × Python/JS/Go) has Row 1 = [20, 30, 50] and Row 2 = [30, 20, 50]. Build the expected-frequency table and compute χ².',
      data: {
        observedTable: [
          [20, 30, 50],
          [30, 20, 50],
        ],
      },
      answer: { value: r(p4Indep.value.statistic), tolerance: 0.02 },
      hints: [
        'Row totals = [100, 100]; Col totals = [50, 50, 100]; N = 200.',
        'Expected table: both rows are [25, 25, 50].',
        'df = (2-1)(3-1) = 2; sum (O_ij - E_ij)² / E_ij.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Expected Frequency Table',
          latex: `E = \\begin{pmatrix} 25 & 25 & 50 \\\\ 25 & 25 & 50 \\end{pmatrix}, \\quad df = (2-1)(3-1) = ${p4Indep.value.df}`,
          explanation: 'Compute E_ij = (R_i × C_j) / 200.',
        },
        {
          title: '2. Compute χ² Statistic',
          latex: `\\chi^2 = \\frac{25}{25} + \\frac{25}{25} + 0 + \\frac{25}{25} + \\frac{25}{25} + 0 = ${r(p4Indep.value.statistic)}`,
          explanation: p4Indep.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-indep-2x3',
    },
    {
      id: 't12-p5',
      difficulty: 'exam',
      question:
        'Goodness of Fit (Estimated Parameter): A Poisson model with λ̂ = 1.2 estimated from N = 100 observations yields pooled categories (x = 0, 1, 2, ≥3) with O = [34, 32, 20, 14] and E = [30.12, 36.14, 21.69, 12.05]. Compute χ² (noting df = 4 - 1 - 1 = 2).',
      data: {
        observed: [34, 32, 20, 14],
        expected: [30.12, 36.14, 21.69, 12.05],
        m: 1,
      },
      answer: { value: r(p5Gof.value.statistic), tolerance: 0.02 },
      hints: [
        'Because λ̂ was estimated from the data (m = 1), df = k - 1 - m = 4 - 1 - 1 = 2.',
        'All E_i ≥ 5 after pooling x ≥ 3.',
        'Compute Σ (O_i - E_i)² / E_i across the 4 pooled cells.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Degrees of Freedom with Estimated λ̂',
          latex: `df = k - 1 - m = 4 - 1 - 1 = ${p5Gof.value.df}`,
          explanation: 'Subtract 1 extra degree of freedom for estimating λ.',
        },
        {
          title: '2. Compute χ² Statistic',
          latex: `\\chi^2 = \\frac{(34-30.12)^2}{30.12} + \\frac{(32-36.14)^2}{36.14} + \\frac{(20-21.69)^2}{21.69} + \\frac{(14-12.05)^2}{12.05} = ${r(p5Gof.value.statistic)}`,
          explanation: p5Gof.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-gof-poisson-est',
    },
    {
      id: 't12-p6',
      difficulty: 'exam',
      question:
        'Test of Independence (3×3): A 3×3 contingency table of N = 200 items has Row 1 = [40, 20, 10], Row 2 = [25, 35, 20], Row 3 = [15, 25, 10]. Compute the expected-frequency table and resulting χ² statistic.',
      data: {
        observedTable: [
          [40, 20, 10],
          [25, 35, 20],
          [15, 25, 10],
        ],
      },
      answer: { value: r(p6Indep.value.statistic), tolerance: 0.03 },
      hints: [
        'Row totals = [70, 80, 50]; Col totals = [80, 80, 40]; N = 200.',
        'Expected Row 1 = [28, 28, 14]; Row 2 = [32, 32, 16]; Row 3 = [20, 20, 10].',
        'df = (3-1)(3-1) = 4; sum (O_ij - E_ij)² / E_ij over all 9 cells.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Expected Frequency Table E_ij = (R_i × C_j) / 200',
          latex: `E = \\begin{pmatrix} 28 & 28 & 14 \\\\ 32 & 32 & 16 \\\\ 20 & 20 & 10 \\end{pmatrix}, \\quad df = (3-1)(3-1) = ${p6Indep.value.df}`,
          explanation: 'All 9 expected frequencies are ≥ 10.',
        },
        {
          title: '2. Compute χ² Statistic & Decision',
          latex: `\\chi^2 = ${r(p6Indep.value.statistic)}, \\quad \\chi^2_{0.05, 4} = ${r(p6Indep.value.criticalValue, 3)}`,
          explanation: p6Indep.value.decisionText,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-indep-3x3',
    },
  ],
};
