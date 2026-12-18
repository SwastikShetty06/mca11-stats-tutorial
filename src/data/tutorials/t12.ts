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
          title: '1. Hypotheses, Observed Data & Degrees of Freedom',
          latex: `H_0: \\text{Die is fair } (p_i = \\tfrac{1}{6}), \\; H_1: \\text{Die is biased } (\\alpha = 0.05); \\quad O = [8, 12, 9, 11, 13, 7], \\; N = 60, \\; df = 6 - 1 - 0 = ${p1Gof.value.df}`,
          explanation: 'Goodness-of-fit test across k = 6 faces with m = 0 estimated parameters, so df = 5.',
        },
        {
          title: '2. Expected Frequency & Chi-Square Formula',
          latex: `E_i = N \\cdot p_i = 60 \\cdot \\frac{1}{6} = 10 \\; (\\forall i), \\qquad \\chi^2 = \\sum_{i=1}^{6} \\frac{(O_i - E_i)^2}{E_i}`,
          explanation: 'Each expected count E_i = 10 ≥ 5, satisfying the Chi-Square validity condition.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `\\chi^2 = \\frac{(8-10)^2}{10} + \\frac{(12-10)^2}{10} + \\frac{(9-10)^2}{10} + \\frac{(11-10)^2}{10} + \\frac{(13-10)^2}{10} + \\frac{(7-10)^2}{10}`,
          explanation: 'Substitute each observed face count O_i and expected count E_i = 10.',
        },
        {
          title: '4. Term-by-Term Arithmetic & Critical Value',
          latex: `\\chi^2 = \\frac{4}{10} + \\frac{4}{10} + \\frac{1}{10} + \\frac{1}{10} + \\frac{9}{10} + \\frac{9}{10} = \\frac{28}{10} = ${r(p1Gof.value.statistic)}; \\quad \\chi^2_{\\text{calc}} = ${r(p1Gof.value.statistic)} < \\chi^2_{0.05, 5} = ${r(p1Gof.value.criticalValue, 3)}`,
          explanation: `Sum the six contributions (0.4 + 0.4 + 0.1 + 0.1 + 0.9 + 0.9 = 2.8) and compare with χ²_{0.05, 5} = ${r(p1Gof.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p1Gof.value.statistic)} \\quad (${p1Gof.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p1Gof.value.decisionText} There is no evidence that the die is biased at α = 0.05.`,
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
          title: '1. Hypotheses, Marginals & Degrees of Freedom',
          latex: `H_0: \\text{Row & Column attributes are independent } (\\alpha = 0.05); \\quad R = [40, 60], \\; C = [40, 60], \\; N = 100, \\; df = (2-1)(2-1) = ${p2Indep.value.df}`,
          explanation: 'Compute row totals (25+15=40, 15+45=60), column totals (25+15=40, 15+45=60), and grand total N = 100.',
        },
        {
          title: '2. Expected Frequency & Chi-Square Formulas',
          latex: `E_{ij} = \\frac{R_i \\cdot C_j}{N}, \\qquad \\chi^2 = \\sum_{i=1}^{2}\\sum_{j=1}^{2} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}`,
          explanation: 'Under independence, each expected cell count is proportional to its row and column totals.',
        },
        {
          title: '3. Compute Every Expected Frequency E_ij',
          latex: `E_{11}=\\frac{40\\times 40}{100}=16, \\; E_{12}=\\frac{40\\times 60}{100}=24, \\; E_{21}=\\frac{60\\times 40}{100}=24, \\; E_{22}=\\frac{60\\times 60}{100}=36`,
          explanation: 'All four expected counts (16, 24, 24, 36) are ≥ 5.',
        },
        {
          title: '4. Cell-by-Cell χ² Arithmetic & Critical Value',
          latex: `\\chi^2 = \\frac{(25-16)^2}{16} + \\frac{(15-24)^2}{24} + \\frac{(15-24)^2}{24} + \\frac{(45-36)^2}{36} = \\frac{81}{16} + \\frac{81}{24} + \\frac{81}{24} + \\frac{81}{36} = 5.0625 + 3.375 + 3.375 + 2.25 = ${r(p2Indep.value.statistic)}`,
          explanation: `Compare χ² = ${r(p2Indep.value.statistic)} against χ²_{0.05, 1} = ${r(p2Indep.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p2Indep.value.statistic)} > \\chi^2_{0.05, 1} = ${r(p2Indep.value.criticalValue, 3)} \\quad (${p2Indep.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p2Indep.value.decisionText} There is strong evidence of association between the two survey attributes.`,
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
          title: '1. Hypotheses, Observed Counts & Degrees of Freedom',
          latex: `H_0: p = \\left(\\tfrac{9}{16}, \\tfrac{3}{16}, \\tfrac{3}{16}, \\tfrac{1}{16}\\right), \\; H_1: \\text{Does not follow 9:3:3:1 } (\\alpha = 0.05); \\quad O = [95, 25, 32, 8], \\; N = 160, \\; df = 4 - 1 = ${p3Gof.value.df}`,
          explanation: 'Sum of Mendelian ratio parts is 9 + 3 + 3 + 1 = 16; with k = 4 categories and m = 0 estimated parameters, df = 3.',
        },
        {
          title: '2. Expected Frequencies & Chi-Square Formula',
          latex: `E_i = N \\cdot p_i, \\qquad \\chi^2 = \\sum_{i=1}^{4} \\frac{(O_i - E_i)^2}{E_i}`,
          explanation: 'Compute theoretical counts from the 9:3:3:1 proportions and sum squared relative deviations.',
        },
        {
          title: '3. Compute Expected Counts & Substitute',
          latex: `E_1 = 160\\cdot\\frac{9}{16}=90, \\; E_2 = 160\\cdot\\frac{3}{16}=30, \\; E_3 = 160\\cdot\\frac{3}{16}=30, \\; E_4 = 160\\cdot\\frac{1}{16}=10 \\implies \\chi^2 = \\frac{(95-90)^2}{90} + \\frac{(25-30)^2}{30} + \\frac{(32-30)^2}{30} + \\frac{(8-10)^2}{10}`,
          explanation: 'All expected counts (90, 30, 30, 10) are ≥ 5.',
        },
        {
          title: '4. Term-by-Term Arithmetic & Critical Value',
          latex: `\\chi^2 = \\frac{25}{90} + \\frac{25}{30} + \\frac{4}{30} + \\frac{4}{10} = 0.2778 + 0.8333 + 0.1333 + 0.4000 = ${r(p3Gof.value.statistic)}; \\quad \\chi^2_{\\text{calc}} = ${r(p3Gof.value.statistic)} < \\chi^2_{0.05, 3} = ${r(p3Gof.value.criticalValue, 3)}`,
          explanation: `Sum the four contributions to get 1.6444, which is well below χ²_{0.05, 3} = ${r(p3Gof.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p3Gof.value.statistic)} \\quad (${p3Gof.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p3Gof.value.decisionText} The observed counts are consistent with the theoretical 9:3:3:1 Mendelian ratio.`,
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
          title: '1. Hypotheses, Marginals & Degrees of Freedom',
          latex: `H_0: \\text{Role & Language are independent } (\\alpha = 0.05); \\quad R = [100, 100], \\; C = [50, 50, 100], \\; N = 200, \\; df = (2-1)(3-1) = ${p4Indep.value.df}`,
          explanation: 'Compute row totals [100, 100], column totals [50, 50, 100], and df = (r-1)(c-1) = 2.',
        },
        {
          title: '2. Expected Frequency & Chi-Square Formulas',
          latex: `E_{ij} = \\frac{R_i \\cdot C_j}{N}, \\qquad \\chi^2 = \\sum_{i=1}^{2}\\sum_{j=1}^{3} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}`,
          explanation: 'Calculate the expected count for all 6 cells in the 2×3 contingency table.',
        },
        {
          title: '3. Compute Every Expected Frequency E_ij',
          latex: `E_{11}=E_{21}=\\frac{100\\times 50}{200}=25, \\; E_{12}=E_{22}=\\frac{100\\times 50}{200}=25, \\; E_{13}=E_{23}=\\frac{100\\times 100}{200}=50`,
          explanation: 'Both rows have identical expected frequencies [25, 25, 50], all ≥ 5.',
        },
        {
          title: '4. Cell-by-Cell χ² Arithmetic & Critical Value',
          latex: `\\chi^2 = \\frac{(20-25)^2}{25} + \\frac{(30-25)^2}{25} + \\frac{(50-50)^2}{50} + \\frac{(30-25)^2}{25} + \\frac{(20-25)^2}{25} + \\frac{(50-50)^2}{50} = 1 + 1 + 0 + 1 + 1 + 0 = ${r(p4Indep.value.statistic)}`,
          explanation: `Compare χ² = ${r(p4Indep.value.statistic)} against χ²_{0.05, 2} = ${r(p4Indep.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p4Indep.value.statistic)} < \\chi^2_{0.05, 2} = ${r(p4Indep.value.criticalValue, 3)} \\quad (${p4Indep.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p4Indep.value.decisionText} At α = 0.05, language preference is not significantly dependent on developer role.`,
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
          title: '1. Hypotheses, Pooled Categories & Degrees of Freedom',
          latex: `H_0: \\text{Data follows Poisson}(\\hat{\\lambda}=1.2) \\; (\\alpha = 0.05); \\quad k = 4, \\; m = 1, \\; df = k - 1 - m = 4 - 1 - 1 = ${p5Gof.value.df}`,
          explanation: 'Tail categories x ≥ 3 are pooled so every E_i ≥ 5; because λ̂ = 1.2 was estimated from the sample (m = 1), subtract 1 extra df.',
        },
        {
          title: '2. Chi-Square Goodness-of-Fit Formula',
          latex: `\\chi^2 = \\sum_{i=1}^{4} \\frac{(O_i - E_i)^2}{E_i}`,
          explanation: 'Compare observed pooled counts O = [34, 32, 20, 14] against expected Poisson counts E = [30.12, 36.14, 21.69, 12.05].',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `\\chi^2 = \\frac{(34 - 30.12)^2}{30.12} + \\frac{(32 - 36.14)^2}{36.14} + \\frac{(20 - 21.69)^2}{21.69} + \\frac{(14 - 12.05)^2}{12.05}`,
          explanation: 'Substitute each (O_i, E_i) pair across the four pooled bins.',
        },
        {
          title: '4. Term-by-Term Arithmetic & Critical Value',
          latex: `\\chi^2 = \\frac{15.0544}{30.12} + \\frac{17.1396}{36.14} + \\frac{2.8561}{21.69} + \\frac{3.8025}{12.05} = 0.4998 + 0.4743 + 0.1317 + 0.3156 = ${r(p5Gof.value.statistic)}; \\quad \\chi^2_{\\text{calc}} < \\chi^2_{0.05, 2} = ${r(p5Gof.value.criticalValue, 3)}`,
          explanation: `Sum the four terms to get ${r(p5Gof.value.statistic)}, which is below χ²_{0.05, 2} = ${r(p5Gof.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p5Gof.value.statistic)} \\quad (${p5Gof.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p5Gof.value.decisionText} The Poisson(1.2) model provides a good fit to the observed data.`,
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
          title: '1. Hypotheses, Marginals & Degrees of Freedom',
          latex: `H_0: \\text{Row & Column variables are independent } (\\alpha = 0.05); \\quad R = [70, 80, 50], \\; C = [80, 80, 40], \\; N = 200, \\; df = (3-1)(3-1) = ${p6Indep.value.df}`,
          explanation: 'Compute row totals [70, 80, 50], column totals [80, 80, 40], grand total N = 200, and df = 4.',
        },
        {
          title: '2. Expected Frequency & Chi-Square Formulas',
          latex: `E_{ij} = \\frac{R_i \\cdot C_j}{N}, \\qquad \\chi^2 = \\sum_{i=1}^{3}\\sum_{j=1}^{3} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}`,
          explanation: 'Compute all 9 expected cell counts using E_ij = (R_i × C_j) / 200.',
        },
        {
          title: '3. Compute Expected Frequency Table E',
          latex: `\\text{Row 1: } [\\tfrac{70\\cdot 80}{200}, \\tfrac{70\\cdot 80}{200}, \\tfrac{70\\cdot 40}{200}]=[28, 28, 14]; \\; \\text{Row 2: } [32, 32, 16]; \\; \\text{Row 3: } [20, 20, 10]`,
          explanation: 'All 9 expected frequencies are ≥ 10, so no pooling is needed.',
        },
        {
          title: '4. Cell-by-Cell χ² Arithmetic Breakdown',
          latex: `\\chi^2 = \\left(\\frac{12^2}{28} + \\frac{(-8)^2}{28} + \\frac{(-4)^2}{14}\\right) + \\left(\\frac{(-7)^2}{32} + \\frac{3^2}{32} + \\frac{4^2}{16}\\right) + \\left(\\frac{(-5)^2}{20} + \\frac{5^2}{20} + \\frac{0^2}{10}\\right) = 8.5714 + 2.8125 + 2.5000 = ${r(p6Indep.value.statistic)}`,
          explanation: `Row 1 contributes 5.1429 + 2.2857 + 1.1429 = 8.5714; Row 2 contributes 1.5313 + 0.2813 + 1.0000 = 2.8125; Row 3 contributes 1.25 + 1.25 + 0 = 2.50.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `\\chi^2 = ${r(p6Indep.value.statistic)} > \\chi^2_{0.05, 4} = ${r(p6Indep.value.criticalValue, 3)} \\quad (${p6Indep.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p6Indep.value.decisionText} Since 13.8839 > 9.488, we conclude the two categorical variables are significantly dependent.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't12-indep-3x3',
    },
  ],
};
