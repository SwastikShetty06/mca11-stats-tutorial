import type { PracticeQuestionData, WorkedStep } from '../data/types';
import { mulberry32, hashSeed, formatNumber } from './rng';
import {
  meanRaw,
  medianRaw,
  sdRaw,
  cvRaw,
  karlPearsonSkewness,
} from './stats/descriptive';
import {
  pearsonDirect,
  spearmanRank,
  regressionCoefficients,
} from './stats/correlation';
import {
  additionTheorem,
  conditionalProbability,
  bayesPosterior,
} from './stats/probability';
import { discreteExpectation } from './stats/randomVariables';
import {
  binomialPMF,
  poissonPMF,
  standardiseZ,
  normalIntervalProb,
} from './stats/distributions';
import {
  zTestMean,
  tTestOneSample,
  chiSquareGoodnessOfFit,
} from './stats/hypothesis';

type StatStepLike = { label: string; latex: string; note: string };

function toSteps(steps: StatStepLike[]): WorkedStep[] {
  return steps.map((s, idx) => ({
    title: s.label,
    latex: s.latex,
    explanation: s.note,
    highlight: idx === steps.length - 1,
  }));
}

function randInt(rand: () => number, min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function randArray(rand: () => number, len: number, min: number, max: number): number[] {
  return Array.from({ length: len }, () => randInt(rand, min, max));
}

function roundTo(val: number, dec = 4): number {
  return Number(val.toFixed(dec));
}

function genDescriptive(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const n = randInt(rand, 6, 8);
  const data = randArray(rand, n, 10, 45);
  const qLower = key.toLowerCase();

  if (qLower.includes('median')) {
    const res = medianRaw(data);
    return {
      ...base,
      question: `Find the **median** of the dataset: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: roundTo(res.value, 2), tolerance: 0.2, unit: '%' },
      hints: ['Sort the observations in ascending order.', 'If n is even, average the two middle values.', 'Check the middle position carefully.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (qLower.includes('cv')) {
    const res = cvRaw(data);
    return {
      ...base,
      question: `Compute the **Coefficient of Variation (CV %)** for: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: roundTo(res.value, 2), tolerance: 0.2, unit: '%' },
      hints: ['Compute the mean and standard deviation first.', 'Use $CV = (\\sigma / \\bar{x}) \\times 100$.', 'Divide SD by mean and multiply by 100.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (qLower.includes('skew')) {
    const m = roundTo(meanRaw(data).value, 2);
    const med = roundTo(medianRaw(data).value, 2);
    const s = Math.max(1, roundTo(sdRaw(data, false).value, 2));
    const res = karlPearsonSkewness({ mean: m, median: med, sd: s });
    return {
      ...base,
      question: `Given $\\bar{x} = ${m}$, $\\text{Median} = ${med}$, and $\\sigma = ${s}$, find **Karl Pearson's coefficient of skewness** ($Sk_p$).`,
      data: { mean: m, median: med, sd: s },
      answer: { value: roundTo(res.value.sk, 3), tolerance: 0.05 },
      hints: ['Use the median-based formula when mode is not given.', '$Sk_p = 3(\\bar{x} - \\text{Median}) / \\sigma$.', 'Keep the sign to indicate positive or negative skewness.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (qLower.includes('sd') || qLower.includes('var')) {
    const res = sdRaw(data, false);
    return {
      ...base,
      question: `Calculate the **population standard deviation** ($\\sigma$) of: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: roundTo(res.value, 3), tolerance: 0.1 },
      hints: ['First find the arithmetic mean $\\bar{x}$.', 'Compute $\\sum (x_i - \\bar{x})^2 / n$.', 'Take the square root of the variance.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const res = meanRaw(data);
  return {
    ...base,
    question: `Find the **arithmetic mean** ($\\bar{x}$) of the observations: $${data.join(', ')}$.`,
    data: { values: data },
    answer: { value: roundTo(res.value, 3), tolerance: 0.05 },
    hints: ['Sum all $n$ observations.', 'Divide the total sum by $n$.', `Here $n = ${n}$.`],
    fullSolutionSteps: toSteps(res.steps),
  };
}

function genCorrelation(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const n = 5;
  const x = Array.from({ length: n }, (_, i) => (i + 1) * 2 + randInt(rand, 0, 2));
  const slope = randInt(rand, 1, 3);
  const y = x.map((xi) => slope * xi + randInt(rand, -2, 4));
  const k = key.toLowerCase();

  if (k.includes('spearman') || k.includes('rank')) {
    const res = spearmanRank(x, y);
    return {
      ...base,
      question: `Compute **Spearman's rank correlation coefficient** ($\\rho$) for $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$.`,
      data: { X: x, Y: y },
      answer: { value: roundTo(res.value.rho, 3), tolerance: 0.05 },
      hints: ['Assign ranks to $X$ and $Y$ separately.', 'Compute $d_i = R(X_i) - R(Y_i)$ and $\\sum d_i^2$.', 'Apply $1 - 6\\sum d_i^2 / (n(n^2-1))$.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (k.includes('reg')) {
    const res = regressionCoefficients(x, y);
    return {
      ...base,
      question: `For $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$, find the **regression coefficient $b_{yx}$** of $Y$ on $X$.`,
      data: { X: x, Y: y },
      answer: { value: roundTo(res.value.byx, 3), tolerance: 0.05 },
      hints: ['Find $\\bar{x}$, $\\bar{y}$, $\\sum(x_i-\\bar{x})^2$, and $\\sum(x_i-\\bar{x})(y_i-\\bar{y})$.', '$b_{yx} = \\text{Cov}(X,Y) / \\text{Var}(X)$.', 'Divide $\\sum(x_i-\\bar{x})(y_i-\\bar{y})$ by $\\sum(x_i-\\bar{x})^2$.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const res = pearsonDirect(x, y);
  return {
    ...base,
    question: `Calculate **Karl Pearson's correlation coefficient** ($r$) for $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$.`,
    data: { X: x, Y: y },
    answer: { value: roundTo(res.value.r, 3), tolerance: 0.05 },
    hints: ['Compute $\\sum X$, $\\sum Y$, $\\sum X^2$, $\\sum Y^2$, and $\\sum XY$.', 'Use $r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{[n\\sum X^2 - (\\sum X)^2][n\\sum Y^2 - (\\sum Y)^2]}}$.', 'Verify that $-1 \\le r \\le 1$.'],
    fullSolutionSteps: toSteps(res.steps),
  };
}

function genProbability(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('bayes')) {
    const p1 = roundTo(randInt(rand, 3, 6) / 10, 2);
    const p2 = roundTo(1 - p1, 2);
    const l1 = roundTo(randInt(rand, 2, 7) / 10, 2);
    const l2 = roundTo(randInt(rand, 2, 7) / 10, 2);
    const res = bayesPosterior([p1, p2], [l1, l2]);
    return {
      ...base,
      question: `Two machines $M_1, M_2$ produce ${p1 * 100}% and ${p2 * 100}% of items with defect rates ${l1} and ${l2}. Given an item is defective, find $P(M_1 \\mid D)$ using **Bayes' theorem**.`,
      data: { priors: [p1, p2], likelihoods: [l1, l2] },
      answer: { value: roundTo(res.value.posteriors[0], 4), tolerance: 0.01 },
      hints: ['Compute total probability $P(D) = P(M_1)P(D|M_1) + P(M_2)P(D|M_2)$.', 'Numerator is $P(M_1)P(D|M_1)$.', 'Divide numerator by $P(D)$.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const pA = roundTo(randInt(rand, 3, 6) / 10, 2);
  const pB = roundTo(randInt(rand, 3, 6) / 10, 2);
  const pAB = roundTo(Math.min(pA, pB) * (randInt(rand, 2, 5) / 10), 2);
  if (k.includes('cond')) {
    const res = conditionalProbability(pAB, pB);
    return {
      ...base,
      question: `If $P(A \\cap B) = ${pAB}$ and $P(B) = ${pB}$, find the **conditional probability** $P(A \\mid B)$.`,
      data: { 'P(A∩B)': pAB, 'P(B)': pB },
      answer: { value: roundTo(res.value, 4), tolerance: 0.01 },
      hints: ['Use $P(A \\mid B) = P(A \\cap B) / P(B)$.', 'Divide the joint probability by $P(B)$.', `Compute $${pAB} / ${pB}$.`],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const res = additionTheorem(pA, pB, pAB);
  return {
    ...base,
    question: `Given $P(A) = ${pA}$, $P(B) = ${pB}$, and $P(A \\cap B) = ${pAB}$, find $P(A \\cup B)$.`,
    data: { 'P(A)': pA, 'P(B)': pB, 'P(A∩B)': pAB },
    answer: { value: roundTo(res.value, 4), tolerance: 0.01 },
    hints: ['Apply the addition theorem of probability.', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.', 'Subtract the overlap once.'],
    fullSolutionSteps: toSteps(res.steps),
  };
}

function genRandomVariable(base: PracticeQuestionData, rand: () => number): PracticeQuestionData {
  const xs = [0, 1, 2, 3];
  const w = [randInt(rand, 1, 3), randInt(rand, 2, 4), randInt(rand, 2, 4), randInt(rand, 1, 2)];
  const sumW = w.reduce((a, b) => a + b, 0);
  const ps = w.map((v) => roundTo(v / sumW, 4));
  ps[ps.length - 1] = roundTo(1 - ps.slice(0, -1).reduce((a, b) => a + b, 0), 4);
  const res = discreteExpectation(xs, ps);
  return {
    ...base,
    question: `A discrete random variable $X$ takes values $[${xs.join(', ')}]$ with probabilities $[${ps.join(', ')}]$. Find $E(X)$.`,
    data: { X: xs, 'P(X)': ps },
    answer: { value: roundTo(res.value.mean, 3), tolerance: 0.03 },
    hints: ['Multiply each value $x_i$ by its probability $p_i$.', 'Sum $x_i p_i$ over all values.', '$E(X) = \\sum x_i p_i$.'],
    fullSolutionSteps: toSteps(res.steps),
  };
}

function genDistributions(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('poisson')) {
    const lambda = randInt(rand, 2, 5);
    const r = randInt(rand, 1, 4);
    const res = poissonPMF(lambda, r);
    return {
      ...base,
      question: `For a **Poisson distribution** with mean $\\lambda = ${lambda}$, find $P(X = ${r})$.`,
      data: { lambda, r },
      answer: { value: roundTo(res.value, 4), tolerance: 0.005 },
      hints: ['Use $P(X = r) = e^{-\\lambda} \\lambda^r / r!$.', `Evaluate $e^{-${lambda}} \\cdot ${lambda}^{${r}} / ${r}!$.`, 'Round to 4 decimal places.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (k.includes('normal')) {
    const mean = randInt(rand, 40, 70);
    const sd = randInt(rand, 4, 10);
    const x = mean + randInt(rand, -1, 2) * sd + randInt(rand, 1, 3);
    if (k.includes('prob') || k.includes('interval')) {
      const a = mean - sd;
      const b = mean + sd;
      const res = normalIntervalProb(a, b, mean, sd);
      return {
        ...base,
        question: `If $X \\sim N(${mean}, ${sd}^2)$, find $P(${a} \\le X \\le ${b})$.`,
        data: { mean, sd, a, b },
        answer: { value: roundTo(res.value, 4), tolerance: 0.01 },
        hints: ['Convert endpoints to $z$-scores using $z = (x - \\mu)/\\sigma$.', 'Use standard normal CDF $\\Phi(z_2) - \\Phi(z_1)$.', 'Between $-1$ and $+1$ SD is $\\approx 0.6827$.'],
        fullSolutionSteps: toSteps(res.steps),
      };
    }
    const res = standardiseZ(x, mean, sd);
    return {
      ...base,
      question: `For $X \\sim N(${mean}, ${sd}^2)$, find the **standard normal variate** $z$ when $x = ${x}$.`,
      data: { x, mean, sd },
      answer: { value: roundTo(res.value, 3), tolerance: 0.02 },
      hints: ['Use $z = (x - \\mu) / \\sigma$.', `Subtract ${mean} from ${x}.`, `Divide by ${sd}.`],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const n = randInt(rand, 4, 7);
  const p = roundTo(randInt(rand, 2, 6) / 10, 1);
  const r = randInt(rand, 1, Math.min(3, n));
  const res = binomialPMF(n, p, r);
  return {
    ...base,
    question: `If $X \\sim B(n=${n}, p=${p})$, find $P(X = ${r})$.`,
    data: { n, p, r },
    answer: { value: roundTo(res.value, 4), tolerance: 0.005 },
    hints: ['Use $P(X=r) = \\binom{n}{r} p^r (1-p)^{n-r}$.', `Compute $\\binom{${n}}{${r}}$ first.`, 'Multiply by $p^r q^{n-r}$.'],
    fullSolutionSteps: toSteps(res.steps),
  };
}

function genHypothesis(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('chi')) {
    const obs = [randInt(rand, 15, 28), randInt(rand, 15, 28), randInt(rand, 15, 28)];
    const total = obs.reduce((a, b) => a + b, 0);
    const expVal = roundTo(total / 3, 2);
    const exp = [expVal, expVal, roundTo(total - 2 * expVal, 2)];
    const res = chiSquareGoodnessOfFit({ observed: obs, expected: exp, alpha: 0.05 });
    return {
      ...base,
      question: `Compute the **Chi-Square statistic** ($\\chi^2$) for observed frequencies $[${obs.join(', ')}]$ against expected $[${exp.join(', ')}]$.`,
      data: { observed: obs, expected: exp },
      answer: { value: roundTo(res.value.statistic, 3), tolerance: 0.05 },
      hints: ['Use $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$.', 'Square each $(O_i - E_i)$ before dividing by $E_i$.', 'Sum all three terms.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  if (k.includes('t')) {
    const n = randInt(rand, 10, 18);
    const mu0 = randInt(rand, 45, 55);
    const xBar = mu0 + randInt(rand, 2, 6);
    const s = randInt(rand, 4, 8);
    const res = tTestOneSample({ sampleMean: xBar, popMean: mu0, sampleSd: s, n, alpha: 0.05, tail: 'two' });
    return {
      ...base,
      question: `A sample of $n = ${n}$ has $\\bar{x} = ${xBar}$ and $s = ${s}$. Compute the **one-sample $t$-statistic** to test $H_0: \\mu = ${mu0}$.`,
      data: { n, xBar, mu0, s },
      answer: { value: roundTo(res.value.statistic, 3), tolerance: 0.05 },
      hints: ['Use $t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$.', `Compute $SE = ${s}/\\sqrt{${n}}$.`, 'Divide $\\bar{x} - \\mu_0$ by $SE$.'],
      fullSolutionSteps: toSteps(res.steps),
    };
  }
  const n = randInt(rand, 36, 64);
  const mu0 = randInt(rand, 95, 105);
  const xBar = mu0 + randInt(rand, 2, 6);
  const sigma = randInt(rand, 8, 14);
  const res = zTestMean({ sampleMean: xBar, popMean: mu0, popSd: sigma, n, alpha: 0.05, tail: 'two' });
  return {
    ...base,
    question: `A sample of $n = ${n}$ has $\\bar{x} = ${xBar}$ with known $\\sigma = ${sigma}$. Find the **$z$-test statistic** for $H_0: \\mu = ${mu0}$.`,
    data: { n, xBar, mu0, sigma },
    answer: { value: roundTo(res.value.statistic, 3), tolerance: 0.05 },
    hints: ['Use $z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$.', `Standard error is $${sigma}/\\sqrt{${n}}$.`, 'Divide difference of means by SE.'],
    fullSolutionSteps: toSteps(res.steps),
  };
}

export function generateSimilarProblem(
  problem: PracticeQuestionData,
  seed?: number
): PracticeQuestionData {
  const actualSeed = seed ?? hashSeed(`${problem.id}-${Date.now()}-${Math.random()}`);
  const rand = mulberry32(actualSeed);
  const key = (problem.generatorKey || problem.id).toLowerCase();
  const nextId = `${problem.id}-v${randInt(rand, 1000, 9999)}`;
  const base: PracticeQuestionData = { ...problem, id: nextId };

  if (key.startsWith('m1') || key.includes('mean') || key.includes('median') || key.includes('sd') || key.includes('var') || key.includes('cv') || key.includes('skew')) {
    return genDescriptive(base, rand, key);
  }
  if (key.startsWith('m2') || key.includes('corr') || key.includes('pearson') || key.includes('spearman') || key.includes('rank') || key.includes('reg')) {
    return genCorrelation(base, rand, key);
  }
  if (key.startsWith('m3') || key.includes('prob') || key.includes('bayes') || key.includes('cond')) {
    return genProbability(base, rand, key);
  }
  if (key.startsWith('m4') || key.includes('rv') || key.includes('expect')) {
    return genRandomVariable(base, rand);
  }
  if (key.startsWith('m5') || key.includes('binom') || key.includes('poisson') || key.includes('normal')) {
    return genDistributions(base, rand, key);
  }
  if (key.startsWith('m6') || key.includes('ztest') || key.includes('ttest') || key.includes('chi') || key.includes('hyp')) {
    return genHypothesis(base, rand, key);
  }

  // Fallback for tutorial/other IDs: perturb numeric data if present, else return descriptive variant
  if (problem.data && Array.isArray(problem.data.values)) {
    const perturbed = (problem.data.values as number[]).map((v) =>
      typeof v === 'number' ? v + randInt(rand, -3, 3) : v
    );
    const res = meanRaw(perturbed);
    return {
      ...base,
      question: `Find the arithmetic mean of the updated dataset: $${perturbed.map((n) => formatNumber(n)).join(', ')}$.`,
      data: { values: perturbed },
      answer: { value: roundTo(res.value, 3), tolerance: 0.05 },
      fullSolutionSteps: toSteps(res.steps),
    };
  }

  return genDescriptive(base, rand, 'mean');
}
