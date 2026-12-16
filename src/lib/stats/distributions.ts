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

const fmt = (n: number, digits = 4): string => Number(n.toFixed(digits)).toString();

function combinations(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return res;
}

export function binomialPMF(n: number, p: number, r: number): StatResult<number> {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer.');
  }
  if (p < 0 || p > 1) {
    throw new Error('p must be between 0 and 1.');
  }
  if (!Number.isInteger(r) || r < 0 || r > n) {
    throw new Error('r must be an integer between 0 and n.');
  }

  const q = 1 - p;
  const nCr = combinations(n, r);
  const prob = nCr * Math.pow(p, r) * Math.pow(q, n - r);

  const steps: StatStep[] = [
    {
      label: 'Binomial PMF Formula',
      latex: `P(X = ${r}) = \\binom{${n}}{${r}} (${fmt(p)})^{${r}} (${fmt(q)})^{${n - r}}`,
      note: `n = ${n} trials, p = ${fmt(p)}, q = 1 - p = ${fmt(q)}.`,
    },
    {
      label: 'Evaluate',
      latex: `P(X = ${r}) = ${nCr} \\times ${fmt(Math.pow(p, r), 6)} \\times ${fmt(Math.pow(q, n - r), 6)} = ${fmt(prob, 6)}`,
      note: 'Exact probability for r successes.',
    },
  ];

  return { value: prob, steps };
}

export function binomialCDF(n: number, p: number, r: number): StatResult<number> {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer.');
  }
  if (p < 0 || p > 1) {
    throw new Error('p must be between 0 and 1.');
  }
  if (r < 0) {
    return {
      value: 0,
      steps: [
        {
          label: 'Lower Bound',
          latex: `P(X \\le ${r}) = 0`,
          note: 'r < 0 so cumulative probability is 0.',
        },
      ],
    };
  }

  const upper = Math.min(n, Math.floor(r));
  let sum = 0;
  const terms: string[] = [];

  for (let k = 0; k <= upper; k++) {
    const pk = binomialPMF(n, p, k).value;
    sum += pk;
    if (upper <= 6) {
      terms.push(`P(X=${k})=${fmt(pk, 4)}`);
    }
  }

  const steps: StatStep[] = [
    {
      label: 'Cumulative Sum',
      latex: `P(X \\le ${upper}) = \\sum_{k=0}^{${upper}} \\binom{${n}}{k} (${fmt(p)})^k (${fmt(1 - p)})^{${n}-k}`,
      note: terms.length > 0 ? terms.join(', ') : `Summed ${upper + 1} terms from k = 0 to ${upper}.`,
    },
    {
      label: 'Result',
      latex: `P(X \\le ${upper}) = ${fmt(sum, 6)}`,
      note: 'Cumulative probability for Binomial distribution.',
    },
  ];

  return { value: Math.min(1, sum), steps };
}

export function binomialStats(
  n: number,
  p: number
): StatResult<{ mean: number; variance: number; sd: number; q: number }> {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer.');
  }
  if (p < 0 || p > 1) {
    throw new Error('p must be between 0 and 1.');
  }

  const q = 1 - p;
  const mean = n * p;
  const variance = n * p * q;
  const sd = Math.sqrt(variance);

  const steps: StatStep[] = [
    {
      label: 'Mean & Variance',
      latex: `\\mu = np = ${n}(${fmt(p)}) = ${fmt(mean)}, \\quad \\sigma^2 = npq = ${n}(${fmt(p)})(${fmt(q)}) = ${fmt(variance)}`,
      note: `Standard deviation σ = √(npq) = ${fmt(sd)}. Note Mean ≥ Variance for Binomial.`,
    },
  ];

  return {
    value: { mean, variance, sd, q },
    steps,
  };
}

export function poissonPMF(lambda: number, r: number): StatResult<number> {
  if (lambda <= 0) {
    throw new Error('lambda must be strictly positive.');
  }
  if (!Number.isInteger(r) || r < 0) {
    throw new Error('r must be a non-negative integer.');
  }

  let prob = Math.exp(-lambda);
  for (let i = 1; i <= r; i++) {
    prob *= lambda / i;
  }

  const steps: StatStep[] = [
    {
      label: 'Poisson PMF Formula',
      latex: `P(X = ${r}) = \\frac{e^{-${fmt(lambda)}} \\cdot ${fmt(lambda)}^{${r}}}{${r}!} = ${fmt(prob, 6)}`,
      note: `Average rate λ = ${fmt(lambda)}, e^(-λ) = ${fmt(Math.exp(-lambda), 6)}.`,
    },
  ];

  return { value: prob, steps };
}

export function poissonCDF(lambda: number, r: number): StatResult<number> {
  if (lambda <= 0) {
    throw new Error('lambda must be strictly positive.');
  }
  if (r < 0) {
    return {
      value: 0,
      steps: [
        {
          label: 'Lower Bound',
          latex: `P(X \\le ${r}) = 0`,
          note: 'r < 0 so cumulative probability is 0.',
        },
      ],
    };
  }

  const upper = Math.floor(r);
  let sum = 0;
  for (let k = 0; k <= upper; k++) {
    sum += poissonPMF(lambda, k).value;
  }

  const steps: StatStep[] = [
    {
      label: 'Poisson Cumulative Sum',
      latex: `P(X \\le ${upper}) = \\sum_{k=0}^{${upper}} \\frac{e^{-${fmt(lambda)}} ${fmt(lambda)}^k}{k!} = ${fmt(sum, 6)}`,
      note: `Summed probabilities from k = 0 to ${upper}.`,
    },
  ];

  return { value: Math.min(1, sum), steps };
}

export function poissonStats(
  lambda: number
): StatResult<{ mean: number; variance: number; sd: number }> {
  if (lambda <= 0) {
    throw new Error('lambda must be strictly positive.');
  }

  const mean = lambda;
  const variance = lambda;
  const sd = Math.sqrt(lambda);

  const steps: StatStep[] = [
    {
      label: 'Poisson Moments',
      latex: `\\mu = \\lambda = ${fmt(mean)}, \\quad \\sigma^2 = \\lambda = ${fmt(variance)}, \\quad \\sigma = \\sqrt{\\lambda} = ${fmt(sd)}`,
      note: 'In a Poisson distribution, Mean = Variance = λ.',
    },
  ];

  return {
    value: { mean, variance, sd },
    steps,
  };
}

export function normalPDF(x: number, mean = 0, sd = 1): StatResult<number> {
  if (sd <= 0) {
    throw new Error('Standard deviation must be strictly positive.');
  }

  const z = (x - mean) / sd;
  const density = Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));

  const steps: StatStep[] = [
    {
      label: 'Normal PDF',
      latex: `f(${fmt(x)}) = \\frac{1}{${fmt(sd)}\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{${fmt(x)} - ${fmt(mean)}}{${fmt(sd)}}\\right)^2} = ${fmt(density, 6)}`,
      note: `Evaluated for N(${fmt(mean)}, ${fmt(sd * sd)}).`,
    },
  ];

  return { value: density, steps };
}

export function normalCDF(x: number, mean = 0, sd = 1): StatResult<number> {
  if (sd <= 0) {
    throw new Error('Standard deviation must be strictly positive.');
  }

  const prob = jStat.normal.cdf(x, mean, sd) as number;
  const z = (x - mean) / sd;

  const steps: StatStep[] = [
    {
      label: 'Standardise to Z',
      latex: `Z = \\frac{${fmt(x)} - ${fmt(mean)}}{${fmt(sd)}} = ${fmt(z)}`,
      note: 'Convert X ~ N(μ, σ²) to standard normal Z ~ N(0, 1).',
    },
    {
      label: 'Normal CDF',
      latex: `P(X \\le ${fmt(x)}) = \\Phi(${fmt(z)}) = ${fmt(prob, 6)}`,
      note: 'Cumulative probability from -∞ to x.',
    },
  ];

  return { value: prob, steps };
}

export function normalInverseCDF(p: number, mean = 0, sd = 1): StatResult<number> {
  if (p <= 0 || p >= 1) {
    throw new Error('Probability p must be strictly between 0 and 1.');
  }
  if (sd <= 0) {
    throw new Error('Standard deviation must be strictly positive.');
  }

  const x = jStat.normal.inv(p, mean, sd) as number;

  const steps: StatStep[] = [
    {
      label: 'Inverse Normal CDF',
      latex: `x = \\Phi^{-1}(${fmt(p, 4)}) \\cdot ${fmt(sd)} + ${fmt(mean)} = ${fmt(x, 6)}`,
      note: `Value x such that P(X ≤ x) = ${fmt(p, 4)}.`,
    },
  ];

  return { value: x, steps };
}

export function standardiseZ(x: number, mean: number, sd: number): StatResult<number> {
  if (sd <= 0) {
    throw new Error('Standard deviation must be strictly positive.');
  }

  const z = (x - mean) / sd;

  const steps: StatStep[] = [
    {
      label: 'Standard Normal Variate',
      latex: `Z = \\frac{X - \\mu}{\\sigma} = \\frac{${fmt(x)} - ${fmt(mean)}}{${fmt(sd)}} = ${fmt(z)}`,
      note: `x is ${fmt(Math.abs(z))} standard deviations ${z >= 0 ? 'above' : 'below'} the mean.`,
    },
  ];

  return { value: z, steps };
}

export function normalIntervalProb(
  a: number,
  b: number,
  mean = 0,
  sd = 1
): StatResult<number> {
  if (sd <= 0) {
    throw new Error('Standard deviation must be strictly positive.');
  }
  if (a > b) {
    throw new Error('Lower bound a must be less than or equal to upper bound b.');
  }

  const cdfB = b === Infinity ? 1 : (jStat.normal.cdf(b, mean, sd) as number);
  const cdfA = a === -Infinity ? 0 : (jStat.normal.cdf(a, mean, sd) as number);
  const prob = Math.max(0, cdfB - cdfA);

  const zA = a === -Infinity ? '-\\infty' : fmt((a - mean) / sd);
  const zB = b === Infinity ? '\\infty' : fmt((b - mean) / sd);

  const steps: StatStep[] = [
    {
      label: 'Standardise Bounds',
      latex: `z_1 = ${zA}, \\quad z_2 = ${zB}`,
      note: `Transform interval [${a}, ${b}] using Z = (X - ${fmt(mean)}) / ${fmt(sd)}.`,
    },
    {
      label: 'Interval Probability',
      latex: `P(${a} \\le X \\le ${b}) = \\Phi(${zB}) - \\Phi(${zA}) = ${fmt(cdfB, 6)} - ${fmt(cdfA, 6)} = ${fmt(prob, 6)}`,
      note: 'Area under the normal curve between a and b.',
    },
  ];

  return { value: prob, steps };
}
