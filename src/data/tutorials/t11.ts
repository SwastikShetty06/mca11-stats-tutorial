import { TutorialLab } from '../types';
import {
  tTestOneSample,
  tTestPaired,
  tTestTwoSample,
} from '../../lib/stats/hypothesis';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 6.1 from MCA11_notes.tex
const modelEx61 = tTestOneSample({
  sampleMean: 27,
  popMean: 24,
  sampleSd: 5,
  n: 10,
  alpha: 0.05,
  tail: 'two',
});

// Graded Problems (2 easy, 2 medium, 2 exam)
const p1T = tTestOneSample({
  sampleMean: 53,
  popMean: 50,
  sampleSd: 6,
  n: 16,
  alpha: 0.05,
  tail: 'two',
});

const p2T = tTestOneSample({
  sampleMean: 18.5,
  popMean: 20,
  sampleSd: 2.5,
  n: 9,
  alpha: 0.05,
  tail: 'left',
});

const p3T = tTestTwoSample({
  mean1: 78,
  mean2: 72,
  sd1: 6,
  sd2: 8,
  n1: 12,
  n2: 10,
  alpha: 0.05,
  tail: 'two',
});

const p4T = tTestPaired({
  before: [82, 78, 90, 85, 76, 88],
  after: [86, 81, 91, 89, 80, 92],
  alpha: 0.05,
  tail: 'two',
});

// P5 Exam: population-style SD sigma_s = 4 given for n = 10 => convert s = sqrt(10/9) * 4
const p5CorrectedSd = Math.sqrt((10 / 9) * 4 * 4);
const p5T = tTestOneSample({
  sampleMean: 105,
  popMean: 100,
  sampleSd: p5CorrectedSd,
  n: 10,
  alpha: 0.05,
  tail: 'right',
});

const p6T = tTestTwoSample({
  mean1: 42.5,
  mean2: 38.0,
  sd1: 4.5,
  sd2: 3.5,
  n1: 8,
  n2: 10,
  alpha: 0.01,
  tail: 'two',
});

export const t11: TutorialLab = {
  id: 't11',
  number: 11,
  title: "Small Sample Tests (Student's t-test)",
  aim: 'Apply one-sample, two-sample pooled, and paired Student t-tests for small samples (n < 30, σ unknown), ensuring sample SD s uses (n - 1) in the denominator, and compare |t| against t_crit.',
  prerequisites: [
    {
      moduleId: 'm6',
      topicId: 'm6-t1',
      label: 'Hypothesis Testing, Type I & Type II Errors',
    },
    {
      moduleId: 'm6',
      topicId: 'm6-t3',
      label: "Small Sample Tests (Student's t-test)",
    },
  ],
  workedModel: {
    id: 't11-model',
    problem:
      'Example 6.1 (Notes — Tutorial 11): A sample of n = 10 servers has mean response time x̄ = 27 ms with sample SD s = 5 ms. Test at α = 0.05 whether population mean μ = 24 ms (t_{0.025, 9} = 2.262).',
    data: { sampleMean: 27, popMean: 24, sampleSd: 5, n: 10, alpha: 0.05 },
    steps: [
      {
        title: '1. State Hypotheses & Degrees of Freedom',
        latex: `H_0: \\mu = 24, \\quad H_1: \\mu \\ne 24 \\text{ (Two-tailed)}, \\quad df = 10 - 1 = ${modelEx61.value.df}`,
        explanation: 'Two-tailed test at α = 0.05 with df = 9.',
      },
      {
        title: '2. Compute t-Statistic',
        latex: `t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{27 - 24}{5 / \\sqrt{10}} = ${r(modelEx61.value.statistic)}`,
        explanation: 'Divide the mean difference by the standard error s/√n.',
        highlight: true,
      },
      {
        title: '3. Compare with Critical Value',
        latex: `|t| = ${r(Math.abs(modelEx61.value.statistic))} < t_{0.025, 9} = ${r(modelEx61.value.criticalValue, 3)} \\implies \\text{Fail to Reject } H_0`,
        explanation: modelEx61.value.decisionText,
      },
    ],
    finalAnswer: `t = ${r(modelEx61.value.statistic)} (${modelEx61.value.rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀'})`,
    interpretation:
      'Since |t| = 1.8974 < 2.262, we fail to reject H₀; the sample data does not contradict μ = 24 ms at α = 0.05.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't11-p1',
      difficulty: 'easy',
      question:
        'A sample of n = 16 items has mean x̄ = 53 and sample SD s = 6. Compute the one-sample t-statistic to test H₀: μ = 50.',
      answer: { value: r(p1T.value.statistic), tolerance: 0.01 },
      hints: [
        'Use t = (x̄ - μ₀) / (s / √n).',
        'Standard error SE = 6 / √16 = 6 / 4 = 1.5.',
        't = (53 - 50) / 1.5 = 2.0.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Hypotheses, Sample Data & Degrees of Freedom',
          latex: `H_0: \\mu = 50, \\quad H_1: \\mu \\ne 50 \\; (\\text{Two-tailed}, \\; \\alpha = 0.05), \\quad n = 16, \\; \\bar{x} = 53, \\; s = 6, \\; df = 16 - 1 = ${p1T.value.df}`,
          explanation: 'Small sample (n < 30) with unknown population σ requires a one-sample Student t-test with df = n - 1 = 15.',
        },
        {
          title: '2. One-Sample t-Statistic Formula',
          latex: `t = \\frac{\\bar{x} - \\mu_0}{\\text{SE}}, \\qquad \\text{SE} = \\frac{s}{\\sqrt{n}}`,
          explanation: 'Divide the difference between sample mean and hypothesized mean by the standard error of the mean.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `\\text{SE} = \\frac{6}{\\sqrt{16}} = \\frac{6}{4} = 1.5, \\qquad t = \\frac{53 - 50}{1.5}`,
          explanation: 'Substitute s = 6, n = 16, x̄ = 53, and μ₀ = 50.',
        },
        {
          title: '4. Intermediate Arithmetic & Critical Value Comparison',
          latex: `t = \\frac{3}{1.5} = ${r(p1T.value.statistic)}; \\quad |t| = ${r(Math.abs(p1T.value.statistic))} < t_{0.025, 15} = ${r(p1T.value.criticalValue, 3)}`,
          explanation: `Compare |t| = 2.000 against the two-tailed critical value t_{0.025, 15} = ${r(p1T.value.criticalValue, 3)} at α = 0.05.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p1T.value.statistic)} \\quad (${p1T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p1T.value.decisionText} There is insufficient evidence at α = 0.05 to conclude μ ≠ 50.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-one-sample-t',
    },
    {
      id: 't11-p2',
      difficulty: 'easy',
      question:
        'A random sample of n = 9 packets has mean latency x̄ = 18.5 ms and sample SD s = 2.5 ms. Compute t to test H₀: μ = 20 ms against H₁: μ < 20 ms.',
      answer: { value: r(p2T.value.statistic), tolerance: 0.01 },
      hints: [
        'Use t = (x̄ - μ₀) / (s / √n).',
        'SE = 2.5 / √9 = 2.5 / 3 = 0.8333.',
        't = (18.5 - 20) / 0.8333 = -1.8.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Hypotheses, Sample Data & Degrees of Freedom',
          latex: `H_0: \\mu = 20, \\quad H_1: \\mu < 20 \\; (\\text{Left-tailed}, \\; \\alpha = 0.05), \\quad n = 9, \\; \\bar{x} = 18.5, \\; s = 2.5, \\; df = 9 - 1 = ${p2T.value.df}`,
          explanation: 'Left-tailed one-sample t-test with df = 8 at α = 0.05.',
        },
        {
          title: '2. One-Sample t-Statistic Formula',
          latex: `t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}`,
          explanation: 'Use Student t because n = 9 < 30 and population standard deviation σ is unknown.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `\\text{SE} = \\frac{2.5}{\\sqrt{9}} = \\frac{2.5}{3} = 0.8333, \\qquad t = \\frac{18.5 - 20}{0.8333}`,
          explanation: 'Compute the standard error SE = 2.5 / 3 and substitute x̄ - μ₀ = 18.5 - 20 = -1.5.',
        },
        {
          title: '4. Intermediate Arithmetic & Critical Value Comparison',
          latex: `t = \\frac{-1.5}{2.5 / 3} = -\\frac{4.5}{2.5} = ${r(p2T.value.statistic)}; \\quad t = ${r(p2T.value.statistic)} > -t_{0.05, 8} = -${r(p2T.value.criticalValue, 3)}`,
          explanation: `For a left-tailed test, we reject H₀ only if t < -${r(p2T.value.criticalValue, 3)}. Here -1.800 > -${r(p2T.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p2T.value.statistic)} \\quad (${p2T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p2T.value.decisionText} Latency is not significantly below 20 ms at α = 0.05.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-left-tailed-t',
    },
    {
      id: 't11-p3',
      difficulty: 'medium',
      question:
        'Two independent small samples have n₁ = 12, x̄₁ = 78, s₁ = 6 and n₂ = 10, x̄₂ = 72, s₂ = 8. Compute the pooled two-sample t-statistic.',
      answer: { value: r(p3T.value.statistic), tolerance: 0.02 },
      hints: [
        'First compute pooled variance s_p² = [(n₁-1)s₁² + (n₂-1)s₂²] / (n₁ + n₂ - 2).',
        's_p² = [11(36) + 9(64)] / 20 = 972 / 20 = 48.6, so s_p = 6.9714.',
        't = (78 - 72) / (s_p √(1/12 + 1/10)).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Two-Sample Data & Hypotheses',
          latex: `H_0: \\mu_1 = \\mu_2, \\; H_1: \\mu_1 \\ne \\mu_2 \\; (\\alpha = 0.05); \\quad n_1=12, \\bar{x}_1=78, s_1=6; \\; n_2=10, \\bar{x}_2=72, s_2=8; \\; df = 12 + 10 - 2 = ${p3T.value.df}`,
          explanation: 'Two independent small samples with equal-variance assumption use a pooled t-test with df = n₁ + n₂ - 2 = 20.',
        },
        {
          title: '2. Pooled Variance & Two-Sample t Formulas',
          latex: `s_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \\qquad t = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}`,
          explanation: 'Pool the two sample variances weighted by their degrees of freedom, then compute the standard error of (x̄₁ - x̄₂).',
        },
        {
          title: '3. Compute Pooled Variance & Standard Error',
          latex: `s_p^2 = \\frac{11(36) + 9(64)}{20} = \\frac{396 + 576}{20} = \\frac{972}{20} = 48.6 \\implies s_p = \\sqrt{48.6} = 6.9714`,
          explanation: 'Substitute (n₁-1) = 11, s₁² = 36, (n₂-1) = 9, s₂² = 64; then SE = 6.9714 · √(1/12 + 1/10) = 6.9714 · √(0.1833) = 2.9850.',
        },
        {
          title: '4. Intermediate Arithmetic & Critical Value Comparison',
          latex: `t = \\frac{78 - 72}{2.9850} = \\frac{6}{2.9850} = ${r(p3T.value.statistic)}; \\quad |t| = ${r(Math.abs(p3T.value.statistic))} < t_{0.025, 20} = ${r(p3T.value.criticalValue, 3)}`,
          explanation: `Compare t = 2.0101 against the two-tailed critical value t_{0.025, 20} = ${r(p3T.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p3T.value.statistic)} \\quad (${p3T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p3T.value.decisionText} At α = 0.05, the observed difference of 6 units is not statistically significant.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-two-sample-pooled',
    },
    {
      id: 't11-p4',
      difficulty: 'medium',
      question:
        'Six students took a test before and after a workshop: Before = [82, 78, 90, 85, 76, 88], After = [86, 81, 91, 89, 80, 92]. Compute the paired t-statistic using d_i = Before_i - After_i.',
      data: {
        before: [82, 78, 90, 85, 76, 88],
        after: [86, 81, 91, 89, 80, 92],
      },
      answer: { value: r(p4T.value.statistic), tolerance: 0.02 },
      hints: [
        'Compute d_i = Before_i - After_i: [-4, -3, -1, -4, -4, -4].',
        'Mean d̄ = -20/6 = -3.3333; sample SD s_d (dividing by n-1 = 5) = 1.2111.',
        't = d̄ / (s_d / √6).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Paired Differences & Hypotheses',
          latex: `H_0: \\mu_d = 0, \\; H_1: \\mu_d \\ne 0 \\; (\\alpha = 0.05); \\quad d_i = \\text{Before}_i - \\text{After}_i = (-4, -3, -1, -4, -4, -4), \\quad n = 6, \\; df = ${p4T.value.df}`,
          explanation: 'Because the same 6 students are measured before and after, reduce the paired observations to n = 6 differences d_i.',
        },
        {
          title: '2. Paired t-Test Formula',
          latex: `\\bar{d} = \\frac{\\sum d_i}{n}, \\quad s_d = \\sqrt{\\frac{\\sum (d_i - \\bar{d})^2}{n - 1}}, \\quad t = \\frac{\\bar{d}}{s_d / \\sqrt{n}}`,
          explanation: 'Apply a one-sample t-test to the differences d_i using n - 1 = 5 in the denominator of s_d.',
        },
        {
          title: '3. Compute d̄ and s_d',
          latex: `\\bar{d} = \\frac{-20}{6} = -3.3333, \\quad \\sum (d_i - \\bar{d})^2 = 0.4444 + 0.1111 + 5.4444 + 0.4444 + 0.4444 + 0.4444 = 7.3333 \\implies s_d = \\sqrt{\\frac{7.3333}{5}} = 1.2111`,
          explanation: 'Calculate the sample mean difference d̄ = -3.3333 and unbiased sample SD s_d = 1.2111.',
        },
        {
          title: '4. Standard Error, t-Statistic & Critical Value',
          latex: `\\text{SE} = \\frac{1.2111}{\\sqrt{6}} = 0.4944, \\quad t = \\frac{-3.3333}{0.4944} = ${r(p4T.value.statistic)}; \\quad |t| = ${r(Math.abs(p4T.value.statistic))} > t_{0.025, 5} = ${r(p4T.value.criticalValue, 3)}`,
          explanation: `Since |t| = 6.7420 far exceeds t_{0.025, 5} = ${r(p4T.value.criticalValue, 3)}, the result is strongly significant.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p4T.value.statistic)} \\quad (${p4T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p4T.value.decisionText} The workshop produced a statistically significant improvement in student scores.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-paired-t',
    },
    {
      id: 't11-p5',
      difficulty: 'exam',
      question:
        'Exam Trap: A sample of n = 10 observations has mean x̄ = 105 and population-style SD σ_s = 4 (computed dividing by n instead of n-1). Convert to unbiased s and compute t for H₀: μ = 100 (H₁: μ > 100).',
      answer: { value: r(p5T.value.statistic), tolerance: 0.02 },
      hints: [
        'Convert via s² = [n / (n - 1)] · σ_s² = (10/9) × 16 = 17.7778, so s = 4.2164.',
        'Compute SE = s / √10 = 1.3333 (note: s/√n = σ_s / √(n-1) = 4 / 3!).',
        't = (105 - 100) / (4/3) = 3.75.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Hypotheses, Sample Data & Exam Trap',
          latex: `H_0: \\mu = 100, \\; H_1: \\mu > 100 \\; (\\text{Right-tailed}, \\; \\alpha = 0.05); \\quad n = 10, \\; \\bar{x} = 105, \\; \\sigma_s = 4, \\; df = ${p5T.value.df}`,
          explanation: 'The given SD σ_s = 4 was computed dividing by n instead of n - 1; Student t-tests require the unbiased sample SD s.',
        },
        {
          title: '2. Unbiased SD Conversion & t-Formula',
          latex: `s = \\sqrt{\\frac{n}{n - 1}}\\,\\sigma_s, \\qquad t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{\\bar{x} - \\mu_0}{\\sigma_s / \\sqrt{n - 1}}`,
          explanation: 'Multiply σ_s² by n/(n - 1) to recover s², then substitute s into the one-sample t formula.',
        },
        {
          title: '3. Convert σ_s to Unbiased s and SE',
          latex: `s = \\sqrt{\\frac{10}{9}} \\cdot 4 = ${r(p5CorrectedSd)}, \\qquad \\text{SE} = \\frac{${r(p5CorrectedSd)}}{\\sqrt{10}} = \\frac{4}{\\sqrt{9}} = 1.3333`,
          explanation: 'Notice the clean algebraic cancellation: s / √10 = 4 / 3 = 1.3333.',
        },
        {
          title: '4. Compute t & Compare with Critical Value',
          latex: `t = \\frac{105 - 100}{4 / 3} = \\frac{5}{1.3333} = ${r(p5T.value.statistic)}; \\quad t = ${r(p5T.value.statistic)} > t_{0.05, 9} = ${r(p5T.value.criticalValue, 3)}`,
          explanation: `Compare t = 3.75 against the right-tailed critical value t_{0.05, 9} = ${r(p5T.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p5T.value.statistic)} \\quad (${p5T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p5T.value.decisionText} There is strong evidence at α = 0.05 that the population mean exceeds 100.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-unbiased-sd-trap',
    },
    {
      id: 't11-p6',
      difficulty: 'exam',
      question:
        'Two algorithms are benchmarked on small independent datasets: Algo 1 (n₁=8, x̄₁=42.5, s₁=4.5) and Algo 2 (n₂=10, x̄₂=38.0, s₂=3.5). Compute the pooled t-statistic at α = 0.01.',
      answer: { value: r(p6T.value.statistic), tolerance: 0.02 },
      hints: [
        'df = 8 + 10 - 2 = 16.',
        's_p² = [7(4.5²) + 9(3.5²)] / 16 = [141.75 + 110.25] / 16 = 15.75.',
        't = (42.5 - 38.0) / (√15.75 · √(1/8 + 1/10)).',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Two-Sample Data & Hypotheses',
          latex: `H_0: \\mu_1 = \\mu_2, \\; H_1: \\mu_1 \\ne \\mu_2 \\; (\\alpha = 0.01); \\quad n_1=8, \\bar{x}_1=42.5, s_1=4.5; \\; n_2=10, \\bar{x}_2=38.0, s_2=3.5; \\; df = 8 + 10 - 2 = ${p6T.value.df}`,
          explanation: 'Two independent small samples tested at the stricter α = 0.01 significance level with df = 16.',
        },
        {
          title: '2. Pooled Two-Sample t Formula',
          latex: `s_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \\qquad t = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}`,
          explanation: 'Compute the pooled variance s_p² first, then divide the mean difference by the pooled standard error.',
        },
        {
          title: '3. Compute Pooled Variance & Standard Error',
          latex: `s_p^2 = \\frac{7(4.5^2) + 9(3.5^2)}{16} = \\frac{7(20.25) + 9(12.25)}{16} = \\frac{141.75 + 110.25}{16} = \\frac{252}{16} = 15.75 \\implies s_p = 3.9686`,
          explanation: 'Then SE = 3.9686 · √(1/8 + 1/10) = 3.9686 · √(0.225) = 3.9686 × 0.4743 = 1.8825.',
        },
        {
          title: '4. Compute t & Compare at α = 0.01',
          latex: `t = \\frac{42.5 - 38.0}{1.8825} = \\frac{4.5}{1.8825} = ${r(p6T.value.statistic)}; \\quad |t| = ${r(Math.abs(p6T.value.statistic))} < t_{0.005, 16} = ${r(p6T.value.criticalValue, 3)}`,
          explanation: `Compare |t| = 2.3905 against the two-tailed α = 0.01 critical value t_{0.005, 16} = ${r(p6T.value.criticalValue, 3)}.`,
        },
        {
          title: '5. Final Answer & Decision',
          latex: `t = ${r(p6T.value.statistic)} \\quad (${p6T.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to Reject } H_0'})`,
          explanation: `${p6T.value.decisionText} While significant at α = 0.05, the difference between the two algorithms is NOT significant at α = 0.01.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't11-two-sample-alpha01',
    },
  ],
};
