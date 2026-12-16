import { GroupedClass, StatResult, StatStep } from './types';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

function assertNonEmpty(arr: number[], name = 'data'): void {
  if (arr.length === 0) {
    throw new Error(`${name} must contain at least one value`);
  }
}

function assertDiscreteInputs(x: number[], f: number[]): number {
  assertNonEmpty(x, 'x');
  if (x.length !== f.length) {
    throw new Error('x and f must have the same length');
  }
  let total = 0;
  for (let i = 0; i < f.length; i++) {
    if (f[i] < 0) {
      throw new Error('Frequencies must be non-negative');
    }
    total += f[i];
  }
  if (total <= 0) {
    throw new Error('Total frequency N must be greater than 0');
  }
  return total;
}

interface NormalizedClass {
  lower: number;
  upper: number;
  midpoint: number;
  width: number;
  frequency: number;
  cf: number;
}

function normalizeGroupedClasses(classes: GroupedClass[]): {
  normalized: NormalizedClass[];
  totalFrequency: number;
  wasInclusive: boolean;
  adjustment: number;
  isUniformWidth: boolean;
  commonWidth: number;
} {
  if (classes.length === 0) {
    throw new Error('classes must contain at least one class interval');
  }

  const sorted = [...classes].sort((a, b) => a.lower - b.lower);
  for (const c of sorted) {
    if (c.upper < c.lower) {
      throw new Error(`Invalid class interval [${c.lower}, ${c.upper}]`);
    }
    if (c.frequency < 0) {
      throw new Error('Class frequencies must be non-negative');
    }
  }

  let wasInclusive = false;
  let adjustment = 0;
  if (sorted.length > 1) {
    const gap = sorted[1].lower - sorted[0].upper;
    if (gap > 0) {
      wasInclusive = true;
      adjustment = gap / 2;
    }
  }

  let cf = 0;
  const normalized: NormalizedClass[] = sorted.map((c) => {
    const lower = wasInclusive ? c.lower - adjustment : c.lower;
    const upper = wasInclusive ? c.upper + adjustment : c.upper;
    cf += c.frequency;
    return {
      lower,
      upper,
      midpoint: (lower + upper) / 2,
      width: upper - lower,
      frequency: c.frequency,
      cf,
    };
  });

  if (cf <= 0) {
    throw new Error('Total frequency N must be greater than 0');
  }

  const commonWidth = normalized[0].width;
  const isUniformWidth = normalized.every(
    (c) => Math.abs(c.width - commonWidth) < 1e-9,
  );

  return {
    normalized,
    totalFrequency: cf,
    wasInclusive,
    adjustment,
    isUniformWidth,
    commonWidth,
  };
}

function computeGroupedPartition(
  classes: GroupedClass[],
  targetPosition: number,
  symbol: string,
  fractionLatex: string,
): StatResult<number> {
  const { normalized, totalFrequency, wasInclusive, adjustment } =
    normalizeGroupedClasses(classes);

  const steps: StatStep[] = [];
  if (wasInclusive) {
    steps.push({
      label: 'Convert inclusive to exclusive boundaries',
      latex: `\\text{Adjustment} = \\pm ${fmt(adjustment)}`,
      note: `Inclusive classes converted by subtracting ${fmt(adjustment)} from lower limits and adding ${fmt(adjustment)} to upper limits.`,
    });
  }

  const idx = normalized.findIndex((c) => c.cf >= targetPosition);
  const targetClass = normalized[idx === -1 ? normalized.length - 1 : idx];
  const cfPrev = idx > 0 ? normalized[idx - 1].cf : 0;
  const L = targetClass.lower;
  const f = targetClass.frequency;
  const h = targetClass.width;

  if (f <= 0) {
    throw new Error('Selected partition class has zero frequency');
  }

  const value = L + ((targetPosition - cfPrev) / f) * h;

  steps.push(
    {
      label: `Locate ${symbol} class`,
      latex: `${fractionLatex} = ${fmt(targetPosition)}, \\quad cf \\ge ${fmt(targetPosition)} \\implies [${fmt(L)}, ${fmt(targetClass.upper)})`,
      note: `Smallest cumulative frequency >= ${fmt(targetPosition)} is ${targetClass.cf} (N = ${totalFrequency}).`,
    },
    {
      label: `Substitute into ${symbol} formula`,
      latex: `${symbol} = L + \\left(\\frac{${fractionLatex} - cf_{\\text{prev}}}{f}\\right) \\times h = ${fmt(L)} + \\left(\\frac{${fmt(targetPosition)} - ${fmt(cfPrev)}}{${fmt(f)}}\\right) \\times ${fmt(h)} = ${fmt(value)}`,
      note: `L = ${fmt(L)}, cf_prev = ${fmt(cfPrev)}, f = ${fmt(f)}, h = ${fmt(h)}.`,
    },
  );

  return { value, steps };
}

export function meanRaw(data: number[]): StatResult<number> {
  assertNonEmpty(data);
  const n = data.length;
  const sum = data.reduce((acc, val) => acc + val, 0);
  const value = sum / n;

  return {
    value,
    steps: [
      {
        label: 'Sum all observations',
        latex: `\\sum_{i=1}^{${n}} x_i = ${fmt(sum)}`,
        note: `Summed ${n} observations.`,
      },
      {
        label: 'Divide by n',
        latex: `\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{${fmt(sum)}}{${n}} = ${fmt(value)}`,
        note: 'Arithmetic mean of raw data.',
      },
    ],
  };
}

export function medianRaw(data: number[]): StatResult<number> {
  assertNonEmpty(data);
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  const steps: StatStep[] = [
    {
      label: 'Sort observations in ascending order',
      latex: `x_{\\text{sorted}} = [${sorted.map((v) => fmt(v)).join(', ')}]`,
      note: `Ordered ${n} observations.`,
    },
  ];

  let value: number;
  if (n % 2 === 1) {
    const pos = (n + 1) / 2;
    value = sorted[pos - 1];
    steps.push({
      label: 'Pick middle observation (n is odd)',
      latex: `M_d = \\left(\\frac{${n}+1}{2}\\right)^{\\text{th}} = ${pos}^{\\text{th}}\\text{ obs} = ${fmt(value)}`,
      note: `Since n = ${n} is odd, median is the ${pos}th value.`,
    });
  } else {
    const pos1 = n / 2;
    const pos2 = pos1 + 1;
    const v1 = sorted[pos1 - 1];
    const v2 = sorted[pos2 - 1];
    value = (v1 + v2) / 2;
    steps.push({
      label: 'Average two middle observations (n is even)',
      latex: `M_d = \\frac{x_{(${pos1})} + x_{(${pos2})}}{2} = \\frac{${fmt(v1)} + ${fmt(v2)}}{2} = ${fmt(value)}`,
      note: `Since n = ${n} is even, average the ${pos1}th and ${pos2}th values.`,
    });
  }

  return { value, steps };
}

export interface ModeResult {
  modes: number[];
  maxFrequency: number;
  classification: 'unimodal' | 'bimodal' | 'multimodal' | 'no-mode';
}

export function modeRaw(data: number[]): StatResult<ModeResult> {
  assertNonEmpty(data);
  const freqMap = new Map<number, number>();
  for (const v of data) {
    freqMap.set(v, (freqMap.get(v) ?? 0) + 1);
  }

  let maxFreq = 0;
  for (const count of freqMap.values()) {
    if (count > maxFreq) maxFreq = count;
  }

  if (maxFreq === 1 && freqMap.size > 1) {
    return {
      value: { modes: [], maxFrequency: 1, classification: 'no-mode' },
      steps: [
        {
          label: 'Count frequencies',
          latex: `\\max f_i = 1`,
          note: 'Every observation occurs once; there is no mode.',
        },
      ],
    };
  }

  const modes = [...freqMap.entries()]
    .filter(([, count]) => count === maxFreq)
    .map(([val]) => val)
    .sort((a, b) => a - b);

  const classification: ModeResult['classification'] =
    modes.length === 1
      ? 'unimodal'
      : modes.length === 2
        ? 'bimodal'
        : 'multimodal';

  return {
    value: { modes, maxFrequency: maxFreq, classification },
    steps: [
      {
        label: 'Identify highest frequency value(s)',
        latex: `M_o = ${modes.map((m) => fmt(m)).join(', ')}, \\quad f_{\\max} = ${maxFreq}`,
        note: `Distribution is ${classification} with maximum frequency ${maxFreq}.`,
      },
    ],
  };
}

export function meanDiscrete(x: number[], f: number[]): StatResult<number> {
  const N = assertDiscreteInputs(x, f);
  let sumFx = 0;
  for (let i = 0; i < x.length; i++) {
    sumFx += f[i] * x[i];
  }
  const value = sumFx / N;

  return {
    value,
    steps: [
      {
        label: 'Compute sum of f_i x_i and N',
        latex: `\\sum f_i x_i = ${fmt(sumFx)}, \\quad N = \\sum f_i = ${fmt(N)}`,
        note: 'Multiplied each value by its frequency and summed.',
      },
      {
        label: 'Calculate discrete mean',
        latex: `\\bar{x} = \\frac{\\sum f_i x_i}{N} = \\frac{${fmt(sumFx)}}{${fmt(N)}} = ${fmt(value)}`,
        note: 'Discrete frequency arithmetic mean.',
      },
    ],
  };
}

export function medianDiscrete(x: number[], f: number[]): StatResult<number> {
  const N = assertDiscreteInputs(x, f);
  const pairs = x
    .map((val, idx) => ({ x: val, f: f[idx] }))
    .sort((a, b) => a.x - b.x);

  const target = (N + 1) / 2;
  let cf = 0;
  let medianVal = pairs[0].x;
  let foundCf = 0;

  for (const pair of pairs) {
    cf += pair.f;
    if (cf >= target) {
      medianVal = pair.x;
      foundCf = cf;
      break;
    }
  }

  return {
    value: medianVal,
    steps: [
      {
        label: 'Compute cumulative frequency (cf)',
        latex: `N = ${fmt(N)}, \\quad \\frac{N+1}{2} = ${fmt(target)}`,
        note: 'Ordered x_i ascending and accumulated frequencies.',
      },
      {
        label: 'Find smallest cf >= (N+1)/2',
        latex: `cf = ${fmt(foundCf)} \\ge ${fmt(target)} \\implies M_d = ${fmt(medianVal)}`,
        note: `Corresponding observation is ${fmt(medianVal)}.`,
      },
    ],
  };
}

export function modeDiscrete(
  x: number[],
  f: number[],
): StatResult<{ modes: number[]; maxFrequency: number }> {
  assertDiscreteInputs(x, f);
  const agg = new Map<number, number>();
  for (let i = 0; i < x.length; i++) {
    agg.set(x[i], (agg.get(x[i]) ?? 0) + f[i]);
  }
  let maxFrequency = -Infinity;
  for (const freq of agg.values()) {
    if (freq > maxFrequency) maxFrequency = freq;
  }
  const modes = [...agg.entries()]
    .filter(([, freq]) => freq === maxFrequency)
    .map(([val]) => val)
    .sort((a, b) => a - b);

  return {
    value: { modes, maxFrequency },
    steps: [
      {
        label: 'Find maximum frequency',
        latex: `f_{\\max} = ${fmt(maxFrequency)} \\implies M_o = ${modes.map((m) => fmt(m)).join(', ')}`,
        note: 'Mode is the x_i value(s) with highest frequency.',
      },
    ],
  };
}

export function groupedMeanDirect(classes: GroupedClass[]): StatResult<number> {
  const { normalized, totalFrequency } = normalizeGroupedClasses(classes);
  let sumFx = 0;
  for (const c of normalized) {
    sumFx += c.frequency * c.midpoint;
  }
  const value = sumFx / totalFrequency;

  return {
    value,
    steps: [
      {
        label: 'Compute class midpoints and sum f_i x_i',
        latex: `\\sum f_i x_i = ${fmt(sumFx)}, \\quad N = ${fmt(totalFrequency)}`,
        note: 'Class midpoint x_i = (L_i + U_i) / 2.',
      },
      {
        label: 'Direct grouped mean',
        latex: `\\bar{x} = \\frac{\\sum f_i x_i}{N} = \\frac{${fmt(sumFx)}}{${fmt(totalFrequency)}} = ${fmt(value)}`,
        note: 'Computed using direct method.',
      },
    ],
  };
}

export function groupedMeanAssumed(
  classes: GroupedClass[],
  assumedMean?: number,
): StatResult<number> {
  const { normalized, totalFrequency } = normalizeGroupedClasses(classes);
  const A =
    assumedMean ?? normalized[Math.floor(normalized.length / 2)].midpoint;

  let sumFd = 0;
  for (const c of normalized) {
    const d = c.midpoint - A;
    sumFd += c.frequency * d;
  }
  const value = A + sumFd / totalFrequency;

  return {
    value,
    steps: [
      {
        label: 'Choose assumed mean A and compute d_i = x_i - A',
        latex: `A = ${fmt(A)}, \\quad \\sum f_i d_i = ${fmt(sumFd)}, \\quad N = ${fmt(totalFrequency)}`,
        note: 'Deviations taken from assumed mean A.',
      },
      {
        label: 'Assumed mean formula',
        latex: `\\bar{x} = A + \\frac{\\sum f_i d_i}{N} = ${fmt(A)} + \\frac{${fmt(sumFd)}}{${fmt(totalFrequency)}} = ${fmt(value)}`,
        note: 'Arithmetic mean via assumed mean method.',
      },
    ],
  };
}

export function groupedMeanStepDev(
  classes: GroupedClass[],
  assumedMean?: number,
  stepSize?: number,
): StatResult<number> {
  const { normalized, totalFrequency, commonWidth } =
    normalizeGroupedClasses(classes);
  const A =
    assumedMean ?? normalized[Math.floor(normalized.length / 2)].midpoint;
  const h = stepSize ?? commonWidth;
  if (h <= 0) {
    throw new Error('Step size h must be positive');
  }

  let sumFu = 0;
  for (const c of normalized) {
    const u = (c.midpoint - A) / h;
    sumFu += c.frequency * u;
  }
  const value = A + (sumFu / totalFrequency) * h;

  return {
    value,
    steps: [
      {
        label: 'Compute step-deviations u_i = (x_i - A) / h',
        latex: `A = ${fmt(A)}, \\quad h = ${fmt(h)}, \\quad \\sum f_i u_i = ${fmt(sumFu)}, \\quad N = ${fmt(totalFrequency)}`,
        note: 'Scaled deviations by class width h.',
      },
      {
        label: 'Step-deviation mean formula',
        latex: `\\bar{x} = A + \\left(\\frac{\\sum f_i u_i}{N}\\right) \\times h = ${fmt(A)} + \\left(\\frac{${fmt(sumFu)}}{${fmt(totalFrequency)}}\\right) \\times ${fmt(h)} = ${fmt(value)}`,
        note: 'Arithmetic mean via step-deviation method.',
      },
    ],
  };
}

export function groupedMedian(classes: GroupedClass[]): StatResult<number> {
  const { totalFrequency } = normalizeGroupedClasses(classes);
  return computeGroupedPartition(
    classes,
    totalFrequency / 2,
    'M_d',
    '\\frac{N}{2}',
  );
}

export function groupedQuartile(
  classes: GroupedClass[],
  k: 1 | 2 | 3,
): StatResult<number> {
  const { totalFrequency } = normalizeGroupedClasses(classes);
  return computeGroupedPartition(
    classes,
    (k * totalFrequency) / 4,
    `Q_${k}`,
    k === 1 ? '\\frac{N}{4}' : `\\frac{${k}N}{4}`,
  );
}

export function groupedDecile(
  classes: GroupedClass[],
  k: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9,
): StatResult<number> {
  const { totalFrequency } = normalizeGroupedClasses(classes);
  return computeGroupedPartition(
    classes,
    (k * totalFrequency) / 10,
    `D_${k}`,
    k === 1 ? '\\frac{N}{10}' : `\\frac{${k}N}{10}`,
  );
}

export function groupedMode(classes: GroupedClass[]): StatResult<number> {
  const { normalized, wasInclusive, adjustment } =
    normalizeGroupedClasses(classes);
  const steps: StatStep[] = [];
  if (wasInclusive) {
    steps.push({
      label: 'Convert inclusive to exclusive boundaries',
      latex: `\\text{Adjustment} = \\pm ${fmt(adjustment)}`,
      note: 'Converted inclusive intervals to continuous boundaries.',
    });
  }

  let modalIdx = 0;
  for (let i = 1; i < normalized.length; i++) {
    if (normalized[i].frequency > normalized[modalIdx].frequency) {
      modalIdx = i;
    }
  }

  const modalClass = normalized[modalIdx];
  const f1 = modalClass.frequency;
  const f0 = modalIdx > 0 ? normalized[modalIdx - 1].frequency : 0;
  const f2 =
    modalIdx < normalized.length - 1 ? normalized[modalIdx + 1].frequency : 0;
  const L = modalClass.lower;
  const h = modalClass.width;
  const denom = 2 * f1 - f0 - f2;

  if (denom <= 0) {
    const meanVal = groupedMeanDirect(classes).value;
    const medianVal = groupedMedian(classes).value;
    const empiricalMode = 3 * medianVal - 2 * meanVal;
    steps.push({
      label: 'Fallback to empirical mode formula',
      latex: `2f_1 - f_0 - f_2 = ${fmt(denom)} \\le 0 \\implies M_o = 3M_d - 2\\bar{x} = 3(${fmt(medianVal)}) - 2(${fmt(meanVal)}) = ${fmt(empiricalMode)}`,
      note: 'Denominator 2f_1 - f_0 - f_2 <= 0; used empirical relation.',
    });
    return { value: empiricalMode, steps };
  }

  const value = L + ((f1 - f0) / denom) * h;

  steps.push(
    {
      label: 'Identify modal class',
      latex: `\\text{Modal class } [${fmt(L)}, ${fmt(modalClass.upper)}), \\quad f_1 = ${fmt(f1)},\\; f_0 = ${fmt(f0)},\\; f_2 = ${fmt(f2)}`,
      note: 'Modal class has the highest frequency.',
    },
    {
      label: 'Apply grouped mode formula',
      latex: `M_o = L + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h = ${fmt(L)} + \\left(\\frac{${fmt(f1)} - ${fmt(f0)}}{2(${fmt(f1)}) - ${fmt(f0)} - ${fmt(f2)}}\\right) \\times ${fmt(h)} = ${fmt(value)}`,
      note: 'Calculated grouped mode.',
    },
  );

  return { value, steps };
}

export function rangeRaw(data: number[]): StatResult<{
  range: number;
  coeffOfRange: number;
  min: number;
  max: number;
}> {
  assertNonEmpty(data);
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  const coeffOfRange = max + min === 0 ? 0 : range / (max + min);

  return {
    value: { range, coeffOfRange, min, max },
    steps: [
      {
        label: 'Find Largest (L) and Smallest (S)',
        latex: `L = ${fmt(max)}, \\quad S = ${fmt(min)}`,
        note: 'Identified extremes of the dataset.',
      },
      {
        label: 'Compute Range and Coefficient of Range',
        latex: `R = L - S = ${fmt(range)}, \\quad \\text{Coeff. of Range} = \\frac{L - S}{L + S} = ${fmt(coeffOfRange)}`,
        note: 'Absolute and relative range.',
      },
    ],
  };
}

export function quartileDeviation(
  q1: number,
  q3: number,
): StatResult<{ qd: number; coeffOfQD: number }> {
  if (q3 < q1) {
    throw new Error('Q3 must be greater than or equal to Q1');
  }
  const qd = (q3 - q1) / 2;
  const coeffOfQD = q3 + q1 === 0 ? 0 : (q3 - q1) / (q3 + q1);

  return {
    value: { qd, coeffOfQD },
    steps: [
      {
        label: 'Quartile Deviation (semi-interquartile range)',
        latex: `QD = \\frac{Q_3 - Q_1}{2} = \\frac{${fmt(q3)} - ${fmt(q1)}}{2} = ${fmt(qd)}`,
        note: 'Absolute measure of quartile spread.',
      },
      {
        label: 'Coefficient of Quartile Deviation',
        latex: `\\text{Coeff. of QD} = \\frac{Q_3 - Q_1}{Q_3 + Q_1} = \\frac{${fmt(q3 - q1)}}{${fmt(q3 + q1)}} = ${fmt(coeffOfQD)}`,
        note: 'Relative measure of quartile dispersion.',
      },
    ],
  };
}

export function meanDeviation(
  data: number[],
  about: 'mean' | 'median' = 'mean',
  frequencies?: number[],
): StatResult<{ md: number; coeffOfMD: number; center: number }> {
  assertNonEmpty(data);
  const freqs = frequencies ?? data.map(() => 1);
  const N = assertDiscreteInputs(data, freqs);

  const center =
    about === 'mean'
      ? meanDiscrete(data, freqs).value
      : medianDiscrete(data, freqs).value;

  let sumAbsDev = 0;
  for (let i = 0; i < data.length; i++) {
    sumAbsDev += freqs[i] * Math.abs(data[i] - center);
  }
  const md = sumAbsDev / N;
  const coeffOfMD = center === 0 ? 0 : md / center;
  const centerSymbol = about === 'mean' ? '\\bar{x}' : 'M_d';

  return {
    value: { md, coeffOfMD, center },
    steps: [
      {
        label: `Compute center (${about})`,
        latex: `${centerSymbol} = ${fmt(center)}`,
        note: `Deviations measured from ${about}.`,
      },
      {
        label: 'Compute Mean Deviation and Coefficient',
        latex: `MD(${centerSymbol}) = \\frac{\\sum f_i |x_i - ${centerSymbol}|}{N} = \\frac{${fmt(sumAbsDev)}}{${fmt(N)}} = ${fmt(md)}, \\quad \\text{Coeff. of MD} = \\frac{${fmt(md)}}{${fmt(center)}} = ${fmt(coeffOfMD)}`,
        note: 'Absolute and relative mean deviation.',
      },
    ],
  };
}

export function varianceRaw(
  data: number[],
  sample = false,
): StatResult<number> {
  assertNonEmpty(data);
  if (sample && data.length < 2) {
    throw new Error('Sample variance requires at least 2 observations');
  }
  const n = data.length;
  const mean = meanRaw(data).value;
  const sumSq = data.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const denom = sample ? n - 1 : n;
  const value = sumSq / denom;

  return {
    value,
    steps: [
      {
        label: 'Compute mean and squared deviations',
        latex: `\\bar{x} = ${fmt(mean)}, \\quad \\sum (x_i - \\bar{x})^2 = ${fmt(sumSq)}`,
        note: 'Sum of squared deviations from the mean.',
      },
      {
        label: sample ? 'Sample variance' : 'Population variance',
        latex: `${sample ? 's^2' : '\\sigma^2'} = \\frac{${fmt(sumSq)}}{${denom}} = ${fmt(value)}`,
        note: sample ? 'Divided by n - 1.' : 'Divided by n.',
      },
    ],
  };
}

export function sdRaw(data: number[], sample = false): StatResult<number> {
  const varRes = varianceRaw(data, sample);
  const value = Math.sqrt(varRes.value);

  return {
    value,
    steps: [
      ...varRes.steps,
      {
        label: 'Take square root for Standard Deviation',
        latex: `${sample ? 's' : '\\sigma'} = \\sqrt{${fmt(varRes.value)}} = ${fmt(value)}`,
        note: 'Standard deviation is the square root of variance.',
      },
    ],
  };
}

export function cvRaw(data: number[]): StatResult<number> {
  const mean = meanRaw(data).value;
  if (mean === 0) {
    throw new Error('Coefficient of variation is undefined when mean is 0');
  }
  const sd = sdRaw(data, false).value;
  const value = (sd / mean) * 100;

  return {
    value,
    steps: [
      {
        label: 'Compute mean and SD',
        latex: `\\bar{x} = ${fmt(mean)}, \\quad \\sigma = ${fmt(sd)}`,
        note: 'Required summary statistics for CV.',
      },
      {
        label: 'Coefficient of Variation',
        latex: `\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\% = \\frac{${fmt(sd)}}{${fmt(mean)}} \\times 100\\% = ${fmt(value)}\\%`,
        note: 'Lower CV indicates more consistent data.',
      },
    ],
  };
}

export function groupedVarianceSD(
  classes: GroupedClass[],
  assumedMean?: number,
  stepSize?: number,
): StatResult<{ variance: number; sd: number; mean: number; cv: number }> {
  const { normalized, totalFrequency, isUniformWidth, commonWidth } =
    normalizeGroupedClasses(classes);

  const steps: StatStep[] = [];
  let variance: number;
  let mean: number;

  if (isUniformWidth || stepSize !== undefined) {
    const A =
      assumedMean ?? normalized[Math.floor(normalized.length / 2)].midpoint;
    const h = stepSize ?? commonWidth;
    let sumFu = 0;
    let sumFu2 = 0;
    for (const c of normalized) {
      const u = (c.midpoint - A) / h;
      sumFu += c.frequency * u;
      sumFu2 += c.frequency * u * u;
    }
    mean = A + (sumFu / totalFrequency) * h;
    variance =
      h * h * (sumFu2 / totalFrequency - (sumFu / totalFrequency) ** 2);

    steps.push(
      {
        label: 'Step-deviation sums',
        latex: `A = ${fmt(A)},\\; h = ${fmt(h)},\\; \\sum f_i u_i = ${fmt(sumFu)},\\; \\sum f_i u_i^2 = ${fmt(sumFu2)},\\; N = ${fmt(totalFrequency)}`,
        note: 'Using step-deviation u_i = (x_i - A) / h.',
      },
      {
        label: 'Grouped variance and SD',
        latex: `\\sigma = ${fmt(h)}\\sqrt{\\frac{${fmt(sumFu2)}}{${fmt(totalFrequency)}} - \\left(\\frac{${fmt(sumFu)}}{${fmt(totalFrequency)}}\\right)^2} = ${fmt(Math.sqrt(Math.max(0, variance)))}`,
        note: `Mean = ${fmt(mean)}, Variance = ${fmt(variance)}.`,
      },
    );
  } else {
    let sumFx = 0;
    let sumFx2 = 0;
    for (const c of normalized) {
      sumFx += c.frequency * c.midpoint;
      sumFx2 += c.frequency * c.midpoint * c.midpoint;
    }
    mean = sumFx / totalFrequency;
    variance = sumFx2 / totalFrequency - mean * mean;

    steps.push({
      label: 'Direct grouped variance and SD',
      latex: `\\sigma^2 = \\frac{\\sum f_i x_i^2}{N} - \\bar{x}^2 = \\frac{${fmt(sumFx2)}}{${fmt(totalFrequency)}} - (${fmt(mean)})^2 = ${fmt(variance)}`,
      note: 'Computed using direct midpoint formula.',
    });
  }

  variance = Math.max(0, variance);
  const sd = Math.sqrt(variance);
  const cv = mean === 0 ? 0 : (sd / mean) * 100;

  steps.push({
    label: 'Coefficient of Variation',
    latex: `\\text{CV} = \\frac{${fmt(sd)}}{${fmt(mean)}} \\times 100\\% = ${fmt(cv)}\\%`,
    note: 'Relative dispersion as percentage.',
  });

  return { value: { variance, sd, mean, cv }, steps };
}

export function combinedMean(
  n1: number,
  mean1: number,
  n2: number,
  mean2: number,
): StatResult<number> {
  if (n1 <= 0 || n2 <= 0) {
    throw new Error('Group sizes n1 and n2 must be positive');
  }
  const value = (n1 * mean1 + n2 * mean2) / (n1 + n2);

  return {
    value,
    steps: [
      {
        label: 'Combined Mean formula',
        latex: `\\bar{x}_{12} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2} = \\frac{${n1}(${fmt(mean1)}) + ${n2}(${fmt(mean2)})}{${n1} + ${n2}} = ${fmt(value)}`,
        note: 'Weighted average of the two group means.',
      },
    ],
  };
}

export function combinedSD(
  n1: number,
  mean1: number,
  sd1: number,
  n2: number,
  mean2: number,
  sd2: number,
): StatResult<{
  combinedMean: number;
  combinedSD: number;
  d1: number;
  d2: number;
}> {
  if (n1 <= 0 || n2 <= 0) {
    throw new Error('Group sizes n1 and n2 must be positive');
  }
  if (sd1 < 0 || sd2 < 0) {
    throw new Error('Standard deviations must be non-negative');
  }
  const mean12 = (n1 * mean1 + n2 * mean2) / (n1 + n2);
  const d1 = mean1 - mean12;
  const d2 = mean2 - mean12;
  const variance12 =
    (n1 * (sd1 * sd1 + d1 * d1) + n2 * (sd2 * sd2 + d2 * d2)) / (n1 + n2);
  const sd12 = Math.sqrt(variance12);

  return {
    value: { combinedMean: mean12, combinedSD: sd12, d1, d2 },
    steps: [
      {
        label: 'Compute combined mean and deviations',
        latex: `\\bar{x}_{12} = ${fmt(mean12)}, \\quad d_1 = ${fmt(d1)}, \\quad d_2 = ${fmt(d2)}`,
        note: 'd_1 = xbar_1 - xbar_12, d_2 = xbar_2 - xbar_12.',
      },
      {
        label: 'Combined SD formula',
        latex: `\\sigma_{12} = \\sqrt{\\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}} = ${fmt(sd12)}`,
        note: 'Combined standard deviation of the two groups.',
      },
    ],
  };
}

export function karlPearsonSkewness(params: {
  mean: number;
  sd: number;
  mode?: number;
  median?: number;
}): StatResult<{ sk: number; method: 'mode' | 'median'; interpretation: string }> {
  const { mean, sd, mode, median } = params;
  if (sd <= 0) {
    throw new Error('Standard deviation must be positive');
  }

  let sk: number;
  let method: 'mode' | 'median';
  let latex: string;

  if (mode !== undefined) {
    method = 'mode';
    sk = (mean - mode) / sd;
    latex = `S_k = \\frac{\\bar{x} - M_o}{\\sigma} = \\frac{${fmt(mean)} - ${fmt(mode)}}{${fmt(sd)}} = ${fmt(sk)}`;
  } else if (median !== undefined) {
    method = 'median';
    sk = (3 * (mean - median)) / sd;
    latex = `S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma} = \\frac{3(${fmt(mean)} - ${fmt(median)})}{${fmt(sd)}} = ${fmt(sk)}`;
  } else {
    throw new Error('Either mode or median must be provided');
  }

  const interpretation =
    Math.abs(sk) < 1e-9
      ? 'Symmetric'
      : sk > 0
        ? 'Positively skewed'
        : 'Negatively skewed';

  return {
    value: { sk, method, interpretation },
    steps: [
      {
        label: `Karl Pearson's Skewness (${method} formula)`,
        latex,
        note: `${interpretation} (${sk >= 0 ? 'S_k >= 0' : 'S_k < 0'}).`,
      },
    ],
  };
}

export function bowleySkewness(
  q1: number,
  q2: number,
  q3: number,
): StatResult<{ sb: number; interpretation: string }> {
  if (q3 <= q1) {
    throw new Error('Q3 must be strictly greater than Q1');
  }
  const sb = (q3 + q1 - 2 * q2) / (q3 - q1);
  const interpretation =
    Math.abs(sb) < 1e-9
      ? 'Symmetric'
      : sb > 0
        ? 'Positively skewed'
        : 'Negatively skewed';

  return {
    value: { sb, interpretation },
    steps: [
      {
        label: "Bowley's Coefficient of Skewness",
        latex: `S_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1} = \\frac{${fmt(q3)} + ${fmt(q1)} - 2(${fmt(q2)})}{${fmt(q3)} - ${fmt(q1)}} = ${fmt(sb)}`,
        note: `${interpretation}. Always lies in [-1, 1].`,
      },
    ],
  };
}
