export interface StatStep {
  label: string;
  latex: string;
  note: string;
}

export interface StatResult<T> {
  value: T;
  steps: StatStep[];
}

export interface PMFValidationResult {
  valid: boolean;
  sum: number;
  allNonNegative: boolean;
  sameLength: boolean;
  errors: string[];
}

export interface ExpectationResult {
  mean: number;
  ex2: number;
  variance: number;
  sd: number;
}

export interface DiscreteKResult {
  k: number;
  probs: number[];
}

export interface JointCellCheck {
  x: number;
  y: number;
  joint: number;
  marginalProduct: number;
  diff: number;
  independent: boolean;
}

export interface JointDiscreteResult {
  pX: number[];
  pY: number[];
  ex: number;
  ey: number;
  exy: number;
  cov: number;
  isIndependent: boolean;
  cellChecks: JointCellCheck[];
}

export interface ContinuousGridCheck {
  x: number;
  y: number;
  joint: number;
  fx: number;
  fy: number;
  product: number;
  error: number;
  independent: boolean;
}

export interface JointContinuousResult {
  isIndependent: boolean;
  maxError: number;
  gridChecks: ContinuousGridCheck[];
}

const fmt = (n: number, digits = 4): string => Number(n.toFixed(digits)).toString();

export function validateDiscretePMF(
  values: number[],
  probs: number[],
  tolerance = 1e-6
): StatResult<PMFValidationResult> {
  const errors: string[] = [];
  const sameLength = values.length === probs.length;

  if (values.length === 0) {
    errors.push('Values array cannot be empty.');
  }
  if (!sameLength) {
    errors.push(`Length mismatch: ${values.length} values vs ${probs.length} probabilities.`);
  }

  const allNonNegative = probs.every((p) => Number.isFinite(p) && p >= 0);
  if (!allNonNegative) {
    errors.push('All probabilities must be finite and non-negative (p(x_i) >= 0).');
  }

  const sum = probs.reduce((acc, p) => acc + p, 0);
  const sumIsOne = Math.abs(sum - 1) <= tolerance;
  if (!sumIsOne) {
    errors.push(`Sum of probabilities is ${fmt(sum, 6)}, expected 1 (±${tolerance}).`);
  }

  const valid = values.length > 0 && sameLength && allNonNegative && sumIsOne;

  const steps: StatStep[] = [
    {
      label: 'Check Non-Negativity',
      latex: `p(x_i) \\ge 0 \\; \\forall i \\quad (${allNonNegative ? '\\text{Passed}' : '\\text{Failed}'})`,
      note: allNonNegative
        ? 'All probabilities are non-negative.'
        : 'Found negative or non-finite probability.',
    },
    {
      label: 'Check Normalization',
      latex: `\\sum_i p(x_i) = ${probs.map((p) => fmt(p)).join(' + ')} = ${fmt(sum, 6)}`,
      note: sumIsOne
        ? 'Total probability equals 1 within tolerance.'
        : 'Total probability does not equal 1.',
    },
  ];

  return {
    value: { valid, sum, allNonNegative, sameLength, errors },
    steps,
  };
}

export function discreteExpectation(
  values: number[],
  probs: number[],
  validate = true
): StatResult<ExpectationResult> {
  if (values.length === 0 || values.length !== probs.length) {
    throw new Error('Values and probabilities must be non-empty and of equal length.');
  }

  if (validate) {
    const check = validateDiscretePMF(values, probs);
    if (!check.value.valid) {
      throw new Error(`Invalid discrete PMF: ${check.value.errors.join(' ')}`);
    }
  }

  const mean = values.reduce((acc, x, i) => acc + x * probs[i], 0);
  const ex2 = values.reduce((acc, x, i) => acc + x * x * probs[i], 0);
  const rawVar = ex2 - mean * mean;
  const variance = rawVar < 0 && Math.abs(rawVar) < 1e-12 ? 0 : rawVar;
  const sd = Math.sqrt(variance);

  const steps: StatStep[] = [
    {
      label: 'Compute Expectation E[X]',
      latex: `E[X] = \\sum_i x_i p(x_i) = ${values
        .map((x, i) => `(${fmt(x)})(${fmt(probs[i])})`)
        .join(' + ')} = ${fmt(mean)}`,
      note: 'Weighted average of values by their probabilities.',
    },
    {
      label: 'Compute Second Moment E[X²]',
      latex: `E[X^2] = \\sum_i x_i^2 p(x_i) = ${values
        .map((x, i) => `(${fmt(x)}^2)(${fmt(probs[i])})`)
        .join(' + ')} = ${fmt(ex2)}`,
      note: 'Expected value of X squared.',
    },
    {
      label: 'Compute Variance & SD',
      latex: `\\text{Var}(X) = E[X^2] - (E[X])^2 = ${fmt(ex2)} - (${fmt(mean)})^2 = ${fmt(variance)}, \\quad \\sigma = ${fmt(sd)}`,
      note: 'Variance measures spread around the mean; SD is its square root.',
    },
  ];

  return {
    value: { mean, ex2, variance, sd },
    steps,
  };
}

export function linearTransformEV(
  mean: number,
  variance: number,
  a: number,
  b: number
): StatResult<{ mean: number; variance: number; sd: number }> {
  if (variance < 0) {
    throw new Error('Variance cannot be negative.');
  }

  const newMean = a * mean + b;
  const newVariance = a * a * variance;
  const sd = Math.sqrt(newVariance);

  const steps: StatStep[] = [
    {
      label: 'Linearity of Expectation',
      latex: `E[${fmt(a)}X + ${fmt(b)}] = ${fmt(a)}E[X] + ${fmt(b)} = ${fmt(a)}(${fmt(mean)}) + ${fmt(b)} = ${fmt(newMean)}`,
      note: 'Expectation shifts by b and scales by a.',
    },
    {
      label: 'Variance Transformation',
      latex: `\\text{Var}(${fmt(a)}X + ${fmt(b)}) = (${fmt(a)})^2 \\text{Var}(X) = ${fmt(a * a)}(${fmt(variance)}) = ${fmt(newVariance)}`,
      note: 'Adding a constant b does not affect variance; scaling by a multiplies variance by a².',
    },
  ];

  return {
    value: { mean: newMean, variance: newVariance, sd },
    steps,
  };
}

export function solveDiscreteK(
  values: number[],
  weights: number[]
): StatResult<DiscreteKResult> {
  if (values.length === 0 || values.length !== weights.length) {
    throw new Error('Values and weights must be non-empty and of equal length.');
  }
  if (weights.some((w) => !Number.isFinite(w) || w < 0)) {
    throw new Error('All weights must be finite and non-negative.');
  }

  const sumWeights = weights.reduce((acc, w) => acc + w, 0);
  if (sumWeights <= 0) {
    throw new Error('Sum of weights must be strictly positive.');
  }

  const k = 1 / sumWeights;
  const probs = weights.map((w) => w * k);

  const steps: StatStep[] = [
    {
      label: 'Set Normalization Equation',
      latex: `\\sum_i w_i k = (${weights.map((w) => fmt(w)).join(' + ')})k = ${fmt(sumWeights)}k = 1`,
      note: 'Sum of all PMF probabilities must equal 1.',
    },
    {
      label: 'Solve for k',
      latex: `k = \\frac{1}{${fmt(sumWeights)}} = ${fmt(k, 6)}`,
      note: 'Divide 1 by the sum of unnormalized coefficients.',
    },
    {
      label: 'Normalized Probabilities',
      latex: `p(x_i) = (${probs.map((p) => fmt(p)).join(', ')})`,
      note: 'Substitute k back into each probability term.',
    },
  ];

  return {
    value: { k, probs },
    steps,
  };
}

export function simpsonIntegrate(
  fn: (x: number) => number,
  a: number,
  b: number,
  n = 100
): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Integration bounds must be finite.');
  }
  if (n < 2) {
    throw new Error('Number of subintervals n must be at least 2.');
  }
  if (a === b) return 0;
  if (a > b) return -simpsonIntegrate(fn, b, a, n);

  const intervals = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / intervals;
  let sum = fn(a) + fn(b);

  for (let i = 1; i < intervals; i++) {
    const x = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * fn(x);
  }

  return (h / 3) * sum;
}

export function continuousExpectation(
  pdf: (x: number) => number,
  a: number,
  b: number,
  n = 100
): StatResult<number> {
  const mean = simpsonIntegrate((x) => x * pdf(x), a, b, n);

  const steps: StatStep[] = [
    {
      label: 'Continuous Expectation Formula',
      latex: `E[X] = \\int_{${fmt(a)}}^{${fmt(b)}} x\\,f(x)\\,dx`,
      note: 'Integrate x·f(x) over the support [a, b].',
    },
    {
      label: "Simpson's Numerical Integration",
      latex: `E[X] \\approx ${fmt(mean, 6)} \\quad (n = ${n % 2 === 0 ? n : n + 1})`,
      note: "Approximated using composite Simpson's 1/3 rule.",
    },
  ];

  return { value: mean, steps };
}

export function continuousVariance(
  pdf: (x: number) => number,
  a: number,
  b: number,
  n = 100
): StatResult<ExpectationResult> {
  const mean = simpsonIntegrate((x) => x * pdf(x), a, b, n);
  const ex2 = simpsonIntegrate((x) => x * x * pdf(x), a, b, n);
  const rawVar = ex2 - mean * mean;
  const variance = rawVar < 0 && Math.abs(rawVar) < 1e-12 ? 0 : rawVar;
  const sd = Math.sqrt(variance);

  const steps: StatStep[] = [
    {
      label: 'First & Second Moments',
      latex: `E[X] = \\int_{${fmt(a)}}^{${fmt(b)}} x f(x)\\,dx \\approx ${fmt(mean, 6)}, \\quad E[X^2] = \\int_{${fmt(a)}}^{${fmt(b)}} x^2 f(x)\\,dx \\approx ${fmt(ex2, 6)}`,
      note: 'Computed via composite Simpson integration.',
    },
    {
      label: 'Variance & Standard Deviation',
      latex: `\\text{Var}(X) = E[X^2] - (E[X])^2 = ${fmt(ex2, 6)} - (${fmt(mean, 6)})^2 = ${fmt(variance, 6)}, \\quad \\sigma = ${fmt(sd, 6)}`,
      note: 'Standard deviation is the square root of variance.',
    },
  ];

  return {
    value: { mean, ex2, variance, sd },
    steps,
  };
}

export function continuousCDF(
  pdf: (x: number) => number,
  a: number,
  x: number,
  n = 100
): StatResult<number> {
  const prob = x <= a ? 0 : simpsonIntegrate(pdf, a, x, n);

  const steps: StatStep[] = [
    {
      label: 'Cumulative Distribution Function',
      latex: `F(${fmt(x)}) = P(X \\le ${fmt(x)}) = \\int_{${fmt(a)}}^{${fmt(x)}} f(t)\\,dt \\approx ${fmt(prob, 6)}`,
      note: x <= a ? 'x is at or below lower bound a, so F(x) = 0.' : 'Area under PDF from a to x.',
    },
  ];

  return { value: prob, steps };
}

export function jointDiscreteAnalysis(
  xValues: number[],
  yValues: number[],
  table: number[][],
  tolerance = 1e-6
): StatResult<JointDiscreteResult> {
  const rows = xValues.length;
  const cols = yValues.length;
  if (rows === 0 || cols === 0 || table.length !== rows || table.some((r) => r.length !== cols)) {
    throw new Error('Table dimensions must match xValues (rows) and yValues (cols).');
  }

  let total = 0;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (table[i][j] < 0 || !Number.isFinite(table[i][j])) {
        throw new Error('All joint probabilities must be finite and non-negative.');
      }
      total += table[i][j];
    }
  }
  if (Math.abs(total - 1) > tolerance) {
    throw new Error(`Joint PMF sum is ${fmt(total, 6)}, expected 1.`);
  }

  const pX = table.map((row) => row.reduce((acc, v) => acc + v, 0));
  const pY = yValues.map((_, j) => table.reduce((acc, row) => acc + row[j], 0));

  const ex = xValues.reduce((acc, x, i) => acc + x * pX[i], 0);
  const ey = yValues.reduce((acc, y, j) => acc + y * pY[j], 0);

  let exy = 0;
  const cellChecks: JointCellCheck[] = [];

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const joint = table[i][j];
      const marginalProduct = pX[i] * pY[j];
      const diff = Math.abs(joint - marginalProduct);
      const independent = diff <= tolerance;
      exy += xValues[i] * yValues[j] * joint;
      cellChecks.push({
        x: xValues[i],
        y: yValues[j],
        joint,
        marginalProduct,
        diff,
        independent,
      });
    }
  }

  const rawCov = exy - ex * ey;
  const cov = Math.abs(rawCov) < 1e-12 ? 0 : rawCov;
  const isIndependent = cellChecks.every((c) => c.independent);

  const steps: StatStep[] = [
    {
      label: 'Marginal Distributions',
      latex: `p_X = (${pX.map((v) => fmt(v)).join(', ')}), \\quad p_Y = (${pY.map((v) => fmt(v)).join(', ')})`,
      note: 'Sum across rows for p_X(x) and across columns for p_Y(y).',
    },
    {
      label: 'Cell-by-Cell Independence Check',
      latex: isIndependent
        ? `p(x,y) = p_X(x)p_Y(y) \\; \\forall (x,y) \\implies \\text{Independent}`
        : `\\exists (x,y): p(x,y) \\ne p_X(x)p_Y(y) \\implies \\text{Dependent}`,
      note: isIndependent
        ? 'Every cell equals the product of its row and column marginals.'
        : 'At least one cell differs from the product of its marginals.',
    },
    {
      label: 'Expectations & Covariance',
      latex: `E[X] = ${fmt(ex)}, \\; E[Y] = ${fmt(ey)}, \\; E[XY] = ${fmt(exy)}, \\; \\text{Cov}(X,Y) = ${fmt(cov)}`,
      note: 'Cov(X,Y) = E[XY] - E[X]E[Y]. Independence implies Cov(X,Y) = 0.',
    },
  ];

  return {
    value: { pX, pY, ex, ey, exy, cov, isIndependent, cellChecks },
    steps,
  };
}

export function jointContinuousIndependenceCheck(
  pdf: (x: number, y: number) => number,
  xRange: [number, number],
  yRange: [number, number],
  gridSize = 5,
  nIntegrate = 100,
  tolerance = 1e-4
): StatResult<JointContinuousResult> {
  const [x0, x1] = xRange;
  const [y0, y1] = yRange;
  if (x0 >= x1 || y0 >= y1) {
    throw new Error('Invalid integration ranges: lower bound must be less than upper bound.');
  }
  if (gridSize < 2) {
    throw new Error('gridSize must be at least 2.');
  }

  const xs = Array.from({ length: gridSize }, (_, i) => x0 + ((i + 0.5) / gridSize) * (x1 - x0));
  const ys = Array.from({ length: gridSize }, (_, j) => y0 + ((j + 0.5) / gridSize) * (y1 - y0));

  const fxMap = xs.map((x) => simpsonIntegrate((y) => pdf(x, y), y0, y1, nIntegrate));
  const fyMap = ys.map((y) => simpsonIntegrate((x) => pdf(x, y), x0, x1, nIntegrate));

  const gridChecks: ContinuousGridCheck[] = [];
  let maxError = 0;

  for (let i = 0; i < xs.length; i++) {
    for (let j = 0; j < ys.length; j++) {
      const x = xs[i];
      const y = ys[j];
      const joint = pdf(x, y);
      const fx = fxMap[i];
      const fy = fyMap[j];
      const product = fx * fy;
      const error = Math.abs(joint - product);
      if (error > maxError) maxError = error;
      gridChecks.push({
        x,
        y,
        joint,
        fx,
        fy,
        product,
        error,
        independent: error <= tolerance,
      });
    }
  }

  const isIndependent = maxError <= tolerance;

  const steps: StatStep[] = [
    {
      label: 'Marginal PDFs via Numerical Integration',
      latex: `f_X(x) = \\int_{${fmt(y0)}}^{${fmt(y1)}} f(x,y)\\,dy, \\quad f_Y(y) = \\int_{${fmt(x0)}}^{${fmt(x1)}} f(x,y)\\,dx`,
      note: `Evaluated marginals on a ${gridSize}×${gridSize} interior grid.`,
    },
    {
      label: 'Grid Independence Check',
      latex: `\\max |f(x,y) - f_X(x)f_Y(y)| = ${maxError.toExponential(3)} ${isIndependent ? '\\le' : '>'} ${tolerance}`,
      note: isIndependent
        ? 'f(x,y) matches f_X(x)·f_Y(y) across all grid points; X and Y are independent.'
        : 'f(x,y) deviates from f_X(x)·f_Y(y); X and Y are not independent.',
    },
  ];

  return {
    value: { isIndependent, maxError, gridChecks },
    steps,
  };
}
