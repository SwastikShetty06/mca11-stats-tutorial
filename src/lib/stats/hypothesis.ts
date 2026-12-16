import jStat from 'jstat';

export interface StatStep {
  label: string;
  latex: string;
  note: string;
}

export interface StatResult<T> {
  value: T;
  steps: StatStep[];
}

export type TailType = 'two' | 'left' | 'right';

export interface HypothesisTestValue {
  statistic: number;
  criticalValue: number;
  pValue: number;
  rejectH0: boolean;
  df?: number;
  decisionText: string;
  expectedTable?: number[][];
}

const fmt = (n: number, digits = 4): string => Number(n.toFixed(digits)).toString();

function evaluateNormalTail(
  z: number,
  alpha: number,
  tail: TailType
): { criticalValue: number; pValue: number; rejectH0: boolean } {
  if (tail === 'two') {
    const criticalValue = jStat.normal.inv(1 - alpha / 2, 0, 1) as number;
    const pValue = 2 * (1 - (jStat.normal.cdf(Math.abs(z), 0, 1) as number));
    return { criticalValue, pValue, rejectH0: Math.abs(z) > criticalValue };
  }
  if (tail === 'right') {
    const criticalValue = jStat.normal.inv(1 - alpha, 0, 1) as number;
    const pValue = 1 - (jStat.normal.cdf(z, 0, 1) as number);
    return { criticalValue, pValue, rejectH0: z > criticalValue };
  }
  const criticalValue = jStat.normal.inv(alpha, 0, 1) as number;
  const pValue = jStat.normal.cdf(z, 0, 1) as number;
  return { criticalValue, pValue, rejectH0: z < criticalValue };
}

function evaluateTTail(
  t: number,
  df: number,
  alpha: number,
  tail: TailType
): { criticalValue: number; pValue: number; rejectH0: boolean } {
  if (tail === 'two') {
    const criticalValue = jStat.studentt.inv(1 - alpha / 2, df) as number;
    const pValue = 2 * (1 - (jStat.studentt.cdf(Math.abs(t), df) as number));
    return { criticalValue, pValue, rejectH0: Math.abs(t) > criticalValue };
  }
  if (tail === 'right') {
    const criticalValue = jStat.studentt.inv(1 - alpha, df) as number;
    const pValue = 1 - (jStat.studentt.cdf(t, df) as number);
    return { criticalValue, pValue, rejectH0: t > criticalValue };
  }
  const criticalValue = jStat.studentt.inv(alpha, df) as number;
  const pValue = jStat.studentt.cdf(t, df) as number;
  return { criticalValue, pValue, rejectH0: t < criticalValue };
}

function makeDecisionText(
  statName: string,
  stat: number,
  crit: number,
  rejectH0: boolean,
  tail: TailType,
  alpha: number
): string {
  const verdict = rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀';
  if (tail === 'two') {
    return `${verdict} at α = ${alpha} (|${statName}| = ${fmt(Math.abs(stat))} ${rejectH0 ? '>' : '≤'} ${fmt(crit)}).`;
  }
  if (tail === 'right') {
    return `${verdict} at α = ${alpha} (${statName} = ${fmt(stat)} ${rejectH0 ? '>' : '≤'} ${fmt(crit)}).`;
  }
  return `${verdict} at α = ${alpha} (${statName} = ${fmt(stat)} ${rejectH0 ? '<' : '≥'} ${fmt(crit)}).`;
}

export function zTestMean(params: {
  sampleMean: number;
  popMean: number;
  popSd: number;
  n: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { sampleMean, popMean, popSd, n, alpha = 0.05, tail = 'two' } = params;
  if (n <= 0 || popSd <= 0) {
    throw new Error('Sample size n and standard deviation must be positive.');
  }

  const se = popSd / Math.sqrt(n);
  const statistic = (sampleMean - popMean) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateNormalTail(statistic, alpha, tail);
  const decisionText = makeDecisionText('z', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Hypotheses & Significance Level',
      latex: `H_0: \\mu = ${fmt(popMean)}, \\quad H_1: \\mu ${tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<'} ${fmt(popMean)} \\quad (\\alpha = ${alpha})`,
      note: `${tail === 'two' ? 'Two-tailed' : `${tail}-tailed`} z-test for a single mean.`,
    },
    {
      label: 'Compute z-Statistic',
      latex: `z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} = \\frac{${fmt(sampleMean)} - ${fmt(popMean)}}{${fmt(popSd)} / \\sqrt{${n}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `z_{\\text{crit}} = ${fmt(criticalValue)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, decisionText },
    steps,
  };
}

export function zTestTwoMeans(params: {
  mean1: number;
  mean2: number;
  sd1: number;
  sd2: number;
  n1: number;
  n2: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { mean1, mean2, sd1, sd2, n1, n2, alpha = 0.05, tail = 'two' } = params;
  if (n1 <= 0 || n2 <= 0 || sd1 < 0 || sd2 < 0) {
    throw new Error('Sample sizes must be positive and standard deviations non-negative.');
  }

  const se = Math.sqrt((sd1 * sd1) / n1 + (sd2 * sd2) / n2);
  if (se === 0) throw new Error('Standard error cannot be zero.');
  const statistic = (mean1 - mean2) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateNormalTail(statistic, alpha, tail);
  const decisionText = makeDecisionText('z', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Hypotheses',
      latex: `H_0: \\mu_1 = \\mu_2, \\quad H_1: \\mu_1 ${tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<'} \\mu_2 \\quad (\\alpha = ${alpha})`,
      note: 'Two-sample z-test for difference of means.',
    },
    {
      label: 'Compute z-Statistic',
      latex: `z = \\frac{${fmt(mean1)} - ${fmt(mean2)}}{\\sqrt{\\frac{${fmt(sd1)}^2}{${n1}} + \\frac{${fmt(sd2)}^2}{${n2}}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `z_{\\text{crit}} = ${fmt(criticalValue)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, decisionText },
    steps,
  };
}

export function zTestProportion(params: {
  pHat: number;
  p0: number;
  n: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { pHat, p0, n, alpha = 0.05, tail = 'two' } = params;
  if (n <= 0 || p0 <= 0 || p0 >= 1 || pHat < 0 || pHat > 1) {
    throw new Error('Require n > 0, 0 < p0 < 1, and 0 <= pHat <= 1.');
  }

  const q0 = 1 - p0;
  const se = Math.sqrt((p0 * q0) / n);
  const statistic = (pHat - p0) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateNormalTail(statistic, alpha, tail);
  const decisionText = makeDecisionText('z', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Hypotheses',
      latex: `H_0: P = ${fmt(p0)}, \\quad H_1: P ${tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<'} ${fmt(p0)} \\quad (\\alpha = ${alpha})`,
      note: 'Single-proportion z-test.',
    },
    {
      label: 'Compute z-Statistic',
      latex: `z = \\frac{\\hat{p} - P_0}{\\sqrt{\\frac{P_0 Q_0}{n}}} = \\frac{${fmt(pHat)} - ${fmt(p0)}}{\\sqrt{\\frac{${fmt(p0)}(${fmt(q0)})}{${n}}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `z_{\\text{crit}} = ${fmt(criticalValue)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, decisionText },
    steps,
  };
}

export function zTestTwoProportions(params: {
  p1: number;
  p2: number;
  n1: number;
  n2: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { p1, p2, n1, n2, alpha = 0.05, tail = 'two' } = params;
  if (n1 <= 0 || n2 <= 0 || p1 < 0 || p1 > 1 || p2 < 0 || p2 > 1) {
    throw new Error('Require n1, n2 > 0 and proportions in [0, 1].');
  }

  const pPooled = (n1 * p1 + n2 * p2) / (n1 + n2);
  const qPooled = 1 - pPooled;
  const se = Math.sqrt(pPooled * qPooled * (1 / n1 + 1 / n2));
  if (se === 0) throw new Error('Pooled standard error cannot be zero.');

  const statistic = (p1 - p2) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateNormalTail(statistic, alpha, tail);
  const decisionText = makeDecisionText('z', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Pooled Proportion',
      latex: `\\hat{P} = \\frac{n_1\\hat{p}_1 + n_2\\hat{p}_2}{n_1 + n_2} = ${fmt(pPooled)}, \\quad \\hat{Q} = ${fmt(qPooled)}`,
      note: 'Combine both samples under H₀: P₁ = P₂.',
    },
    {
      label: 'Compute z-Statistic',
      latex: `z = \\frac{${fmt(p1)} - ${fmt(p2)}}{\\sqrt{${fmt(pPooled)}(${fmt(qPooled)})\\left(\\frac{1}{${n1}} + \\frac{1}{${n2}}\\right)}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `z_{\\text{crit}} = ${fmt(criticalValue)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, decisionText },
    steps,
  };
}

export function tTestOneSample(params: {
  sampleMean: number;
  popMean: number;
  sampleSd: number;
  n: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { sampleMean, popMean, sampleSd, n, alpha = 0.05, tail = 'two' } = params;
  if (n < 2 || sampleSd <= 0) {
    throw new Error('Require n >= 2 and sampleSd > 0.');
  }

  const df = n - 1;
  const se = sampleSd / Math.sqrt(n);
  const statistic = (sampleMean - popMean) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateTTail(statistic, df, alpha, tail);
  const decisionText = makeDecisionText('t', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Hypotheses & Degrees of Freedom',
      latex: `H_0: \\mu = ${fmt(popMean)}, \\quad H_1: \\mu ${tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<'} ${fmt(popMean)}, \\quad df = ${n} - 1 = ${df}`,
      note: `Student's t-test at α = ${alpha}.`,
    },
    {
      label: 'Compute t-Statistic',
      latex: `t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{${fmt(sampleMean)} - ${fmt(popMean)}}{${fmt(sampleSd)} / \\sqrt{${n}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `t_{\\text{crit}} = ${fmt(criticalValue, 3)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, df, decisionText },
    steps,
  };
}

export function tTestTwoSample(params: {
  mean1: number;
  mean2: number;
  sd1: number;
  sd2: number;
  n1: number;
  n2: number;
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { mean1, mean2, sd1, sd2, n1, n2, alpha = 0.05, tail = 'two' } = params;
  if (n1 < 2 || n2 < 2 || sd1 < 0 || sd2 < 0) {
    throw new Error('Require n1, n2 >= 2 and non-negative sample SDs.');
  }

  const df = n1 + n2 - 2;
  const sp2 = ((n1 - 1) * sd1 * sd1 + (n2 - 1) * sd2 * sd2) / df;
  const sp = Math.sqrt(sp2);
  const se = sp * Math.sqrt(1 / n1 + 1 / n2);
  if (se === 0) throw new Error('Pooled standard error cannot be zero.');

  const statistic = (mean1 - mean2) / se;
  const { criticalValue, pValue, rejectH0 } = evaluateTTail(statistic, df, alpha, tail);
  const decisionText = makeDecisionText('t', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Pooled Variance',
      latex: `s_p^2 = \\frac{(${n1}-1)${fmt(sd1)}^2 + (${n2}-1)${fmt(sd2)}^2}{${df}} = ${fmt(sp2)}, \\quad s_p = ${fmt(sp)}`,
      note: `Degrees of freedom df = n₁ + n₂ - 2 = ${df}.`,
    },
    {
      label: 'Compute t-Statistic',
      latex: `t = \\frac{${fmt(mean1)} - ${fmt(mean2)}}{${fmt(sp)}\\sqrt{\\frac{1}{${n1}} + \\frac{1}{${n2}}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `t_{\\text{crit}} = ${fmt(criticalValue, 3)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, df, decisionText },
    steps,
  };
}

export function tTestPaired(params: {
  before: number[];
  after: number[];
  alpha?: number;
  tail?: TailType;
}): StatResult<HypothesisTestValue> {
  const { before, after, alpha = 0.05, tail = 'two' } = params;
  if (before.length < 2 || before.length !== after.length) {
    throw new Error('Paired arrays must have equal length >= 2.');
  }

  const n = before.length;
  const diffs = before.map((x, i) => x - after[i]);
  const dBar = diffs.reduce((acc, d) => acc + d, 0) / n;
  const s2 = diffs.reduce((acc, d) => acc + (d - dBar) * (d - dBar), 0) / (n - 1);
  const sd = Math.sqrt(s2);
  if (sd === 0) throw new Error('Standard deviation of differences cannot be zero.');

  const df = n - 1;
  const se = sd / Math.sqrt(n);
  const statistic = dBar / se;
  const { criticalValue, pValue, rejectH0 } = evaluateTTail(statistic, df, alpha, tail);
  const decisionText = makeDecisionText('t', statistic, criticalValue, rejectH0, tail, alpha);

  const steps: StatStep[] = [
    {
      label: 'Compute Differences dᵢ = xᵢ - yᵢ',
      latex: `\\bar{d} = ${fmt(dBar)}, \\quad s_d = ${fmt(sd)}, \\quad df = ${n} - 1 = ${df}`,
      note: `Differences: (${diffs.map((d) => fmt(d)).join(', ')}).`,
    },
    {
      label: 'Compute Paired t-Statistic',
      latex: `t = \\frac{\\bar{d}}{s_d / \\sqrt{n}} = \\frac{${fmt(dBar)}}{${fmt(sd)} / \\sqrt{${n}}} = ${fmt(statistic)}`,
      note: `Standard error SE = ${fmt(se)}.`,
    },
    {
      label: 'Critical Value & Decision',
      latex: `t_{\\text{crit}} = ${fmt(criticalValue, 3)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, df, decisionText },
    steps,
  };
}

export function chiSquareGoodnessOfFit(params: {
  observed: number[];
  expected: number[];
  m?: number;
  alpha?: number;
}): StatResult<HypothesisTestValue> {
  const { observed, expected, m = 0, alpha = 0.05 } = params;
  if (observed.length < 2 || observed.length !== expected.length) {
    throw new Error('Observed and expected arrays must have equal length >= 2.');
  }
  if (expected.some((e) => e <= 0)) {
    throw new Error('All expected frequencies must be strictly positive.');
  }

  const k = observed.length;
  const df = k - 1 - m;
  if (df < 1) {
    throw new Error('Degrees of freedom df = k - 1 - m must be at least 1.');
  }

  const terms = observed.map((o, i) => ((o - expected[i]) * (o - expected[i])) / expected[i]);
  const statistic = terms.reduce((acc, v) => acc + v, 0);
  const criticalValue = jStat.chisquare.inv(1 - alpha, df) as number;
  const pValue = 1 - (jStat.chisquare.cdf(statistic, df) as number);
  const rejectH0 = statistic > criticalValue;
  const decisionText = `${rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀'} at α = ${alpha} (χ² = ${fmt(statistic)} ${rejectH0 ? '>' : '≤'} ${fmt(criticalValue, 3)}).`;

  const steps: StatStep[] = [
    {
      label: 'Degrees of Freedom',
      latex: `df = k - 1 - m = ${k} - 1 - ${m} = ${df}`,
      note: 'Chi-square goodness-of-fit test.',
    },
    {
      label: 'Compute χ² Statistic',
      latex: `\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i} = ${terms.map((t) => fmt(t)).join(' + ')} = ${fmt(statistic)}`,
      note: 'Sum squared normalized deviations across categories.',
    },
    {
      label: 'Critical Value & Decision',
      latex: `\\chi^2_{${alpha}, ${df}} = ${fmt(criticalValue, 3)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: { statistic, criticalValue, pValue, rejectH0, df, decisionText },
    steps,
  };
}

export function chiSquareIndependence(params: {
  observedTable: number[][];
  alpha?: number;
}): StatResult<HypothesisTestValue> {
  const { observedTable, alpha = 0.05 } = params;
  const r = observedTable.length;
  const c = r > 0 ? observedTable[0].length : 0;
  if (r < 2 || c < 2 || observedTable.some((row) => row.length !== c)) {
    throw new Error('Contingency table must be at least 2×2 with uniform row lengths.');
  }

  const rowTotals = observedTable.map((row) => row.reduce((acc, v) => acc + v, 0));
  const colTotals = Array.from({ length: c }, (_, j) =>
    observedTable.reduce((acc, row) => acc + row[j], 0)
  );
  const grandTotal = rowTotals.reduce((acc, v) => acc + v, 0);
  if (grandTotal <= 0) {
    throw new Error('Grand total N must be positive.');
  }

  const expectedTable: number[][] = [];
  const terms: number[] = [];

  for (let i = 0; i < r; i++) {
    const expRow: number[] = [];
    for (let j = 0; j < c; j++) {
      const e = (rowTotals[i] * colTotals[j]) / grandTotal;
      if (e <= 0) {
        throw new Error('Expected cell frequency cannot be zero.');
      }
      expRow.push(e);
      const diff = observedTable[i][j] - e;
      terms.push((diff * diff) / e);
    }
    expectedTable.push(expRow);
  }

  const df = (r - 1) * (c - 1);
  const statistic = terms.reduce((acc, v) => acc + v, 0);
  const criticalValue = jStat.chisquare.inv(1 - alpha, df) as number;
  const pValue = 1 - (jStat.chisquare.cdf(statistic, df) as number);
  const rejectH0 = statistic > criticalValue;
  const decisionText = `${rejectH0 ? 'Reject H₀' : 'Fail to Reject H₀'} at α = ${alpha} (χ² = ${fmt(statistic)} ${rejectH0 ? '>' : '≤'} ${fmt(criticalValue, 3)}).`;

  const steps: StatStep[] = [
    {
      label: 'Expected Frequencies Eᵢⱼ = (Rᵢ × Cⱼ) / N',
      latex: `N = ${grandTotal}, \\quad df = (${r}-1)(${c}-1) = ${df}`,
      note: `Row totals: [${rowTotals.join(', ')}]; Col totals: [${colTotals.join(', ')}].`,
    },
    {
      label: 'Compute χ² Statistic',
      latex: `\\chi^2 = \\sum \\frac{(O_{ij} - E_{ij})^2}{E_{ij}} = ${terms.map((t) => fmt(t)).join(' + ')} = ${fmt(statistic)}`,
      note: 'Sum over all r×c cells.',
    },
    {
      label: 'Critical Value & Decision',
      latex: `\\chi^2_{${alpha}, ${df}} = ${fmt(criticalValue, 3)}, \\quad p = ${fmt(pValue, 6)}`,
      note: decisionText,
    },
  ];

  return {
    value: {
      statistic,
      criticalValue,
      pValue,
      rejectH0,
      df,
      decisionText,
      expectedTable,
    },
    steps,
  };
}
