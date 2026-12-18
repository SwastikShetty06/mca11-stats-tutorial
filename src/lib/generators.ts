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

function randInt(rand: () => number, min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function randArray(rand: () => number, len: number, min: number, max: number): number[] {
  return Array.from({ length: len }, () => randInt(rand, min, max));
}

function roundTo(val: number, dec = 4): number {
  return Number(val.toFixed(dec));
}

function makeFiveSteps(
  s1: Omit<WorkedStep, 'title' | 'highlight'>,
  s2: Omit<WorkedStep, 'title' | 'highlight'>,
  s3: Omit<WorkedStep, 'title' | 'highlight'>,
  s4: Omit<WorkedStep, 'title' | 'highlight'>,
  s5: Omit<WorkedStep, 'title' | 'highlight'>
): WorkedStep[] {
  return [
    { title: 'Step 1: Given Values & Symbol Definitions', ...s1 },
    { title: 'Step 2: Formula & Why It Applies', ...s2 },
    { title: 'Step 3: Full Numerical Substitution', ...s3 },
    { title: 'Step 4: Intermediate Arithmetic', ...s4 },
    { title: 'Step 5: Final Computed Value & Interpretation', ...s5, highlight: true },
  ];
}

function buildMeanSteps(data: number[], meanVal: number): WorkedStep[] {
  const n = data.length;
  const sum = data.reduce((a, b) => a + b, 0);
  const m = roundTo(meanVal, 4);
  return makeFiveSteps(
    {
      latex: `n = ${n}, \\quad x = \\{${data.join(', ')}\\}`,
      explanation: `Here $n = ${n}$ is the number of observations, and $x_1, x_2, \\dots, x_${n}$ denote the individual data values.`,
    },
    {
      latex: `\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i`,
      explanation: 'For ungrouped raw observations, the arithmetic mean is the sum of all observations divided by the total count $n$.',
    },
    {
      latex: `\\bar{x} = \\frac{${data.join(' + ')}}{${n}}`,
      explanation: `Substitute each observation $x_i$ into the numerator and $n = ${n}$ into the denominator.`,
    },
    {
      latex: `\\sum_{i=1}^{${n}} x_i = ${sum}, \\quad \\bar{x} = \\frac{${sum}}{${n}}`,
      explanation: `Adding the ${n} observations gives $\\sum x_i = ${sum}$, which is then divided by ${n}.`,
    },
    {
      latex: `\\bar{x} = ${roundTo(m, 3)}`,
      explanation: `The arithmetic mean is $${roundTo(m, 3)}$, representing the central balance point of the dataset.`,
    }
  );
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
    const sorted = [...data].sort((a, b) => a - b);
    const isEven = n % 2 === 0;
    const midNote = isEven
      ? `Since $n = ${n}$ is even, the median is the average of the $${n / 2}$-th and $${n / 2 + 1}$-th sorted values.`
      : `Since $n = ${n}$ is odd, the median is the $\\frac{${n}+1}{2} = ${(n + 1) / 2}$-th sorted value.`;
    const subLatex = isEven
      ? `\\text{Median} = \\frac{x_{(${n / 2})} + x_{(${n / 2 + 1})}}{2} = \\frac{${sorted[n / 2 - 1]} + ${sorted[n / 2]}}{2}`
      : `\\text{Median} = x_{(${(n + 1) / 2})} = ${sorted[(n - 1) / 2]}`;
    const arithLatex = isEven
      ? `\\frac{${sorted[n / 2 - 1] + sorted[n / 2]}}{2} = ${roundTo(res.value, 2)}`
      : `x_{(${(n + 1) / 2})} = ${roundTo(res.value, 2)}`;

    return {
      ...base,
      question: `Find the **median** of the dataset: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: roundTo(res.value, 2), tolerance: 0.2 },
      hints: ['Sort the observations in ascending order.', 'If n is even, average the two middle values.', 'Check the middle position carefully.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\quad \\text{Raw data: } \\{${data.join(', ')}\\}`,
          explanation: `We have $n = ${n}$ ungrouped observations $x_1, \\dots, x_${n}$.`,
        },
        {
          latex: isEven
            ? `\\text{Median} = \\frac{x_{(n/2)} + x_{(n/2 + 1)}}{2}`
            : `\\text{Median} = x_{\\left(\\frac{n+1}{2}\\right)}`,
          explanation: midNote,
        },
        {
          latex: `\\text{Sorted: } [${sorted.join(', ')}] \\implies ${subLatex}`,
          explanation: `Arrange the data in ascending order and substitute the middle position(s).`,
        },
        {
          latex: arithLatex,
          explanation: isEven
            ? `Sum the two middle values ($${sorted[n / 2 - 1]} + ${sorted[n / 2]} = ${sorted[n / 2 - 1] + sorted[n / 2]}$) and divide by $2$.`
            : `Read off the $${(n + 1) / 2}$-th value directly from the sorted list.`,
        },
        {
          latex: `\\text{Median} = ${roundTo(res.value, 2)}`,
          explanation: `Half of the observations lie at or below $${roundTo(res.value, 2)}$ and half lie at or above it.`,
        }
      ),
    };
  }

  if (qLower.includes('cv')) {
    const res = cvRaw(data);
    const meanVal = meanRaw(data).value;
    const sdVal = sdRaw(data, false).value;
    const sumX = data.reduce((a, b) => a + b, 0);
    const sumSqDiff = data.reduce((acc, x) => acc + (x - meanVal) ** 2, 0);
    const mR = roundTo(meanVal, 4);
    const sR = roundTo(sdVal, 4);
    const cvR = roundTo(res.value, 2);

    return {
      ...base,
      question: `Compute the **Coefficient of Variation (CV %)** for: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: cvR, tolerance: 0.2, unit: '%' },
      hints: ['Compute the mean and standard deviation first.', 'Use $CV = (\\sigma / \\bar{x}) \\times 100$.', 'Divide SD by mean and multiply by 100.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\quad x = \\{${data.join(', ')}\\}`,
          explanation: `$n = ${n}$ is the sample count, $\\bar{x}$ is the arithmetic mean, and $\\sigma$ is the population standard deviation.`,
        },
        {
          latex: `CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%, \\quad \\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n}}`,
          explanation: 'CV measures relative dispersion as a percentage of the mean, allowing comparison across different scales.',
        },
        {
          latex: `\\bar{x} = \\frac{${data.join(' + ')}}{${n}} = ${mR}, \\quad \\sigma = \\sqrt{\\frac{\\sum_{i=1}^{${n}} (x_i - ${mR})^2}{${n}}}`,
          explanation: `Substitute the ${n} observations into the mean and standard deviation formulas.`,
        },
        {
          latex: `\\sum x_i = ${sumX}, \\; \\sum (x_i - \\bar{x})^2 = ${roundTo(sumSqDiff, 4)}, \\; \\sigma = \\sqrt{${roundTo(sumSqDiff / n, 4)}} = ${sR}`,
          explanation: `Compute variance $\\sigma^2 = ${roundTo(sumSqDiff / n, 4)}$, take the square root to get $\\sigma = ${sR}$, then form $\\frac{${sR}}{${mR}} \\times 100$.`,
        },
        {
          latex: `CV = ${cvR}\\%`,
          explanation: `The standard deviation is $${cvR}\\%$ of the mean ($\\bar{x} = ${mR}$).`,
        }
      ),
    };
  }

  if (qLower.includes('bowley')) {
    const q1 = randInt(rand, 12, 22);
    const q2 = q1 + randInt(rand, 4, 10);
    const q3 = q2 + randInt(rand, 5, 14);
    const num = q3 + q1 - 2 * q2;
    const den = q3 - q1;
    const skB = roundTo(num / den, 4);
    const interp = skB > 0 ? 'positively (right) skewed' : skB < 0 ? 'negatively (left) skewed' : 'symmetric';

    return {
      ...base,
      question: `Given quartiles $Q_1 = ${q1}$, $Q_2 = ${q2}$, and $Q_3 = ${q3}$, find **Bowley's coefficient of skewness** ($Sk_B$).`,
      data: { Q1: q1, Q2: q2, Q3: q3 },
      answer: { value: roundTo(skB, 3), tolerance: 0.03 },
      hints: ['Use Bowley’s quartile-based formula.', '$Sk_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}$.', 'Check the sign of $(Q_3 - Q_2) - (Q_2 - Q_1)$.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `Q_1 = ${q1}, \\quad Q_2 = ${q2}, \\quad Q_3 = ${q3}`,
          explanation: '$Q_1, Q_2$ (median), and $Q_3$ are the first, second, and third quartiles.',
        },
        {
          latex: `Sk_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}`,
          explanation: 'Bowley’s coefficient uses quartiles to measure asymmetry and is unaffected by extreme outliers.',
        },
        {
          latex: `Sk_B = \\frac{${q3} + ${q1} - 2(${q2})}{${q3} - ${q1}}`,
          explanation: 'Substitute $Q_1, Q_2,$ and $Q_3$ directly into the numerator and denominator.',
        },
        {
          latex: `\\text{Numerator} = ${q3 + q1} - ${2 * q2} = ${num}, \\quad \\text{Denominator} = ${den}`,
          explanation: `Evaluate $Q_3 + Q_1 - 2Q_2 = ${num}$ and the interquartile range $Q_3 - Q_1 = ${den}$.`,
        },
        {
          latex: `Sk_B = \\frac{${num}}{${den}} = ${roundTo(skB, 3)}`,
          explanation: `Since $Sk_B = ${roundTo(skB, 3)}$, the distribution is ${interp}.`,
        }
      ),
    };
  }

  if (qLower.includes('skew') || qLower.includes('karl-pearson')) {
    const m = roundTo(meanRaw(data).value, 2);
    const med = roundTo(medianRaw(data).value, 2);
    const s = Math.max(1, roundTo(sdRaw(data, false).value, 2));
    const res = karlPearsonSkewness({ mean: m, median: med, sd: s });
    const diff = roundTo(m - med, 4);
    const num = roundTo(3 * diff, 4);
    const sk = roundTo(res.value.sk, 3);
    const interp = sk > 0 ? 'positively (right) skewed' : sk < 0 ? 'negatively (left) skewed' : 'symmetric';

    return {
      ...base,
      question: `Given $\\bar{x} = ${m}$, $\\text{Median} = ${med}$, and $\\sigma = ${s}$, find **Karl Pearson's coefficient of skewness** ($Sk_p$).`,
      data: { mean: m, median: med, sd: s },
      answer: { value: sk, tolerance: 0.05 },
      hints: ['Use the median-based formula when mode is not given.', '$Sk_p = 3(\\bar{x} - \\text{Median}) / \\sigma$.', 'Keep the sign to indicate positive or negative skewness.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `\\bar{x} = ${m}, \\quad \\text{Median} = ${med}, \\quad \\sigma = ${s}`,
          explanation: '$\\bar{x}$ is the arithmetic mean, $\\text{Median}$ is the middle value, and $\\sigma$ is the standard deviation.',
        },
        {
          latex: `Sk_p = \\frac{3(\\bar{x} - \\text{Median})}{\\sigma}`,
          explanation: 'When the mode is not specified, Karl Pearson’s empirical relation $\\bar{x} - \\text{Mode} \\approx 3(\\bar{x} - \\text{Median})$ applies.',
        },
        {
          latex: `Sk_p = \\frac{3(${m} - ${med})}{${s}}`,
          explanation: 'Substitute $\\bar{x}$, $\\text{Median}$, and $\\sigma$ into the formula.',
        },
        {
          latex: `\\bar{x} - \\text{Median} = ${diff}, \\quad 3(\\bar{x} - \\text{Median}) = ${num}, \\quad Sk_p = \\frac{${num}}{${s}}`,
          explanation: `Multiply the difference $${diff}$ by $3$ to get $${num}$, then divide by $\\sigma = ${s}$.`,
        },
        {
          latex: `Sk_p = ${sk}`,
          explanation: `The distribution is ${interp} ($Sk_p = ${sk}$).`,
        }
      ),
    };
  }

  if (qLower.includes('sd') || qLower.includes('var')) {
    const res = sdRaw(data, false);
    const meanVal = meanRaw(data).value;
    const sumX = data.reduce((a, b) => a + b, 0);
    const sumSqDiff = data.reduce((acc, x) => acc + (x - meanVal) ** 2, 0);
    const variance = sumSqDiff / n;
    const mR = roundTo(meanVal, 4);
    const sdR = roundTo(res.value, 3);

    return {
      ...base,
      question: `Calculate the **population standard deviation** ($\\sigma$) of: $${data.join(', ')}$.`,
      data: { values: data },
      answer: { value: sdR, tolerance: 0.1 },
      hints: ['First find the arithmetic mean $\\bar{x}$.', 'Compute $\\sum (x_i - \\bar{x})^2 / n$.', 'Take the square root of the variance.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\quad x = \\{${data.join(', ')}\\}`,
          explanation: `We have $n = ${n}$ population observations $x_1, \\dots, x_${n}$.`,
        },
        {
          latex: `\\sigma = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}, \\quad \\bar{x} = \\frac{\\sum x_i}{n}`,
          explanation: 'Population standard deviation divides the sum of squared deviations from the mean by $n$ (not $n-1$) before taking the square root.',
        },
        {
          latex: `\\bar{x} = \\frac{${sumX}}{${n}} = ${mR}, \\quad \\sigma = \\sqrt{\\frac{\\sum_{i=1}^{${n}}(x_i - ${mR})^2}{${n}}}`,
          explanation: `First compute $\\bar{x} = ${mR}$, then substitute each $(x_i - ${mR})^2$ into the variance formula.`,
        },
        {
          latex: `\\sum (x_i - \\bar{x})^2 = ${roundTo(sumSqDiff, 4)}, \\quad \\sigma^2 = \\frac{${roundTo(sumSqDiff, 4)}}{${n}} = ${roundTo(variance, 4)}`,
          explanation: `Summing the squared deviations gives $${roundTo(sumSqDiff, 4)}$, and dividing by $n = ${n}$ yields variance $\\sigma^2 = ${roundTo(variance, 4)}$.`,
        },
        {
          latex: `\\sigma = \\sqrt{${roundTo(variance, 4)}} = ${sdR}`,
          explanation: `On average, observations deviate from the mean ($${mR}$) by about $${sdR}$ units.`,
        }
      ),
    };
  }

  const res = meanRaw(data);
  return {
    ...base,
    question: `Find the **arithmetic mean** ($\\bar{x}$) of the observations: $${data.join(', ')}$.`,
    data: { values: data },
    answer: { value: roundTo(res.value, 3), tolerance: 0.05 },
    hints: ['Sum all $n$ observations.', 'Divide the total sum by $n$.', `Here $n = ${n}$.`],
    fullSolutionSteps: buildMeanSteps(data, res.value),
  };
}

function getAverageRanks(arr: number[]): number[] {
  const indexed = arr.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
  const ranks = new Array<number>(arr.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i;
    while (j + 1 < indexed.length && indexed[j + 1].v === indexed[i].v) j++;
    const avgRank = (i + 1 + (j + 1)) / 2;
    for (let k = i; k <= j; k++) ranks[indexed[k].i] = avgRank;
    i = j + 1;
  }
  return ranks;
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
    const rx = getAverageRanks(x);
    const ry = getAverageRanks(y);
    const diffs = rx.map((r, i) => roundTo(r - ry[i], 2));
    const sumD2 = roundTo(diffs.reduce((acc, d) => acc + d * d, 0), 4);
    const denom = n * (n * n - 1);
    const rhoR = roundTo(res.value.rho, 3);

    return {
      ...base,
      question: `Compute **Spearman's rank correlation coefficient** ($\\rho$) for $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$.`,
      data: { X: x, Y: y },
      answer: { value: rhoR, tolerance: 0.05 },
      hints: ['Assign ranks to $X$ and $Y$ separately.', 'Compute $d_i = R(X_i) - R(Y_i)$ and $\\sum d_i^2$.', 'Apply $1 - 6\\sum d_i^2 / (n(n^2-1))$.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\quad X = [${x.join(', ')}], \\quad Y = [${y.join(', ')}]`,
          explanation: `There are $n = ${n}$ paired observations $(X_i, Y_i)$; $R(X_i)$ and $R(Y_i)$ denote their ascending ranks.`,
        },
        {
          latex: `\\rho = 1 - \\frac{6\\sum_{i=1}^{n} d_i^2}{n(n^2 - 1)}, \\quad d_i = R(X_i) - R(Y_i)`,
          explanation: 'Spearman’s rank correlation measures monotonic association between the ranked variables.',
        },
        {
          latex: `R(X) = [${rx.join(', ')}], \\quad R(Y) = [${ry.join(', ')}], \\quad d = [${diffs.join(', ')}]`,
          explanation: `Assign ranks (averaging ties if any), compute $d_i = R(X_i) - R(Y_i)$, and substitute into the formula: $\\rho = 1 - \\frac{6(${sumD2})}{${n}(${n}^2 - 1)}$.`,
        },
        {
          latex: `\\sum d_i^2 = ${sumD2}, \\quad 6\\sum d_i^2 = ${roundTo(6 * sumD2, 4)}, \\quad n(n^2 - 1) = ${denom}`,
          explanation: `Square each difference $d_i$ and sum to get $\\sum d_i^2 = ${sumD2}$; compute $1 - \\frac{${roundTo(6 * sumD2, 4)}}{${denom}}$.`,
        },
        {
          latex: `\\rho = ${rhoR}`,
          explanation: `Spearman's $\\rho = ${rhoR}$ indicates a ${rhoR >= 0.7 ? 'strong positive' : rhoR >= 0.3 ? 'moderate positive' : rhoR <= -0.3 ? 'negative' : 'weak'} monotonic relationship.`,
        }
      ),
    };
  }

  if (k.includes('reg')) {
    const res = regressionCoefficients(x, y);
    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;
    const sxx = roundTo(x.reduce((acc, xi) => acc + (xi - meanX) ** 2, 0), 4);
    const sxy = roundTo(x.reduce((acc, xi, i) => acc + (xi - meanX) * (y[i] - meanY), 0), 4);
    const byxR = roundTo(res.value.byx, 3);

    return {
      ...base,
      question: `For $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$, find the **regression coefficient $b_{yx}$** of $Y$ on $X$.`,
      data: { X: x, Y: y },
      answer: { value: byxR, tolerance: 0.05 },
      hints: ['Find $\\bar{x}$, $\\bar{y}$, $\\sum(x_i-\\bar{x})^2$, and $\\sum(x_i-\\bar{x})(y_i-\\bar{y})$.', '$b_{yx} = \\text{Cov}(X,Y) / \\text{Var}(X)$.', 'Divide $\\sum(x_i-\\bar{x})(y_i-\\bar{y})$ by $\\sum(x_i-\\bar{x})^2$.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\quad X = [${x.join(', ')}], \\quad Y = [${y.join(', ')}]`,
          explanation: `We have $n = ${n}$ pairs $(x_i, y_i)$, where $X$ is the predictor and $Y$ is the response.`,
        },
        {
          latex: `b_{yx} = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}`,
          explanation: 'The ordinary least squares slope $b_{yx}$ minimizes the vertical sum of squared residuals $\\sum (y_i - \\hat{y}_i)^2$.',
        },
        {
          latex: `\\bar{x} = ${roundTo(meanX, 4)}, \\; \\bar{y} = ${roundTo(meanY, 4)}, \\; b_{yx} = \\frac{${sxy}}{${sxx}}`,
          explanation: `Compute the sample means $\\bar{x} = ${roundTo(meanX, 4)}$ and $\\bar{y} = ${roundTo(meanY, 4)}$, then substitute the cross-product and $X$-sum-of-squares.`,
        },
        {
          latex: `\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = ${sxy}, \\quad \\sum (x_i - \\bar{x})^2 = ${sxx}`,
          explanation: `Divide the numerator $S_{xy} = ${sxy}$ by the denominator $S_{xx} = ${sxx}$.`,
        },
        {
          latex: `b_{yx} = ${byxR}`,
          explanation: `For every $1$-unit increase in $X$, $Y$ is predicted to change by $${byxR}$ units on average.`,
        }
      ),
    };
  }

  const res = pearsonDirect(x, y);
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumX2 = x.reduce((a, b) => a + b * b, 0);
  const sumY2 = y.reduce((a, b) => a + b * b, 0);
  const sumXY = x.reduce((a, xi, i) => a + xi * y[i], 0);
  const num = n * sumXY - sumX * sumY;
  const denX = n * sumX2 - sumX * sumX;
  const denY = n * sumY2 - sumY * sumY;
  const rR = roundTo(res.value.r, 3);

  return {
    ...base,
    question: `Calculate **Karl Pearson's correlation coefficient** ($r$) for $X = [${x.join(', ')}]$ and $Y = [${y.join(', ')}]$.`,
    data: { X: x, Y: y },
    answer: { value: rR, tolerance: 0.05 },
    hints: ['Compute $\\sum X$, $\\sum Y$, $\\sum X^2$, $\\sum Y^2$, and $\\sum XY$.', 'Use $r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{[n\\sum X^2 - (\\sum X)^2][n\\sum Y^2 - (\\sum Y)^2]}}$.', 'Verify that $-1 \\le r \\le 1$.'],
    fullSolutionSteps: makeFiveSteps(
      {
        latex: `n = ${n}, \\quad X = [${x.join(', ')}], \\quad Y = [${y.join(', ')}]`,
        explanation: `$n = ${n}$ paired observations $(X_i, Y_i)$ for linear correlation analysis.`,
      },
      {
        latex: `r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{\\left[n\\sum X^2 - (\\sum X)^2\\right]\\left[n\\sum Y^2 - (\\sum Y)^2\\right]}}`,
        explanation: 'Pearson’s $r$ measures the strength and direction of the linear relationship between $X$ and $Y$.',
      },
      {
        latex: `r = \\frac{${n}(${sumXY}) - (${sumX})(${sumY})}{\\sqrt{\\left[${n}(${sumX2}) - ${sumX}^2\\right]\\left[${n}(${sumY2}) - ${sumY}^2\\right]}}`,
        explanation: `Using $\\sum X = ${sumX}$, $\\sum Y = ${sumY}$, $\\sum X^2 = ${sumX2}$, $\\sum Y^2 = ${sumY2}$, and $\\sum XY = ${sumXY}$.`,
      },
      {
        latex: `\\text{Num} = ${num}, \\quad S_{xx}^* = ${denX}, \\; S_{yy}^* = ${denY}, \\quad \\text{Den} = \\sqrt{${denX * denY}} = ${roundTo(Math.sqrt(denX * denY), 4)}`,
        explanation: `Compute the numerator $${num}$ and the denominator $\\sqrt{${denX} \\times ${denY}} = ${roundTo(Math.sqrt(denX * denY), 4)}$.`,
      },
      {
        latex: `r = ${rR}`,
        explanation: `Since $-1 \\le r = ${rR} \\le 1$, there is a ${Math.abs(rR) >= 0.7 ? 'strong' : Math.abs(rR) >= 0.3 ? 'moderate' : 'weak'} ${rR >= 0 ? 'positive' : 'negative'} linear correlation.`,
      }
    ),
  };
}

function genProbability(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('bayes') || k.includes('total-probability')) {
    const p1 = roundTo(randInt(rand, 3, 6) / 10, 2);
    const p2 = roundTo(1 - p1, 2);
    const l1 = roundTo(randInt(rand, 2, 7) / 10, 2);
    const l2 = roundTo(randInt(rand, 2, 7) / 10, 2);
    const res = bayesPosterior([p1, p2], [l1, l2]);
    const j1 = roundTo(p1 * l1, 4);
    const j2 = roundTo(p2 * l2, 4);
    const pD = roundTo(j1 + j2, 4);
    const post = roundTo(res.value.posteriors[0], 4);

    return {
      ...base,
      question: `Two machines $M_1, M_2$ produce ${roundTo(p1 * 100, 0)}% and ${roundTo(p2 * 100, 0)}% of items with defect rates ${l1} and ${l2}. Given an item is defective, find $P(M_1 \\mid D)$ using **Bayes' theorem**.`,
      data: { priors: [p1, p2], likelihoods: [l1, l2] },
      answer: { value: post, tolerance: 0.01 },
      hints: ['Compute total probability $P(D) = P(M_1)P(D|M_1) + P(M_2)P(D|M_2)$.', 'Numerator is $P(M_1)P(D|M_1)$.', 'Divide numerator by $P(D)$.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `P(M_1) = ${p1}, \\; P(M_2) = ${p2}, \\; P(D \\mid M_1) = ${l1}, \\; P(D \\mid M_2) = ${l2}`,
          explanation: '$P(M_i)$ are the prior production shares and $P(D \\mid M_i)$ are the conditional defect probabilities.',
        },
        {
          latex: `P(M_1 \\mid D) = \\frac{P(M_1)P(D \\mid M_1)}{P(M_1)P(D \\mid M_1) + P(M_2)P(D \\mid M_2)}`,
          explanation: 'Bayes’ theorem updates the prior $P(M_1)$ using the Law of Total Probability $P(D)$ in the denominator.',
        },
        {
          latex: `P(M_1 \\mid D) = \\frac{(${p1})(${l1})}{(${p1})(${l1}) + (${p2})(${l2})}`,
          explanation: 'Substitute the priors and likelihoods into the numerator and denominator.',
        },
        {
          latex: `P(M_1 \\cap D) = ${j1}, \\; P(M_2 \\cap D) = ${j2}, \\; P(D) = ${j1} + ${j2} = ${pD}`,
          explanation: `Compute each joint probability and sum them to obtain total defect probability $P(D) = ${pD}$.`,
        },
        {
          latex: `P(M_1 \\mid D) = \\frac{${j1}}{${pD}} = ${post}`,
          explanation: `Given that an item is defective, there is a $${roundTo(post * 100, 2)}\\%$ posterior probability it came from $M_1$.`,
        }
      ),
    };
  }

  const pA = roundTo(randInt(rand, 3, 6) / 10, 2);
  const pB = roundTo(randInt(rand, 3, 6) / 10, 2);
  const pAB = roundTo(Math.min(pA, pB) * (randInt(rand, 2, 5) / 10), 2);
  if (k.includes('cond')) {
    const res = conditionalProbability(pAB, pB);
    const val = roundTo(res.value, 4);
    return {
      ...base,
      question: `If $P(A \\cap B) = ${pAB}$ and $P(B) = ${pB}$, find the **conditional probability** $P(A \\mid B)$.`,
      data: { 'P(A∩B)': pAB, 'P(B)': pB },
      answer: { value: val, tolerance: 0.01 },
      hints: ['Use $P(A \\mid B) = P(A \\cap B) / P(B)$.', 'Divide the joint probability by $P(B)$.', `Compute $${pAB} / ${pB}$.`],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `P(A \\cap B) = ${pAB}, \\quad P(B) = ${pB}`,
          explanation: '$P(A \\cap B)$ is the joint probability of $A$ and $B$, and $P(B) > 0$ is the probability of the conditioning event $B$.',
        },
        {
          latex: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`,
          explanation: 'Conditioning on $B$ restricts the sample space to $B$, so we divide the overlap $P(A \\cap B)$ by $P(B)$.',
        },
        {
          latex: `P(A \\mid B) = \\frac{${pAB}}{${pB}}`,
          explanation: 'Substitute $P(A \\cap B)$ and $P(B)$ into the ratio.',
        },
        {
          latex: `\\frac{${pAB}}{${pB}} = ${val}`,
          explanation: `Perform the division $${pAB} \\div ${pB}$ to four decimal places.`,
        },
        {
          latex: `P(A \\mid B) = ${val}`,
          explanation: `Given that event $B$ occurs, event $A$ has probability $${val}$ ($${roundTo(val * 100, 2)}\\%$).`,
        }
      ),
    };
  }

  const res = additionTheorem(pA, pB, pAB);
  const sumAB = roundTo(pA + pB, 4);
  const val = roundTo(res.value, 4);
  return {
    ...base,
    question: `Given $P(A) = ${pA}$, $P(B) = ${pB}$, and $P(A \\cap B) = ${pAB}$, find $P(A \\cup B)$.`,
    data: { 'P(A)': pA, 'P(B)': pB, 'P(A∩B)': pAB },
    answer: { value: val, tolerance: 0.01 },
    hints: ['Apply the addition theorem of probability.', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.', 'Subtract the overlap once.'],
    fullSolutionSteps: makeFiveSteps(
      {
        latex: `P(A) = ${pA}, \\quad P(B) = ${pB}, \\quad P(A \\cap B) = ${pAB}`,
        explanation: 'We are given the marginal probabilities of $A$ and $B$ along with their intersection $P(A \\cap B)$.',
      },
      {
        latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
        explanation: 'By the addition theorem (inclusion-exclusion), subtracting $P(A \\cap B)$ prevents double-counting outcomes in both $A$ and $B$.',
      },
      {
        latex: `P(A \\cup B) = ${pA} + ${pB} - ${pAB}`,
        explanation: 'Substitute the three given probabilities into the addition rule.',
      },
      {
        latex: `P(A) + P(B) = ${sumAB}, \\quad ${sumAB} - ${pAB} = ${val}`,
        explanation: `First add $P(A) + P(B) = ${sumAB}$, then subtract the overlap $${pAB}$.`,
      },
      {
        latex: `P(A \\cup B) = ${val}`,
        explanation: `The probability that at least one of $A$ or $B$ occurs is $${val}$.`,
      }
    ),
  };
}

function genRandomVariable(base: PracticeQuestionData, rand: () => number): PracticeQuestionData {
  const xs = [0, 1, 2, 3];
  const w = [randInt(rand, 1, 3), randInt(rand, 2, 4), randInt(rand, 2, 4), randInt(rand, 1, 2)];
  const sumW = w.reduce((a, b) => a + b, 0);
  const ps = w.map((v) => roundTo(v / sumW, 4));
  ps[ps.length - 1] = roundTo(1 - ps.slice(0, -1).reduce((a, b) => a + b, 0), 4);
  const res = discreteExpectation(xs, ps);
  const products = xs.map((x, i) => roundTo(x * ps[i], 4));
  const meanR = roundTo(res.value.mean, 3);

  return {
    ...base,
    question: `A discrete random variable $X$ takes values $[${xs.join(', ')}]$ with probabilities $[${ps.join(', ')}]$. Find $E(X)$.`,
    data: { X: xs, 'P(X)': ps },
    answer: { value: meanR, tolerance: 0.03 },
    hints: ['Multiply each value $x_i$ by its probability $p_i$.', 'Sum $x_i p_i$ over all values.', '$E(X) = \\sum x_i p_i$.'],
    fullSolutionSteps: makeFiveSteps(
      {
        latex: `x = [${xs.join(', ')}], \\quad p = [${ps.join(', ')}], \\quad \\sum p_i = ${roundTo(ps.reduce((a, b) => a + b, 0), 4)}`,
        explanation: 'Each $x_i$ is a possible outcome of $X$ with probability $p_i = P(X = x_i)$, and probabilities sum to $1$.',
      },
      {
        latex: `E(X) = \\sum_{i} x_i p_i`,
        explanation: 'The expected value of a discrete random variable is the probability-weighted average of its possible values.',
      },
      {
        latex: `E(X) = ${xs.map((x, i) => `(${x})(${ps[i]})`).join(' + ')}`,
        explanation: 'Substitute each pair $(x_i, p_i)$ into the summation.',
      },
      {
        latex: `E(X) = ${products.join(' + ')} = ${roundTo(res.value.mean, 4)}`,
        explanation: `Compute each product $x_i p_i$ and sum all four terms.`,
      },
      {
        latex: `E(X) = ${meanR}`,
        explanation: `The long-run average value of the random variable $X$ is $${meanR}$.`,
      }
    ),
  };
}

function comb(n: number, r: number): number {
  let res = 1;
  for (let i = 1; i <= r; i++) res = (res * (n - i + 1)) / i;
  return Math.round(res);
}

function factorial(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function genDistributions(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('poisson') || k.startsWith('t09')) {
    const lambda = randInt(rand, 2, 5);
    const r = randInt(rand, 1, 4);
    const res = poissonPMF(lambda, r);
    const eNeg = roundTo(Math.exp(-lambda), 5);
    const lamR = Math.pow(lambda, r);
    const rFact = factorial(r);
    const val = roundTo(res.value, 4);

    return {
      ...base,
      question: `For a **Poisson distribution** with mean $\\lambda = ${lambda}$, find $P(X = ${r})$.`,
      data: { lambda, r },
      answer: { value: val, tolerance: 0.005 },
      hints: ['Use $P(X = r) = e^{-\\lambda} \\lambda^r / r!$.', `Evaluate $e^{-${lambda}} \\cdot ${lambda}^{${r}} / ${r}!$.`, 'Round to 4 decimal places.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `\\lambda = ${lambda}, \\quad r = ${r}`,
          explanation: '$\\lambda$ is the average rate of occurrence per interval, and $r$ is the exact count of events.',
        },
        {
          latex: `P(X = r) = \\frac{e^{-\\lambda} \\lambda^r}{r!}`,
          explanation: 'The Poisson PMF models the probability of $r$ independent events occurring at a constant average rate $\\lambda$.',
        },
        {
          latex: `P(X = ${r}) = \\frac{e^{-${lambda}} \\cdot ${lambda}^{${r}}}{${r}!}`,
          explanation: `Substitute $\\lambda = ${lambda}$ and $r = ${r}$ into the Poisson PMF.`,
        },
        {
          latex: `e^{-${lambda}} \\approx ${eNeg}, \\; ${lambda}^{${r}} = ${lamR}, \\; ${r}! = ${rFact} \\implies \\frac{${roundTo(eNeg * lamR, 5)}}{${rFact}}`,
          explanation: `Evaluate $e^{-${lambda}}$, raise $\\lambda$ to power $r$, divide by $r! = ${rFact}$.`,
        },
        {
          latex: `P(X = ${r}) = ${val}`,
          explanation: `There is a $${roundTo(val * 100, 2)}\\%$ probability of observing exactly $${r}$ events.`,
        }
      ),
    };
  }

  if (k.includes('normal') || k.startsWith('t10')) {
    const mean = randInt(rand, 40, 70);
    const sd = randInt(rand, 4, 10);
    const x = mean + randInt(rand, -1, 2) * sd + randInt(rand, 1, 3);
    if (k.includes('prob') || k.includes('interval') || k.includes('cdf') || k.includes('tail')) {
      const a = mean - sd;
      const b = mean + sd;
      const res = normalIntervalProb(a, b, mean, sd);
      const z1 = roundTo((a - mean) / sd, 3);
      const z2 = roundTo((b - mean) / sd, 3);
      const val = roundTo(res.value, 4);

      return {
        ...base,
        question: `If $X \\sim N(${mean}, ${sd}^2)$, find $P(${a} \\le X \\le ${b})$.`,
        data: { mean, sd, a, b },
        answer: { value: val, tolerance: 0.01 },
        hints: ['Convert endpoints to $z$-scores using $z = (x - \\mu)/\\sigma$.', 'Use standard normal CDF $\\Phi(z_2) - \\Phi(z_1)$.', 'Between $-1$ and $+1$ SD is $\\approx 0.6827$.'],
        fullSolutionSteps: makeFiveSteps(
          {
            latex: `\\mu = ${mean}, \\quad \\sigma = ${sd}, \\quad a = ${a}, \\quad b = ${b}`,
            explanation: '$X$ is normally distributed with mean $\\mu$ and standard deviation $\\sigma$; $[a, b]$ is the target interval.',
          },
          {
            latex: `P(a \\le X \\le b) = \\Phi(z_2) - \\Phi(z_1), \\quad z = \\frac{x - \\mu}{\\sigma}`,
            explanation: 'Standardising transforms $N(\\mu, \\sigma^2)$ to $N(0, 1)$ so we can use the standard normal CDF $\\Phi(z)$.',
          },
          {
            latex: `z_1 = \\frac{${a} - ${mean}}{${sd}}, \\quad z_2 = \\frac{${b} - ${mean}}{${sd}}`,
            explanation: 'Substitute the lower bound $a$, upper bound $b$, $\\mu$, and $\\sigma$ into the $z$-score formula.',
          },
          {
            latex: `z_1 = ${z1}, \\; z_2 = ${z2}, \\quad \\Phi(${z2}) - \\Phi(${z1}) \\approx 0.8413 - 0.1587`,
            explanation: `Both endpoints are $1$ standard deviation from the mean, giving $z_1 = ${z1}$ and $z_2 = ${z2}$.`,
          },
          {
            latex: `P(${a} \\le X \\le ${b}) = ${val}`,
            explanation: `About $${roundTo(val * 100, 2)}\\%$ of observations fall within $[${a}, ${b}]$ (consistent with the 68-95-99.7 rule).`,
          }
        ),
      };
    }

    const res = standardiseZ(x, mean, sd);
    const diff = x - mean;
    const zVal = roundTo(res.value, 3);
    return {
      ...base,
      question: `For $X \\sim N(${mean}, ${sd}^2)$, find the **standard normal variate** $z$ when $x = ${x}$.`,
      data: { x, mean, sd },
      answer: { value: zVal, tolerance: 0.02 },
      hints: ['Use $z = (x - \\mu) / \\sigma$.', `Subtract ${mean} from ${x}.`, `Divide by ${sd}.`],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `x = ${x}, \\quad \\mu = ${mean}, \\quad \\sigma = ${sd}`,
          explanation: '$x$ is the raw score, $\\mu$ is the population mean, and $\\sigma$ is the population standard deviation.',
        },
        {
          latex: `z = \\frac{x - \\mu}{\\sigma}`,
          explanation: 'Standardising converts $x$ into the number of standard deviations it lies above or below the mean $\\mu$.',
        },
        {
          latex: `z = \\frac{${x} - ${mean}}{${sd}}`,
          explanation: 'Substitute $x, \\mu,$ and $\\sigma$ into the $z$-score formula.',
        },
        {
          latex: `x - \\mu = ${diff}, \\quad z = \\frac{${diff}}{${sd}}`,
          explanation: `Subtract the mean ($${x} - ${mean} = ${diff}$) and divide by $\\sigma = ${sd}$.`,
        },
        {
          latex: `z = ${zVal}`,
          explanation: `The value $x = ${x}$ lies $${Math.abs(zVal)}$ standard deviations ${zVal >= 0 ? 'above' : 'below'} the mean.`,
        }
      ),
    };
  }

  const n = randInt(rand, 4, 7);
  const p = roundTo(randInt(rand, 2, 6) / 10, 1);
  const q = roundTo(1 - p, 1);
  const r = randInt(rand, 1, Math.min(3, n));
  const res = binomialPMF(n, p, r);
  const nCr = comb(n, r);
  const pPow = roundTo(Math.pow(p, r), 5);
  const qPow = roundTo(Math.pow(q, n - r), 5);
  const val = roundTo(res.value, 4);

  return {
    ...base,
    question: `If $X \\sim B(n=${n}, p=${p})$, find $P(X = ${r})$.`,
    data: { n, p, r },
    answer: { value: val, tolerance: 0.005 },
    hints: ['Use $P(X=r) = \\binom{n}{r} p^r (1-p)^{n-r}$.', `Compute $\\binom{${n}}{${r}}$ first.`, 'Multiply by $p^r q^{n-r}$.'],
    fullSolutionSteps: makeFiveSteps(
      {
        latex: `n = ${n}, \\quad p = ${p}, \\quad q = 1 - p = ${q}, \\quad r = ${r}`,
        explanation: '$n$ is the number of independent trials, $p$ is success probability, $q = 1-p$ is failure probability, and $r$ is target successes.',
      },
      {
        latex: `P(X = r) = \\binom{n}{r} p^r (1 - p)^{n - r}`,
        explanation: 'The Binomial PMF counts $\\binom{n}{r}$ ways to choose $r$ successes, each occurring with probability $p^r q^{n-r}$.',
      },
      {
        latex: `P(X = ${r}) = \\binom{${n}}{${r}} (${p})^{${r}} (${q})^{${n - r}}`,
        explanation: `Substitute $n = ${n}, p = ${p}, q = ${q},$ and $r = ${r}$.`,
      },
      {
        latex: `\\binom{${n}}{${r}} = ${nCr}, \\; (${p})^{${r}} = ${pPow}, \\; (${q})^{${n - r}} = ${qPow} \\implies ${nCr} \\times ${pPow} \\times ${qPow}`,
        explanation: `Evaluate the binomial coefficient and powers, then multiply all three factors.`,
      },
      {
        latex: `P(X = ${r}) = ${val}`,
        explanation: `The probability of getting exactly $${r}$ successes in $${n}$ trials is $${val}$ ($${roundTo(val * 100, 2)}\\%$).`,
      }
    ),
  };
}

function genHypothesis(
  base: PracticeQuestionData,
  rand: () => number,
  key: string
): PracticeQuestionData {
  const k = key.toLowerCase();
  if (k.includes('chi') || k.startsWith('t12') || k.includes('gof') || k.includes('indep')) {
    const obs = [randInt(rand, 15, 28), randInt(rand, 15, 28), randInt(rand, 15, 28)];
    const total = obs.reduce((a, b) => a + b, 0);
    const expVal = roundTo(total / 3, 2);
    const exp = [expVal, expVal, roundTo(total - 2 * expVal, 2)];
    const res = chiSquareGoodnessOfFit({ observed: obs, expected: exp, alpha: 0.05 });
    const terms = obs.map((o, i) => roundTo((o - exp[i]) ** 2 / exp[i], 4));
    const stat = roundTo(res.value.statistic, 3);
    const df = obs.length - 1;

    return {
      ...base,
      question: `Compute the **Chi-Square statistic** ($\\chi^2$) for observed frequencies $[${obs.join(', ')}]$ against expected $[${exp.join(', ')}]$.`,
      data: { observed: obs, expected: exp },
      answer: { value: stat, tolerance: 0.05 },
      hints: ['Use $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$.', 'Square each $(O_i - E_i)$ before dividing by $E_i$.', 'Sum all three terms.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `O = [${obs.join(', ')}], \\quad E = [${exp.join(', ')}], \\quad k = ${obs.length}, \\quad \\alpha = 0.05`,
          explanation: '$O_i$ are observed counts, $E_i$ are expected counts across $k = 3$ categories, and $N = ' + total + '$.',
        },
        {
          latex: `\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}, \\quad df = k - 1`,
          explanation: 'Pearson’s $\\chi^2$ goodness-of-fit statistic sums standardized squared deviations across all categories with $df = k - 1$.',
        },
        {
          latex: `\\chi^2 = ${obs.map((o, i) => `\\frac{(${o} - ${exp[i]})^2}{${exp[i]}}`).join(' + ')}`,
          explanation: 'Substitute each observed and expected frequency pair into the $\\chi^2$ sum.',
        },
        {
          latex: `\\chi^2 = ${terms.join(' + ')} = ${stat}, \\quad df = ${obs.length} - 1 = ${df}`,
          explanation: `Evaluate each squared-deviation term and sum them; degrees of freedom $df = ${df}$ ($\\chi^2_{\\text{crit},0.05} = ${roundTo(res.value.criticalValue, 3)}$).`,
        },
        {
          latex: `\\chi^2 = ${stat} \\; (${res.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to reject } H_0'})`,
          explanation: res.value.decisionText,
        }
      ),
    };
  }

  if (k.startsWith('t11') || k.includes('ttest') || k.includes('t-test') || k.includes('paired') || k.includes('two-sample')) {
    const n = randInt(rand, 10, 18);
    const mu0 = randInt(rand, 45, 55);
    const xBar = mu0 + randInt(rand, 2, 6);
    const s = randInt(rand, 4, 8);
    const res = tTestOneSample({ sampleMean: xBar, popMean: mu0, sampleSd: s, n, alpha: 0.05, tail: 'two' });
    const diff = xBar - mu0;
    const sqrtN = roundTo(Math.sqrt(n), 4);
    const se = roundTo(s / Math.sqrt(n), 4);
    const stat = roundTo(res.value.statistic, 3);
    const df = n - 1;

    return {
      ...base,
      question: `A sample of $n = ${n}$ has $\\bar{x} = ${xBar}$ and $s = ${s}$. Compute the **one-sample $t$-statistic** to test $H_0: \\mu = ${mu0}$.`,
      data: { n, xBar, mu0, s },
      answer: { value: stat, tolerance: 0.05 },
      hints: ['Use $t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$.', `Compute $SE = ${s}/\\sqrt{${n}}$.`, 'Divide $\\bar{x} - \\mu_0$ by $SE$.'],
      fullSolutionSteps: makeFiveSteps(
        {
          latex: `n = ${n}, \\; \\bar{x} = ${xBar}, \\; \\mu_0 = ${mu0}, \\; s = ${s}, \\; \\alpha = 0.05`,
          explanation: '$n$ is sample size, $\\bar{x}$ is sample mean, $\\mu_0$ is hypothesized mean, and $s$ is sample standard deviation.',
        },
        {
          latex: `t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}, \\quad df = n - 1`,
          explanation: 'The one-sample $t$-test applies because the population standard deviation $\\sigma$ is unknown and estimated by $s$.',
        },
        {
          latex: `t = \\frac{${xBar} - ${mu0}}{${s} / \\sqrt{${n}}}`,
          explanation: 'Substitute $\\bar{x}, \\mu_0, s,$ and $n$ into the $t$-statistic formula.',
        },
        {
          latex: `\\bar{x} - \\mu_0 = ${diff}, \\; \\sqrt{${n}} \\approx ${sqrtN}, \\; SE = \\frac{${s}}{${sqrtN}} = ${se}, \\; df = ${df}`,
          explanation: `Compute the numerator $${diff}$ and standard error $SE = ${se}$ with $df = ${df}$ ($t_{\\text{crit}} = \\pm ${roundTo(res.value.criticalValue, 3)}$).`,
        },
        {
          latex: `t = \\frac{${diff}}{${se}} = ${stat} \\; (${res.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to reject } H_0'})`,
          explanation: res.value.decisionText,
        }
      ),
    };
  }

  const n = randInt(rand, 36, 64);
  const mu0 = randInt(rand, 95, 105);
  const xBar = mu0 + randInt(rand, 2, 6);
  const sigma = randInt(rand, 8, 14);
  const res = zTestMean({ sampleMean: xBar, popMean: mu0, popSd: sigma, n, alpha: 0.05, tail: 'two' });
  const diff = xBar - mu0;
  const sqrtN = roundTo(Math.sqrt(n), 4);
  const se = roundTo(sigma / Math.sqrt(n), 4);
  const stat = roundTo(res.value.statistic, 3);

  return {
    ...base,
    question: `A sample of $n = ${n}$ has $\\bar{x} = ${xBar}$ with known $\\sigma = ${sigma}$. Find the **$z$-test statistic** for $H_0: \\mu = ${mu0}$.`,
    data: { n, xBar, mu0, sigma },
    answer: { value: stat, tolerance: 0.05 },
    hints: ['Use $z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$.', `Standard error is $${sigma}/\\sqrt{${n}}$.`, 'Divide difference of means by SE.'],
    fullSolutionSteps: makeFiveSteps(
      {
        latex: `n = ${n}, \\; \\bar{x} = ${xBar}, \\; \\mu_0 = ${mu0}, \\; \\sigma = ${sigma}, \\; \\alpha = 0.05`,
        explanation: '$n$ is sample size, $\\bar{x}$ is sample mean, $\\mu_0$ is null mean, and $\\sigma$ is the known population SD.',
      },
      {
        latex: `z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}`,
        explanation: 'The one-sample $z$-test applies because $\\sigma$ is known and $n \\ge 30$ (by the Central Limit Theorem).',
      },
      {
        latex: `z = \\frac{${xBar} - ${mu0}}{${sigma} / \\sqrt{${n}}}`,
        explanation: 'Substitute $\\bar{x}, \\mu_0, \\sigma,$ and $n$ into the $z$-statistic formula.',
      },
      {
        latex: `\\bar{x} - \\mu_0 = ${diff}, \\; \\sqrt{${n}} \\approx ${sqrtN}, \\; SE = \\frac{${sigma}}{${sqrtN}} = ${se}`,
        explanation: `Compute the numerator $${diff}$ and standard error $SE = ${se}$ ($z_{\\text{crit}} = \\pm ${roundTo(res.value.criticalValue, 3)}$).`,
      },
      {
        latex: `z = \\frac{${diff}}{${se}} = ${stat} \\; (${res.value.rejectH0 ? '\\text{Reject } H_0' : '\\text{Fail to reject } H_0'})`,
        explanation: res.value.decisionText,
      }
    ),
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

  // Prefix routing for m1..m6 and t01..t12 ensures tutorial IDs never misroute on shared keywords
  if (key.startsWith('m1') || key.startsWith('t01') || key.startsWith('t02')) {
    return genDescriptive(base, rand, key);
  }
  if (key.startsWith('m2') || key.startsWith('t03') || key.startsWith('t04')) {
    return genCorrelation(base, rand, key);
  }
  if (key.startsWith('m3') || key.startsWith('t05') || key.startsWith('t06')) {
    return genProbability(base, rand, key);
  }
  if (key.startsWith('m4') || key.startsWith('t07') || key.startsWith('t08')) {
    return genRandomVariable(base, rand);
  }
  if (key.startsWith('m5') || key.startsWith('t09') || key.startsWith('t10')) {
    return genDistributions(base, rand, key);
  }
  if (key.startsWith('m6') || key.startsWith('t11') || key.startsWith('t12')) {
    return genHypothesis(base, rand, key);
  }

  // Keyword fallback for custom generatorKey values
  if (key.includes('ztest') || key.includes('ttest') || key.includes('chi') || key.includes('hyp')) {
    return genHypothesis(base, rand, key);
  }
  if (key.includes('binom') || key.includes('poisson') || key.includes('normal')) {
    return genDistributions(base, rand, key);
  }
  if (key.includes('rv') || key.includes('expect')) {
    return genRandomVariable(base, rand);
  }
  if (key.includes('prob') || key.includes('bayes') || key.includes('cond') || key.includes('addition') || key.includes('multiplication') || key.includes('indep')) {
    return genProbability(base, rand, key);
  }
  if (key.includes('corr') || key.includes('spearman') || key.includes('rank') || key.includes('reg') || (key.includes('pearson') && !key.includes('karl-pearson'))) {
    return genCorrelation(base, rand, key);
  }
  if (key.includes('mean') || key.includes('median') || key.includes('sd') || key.includes('var') || key.includes('cv') || key.includes('skew') || key.includes('bowley') || key.includes('karl-pearson')) {
    return genDescriptive(base, rand, key);
  }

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
      fullSolutionSteps: buildMeanSteps(perturbed, res.value),
    };
  }

  return genDescriptive(base, rand, 'mean');
}
