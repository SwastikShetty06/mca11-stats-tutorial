import { ModuleMeta } from '../types';
import { normalCDF, normalInverseCDF } from '../../lib/stats/distributions';
import { combinedMean, meanDiscrete, meanRaw } from '../../lib/stats/descriptive';
import {
  chiSquareGoodnessOfFit,
  chiSquareIndependence,
  tTestOneSample,
  tTestPaired,
  tTestTwoSample,
  zTestMean,
  zTestProportion,
  zTestTwoMeans,
  zTestTwoProportions,
} from '../../lib/stats/hypothesis';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Precomputed values for Module 6 via src/lib/stats/*

// Topic 1: Hypothesis Testing, Type I & Type II Errors
const ex61Crit = normalInverseCDF(0.95, 100, 4);
const ex61Beta = normalCDF(ex61Crit.value, 108, 4);
const ex61Power = 1 - ex61Beta.value;

const p61EasyCrit = normalInverseCDF(0.975, 0, 1);
const p61MedBeta = normalCDF(105, 110, 5);
const p61ExamCrit = normalInverseCDF(0.99, 50, 2);
const p61ExamPower = 1 - normalCDF(p61ExamCrit.value, 56, 2).value;
const cp61Num = 1 - normalCDF(53.29, 55, 2).value;

// Topic 2: Large Sample Tests (z-test)
const ex62Z = zTestMean({
  sampleMean: 52,
  popMean: 50,
  popSd: 8,
  n: 64,
  alpha: 0.05,
  tail: 'two',
});
const p62Easy = zTestMean({
  sampleMean: 103,
  popMean: 100,
  popSd: 12,
  n: 36,
  alpha: 0.05,
  tail: 'right',
});
const p62Med = zTestProportion({
  pHat: 0.58,
  p0: 0.5,
  n: 100,
  alpha: 0.05,
  tail: 'two',
});
const p62Exam = zTestTwoMeans({
  mean1: 82,
  mean2: 78,
  sd1: 6,
  sd2: 8,
  n1: 40,
  n2: 50,
  alpha: 0.05,
  tail: 'two',
});
const cp62Num = zTestTwoProportions({
  p1: 0.6,
  p2: 0.45,
  n1: 100,
  n2: 100,
  alpha: 0.05,
  tail: 'two',
});

// Topic 3: Small Sample Tests (Student's t-test, Example 6.1)
const ex63T = tTestOneSample({
  sampleMean: 27,
  popMean: 24,
  sampleSd: 5,
  n: 10,
  alpha: 0.05,
  tail: 'two',
});
const p63Easy = tTestOneSample({
  sampleMean: 18,
  popMean: 15,
  sampleSd: 4,
  n: 16,
  alpha: 0.05,
  tail: 'two',
});
const p63Med = tTestTwoSample({
  mean1: 75,
  mean2: 68,
  sd1: 6,
  sd2: 5,
  n1: 10,
  n2: 12,
  alpha: 0.05,
  tail: 'two',
});
const p63Exam = tTestPaired({
  before: [82, 76, 90, 84, 78, 88],
  after: [78, 74, 85, 80, 77, 83],
  alpha: 0.05,
  tail: 'right',
});
const cp63Num = tTestOneSample({
  sampleMean: 22,
  popMean: 20,
  sampleSd: 3,
  n: 9,
  alpha: 0.05,
  tail: 'two',
});

// Topic 4: Chi-Square Test (Example 6.2)
const ex64Chi = chiSquareIndependence({
  observedTable: [
    [30, 10],
    [30, 30],
  ],
  alpha: 0.05,
});
const p64Easy = chiSquareGoodnessOfFit({
  observed: [18, 22, 16, 24],
  expected: [20, 20, 20, 20],
  alpha: 0.05,
});
const p64Med = chiSquareGoodnessOfFit({
  observed: [45, 35, 20],
  expected: [50, 30, 20],
  alpha: 0.05,
});
const p64Exam = chiSquareIndependence({
  observedTable: [
    [25, 15, 10],
    [15, 25, 10],
  ],
  alpha: 0.05,
});
const cp64Num = chiSquareIndependence({
  observedTable: [
    [20, 30],
    [30, 20],
  ],
  alpha: 0.05,
});

// Topic 5: Elementary Sampling Methods (Self-Learning)
const ex65Sys = meanRaw([12, 15, 14, 18, 16]);
const p65Easy = meanRaw([10, 20, 30, 40]);
const p65Med = combinedMean(40, 72, 60, 82);
const p65Exam = meanDiscrete([18, 24, 30], [30, 50, 20]);
const cp65Num = meanRaw([24, 28, 32, 36]);

export const module6: ModuleMeta = {
  id: 'm6',
  number: 6,
  title: 'Testing of Hypothesis',
  coCode: 'CO6',
  hours: 4,
  description:
    'Hypothesis testing, Type I & II errors, z-test, Student t-test, Chi-Square test, and sampling.',
  topics: [
    {
      id: 'm6-t1',
      moduleId: 'm6',
      title: 'Hypothesis Testing, Type I & Type II Errors',
      coCode: 'CO6',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Null vs. Alternative Hypothesis and Decision Errors',
          bodyMarkdown:
            'A **Null Hypothesis ($H_0$)** is the statement of no difference / status quo (always contains $=, \\le,$ or $\\ge$). The **Alternative Hypothesis ($H_1$)** is the claim to be tested ($\\ne$ for two-tailed; $<$ for left-tailed; $>$ for right-tailed). A **Type I Error ($\\alpha$)** occurs when we reject a true $H_0$ (False Positive). A **Type II Error ($\\beta$)** occurs when we fail to reject a false $H_0$ (False Negative). **Power $= 1 - \\beta$** is the probability of correctly rejecting a false $H_0$.',
          analogy:
            'In a spam filter where $H_0$: "email is legitimate", a **Type I error ($\alpha$)** flags a real email as spam (false positive), while a **Type II error ($\beta$)** lets a spam email into your inbox (false negative).',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Type I Error (α), Type II Error (β) & Power',
          latex:
            '\\alpha = P(\\text{Reject } H_0 \\mid H_0 \\text{ is True}), \\qquad \\beta = P(\\text{Fail to Reject } H_0 \\mid H_1 \\text{ is True}), \\qquad \\text{Power} = 1 - \\beta',
          variables: [
            { symbol: '\\alpha', meaning: 'Level of significance / Type I error probability (e.g., 0.05 or 0.01)' },
            { symbol: '\\beta', meaning: 'Type II error probability under a specific alternative H₁' },
            { symbol: '1 - \\beta', meaning: 'Statistical power of the test' },
          ],
          whenToUse:
            'Use to set up any hypothesis test (5-step exam template) and evaluate the trade-off between false positives (α) and false negatives (β).',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Lowering α Increases β (For Fixed Sample Size n)',
          derivationSteps: [
            {
              latex: '\\text{Reject } H_0 \\iff \\bar{X} > x_c \\quad (\\text{right-tailed})',
              explanation: 'Lowering α pushes the critical cutoff x_c further into the right tail of H₀.',
            },
            {
              latex: '\\beta = P(\\bar{X} \\le x_c \\mid \\mu = \\mu_1)',
              explanation: 'A larger x_c increases the area to the left of x_c under H₁, increasing β.',
            },
          ],
          intuition:
            'Making a test stricter against false positives (smaller α) makes it harder to detect a real effect (larger β) unless you increase sample size n to separate the two curves.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-6-errors',
          problem:
            'A test of $H_0: \\mu = 100$ vs. $H_1: \\mu > 100$ has standard error $\\sigma/\\sqrt{n} = 4$ and significance level $\\alpha = 0.05$. Find the critical cutoff $x_c$, and if the true mean is $\\mu_1 = 108$, compute $\\beta$ and Power.',
          data: { mu0: 100, mu1: 108, se: 4, alpha: 0.05 },
          steps: [
            {
              title: '1. Find critical cutoff x_c under H₀',
              latex: `x_c = \\Phi^{-1}(0.95) \\cdot 4 + 100 = ${r(ex61Crit.value, 3)}`,
              explanation: 'Reject H₀ if sample mean exceeds x_c.',
              highlight: true,
            },
            {
              title: '2. Compute Type II error β under μ₁ = 108',
              latex: `\\beta = P(\\bar{X} \\le ${r(ex61Crit.value, 3)} \\mid \\mu = 108) = ${r(ex61Beta.value)}`,
              explanation: 'Area under N(108, 4²) to the left of x_c.',
            },
            {
              title: '3. Compute Power = 1 - β',
              latex: `\\text{Power} = 1 - ${r(ex61Beta.value)} = ${r(ex61Power)}`,
              explanation: 'Probability of correctly detecting μ₁ = 108.',
              highlight: true,
            },
          ],
          finalAnswer: `x_c = ${r(ex61Crit.value, 3)}, β = ${r(ex61Beta.value)}, Power = ${r(ex61Power)}`,
          interpretation:
            'At α = 0.05, the test has 63.85% power to detect an 8-unit shift in the mean.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'ErrorsVisualizer',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm6-t1-p1',
              difficulty: 'easy',
              question:
                'For a two-tailed $z$-test at $\\alpha = 0.05$, what is the positive critical value $z_{\\alpha/2}$?',
              answer: { value: r(p61EasyCrit.value, 3), tolerance: 0.01 },
              hints: [
                'Split α = 0.05 equally into two tails: 0.025 in each tail.',
                'Look up Φ^(-1)(1 - 0.025) = Φ^(-1)(0.975).',
                'Standard exam value is 1.96.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify test type & significance level',
                  latex: '\\text{Two-tailed } z\\text{-test}, \\quad \\alpha = 0.05',
                  explanation: 'A two-tailed test splits the significance level α equally into both outer tails of N(0, 1).',
                },
                {
                  title: '2. Split α into two tails',
                  latex: '\\text{Area in each tail} = \\frac{\\alpha}{2} = \\frac{0.05}{2} = 0.025',
                  explanation: 'The upper rejection region has area 0.025 and the lower rejection region has area 0.025.',
                },
                {
                  title: '3. Convert to left-tail CDF',
                  latex: '\\Phi(z_{\\alpha/2}) = 1 - \\frac{\\alpha}{2} = 1 - 0.025 = 0.975',
                  explanation: 'Standard normal tables and inverse CDF functions use the cumulative area to the left of z.',
                },
                {
                  title: '4. Critical value & decision rule',
                  latex: `z_{0.025} = \\Phi^{-1}(0.975) = ${r(p61EasyCrit.value, 3)}`,
                  explanation: `Reject H₀ if |z| > ${r(p61EasyCrit.value, 3)}; otherwise, fail to reject H₀.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm6-t1-p2',
              difficulty: 'medium',
              question:
                'Suppose the rejection region is $\\bar{X} > 105$, and under $H_1$ the sample mean follows $N(\\mu_1 = 110, \\text{SE}^2 = 25)$ ($\\text{SE} = 5$). Find $\\beta = P(\\bar{X} \\le 105 \\mid \\mu_1 = 110)$.',
              answer: { value: r(p61MedBeta.value), tolerance: 0.005 },
              hints: [
                'Standardize 105 using μ₁ = 110 and SE = 5.',
                'Z = (105 - 110) / 5 = -1.',
                'Compute Φ(-1).',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify distribution under H₁ & fail-to-reject region',
                  latex: '\\bar{X} \\mid H_1 \\sim N(\\mu_1 = 110, \\; \\text{SE} = 5), \\quad \\text{Fail to reject } H_0 \\text{ when } \\bar{X} \\le 105',
                  explanation: 'Since the rejection region is X̄ > 105, its complement X̄ ≤ 105 is the fail-to-reject region.',
                },
                {
                  title: '2. State Type II error (β) formula',
                  latex: '\\beta = P(\\text{Fail to Reject } H_0 \\mid H_1 \\text{ is True}) = P(\\bar{X} \\le 105 \\mid \\mu_1 = 110) = \\Phi\\left(\\frac{x_c - \\mu_1}{\\text{SE}}\\right)',
                  explanation: 'Standardize the cutoff x_c = 105 using the alternative mean μ₁ = 110 and SE = 5.',
                },
                {
                  title: '3. Substitute & standardize',
                  latex: 'z = \\frac{105 - 110}{5} = \\frac{-5}{5} = -1.0',
                  explanation: 'The cutoff 105 lies 1 standard error below the true mean μ₁ = 110.',
                },
                {
                  title: '4. Evaluate CDF & conclusion',
                  latex: `\\beta = \\Phi(-1.0) = 1 - \\Phi(1.0) = ${r(p61MedBeta.value)}`,
                  explanation: `There is a ${r(p61MedBeta.value * 100, 2)}% probability of committing a Type II error (failing to reject H₀ when μ₁ = 110).`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t1-p3',
              difficulty: 'exam',
              question:
                'Testing $H_0: \\mu = 50$ vs. $H_1: \\mu > 50$ with $\\text{SE} = 2$ at $\\alpha = 0.01$, find the **Power** of the test if the true mean is $\\mu_1 = 56$.',
              answer: { value: r(p61ExamPower), tolerance: 0.005 },
              hints: [
                'First find critical cutoff x_c = 50 + Φ^(-1)(0.99) × 2.',
                'Compute β = P(X̄ ≤ x_c | μ = 56).',
                'Power = 1 - β.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & test parameters',
                  latex: 'H_0: \\mu = 50 \\quad \\text{vs.} \\quad H_1: \\mu > 50 \\; (\\text{right-tailed}), \\quad \\alpha = 0.01, \\; \\text{SE} = 2, \\; \\mu_1 = 56',
                  explanation: 'We first find the rejection cutoff under H₀ at α = 0.01, then compute the probability of exceeding it under μ₁ = 56.',
                },
                {
                  title: '2. Find critical z-score & cutoff x_c',
                  latex: `z_{0.01} = \\Phi^{-1}(0.99) = ${r(normalInverseCDF(0.99, 0, 1).value, 3)} \\implies x_c = 50 + ${r(normalInverseCDF(0.99, 0, 1).value, 3)}(2) = ${r(p61ExamCrit.value, 3)}`,
                  explanation: `We reject H₀ whenever X̄ > ${r(p61ExamCrit.value, 3)}.`,
                },
                {
                  title: '3. Standardize x_c under H₁ (μ₁ = 56)',
                  latex: `z_1 = \\frac{${r(p61ExamCrit.value, 3)} - 56}{2} = ${r((p61ExamCrit.value - 56) / 2, 3)}`,
                  explanation: 'Convert the cutoff into a Z-score under the alternative distribution N(56, 2²).',
                },
                {
                  title: '4. Compute Type II error β',
                  latex: `\\beta = P(\\bar{X} \\le ${r(p61ExamCrit.value, 3)} \\mid \\mu_1 = 56) = \\Phi(${r((p61ExamCrit.value - 56) / 2, 3)}) = ${r(normalCDF(p61ExamCrit.value, 56, 2).value)}`,
                  explanation: 'β is the probability of failing to reject H₀ even though μ₁ = 56.',
                },
                {
                  title: '5. Compute Power & conclusion',
                  latex: `\\text{Power} = 1 - \\beta = 1 - ${r(normalCDF(p61ExamCrit.value, 56, 2).value)} = ${r(p61ExamPower)}`,
                  explanation: `The test has an ${r(p61ExamPower * 100, 2)}% probability of correctly rejecting H₀ when the true mean is 56.`,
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
              wrong: 'Putting the "=" sign in H₁ instead of H₀.',
              why: 'H₀ always represents the baseline equality (=, ≤, or ≥).',
              right: 'Always include =, ≤, or ≥ in H₀, and ≠, <, or > in H₁.',
            },
            {
              wrong: 'Writing Power = β instead of 1 - β.',
              why: 'β is the probability of a Type II error (failure to reject a false H₀).',
              right: 'Power = 1 - β is the probability of correctly rejecting a false H₀.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm6-t1-c1',
              type: 'mcq',
              question: 'A Type I error occurs when we:',
              options: [
                'Fail to reject a false H₀',
                'Reject a true H₀',
                'Reject a false H₀',
                'Fail to reject a true H₀',
              ],
              correctIndex: 1,
              explanation: 'Type I error (α) is a false positive: rejecting H₀ when H₀ is actually true.',
            },
            {
              id: 'm6-t1-c2',
              type: 'numeric',
              question:
                'If the rejection region is $\\bar{X} > 53.29$ and under $H_1$ we have $\\bar{X} \\sim N(55, 2^2)$, compute Power $= P(\\bar{X} > 53.29 \\mid \\mu = 55)$.',
              answer: { value: r(cp61Num), tolerance: 0.005 },
              explanation: `Power = 1 - Φ((53.29 - 55)/2) = ${r(cp61Num)}.`,
            },
            {
              id: 'm6-t1-c3',
              type: 'mcq',
              question: 'In the 5-step exam template, when do we reject $H_0$?',
              options: [
                'When |Calculated| < Critical',
                'When |Calculated| > Critical',
                'When p-value > α',
                'When α = β',
              ],
              correctIndex: 1,
              explanation: 'We reject H₀ when the test statistic falls in the rejection region (|Calculated| > Critical, or p-value < α).',
            },
          ],
        },
      ],
    },
    {
      id: 'm6-t2',
      moduleId: 'm6',
      title: 'Large Sample Tests (z-test)',
      coCode: 'CO6',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Large Sample z-Tests (n ≥ 30)',
          bodyMarkdown:
            'When the sample size is large ($n \\ge 30$), by the **Central Limit Theorem**, the sampling distribution of the sample mean $\\bar{x}$ (or sample proportion $\\hat{p}$) is approximately Normal. We use the **$z$-test** for: (1) Single Mean, (2) Difference of Two Means, (3) Single Proportion, and (4) Difference of Two Proportions. If $\\sigma$ is unknown and $n \\ge 30$, we can substitute the sample SD $s$.',
          analogy:
            'With $n \\ge 30$ requests, sample averages behave like a predictable bell curve, so $z$ simply measures how many standard errors our observed metric sits away from the hypothesized baseline.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'z-Test Formulas (Means & Proportions)',
          latex:
            'z_{\\text{mean}} = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}, \\qquad z_{\\text{2-means}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}}, \\qquad z_{\\text{prop}} = \\frac{\\hat{p} - P_0}{\\sqrt{\\frac{P_0 Q_0}{n}}}',
          variables: [
            { symbol: '\\bar{x}, \\mu_0', meaning: 'Sample mean and hypothesized population mean' },
            { symbol: '\\sigma, n', meaning: 'Population SD (or s if n ≥ 30) and sample size' },
            { symbol: '\\hat{p}, P_0', meaning: 'Sample proportion and hypothesized proportion (Q₀ = 1 - P₀)' },
          ],
          whenToUse:
            'Use when n ≥ 30 (or when population σ is known for normal populations) to test means or proportions.',
          whenNotToUse:
            'Do not use z-test when n < 30 and population σ is unknown; use Student\'s t-test instead.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Proportions Use Pooled P̂ in Two-Sample z-Tests',
          derivationSteps: [
            {
              latex: 'H_0: P_1 = P_2 = P',
              explanation: 'Under the null hypothesis, both populations share a single common proportion P.',
            },
            {
              latex: '\\hat{P} = \\frac{n_1\\hat{p}_1 + n_2\\hat{p}_2}{n_1 + n_2}, \\qquad \\text{SE} = \\sqrt{\\hat{P}\\hat{Q}\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}',
              explanation: 'Pooling combines all successes over n₁ + n₂ to get the best estimate of the shared variance P(1-P).',
            },
          ],
          intuition:
            'Since H₀ assumes both groups have the same rate, pooling gives the sharpest estimate of that common rate.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-6-ztest',
          problem:
            'A sample of $n = 64$ builds has mean build time $\\bar{x} = 52$ s with population SD $\\sigma = 8$ s. Test at $\\alpha = 0.05$ (two-tailed) whether $\\mu = 50$ s.',
          data: { sampleMean: 52, popMean: 50, popSd: 8, n: 64, alpha: 0.05 },
          steps: [
            {
              title: '1. State Hypotheses',
              latex: `H_0: \\mu = 50, \\quad H_1: \\mu \\ne 50 \\quad (\\alpha = 0.05)`,
              explanation: 'Two-tailed single-mean z-test.',
            },
            {
              title: '2. Compute z-statistic',
              latex: `z = \\frac{52 - 50}{8 / \\sqrt{64}} = \\frac{2}{1} = ${r(ex62Z.value.statistic)}`,
              explanation: 'Standard error SE = 8 / 8 = 1.',
              highlight: true,
            },
            {
              title: '3. Compare with z_crit = 1.96',
              latex: `|z| = ${r(Math.abs(ex62Z.value.statistic))} > z_{\\text{crit}} = ${r(ex62Z.value.criticalValue, 3)} \\quad (p = ${r(ex62Z.value.pValue)})`,
              explanation: ex62Z.value.decisionText,
              highlight: true,
            },
          ],
          finalAnswer: `z = ${r(ex62Z.value.statistic)}, p = ${r(ex62Z.value.pValue)} -> ${ex62Z.value.rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀'}`,
          interpretation:
            'Since |z| = 2.0 > 1.96, we reject H₀ at α = 0.05; mean build time differs significantly from 50 s.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'ZTestCalculator',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm6-t2-p1',
              difficulty: 'easy',
              question:
                'A sample of $n = 36$ queries has $\\bar{x} = 103$ ms with $\\sigma = 12$ ms. Compute the $z$-statistic for testing $H_0: \\mu = 100$ vs. $H_1: \\mu > 100$.',
              answer: { value: r(p62Easy.value.statistic), tolerance: 0.01 },
              hints: [
                'Compute SE = σ / √n = 12 / √36 = 2.',
                'Use z = (x̄ - μ₀) / SE.',
                'Compute (103 - 100) / 2.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & test setup',
                  latex: 'H_0: \\mu = 100 \\quad \\text{vs.} \\quad H_1: \\mu > 100 \\; (\\text{right-tailed}), \\quad \\alpha = 0.05, \\; n = 36 \\ge 30, \\; \\sigma = 12',
                  explanation: 'Large sample (n = 36) with known population SD σ = 12 calls for a one-sample z-test.',
                },
                {
                  title: '2. State z-test formula',
                  latex: 'z = \\frac{\\bar{x} - \\mu_0}{\\text{SE}}, \\qquad \\text{SE} = \\frac{\\sigma}{\\sqrt{n}}',
                  explanation: 'Standardize the difference between sample mean and hypothesized mean by the standard error.',
                },
                {
                  title: '3. Compute SE & substitute values',
                  latex: '\\text{SE} = \\frac{12}{\\sqrt{36}} = \\frac{12}{6} = 2, \\qquad z = \\frac{103 - 100}{2}',
                  explanation: 'Plug σ = 12, n = 36, x̄ = 103, and μ₀ = 100 into the formula.',
                },
                {
                  title: '4. Arithmetic, critical value & p-value',
                  latex: `z = \\frac{3}{2} = ${r(p62Easy.value.statistic)}, \\quad z_{0.05} = 1.645, \\quad p\\text{-value} = 1 - \\Phi(1.5) = ${r(p62Easy.value.pValue)}`,
                  explanation: 'Compare z = 1.5 against the right-tailed critical value 1.645 (and p-value against α = 0.05).',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `z = ${r(p62Easy.value.statistic)} < 1.645 \\; (p = ${r(p62Easy.value.pValue)} > 0.05) \\implies \\text{Fail to Reject } H_0`,
                  explanation: `Fail to Reject H₀: ${p62Easy.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t2-p2',
              difficulty: 'medium',
              question:
                'In $n = 100$ trials, $58$ users preferred UI A ($\\hat{p} = 0.58$). Compute the $z$-statistic to test $H_0: P = 0.50$.',
              answer: { value: r(p62Med.value.statistic), tolerance: 0.01 },
              hints: [
                'Use SE = √(P₀ Q₀ / n) = √(0.5 × 0.5 / 100) = 0.05.',
                'Compute z = (p̂ - P₀) / SE.',
                '(0.58 - 0.50) / 0.05.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & test setup',
                  latex: 'H_0: P = 0.50 \\quad \\text{vs.} \\quad H_1: P \\ne 0.50 \\; (\\text{two-tailed}), \\quad \\alpha = 0.05, \\; n = 100, \\; \\hat{p} = 0.58',
                  explanation: 'Testing a single population proportion with large sample n = 100.',
                },
                {
                  title: '2. State single-proportion z-test formula',
                  latex: 'z = \\frac{\\hat{p} - P_0}{\\text{SE}}, \\qquad \\text{SE} = \\sqrt{\\frac{P_0 Q_0}{n}}, \\quad Q_0 = 1 - P_0',
                  explanation: 'Under H₀, the standard error uses P₀ and Q₀ = 1 - P₀ rather than p̂.',
                },
                {
                  title: '3. Compute SE & substitute values',
                  latex: 'Q_0 = 0.50, \\quad \\text{SE} = \\sqrt{\\frac{0.50 \\times 0.50}{100}} = \\sqrt{0.0025} = 0.05, \\quad z = \\frac{0.58 - 0.50}{0.05}',
                  explanation: 'Evaluate the standard error SE = 0.05 and substitute p̂ = 0.58, P₀ = 0.50.',
                },
                {
                  title: '4. Arithmetic, critical value & p-value',
                  latex: `z = \\frac{0.08}{0.05} = ${r(p62Med.value.statistic)}, \\quad z_{0.025} = 1.96, \\quad p\\text{-value} = 2[1 - \\Phi(1.6)] = ${r(p62Med.value.pValue)}`,
                  explanation: 'Compare |z| = 1.6 against ±1.96 (and two-tailed p-value against α = 0.05).',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `|z| = ${r(p62Med.value.statistic)} < 1.96 \\; (p = ${r(p62Med.value.pValue)} > 0.05) \\implies \\text{Fail to Reject } H_0`,
                  explanation: `Fail to Reject H₀: ${p62Med.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t2-p3',
              difficulty: 'exam',
              question:
                'Two algorithms are benchmarked: $\\bar{x}_1 = 82, \\sigma_1 = 6, n_1 = 40$ and $\\bar{x}_2 = 78, \\sigma_2 = 8, n_2 = 50$. Compute the two-sample $z$-statistic.',
              answer: { value: r(p62Exam.value.statistic), tolerance: 0.02 },
              hints: [
                'Compute SE = √(σ₁²/n₁ + σ₂²/n₂) = √(36/40 + 64/50).',
                'SE = √(0.9 + 1.28) = √2.18 ≈ 1.4765.',
                'Divide (82 - 78) by SE.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & test setup',
                  latex: 'H_0: \\mu_1 = \\mu_2 \\quad \\text{vs.} \\quad H_1: \\mu_1 \\ne \\mu_2 \\; (\\text{two-tailed}), \\quad \\alpha = 0.05, \\; n_1 = 40, \\; n_2 = 50',
                  explanation: 'Both samples are large (n₁, n₂ ≥ 30) with known standard deviations σ₁ = 6 and σ₂ = 8.',
                },
                {
                  title: '2. State two-sample z-test formula',
                  latex: 'z = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\text{SE}}, \\qquad \\text{SE} = \\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}',
                  explanation: 'The variance of the difference of two independent sample means is the sum of their individual variances.',
                },
                {
                  title: '3. Compute SE & substitute values',
                  latex: '\\frac{6^2}{40} = \\frac{36}{40} = 0.9, \\quad \\frac{8^2}{50} = \\frac{64}{50} = 1.28 \\implies \\text{SE} = \\sqrt{0.9 + 1.28} = \\sqrt{2.18} \\approx 1.4765',
                  explanation: 'Compute each variance term, add them, and take the square root.',
                },
                {
                  title: '4. Arithmetic, critical value & p-value',
                  latex: `z = \\frac{82 - 78}{1.4765} = \\frac{4}{1.4765} = ${r(p62Exam.value.statistic)}, \\quad z_{0.025} = 1.96, \\quad p\\text{-value} = ${r(p62Exam.value.pValue)}`,
                  explanation: 'Divide the mean difference 4 by SE ≈ 1.4765 and compare against ±1.96.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `|z| = ${r(p62Exam.value.statistic)} > 1.96 \\; (p = ${r(p62Exam.value.pValue)} < 0.05) \\implies \\text{Reject } H_0`,
                  explanation: `Reject H₀: ${p62Exam.value.decisionText}`,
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
              wrong: 'Using p̂(1 - p̂) instead of P₀(1 - P₀) in the denominator of a single-proportion z-test.',
              why: 'We test under the assumption that H₀: P = P₀ is true.',
              right: 'Always use √(P₀ Q₀ / n) in the single-proportion z-test.',
            },
            {
              wrong: 'Using 1.96 as the critical value for a one-tailed test at α = 0.05.',
              why: '1.96 is for two-tailed α = 0.05 (α/2 = 0.025 per tail).',
              right: 'Use 1.645 (or -1.645) for one-tailed α = 0.05.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm6-t2-c1',
              type: 'mcq',
              question: 'What is the critical value for a two-tailed $z$-test at $\\alpha = 0.01$?',
              options: ['1.645', '1.96', '2.33', '2.58'],
              correctIndex: 3,
              explanation: 'From the standard critical value table, two-tailed z at α = 0.01 is 2.58.',
            },
            {
              id: 'm6-t2-c2',
              type: 'numeric',
              question:
                'Two cohorts have $\\hat{p}_1 = 0.60$ ($n_1=100$) and $\\hat{p}_2 = 0.45$ ($n_2=100$). Compute the two-proportion $z$-statistic.',
              answer: { value: r(cp62Num.value.statistic), tolerance: 0.02 },
              explanation: `Pooled P̂ = 0.525, so z = ${r(cp62Num.value.statistic)}.`,
            },
            {
              id: 'm6-t2-c3',
              type: 'mcq',
              question: 'When is a $z$-test appropriate even if $\\sigma$ is unknown?',
              options: [
                'When n < 10',
                'When n ≥ 30 (large sample)',
                'Never',
                'Only for Chi-square tables',
              ],
              correctIndex: 1,
              explanation: 'For large samples (n ≥ 30), s approximates σ well enough to use the z-test.',
            },
          ],
        },
      ],
    },
    {
      id: 'm6-t3',
      moduleId: 'm6',
      title: "Small Sample Tests (Student's t-test)",
      coCode: 'CO6',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: "Student's t-Test (n < 30, σ unknown)",
          bodyMarkdown:
            "When the sample size is small ($n < 30$) and the population standard deviation $\\sigma$ is unknown, replacing $\\sigma$ with the sample standard deviation $s$ introduces extra uncertainty. We use **Student's $t$-distribution** with **degrees of freedom ($df$)** for: (1) Single Mean ($df = n - 1$), (2) Two Independent Means ($df = n_1 + n_2 - 2$ with pooled variance $s_p^2$), and (3) Paired $t$-test ($df = n - 1$ on differences $d_i = x_i - y_i$).",
          analogy:
            'With a small sample (like benchmarking 10 servers), $s$ itself fluctuates, so the $t$-distribution has heavier tails than $Z$ — demanding a slightly larger statistic to reject $H_0$.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: "Student's t-Test Formulas",
          latex:
            't = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\; (df=n-1), \\qquad t_{\\text{2-samp}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}, \\qquad s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}',
          variables: [
            { symbol: 's', meaning: 'Sample SD dividing by (n - 1)' },
            { symbol: 's_p', meaning: 'Pooled sample SD for two independent samples' },
            { symbol: 'df', meaning: 'Degrees of freedom' },
          ],
          whenToUse:
            'Use when n < 30, σ is unknown, and data is approximately normal (single mean, two independent means, or paired before/after differences).',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Sample Variance Divides by (n - 1)',
          derivationSteps: [
            {
              latex: 's^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}',
              explanation: 'Once x̄ is fixed, only n - 1 deviations are free to vary (the nth is forced so deviations sum to 0).',
            },
            {
              latex: '\\text{If given } \\sigma_s^2 \\text{ dividing by } n: \\quad s^2 = \\frac{n}{n - 1}\\sigma_s^2',
              explanation: 'Bessel correction makes s² an unbiased estimator of σ².',
            },
          ],
          intuition:
            'Dividing by n - 1 corrects the slight downward bias from measuring deviations around the sample mean x̄ instead of the true mean μ.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'ex-6-1',
          problem:
            'Example 6.1 (Notes — Tutorial 11): A sample of $n=10$ servers has mean response time $\\bar{x} = 27$ ms with $s = 5$ ms. Test at $\\alpha = 0.05$ whether population mean $\\mu = 24$ ms ($t_{0.025, 9} = 2.262$).',
          data: { sampleMean: 27, popMean: 24, sampleSd: 5, n: 10, alpha: 0.05 },
          steps: [
            {
              title: '1. State Hypotheses & df',
              latex: `H_0: \\mu = 24 \\text{ vs. } H_1: \\mu \\ne 24 \\quad (\\text{Two-tailed}, \\; df = 10 - 1 = ${ex63T.value.df})`,
              explanation: 'Two-tailed one-sample t-test.',
            },
            {
              title: '2. Compute t-statistic',
              latex: `t = \\frac{27 - 24}{5 / \\sqrt{10}} = ${r(ex63T.value.statistic, 3)}`,
              explanation: 'Standard error SE = 5 / √10 ≈ 1.581.',
              highlight: true,
            },
            {
              title: '3. Compare with t_crit = 2.262',
              latex: `|t| = ${r(Math.abs(ex63T.value.statistic), 3)} < t_{0.025, 9} = ${r(ex63T.value.criticalValue, 3)} \\quad (p = ${r(ex63T.value.pValue)})`,
              explanation: ex63T.value.decisionText,
              highlight: true,
            },
          ],
          finalAnswer: `t = ${r(ex63T.value.statistic, 3)} (df = ${ex63T.value.df}) -> Fail to Reject H₀`,
          interpretation:
            'Since |t| = 1.897 < 2.262, data does not contradict μ = 24 ms at α = 0.05.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'TTestCalculator',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm6-t3-p1',
              difficulty: 'easy',
              question:
                'A sample of $n = 16$ has $\\bar{x} = 18$ and $s = 4$. Compute the $t$-statistic for testing $H_0: \\mu = 15$.',
              answer: { value: r(p63Easy.value.statistic, 3), tolerance: 0.01 },
              hints: [
                'SE = s / √n = 4 / √16 = 1.',
                't = (x̄ - μ₀) / SE.',
                'Compute (18 - 15) / 1.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\mu = 15 \\quad \\text{vs.} \\quad H_1: \\mu \\ne 15 \\; (\\text{two-tailed}), \\quad \\alpha = 0.05, \\; n = 16 < 30 \\implies \\text{df} = n - 1 = 15',
                  explanation: 'Small sample (n < 30) with sample SD s = 4 (σ unknown) requires Student’s t-test with df = 15.',
                },
                {
                  title: '2. State one-sample t-test formula',
                  latex: 't = \\frac{\\bar{x} - \\mu_0}{\\text{SE}}, \\qquad \\text{SE} = \\frac{s}{\\sqrt{n}}',
                  explanation: 'Use sample standard deviation s in place of unknown σ.',
                },
                {
                  title: '3. Compute SE & substitute values',
                  latex: '\\text{SE} = \\frac{4}{\\sqrt{16}} = \\frac{4}{4} = 1, \\qquad t = \\frac{18 - 15}{1}',
                  explanation: 'Calculate SE = 1 and substitute x̄ = 18, μ₀ = 15.',
                },
                {
                  title: '4. Arithmetic, critical value & p-value',
                  latex: `t = ${r(p63Easy.value.statistic, 3)}, \\quad t_{0.025, 15} = ${r(p63Easy.value.criticalValue, 3)}, \\quad p\\text{-value} = ${r(p63Easy.value.pValue)}`,
                  explanation: 'Look up the two-tailed t critical value for df = 15 at α = 0.05.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `|t| = ${r(p63Easy.value.statistic, 3)} > ${r(p63Easy.value.criticalValue, 3)} \\; (p = ${r(p63Easy.value.pValue)} < 0.05) \\implies \\text{Reject } H_0`,
                  explanation: `Reject H₀: ${p63Easy.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t3-p2',
              difficulty: 'medium',
              question:
                'Two small samples have $\\bar{x}_1 = 75, s_1 = 6, n_1 = 10$ and $\\bar{x}_2 = 68, s_2 = 5, n_2 = 12$. Compute the pooled two-sample $t$-statistic.',
              answer: { value: r(p63Med.value.statistic, 3), tolerance: 0.02 },
              hints: [
                'First find pooled variance s_p² = [(9)(36) + (11)(25)] / 20 = 29.95.',
                's_p = √29.95 ≈ 5.4727.',
                'Compute t = (75 - 68) / [s_p √(1/10 + 1/12)].',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\mu_1 = \\mu_2 \\quad \\text{vs.} \\quad H_1: \\mu_1 \\ne \\mu_2 \\; (\\text{two-tailed}), \\quad \\alpha = 0.05, \\; \\text{df} = n_1 + n_2 - 2 = 10 + 12 - 2 = 20',
                  explanation: 'Two independent small samples with equal-variance assumption use a pooled t-test with df = 20.',
                },
                {
                  title: '2. State pooled variance & t-test formulas',
                  latex: 's_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \\qquad t = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}',
                  explanation: 'Combine both sample variances weighted by their respective degrees of freedom.',
                },
                {
                  title: '3. Compute pooled variance s_p² and s_p',
                  latex: 's_p^2 = \\frac{9(6^2) + 11(5^2)}{20} = \\frac{9(36) + 11(25)}{20} = \\frac{324 + 275}{20} = \\frac{599}{20} = 29.95 \\implies s_p = \\sqrt{29.95} \\approx 5.4727',
                  explanation: 'Compute the pooled variance 29.95 and take its square root.',
                },
                {
                  title: '4. Compute SE, t-statistic, critical value & p-value',
                  latex: `\\text{SE} = 5.4727\\sqrt{\\frac{1}{10} + \\frac{1}{12}} \\approx 2.3433, \\quad t = \\frac{75 - 68}{2.3433} = ${r(p63Med.value.statistic, 3)}, \\quad t_{0.025, 20} = ${r(p63Med.value.criticalValue, 3)}, \\quad p = ${r(p63Med.value.pValue)}`,
                  explanation: 'Divide the difference of means (7) by SE ≈ 2.3433.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `|t| = ${r(p63Med.value.statistic, 3)} > ${r(p63Med.value.criticalValue, 3)} \\; (p = ${r(p63Med.value.pValue)} < 0.05) \\implies \\text{Reject } H_0`,
                  explanation: `Reject H₀: ${p63Med.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t3-p3',
              difficulty: 'exam',
              question:
                'Six systems are measured before and after caching: Before = `[82, 76, 90, 84, 78, 88]`, After = `[78, 74, 85, 80, 77, 83]`. Compute the paired $t$-statistic for $d_i = \\text{Before}_i - \\text{After}_i$.',
              answer: { value: r(p63Exam.value.statistic, 3), tolerance: 0.02 },
              hints: [
                'Compute differences d_i = [4, 2, 5, 4, 1, 5].',
                'Find d̄ = 3.5 and s_d = √(13.5 / 5) = 1.6432.',
                'Compute t = d̄ / (s_d / √6).',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\mu_d = 0 \\quad \\text{vs.} \\quad H_1: \\mu_d > 0 \\; (\\text{right-tailed}), \\quad \\alpha = 0.05, \\; n = 6 \\text{ pairs} \\implies \\text{df} = n - 1 = 5',
                  explanation: 'Testing whether caching reduced latency (Before − After > 0) using paired measurements.',
                },
                {
                  title: '2. Compute paired differences d_i = Before_i − After_i',
                  latex: 'd = [82-78,\\; 76-74,\\; 90-85,\\; 84-80,\\; 78-77,\\; 88-83] = [4,\\; 2,\\; 5,\\; 4,\\; 1,\\; 5]',
                  explanation: 'Reduce the 6 paired observations into a single sample of 6 differences.',
                },
                {
                  title: '3. Compute sample mean d̄ and sample SD s_d',
                  latex: '\\bar{d} = \\frac{4+2+5+4+1+5}{6} = \\frac{21}{6} = 3.5, \\qquad s_d = \\sqrt{\\frac{\\sum (d_i - 3.5)^2}{6 - 1}} = \\sqrt{\\frac{13.5}{5}} = \\sqrt{2.7} \\approx 1.6432',
                  explanation: 'Use unbiased denominator (n - 1) = 5 for s_d.',
                },
                {
                  title: '4. Compute SE, t-statistic, critical value & p-value',
                  latex: `\\text{SE} = \\frac{1.6432}{\\sqrt{6}} \\approx 0.6708, \\quad t = \\frac{3.5}{0.6708} = ${r(p63Exam.value.statistic, 3)}, \\quad t_{0.05, 5} = ${r(p63Exam.value.criticalValue, 3)}, \\quad p = ${r(p63Exam.value.pValue)}`,
                  explanation: 'Divide d̄ = 3.5 by SE ≈ 0.6708 and compare with the right-tailed critical value at df = 5.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `t = ${r(p63Exam.value.statistic, 3)} > ${r(p63Exam.value.criticalValue, 3)} \\; (p = ${r(p63Exam.value.pValue)} < 0.05) \\implies \\text{Reject } H_0`,
                  explanation: `Reject H₀: ${p63Exam.value.decisionText}`,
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
              wrong: 'Using population-style SD (dividing by n) directly as s in a t-test.',
              why: 't-tests require unbiased sample variance dividing by (n - 1).',
              right: 'Convert via s² = (n / (n - 1)) · σ_s² if a problem gives SD divided by n.',
            },
            {
              wrong: 'Using df = n instead of df = n - 1 for one-sample and paired t-tests.',
              why: 'One degree of freedom is lost estimating the sample mean.',
              right: 'Use df = n - 1 (one-sample/paired) and df = n₁ + n₂ - 2 (two-sample).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm6-t3-c1',
              type: 'mcq',
              question: 'For a two-sample independent $t$-test with $n_1 = 10$ and $n_2 = 12$, what is $df$?',
              options: ['22', '21', '20', '19'],
              correctIndex: 2,
              explanation: 'df = n₁ + n₂ - 2 = 10 + 12 - 2 = 20.',
            },
            {
              id: 'm6-t3-c2',
              type: 'numeric',
              question: 'For $n = 9, \\bar{x} = 22, s = 3$, compute $t$ for testing $H_0: \\mu = 20$.',
              answer: { value: r(cp63Num.value.statistic, 3), tolerance: 0.01 },
              explanation: `t = (22 - 20) / (3 / √9) = 2 / 1 = ${r(cp63Num.value.statistic, 3)}.`,
            },
            {
              id: 'm6-t3-c3',
              type: 'mcq',
              question: 'As degrees of freedom $df \\to \\infty$, what does Student\'s $t$-distribution approach?',
              options: [
                'Poisson(1)',
                'Standard Normal N(0, 1)',
                'Chi-Square(1)',
                'Binomial(n, 0.5)',
              ],
              correctIndex: 1,
              explanation: 'As sample size grows large, s converges to σ and the t-distribution converges to N(0, 1).',
            },
          ],
        },
      ],
    },
    {
      id: 'm6-t4',
      moduleId: 'm6',
      title: 'Chi-Square Test (Goodness of Fit & Independence)',
      coCode: 'CO6',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Chi-Square (χ²) Tests for Categorical Data',
          bodyMarkdown:
            'The **Chi-Square ($\\chi^2$) Test** compares observed category counts $O_i$ against expected counts $E_i$ via $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$. It has two main applications: (1) **Goodness of Fit** ($df = k - 1 - m$, where $m$ is parameters estimated from data, pooling any $E_i < 5$), and (2) **Independence of Attributes** on an $r \\times c$ contingency table ($df = (r - 1)(c - 1)$ with $E_{ij} = \\frac{\\text{Row Total}_i \\times \\text{Col Total}_j}{N}$).',
          analogy:
            'Think of $\\chi^2$ as a normalized squared-error checksum between your observed counts and what a null model predicts: larger $\\chi^2$ means stronger discrepancy.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Chi-Square Statistic & Expected Frequencies',
          latex:
            '\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}, \\qquad E_{ij} = \\frac{\\text{Row Total}_i \\times \\text{Col Total}_j}{N}, \\qquad df_{\\text{indep}} = (r - 1)(c - 1)',
          variables: [
            { symbol: 'O_i, O_{ij}', meaning: 'Observed frequency count' },
            { symbol: 'E_i, E_{ij}', meaning: 'Expected frequency count under H₀' },
            { symbol: 'df', meaning: 'k - 1 - m for Goodness of Fit; (r-1)(c-1) for Independence' },
          ],
          whenToUse:
            'Use for frequency/count data in categories or contingency tables (always upper-tailed rejection: reject H₀ if χ²_calc > χ²_crit).',
          whenNotToUse:
            'Do not apply to raw percentages or continuous means; convert to raw counts and pool adjacent categories if any E_i < 5.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Dividing by E_i Normalizes Deviations',
          derivationSteps: [
            {
              latex: '\\text{For count } O_i \\sim \\text{Poisson}(E_i), \\quad \\text{Var}(O_i) \\approx E_i',
              explanation: 'Counts with larger expected values naturally have larger absolute fluctuations.',
            },
            {
              latex: '\\frac{(O_i - E_i)^2}{E_i} \\approx \\left(\\frac{O_i - E_i}{\\sqrt{E_i}}\\right)^2 \\approx Z_i^2',
              explanation: 'Dividing by E_i standardizes each cell to approximately a squared standard normal variable.',
            },
          ],
          intuition:
            'A difference of 5 counts matters hugely when E = 10, but is tiny when E = 1000 — dividing by E_i puts all cells on the same relative scale.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-6-2',
          problem:
            'Example 6.2 (Notes — Tutorial 12): Test if algorithm preference is independent of OS at $\\alpha = 0.05$ ($\\chi^2_{0.05, 1} = 3.841$). Observed: Linux `[30, 10]` (total 40), Windows `[30, 30]` (total 60); Col totals `[60, 40]`, $N = 100$.',
          data: {
            observedTable: [
              [30, 10],
              [30, 30],
            ],
            alpha: 0.05,
          },
          steps: [
            {
              title: '1. Compute Expected Frequencies E_ij = (R_i × C_j) / N',
              latex: `E_{11} = 24, \\; E_{12} = 16, \\; E_{21} = 36, \\; E_{22} = 24, \\quad df = (2-1)(2-1) = ${ex64Chi.value.df}`,
              explanation: 'Compute each expected cell from row and column totals.',
            },
            {
              title: '2. Compute χ² statistic',
              latex: `\\chi^2 = \\frac{(30-24)^2}{24} + \\frac{(10-16)^2}{16} + \\frac{(30-36)^2}{36} + \\frac{(30-24)^2}{24} = ${r(ex64Chi.value.statistic)}`,
              explanation: 'Sum (O - E)² / E across all 4 cells.',
              highlight: true,
            },
            {
              title: '3. Compare with χ²_{0.05, 1} = 3.841',
              latex: `\\chi^2_{\\text{calc}} = ${r(ex64Chi.value.statistic)} > ${r(ex64Chi.value.criticalValue, 3)} \\quad (p = ${r(ex64Chi.value.pValue)})`,
              explanation: ex64Chi.value.decisionText,
              highlight: true,
            },
          ],
          finalAnswer: `χ² = ${r(ex64Chi.value.statistic)} (df = ${ex64Chi.value.df}) -> Reject H₀`,
          interpretation:
            'Since 6.25 > 3.841, we reject H₀: algorithm preference depends on OS.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'ChiSquareCalculator',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm6-t4-p1',
              difficulty: 'easy',
              question:
                'Four servers should receive equal traffic ($E = [20, 20, 20, 20]$). Observed requests are $O = [18, 22, 16, 24]$. Compute $\\chi^2$.',
              answer: { value: r(p64Easy.value.statistic), tolerance: 0.01 },
              hints: [
                'Compute (O_i - E_i)² / E_i for each server.',
                'Differences are -2, +2, -4, +4; squares are 4, 4, 16, 16.',
                'Divide each by 20 and sum: 0.2 + 0.2 + 0.8 + 0.8.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\text{Traffic is uniformly distributed}, \\quad H_1: \\text{Not uniform}, \\quad k = 4 \\implies \\text{df} = k - 1 = 3, \\; \\alpha = 0.05',
                  explanation: 'Chi-Square Goodness-of-Fit test with k = 4 server categories and df = 3.',
                },
                {
                  title: '2. State Chi-Square formula',
                  latex: '\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}',
                  explanation: 'Sum the squared standardized residuals across all categories.',
                },
                {
                  title: '3. Substitute each category',
                  latex: '\\chi^2 = \\frac{(18 - 20)^2}{20} + \\frac{(22 - 20)^2}{20} + \\frac{(16 - 20)^2}{20} + \\frac{(24 - 20)^2}{20}',
                  explanation: 'Plug each observed count O_i and expected count E_i = 20 into the formula.',
                },
                {
                  title: '4. Intermediate arithmetic, critical value & p-value',
                  latex: `\\chi^2 = \\frac{4}{20} + \\frac{4}{20} + \\frac{16}{20} + \\frac{16}{20} = 0.2 + 0.2 + 0.8 + 0.8 = ${r(p64Easy.value.statistic)}, \\quad \\chi^2_{0.05, 3} = ${r(p64Easy.value.criticalValue, 3)}, \\quad p = ${r(p64Easy.value.pValue)}`,
                  explanation: 'Sum the four terms to get χ² = 2.0 and compare against χ²_{0.05, 3}.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `\\chi^2 = ${r(p64Easy.value.statistic)} < ${r(p64Easy.value.criticalValue, 3)} \\; (p = ${r(p64Easy.value.pValue)} > 0.05) \\implies \\text{Fail to Reject } H_0`,
                  explanation: `Fail to Reject H₀: ${p64Easy.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t4-p2',
              difficulty: 'medium',
              question:
                'A distribution predicts counts $E = [50, 30, 20]$ while observed counts are $O = [45, 35, 20]$. Compute $\\chi^2$.',
              answer: { value: r(p64Med.value.statistic), tolerance: 0.01 },
              hints: [
                'Compute (45-50)²/50 + (35-30)²/30 + (20-20)²/20.',
                '25/50 = 0.5, 25/30 ≈ 0.8333, 0/20 = 0.',
                'Sum the terms.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\text{Observed counts match } E, \\quad H_1: \\text{Counts differ from } E, \\quad k = 3 \\implies \\text{df} = k - 1 = 2, \\; \\alpha = 0.05',
                  explanation: 'Goodness-of-Fit test across k = 3 categories gives df = 2.',
                },
                {
                  title: '2. State Chi-Square formula',
                  latex: '\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}',
                  explanation: 'Sum (O_i - E_i)² / E_i over all 3 categories.',
                },
                {
                  title: '3. Substitute each category',
                  latex: '\\chi^2 = \\frac{(45 - 50)^2}{50} + \\frac{(35 - 30)^2}{30} + \\frac{(20 - 20)^2}{20}',
                  explanation: 'Substitute O = [45, 35, 20] and E = [50, 30, 20].',
                },
                {
                  title: '4. Intermediate arithmetic, critical value & p-value',
                  latex: `\\chi^2 = \\frac{25}{50} + \\frac{25}{30} + \\frac{0}{20} = 0.5 + 0.8333 + 0 = ${r(p64Med.value.statistic)}, \\quad \\chi^2_{0.05, 2} = ${r(p64Med.value.criticalValue, 3)}, \\quad p = ${r(p64Med.value.pValue)}`,
                  explanation: 'Evaluate each fraction and compare against the df = 2 critical value.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `\\chi^2 = ${r(p64Med.value.statistic)} < ${r(p64Med.value.criticalValue, 3)} \\; (p = ${r(p64Med.value.pValue)} > 0.05) \\implies \\text{Fail to Reject } H_0`,
                  explanation: `Fail to Reject H₀: ${p64Med.value.decisionText}`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t4-p3',
              difficulty: 'exam',
              question:
                'A $2 \\times 3$ contingency table has Row 1 = `[25, 15, 10]` and Row 2 = `[15, 25, 10]`. Compute the $\\chi^2$ statistic.',
              answer: { value: r(p64Exam.value.statistic), tolerance: 0.02 },
              hints: [
                'Row totals are 50 and 50; Column totals are 40, 40, 20; N = 100.',
                'Expected table for both rows is [20, 20, 10].',
                'Sum (O - E)² / E over all 6 cells.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. State hypotheses & degrees of freedom',
                  latex: 'H_0: \\text{Row and column variables are independent}, \\quad H_1: \\text{Dependent}, \\quad \\text{df} = (r-1)(c-1) = (2-1)(3-1) = 2, \\; \\alpha = 0.05',
                  explanation: 'A 2 × 3 contingency table has df = (2 - 1)(3 - 1) = 2.',
                },
                {
                  title: '2. Compute marginal totals & expected frequencies E_ij = R_i C_j / N',
                  latex: 'R_1 = 50,\\; R_2 = 50; \\quad C_1 = 40,\\; C_2 = 40,\\; C_3 = 20; \\quad N = 100 \\implies E_{1\\cdot} = E_{2\\cdot} = [20,\\; 20,\\; 10]',
                  explanation: 'For both rows, E_i1 = (50×40)/100 = 20, E_i2 = (50×40)/100 = 20, and E_i3 = (50×20)/100 = 10.',
                },
                {
                  title: '3. Substitute all 6 cells into χ²',
                  latex: '\\chi^2 = \\frac{(25-20)^2}{20} + \\frac{(15-20)^2}{20} + \\frac{(10-10)^2}{10} + \\frac{(15-20)^2}{20} + \\frac{(25-20)^2}{20} + \\frac{(10-10)^2}{10}',
                  explanation: 'Compute (O_ij - E_ij)² / E_ij for each cell in Row 1 and Row 2.',
                },
                {
                  title: '4. Intermediate arithmetic, critical value & p-value',
                  latex: `\\chi^2 = (1.25 + 1.25 + 0) + (1.25 + 1.25 + 0) = ${r(p64Exam.value.statistic)}, \\quad \\chi^2_{0.05, 2} = ${r(p64Exam.value.criticalValue, 3)}, \\quad p = ${r(p64Exam.value.pValue)}`,
                  explanation: 'Sum all 6 cell contributions and compare with χ²_{0.05, 2}.',
                },
                {
                  title: '5. Decision & conclusion',
                  latex: `\\chi^2 = ${r(p64Exam.value.statistic)} < ${r(p64Exam.value.criticalValue, 3)} \\; (p = ${r(p64Exam.value.pValue)} > 0.05) \\implies \\text{Fail to Reject } H_0`,
                  explanation: `Fail to Reject H₀: ${p64Exam.value.decisionText}`,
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
              wrong: 'Running χ² on percentages instead of raw frequency counts.',
              why: 'χ² depends on sample size N; percentages lose the N scaling.',
              right: 'Always use raw integer counts O_i and E_i.',
            },
            {
              wrong: 'Using χ² when expected cell frequencies are < 5 without pooling.',
              why: 'Small E_i inflates (O - E)² / E artificially and breaks the χ² approximation.',
              right: 'Pool adjacent categories until every E_i ≥ 5 (and adjust k accordingly).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm6-t4-c1',
              type: 'mcq',
              question: 'For a $3 \\times 4$ contingency table, what are the degrees of freedom $df$?',
              options: ['12', '11', '6', '7'],
              correctIndex: 2,
              explanation: 'df = (r - 1)(c - 1) = (3 - 1)(4 - 1) = 2 × 3 = 6.',
            },
            {
              id: 'm6-t4-c2',
              type: 'numeric',
              question: 'Compute $\\chi^2$ for the $2 \\times 2$ table Row 1 = `[20, 30]`, Row 2 = `[30, 20]`.',
              answer: { value: r(cp64Num.value.statistic), tolerance: 0.01 },
              explanation: `All E_ij = 25, so χ² = 4 × (25 / 25) = ${r(cp64Num.value.statistic)}.`,
            },
            {
              id: 'm6-t4-c3',
              type: 'mcq',
              question: 'In a Goodness-of-Fit test with $k = 6$ categories and $m = 1$ estimated parameter, what is $df$?',
              options: ['6', '5', '4', '3'],
              correctIndex: 2,
              explanation: 'df = k - 1 - m = 6 - 1 - 1 = 4.',
            },
          ],
        },
      ],
    },
    {
      id: 'm6-t5',
      moduleId: 'm6',
      title: 'Elementary Sampling Methods',
      coCode: 'CO6',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Probability vs. Non-Probability Sampling',
          bodyMarkdown:
            '**Probability Sampling** gives every population unit a known, non-zero chance of selection: **Simple Random Sampling** (equal chance), **Stratified** (divide into homogeneous strata, sample proportionally), **Systematic** (every $k^{\\text{th}}$ item), and **Cluster** (divide into groups, sample entire clusters). **Non-Probability Sampling** relies on judgment or convenience: **Convenience**, **Judgment/Purposive**, **Quota**, and **Snowball**.',
          analogy:
            'Sampling database logs: **Simple Random** is `ORDER BY RANDOM() LIMIT n`; **Systematic** is taking every $k^{\\text{th}}$ row; **Stratified** is sampling proportionally from each region (`us-east`, `eu-west`); **Cluster** is picking 2 entire availability zones.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Systematic Interval & Stratified Combined Mean',
          latex:
            'k = \\frac{N}{n}, \\qquad n_i = n \\cdot \\frac{N_i}{N}, \\qquad \\bar{x}_{\\text{strat}} = \\frac{\\sum N_i \\bar{x}_i}{\\sum N_i}',
          variables: [
            { symbol: 'N, n', meaning: 'Population size and sample size' },
            { symbol: 'k', meaning: 'Systematic sampling interval' },
            { symbol: 'N_i, \\bar{x}_i', meaning: 'Stratum size and stratum mean' },
          ],
          whenToUse:
            'Use to design unbiased, representative data collection pipelines before running hypothesis tests.',
          sourceTag: 'extra',
        },
        {
          type: 'whyItWorks',
          title: 'Why Stratified Sampling Reduces Variance',
          derivationSteps: [
            {
              latex: '\\text{Total Variance} = \\text{Within-Stratum Variance} + \\text{Between-Stratum Variance}',
              explanation: 'Grouping homogeneous items into strata isolates between-stratum differences.',
            },
            {
              latex: '\\text{Sample each stratum separately} \\implies \\text{Between-Stratum Variance is eliminated from sampling error}',
              explanation: 'Because every stratum is guaranteed representation, estimates are more precise than simple random sampling.',
            },
          ],
          intuition:
            'Stratifying ensures no subgroup (e.g., mobile vs. desktop users) is accidentally under-represented by random luck.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-6-sampling',
          problem:
            'A systematic sample of $n = 5$ latency logs `[12, 15, 14, 18, 16]` ms is drawn from a stream. Compute the sample mean $\\bar{x}$.',
          data: { sample: [12, 15, 14, 18, 16] },
          steps: [
            {
              title: '1. Sum the systematic observations',
              latex: `\\sum x_i = 12 + 15 + 14 + 18 + 16 = 75`,
              explanation: 'Add all n = 5 sampled observations.',
            },
            {
              title: '2. Divide by n = 5',
              latex: `\\bar{x} = \\frac{75}{5} = ${r(ex65Sys.value)}`,
              explanation: 'Unbiased estimate of the stream mean.',
              highlight: true,
            },
          ],
          finalAnswer: `x̄ = ${r(ex65Sys.value)} ms`,
          interpretation:
            'Systematic sampling is easy to implement on ordered streams, provided there is no periodic cycle matching k.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'SamplingMethods',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm6-t5-p1',
              difficulty: 'easy',
              question:
                'A simple random sample of $n = 4$ scores is `[10, 20, 30, 40]`. Compute the sample mean $\\bar{x}$.',
              answer: { value: r(p65Easy.value), tolerance: 0.01 },
              hints: [
                'Sum the 4 values: 10 + 20 + 30 + 40 = 100.',
                'Count the sample size n = 4.',
                'Divide 100 by 4.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify sampling method & sample size',
                  latex: '\\text{Simple Random Sample (SRS)}, \\quad n = 4, \\quad x = [10,\\; 20,\\; 30,\\; 40]',
                  explanation: 'Each observation in a simple random sample has equal weight 1/n.',
                },
                {
                  title: '2. State sample mean formula',
                  latex: '\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i',
                  explanation: 'Sum all sample values and divide by sample size n.',
                },
                {
                  title: '3. Substitute & sum observations',
                  latex: '\\sum_{i=1}^{4} x_i = 10 + 20 + 30 + 40 = 100 \\implies \\bar{x} = \\frac{100}{4}',
                  explanation: 'Add the four scores to get 100, then divide by n = 4.',
                },
                {
                  title: '4. Final answer & conclusion',
                  latex: `\\bar{x} = ${r(p65Easy.value)}`,
                  explanation: `The sample mean is ${r(p65Easy.value)}, which serves as an unbiased point estimate of the population mean.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t5-p2',
              difficulty: 'medium',
              question:
                'Two strata have sizes $N_1 = 40, N_2 = 60$ with stratum means $\\bar{x}_1 = 72$ and $\\bar{x}_2 = 82$. Compute the weighted stratified mean.',
              answer: { value: r(p65Med.value), tolerance: 0.01 },
              hints: [
                'Use (N₁ x̄₁ + N₂ x̄₂) / (N₁ + N₂).',
                'Compute 40×72 + 60×82 = 2880 + 4920 = 7800.',
                'Divide 7800 by 100.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify strata sizes & means',
                  latex: 'N_1 = 40,\\; \\bar{x}_1 = 72; \\qquad N_2 = 60,\\; \\bar{x}_2 = 82; \\qquad N = N_1 + N_2 = 100',
                  explanation: 'In stratified sampling, each stratum mean is weighted by its stratum size N_i.',
                },
                {
                  title: '2. State combined stratified mean formula',
                  latex: '\\bar{x}_{\\text{strat}} = \\frac{N_1 \\bar{x}_1 + N_2 \\bar{x}_2}{N_1 + N_2}',
                  explanation: 'Compute the weighted average across both strata.',
                },
                {
                  title: '3. Substitute values',
                  latex: '\\bar{x}_{\\text{strat}} = \\frac{40(72) + 60(82)}{40 + 60}',
                  explanation: 'Plug N₁ = 40, x̄₁ = 72, N₂ = 60, and x̄₂ = 82 into the formula.',
                },
                {
                  title: '4. Intermediate arithmetic',
                  latex: '40 \\times 72 = 2880, \\quad 60 \\times 82 = 4920 \\implies \\frac{2880 + 4920}{100} = \\frac{7800}{100}',
                  explanation: 'Multiply each stratum size by its mean and sum the products.',
                },
                {
                  title: '5. Final answer & conclusion',
                  latex: `\\bar{x}_{\\text{strat}} = ${r(p65Med.value)}`,
                  explanation: `The weighted stratified mean is ${r(p65Med.value)}, properly reflecting that Stratum 2 (60%) is larger than Stratum 1 (40%).`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm6-t5-p3',
              difficulty: 'exam',
              question:
                'Three strata of sizes $N_1 = 30, N_2 = 50, N_3 = 20$ have sample means $18, 24, 30$. Compute the overall stratified mean.',
              answer: { value: r(p65Exam.value), tolerance: 0.01 },
              hints: [
                'Total N = 30 + 50 + 20 = 100.',
                'Compute 30×18 + 50×24 + 20×30 = 540 + 1200 + 600 = 2340.',
                'Divide 2340 by 100.',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Identify all 3 strata sizes & means',
                  latex: 'N_1 = 30,\\; \\bar{x}_1 = 18; \\quad N_2 = 50,\\; \\bar{x}_2 = 24; \\quad N_3 = 20,\\; \\bar{x}_3 = 30; \\quad N = 30 + 50 + 20 = 100',
                  explanation: 'Extract the three stratum sizes and their corresponding sample means.',
                },
                {
                  title: '2. State overall stratified mean formula',
                  latex: '\\bar{x}_{\\text{strat}} = \\frac{N_1 \\bar{x}_1 + N_2 \\bar{x}_2 + N_3 \\bar{x}_3}{N_1 + N_2 + N_3}',
                  explanation: 'Weight each stratum mean by its size N_i and divide by total N.',
                },
                {
                  title: '3. Substitute values',
                  latex: '\\bar{x}_{\\text{strat}} = \\frac{30(18) + 50(24) + 20(30)}{30 + 50 + 20}',
                  explanation: 'Plug all three strata into the weighted average formula.',
                },
                {
                  title: '4. Intermediate arithmetic',
                  latex: '30(18) = 540, \\quad 50(24) = 1200, \\quad 20(30) = 600 \\implies \\frac{540 + 1200 + 600}{100} = \\frac{2340}{100}',
                  explanation: 'Compute each stratum total, sum them to 2340, and divide by N = 100.',
                },
                {
                  title: '5. Final answer & conclusion',
                  latex: `\\bar{x}_{\\text{strat}} = ${r(p65Exam.value)}`,
                  explanation: `The overall stratified mean across all three strata is ${r(p65Exam.value)}.`,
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
              wrong: 'Using systematic sampling on data with a hidden periodic cycle of period k.',
              why: 'Every k-th item could fall on the same phase (e.g., always Monday or always peak-hour).',
              right: 'Randomize the order or verify no periodicity exists before using systematic sampling.',
            },
            {
              wrong: 'Confusing Stratified Sampling with Cluster Sampling.',
              why: 'Stratified samples FROM every group; Cluster samples ENTIRE groups.',
              right: 'Stratified = some from every stratum; Cluster = all from selected clusters.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm6-t5-c1',
              type: 'mcq',
              question: 'Which sampling method divides the population into homogeneous subgroups and samples proportionally from every subgroup?',
              options: [
                'Cluster Sampling',
                'Stratified Sampling',
                'Convenience Sampling',
                'Snowball Sampling',
              ],
              correctIndex: 1,
              explanation: 'Stratified sampling partitions into homogeneous strata and samples from each stratum.',
            },
            {
              id: 'm6-t5-c2',
              type: 'numeric',
              question: 'Compute the mean of the systematic sample `[24, 28, 32, 36]`.',
              answer: { value: r(cp65Num.value), tolerance: 0.01 },
              explanation: `Mean = (24 + 28 + 32 + 36) / 4 = ${r(cp65Num.value)}.`,
            },
            {
              id: 'm6-t5-c3',
              type: 'mcq',
              question: 'Which of the following is a non-probability sampling method?',
              options: [
                'Simple Random Sampling',
                'Systematic Sampling',
                'Snowball Sampling',
                'Cluster Sampling',
              ],
              correctIndex: 2,
              explanation: 'Convenience, Judgment/Purposive, Quota, and Snowball are non-probability sampling methods.',
            },
          ],
        },
      ],
    },
  ],
};
