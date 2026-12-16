import { StatResult, StatStep } from './types';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

function assertPairedArrays(x: number[], y: number[]): number {
  if (x.length < 2) {
    throw new Error('At least 2 data pairs are required');
  }
  if (x.length !== y.length) {
    throw new Error('x and y arrays must have the same length');
  }
  return x.length;
}

function computeSums(a: number[], b: number[]) {
  const n = a.length;
  let sumA = 0;
  let sumB = 0;
  let sumA2 = 0;
  let sumB2 = 0;
  let sumAB = 0;

  for (let i = 0; i < n; i++) {
    sumA += a[i];
    sumB += b[i];
    sumA2 += a[i] * a[i];
    sumB2 += b[i] * b[i];
    sumAB += a[i] * b[i];
  }

  const sxx = n * sumA2 - sumA * sumA;
  const syy = n * sumB2 - sumB * sumB;
  const sxy = n * sumAB - sumA * sumB;

  return { n, sumA, sumB, sumA2, sumB2, sumAB, sxx, syy, sxy };
}

export interface PearsonDirectResult {
  r: number;
  sumX: number;
  sumY: number;
  sumX2: number;
  sumY2: number;
  sumXY: number;
  meanX: number;
  meanY: number;
}

export function pearsonDirect(
  x: number[],
  y: number[],
): StatResult<PearsonDirectResult> {
  const n = assertPairedArrays(x, y);
  const { sumA: sumX, sumB: sumY, sumA2: sumX2, sumB2: sumY2, sumAB: sumXY, sxx, syy, sxy } =
    computeSums(x, y);

  const denom = Math.sqrt(sxx * syy);
  if (denom === 0) {
    throw new Error('Zero variance in X or Y; Pearson r is undefined');
  }

  const r = Math.max(-1, Math.min(1, sxy / denom));
  const meanX = sumX / n;
  const meanY = sumY / n;

  return {
    value: { r, sumX, sumY, sumX2, sumY2, sumXY, meanX, meanY },
    steps: [
      {
        label: 'Compute raw-score sums',
        latex: `\\sum x = ${fmt(sumX)},\\; \\sum y = ${fmt(sumY)},\\; \\sum x^2 = ${fmt(sumX2)},\\; \\sum y^2 = ${fmt(sumY2)},\\; \\sum xy = ${fmt(sumXY)}`,
        note: `n = ${n}, xbar = ${fmt(meanX)}, ybar = ${fmt(meanY)}.`,
      },
      {
        label: 'Substitute into Karl Pearson direct formula',
        latex: `r = \\frac{${n}(${fmt(sumXY)}) - (${fmt(sumX)})(${fmt(sumY)})}{\\sqrt{[${n}(${fmt(sumX2)}) - (${fmt(sumX)})^2][${n}(${fmt(sumY2)}) - (${fmt(sumY)})^2]}} = \\frac{${fmt(sxy)}}{\\sqrt{${fmt(sxx)} \\times ${fmt(syy)}}} = ${fmt(r)}`,
        note: `Correlation coefficient r = ${fmt(r)}.`,
      },
    ],
  };
}

export interface PearsonAssumedResult {
  r: number;
  A: number;
  B: number;
  sumU: number;
  sumV: number;
  sumU2: number;
  sumV2: number;
  sumUV: number;
}

export function pearsonAssumedMean(
  x: number[],
  y: number[],
  assumedX?: number,
  assumedY?: number,
): StatResult<PearsonAssumedResult> {
  const n = assertPairedArrays(x, y);
  const A = assumedX ?? x[Math.floor(n / 2)];
  const B = assumedY ?? y[Math.floor(n / 2)];

  const u = x.map((xi) => xi - A);
  const v = y.map((yi) => yi - B);

  const { sumA: sumU, sumB: sumV, sumA2: sumU2, sumB2: sumV2, sumAB: sumUV, sxx: suu, syy: svv, sxy: suv } =
    computeSums(u, v);

  const denom = Math.sqrt(suu * svv);
  if (denom === 0) {
    throw new Error('Zero variance in X or Y; Pearson r is undefined');
  }

  const r = Math.max(-1, Math.min(1, suv / denom));

  return {
    value: { r, A, B, sumU, sumV, sumU2, sumV2, sumUV },
    steps: [
      {
        label: 'Shift origin using u = x - A and v = y - B',
        latex: `A = ${fmt(A)},\\; B = ${fmt(B)} \\implies \\sum u = ${fmt(sumU)},\\; \\sum v = ${fmt(sumV)},\\; \\sum u^2 = ${fmt(sumU2)},\\; \\sum v^2 = ${fmt(sumV2)},\\; \\sum uv = ${fmt(sumUV)}`,
        note: 'Pearson r is invariant under change of origin.',
      },
      {
        label: 'Compute r from u and v',
        latex: `r = \\frac{${n}(${fmt(sumUV)}) - (${fmt(sumU)})(${fmt(sumV)})}{\\sqrt{[${n}(${fmt(sumU2)}) - (${fmt(sumU)})^2][${n}(${fmt(sumV2)}) - (${fmt(sumV)})^2]}} = ${fmt(r)}`,
        note: `Correlation coefficient r = ${fmt(r)}.`,
      },
    ],
  };
}

function assignAverageRanks(values: number[]): {
  ranks: number[];
  tieGroups: number[];
} {
  const indexed = values.map((val, idx) => ({ val, idx }));
  indexed.sort((a, b) => a.val - b.val);

  const ranks = new Array<number>(values.length);
  const tieGroups: number[] = [];

  let i = 0;
  while (i < indexed.length) {
    let j = i + 1;
    while (j < indexed.length && indexed[j].val === indexed[i].val) {
      j++;
    }
    const count = j - i;
    // 1-based average rank for positions (i+1) .. j
    const avgRank = (i + 1 + j) / 2;
    for (let k = i; k < j; k++) {
      ranks[indexed[k].idx] = avgRank;
    }
    if (count > 1) {
      tieGroups.push(count);
    }
    i = j;
  }

  return { ranks, tieGroups };
}

export interface SpearmanResult {
  rho: number;
  ranksX: number[];
  ranksY: number[];
  dSquaredSum: number;
  correctionFactor: number;
  hasTies: boolean;
}

export function spearmanRank(
  x: number[],
  y: number[],
): StatResult<SpearmanResult> {
  const n = assertPairedArrays(x, y);
  const { ranks: ranksX, tieGroups: tiesX } = assignAverageRanks(x);
  const { ranks: ranksY, tieGroups: tiesY } = assignAverageRanks(y);

  let dSquaredSum = 0;
  for (let i = 0; i < n; i++) {
    const d = ranksX[i] - ranksY[i];
    dSquaredSum += d * d;
  }

  const allTies = [...tiesX, ...tiesY];
  const hasTies = allTies.length > 0;
  const correctionFactor = allTies.reduce(
    (acc, m) => acc + (m * (m * m - 1)) / 12,
    0,
  );

  const denom = n * (n * n - 1);
  const rho = 1 - (6 * (dSquaredSum + correctionFactor)) / denom;

  const steps: StatStep[] = [
    {
      label: 'Assign ranks R_x and R_y',
      latex: `R_x = [${ranksX.map((r) => fmt(r)).join(', ')}], \\quad R_y = [${ranksY.map((r) => fmt(r)).join(', ')}]`,
      note: hasTies
        ? 'Tied values assigned average ranks.'
        : 'No tied values; distinct ranks assigned.',
    },
    {
      label: 'Compute sum of squared rank differences',
      latex: `\\sum d_i^2 = \\sum (R_x - R_y)^2 = ${fmt(dSquaredSum)}`,
      note: 'Summed squared differences of paired ranks.',
    },
  ];

  if (hasTies) {
    steps.push({
      label: 'Compute tie correction factor CF',
      latex: `\\text{CF} = \\sum \\frac{m(m^2 - 1)}{12} = ${fmt(correctionFactor)}`,
      note: `Tie group sizes: [${allTies.join(', ')}].`,
    });
  }

  steps.push({
    label: "Compute Spearman's rank correlation",
    latex: hasTies
      ? `\\rho = 1 - \\frac{6(\\sum d_i^2 + \\text{CF})}{n(n^2 - 1)} = 1 - \\frac{6(${fmt(dSquaredSum)} + ${fmt(correctionFactor)})}{${n}(${n * n - 1})} = ${fmt(rho)}`
      : `\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6(${fmt(dSquaredSum)})}{${n}(${n * n - 1})} = ${fmt(rho)}`,
    note: `Rank correlation rho = ${fmt(rho)}.`,
  });

  return {
    value: {
      rho,
      ranksX,
      ranksY,
      dSquaredSum,
      correctionFactor,
      hasTies,
    },
    steps,
  };
}

export interface RegressionResult {
  byx: number;
  bxy: number;
  r: number;
  rSquared: number;
  meanX: number;
  meanY: number;
  interceptYonX: number;
  interceptXonY: number;
  lineYonX: string;
  lineXonY: string;
  predictY: (xVal: number) => number;
  predictX: (yVal: number) => number;
  residuals: number[];
  sse: number;
}

export function regressionCoefficients(
  x: number[],
  y: number[],
): StatResult<RegressionResult> {
  const n = assertPairedArrays(x, y);
  const { sumA: sumX, sumB: sumY, sxx, syy, sxy } = computeSums(x, y);

  if (sxx === 0 || syy === 0) {
    throw new Error('Zero variance in X or Y; regression lines are undefined');
  }

  const meanX = sumX / n;
  const meanY = sumY / n;
  const byx = sxy / sxx;
  const bxy = sxy / syy;
  const rSquared = byx * bxy;
  const r = Math.sign(byx) * Math.sqrt(Math.max(0, Math.min(1, rSquared)));

  const interceptYonX = meanY - byx * meanX;
  const interceptXonY = meanX - bxy * meanY;

  const signY = interceptYonX >= 0 ? '+' : '-';
  const signX = interceptXonY >= 0 ? '+' : '-';
  const lineYonX = `y = ${fmt(byx)}x ${signY} ${fmt(Math.abs(interceptYonX))}`;
  const lineXonY = `x = ${fmt(bxy)}y ${signX} ${fmt(Math.abs(interceptXonY))}`;

  const predictY = (xVal: number) => interceptYonX + byx * xVal;
  const predictX = (yVal: number) => interceptXonY + bxy * yVal;

  const residuals = y.map((yi, i) => yi - predictY(x[i]));
  const sse = residuals.reduce((acc, e) => acc + e * e, 0);

  return {
    value: {
      byx,
      bxy,
      r,
      rSquared,
      meanX,
      meanY,
      interceptYonX,
      interceptXonY,
      lineYonX,
      lineXonY,
      predictY,
      predictX,
      residuals,
      sse,
    },
    steps: [
      {
        label: 'Compute means',
        latex: `\\bar{x} = ${fmt(meanX)}, \\quad \\bar{y} = ${fmt(meanY)}`,
        note: 'Both regression lines intersect at (xbar, ybar).',
      },
      {
        label: 'Regression coefficient b_{yx} and line Y on X',
        latex: `b_{yx} = \\frac{${fmt(sxy)}}{${fmt(sxx)}} = ${fmt(byx)} \\implies ${lineYonX}`,
        note: 'Minimizes vertical squared residuals.',
      },
      {
        label: 'Regression coefficient b_{xy} and line X on Y',
        latex: `b_{xy} = \\frac{${fmt(sxy)}}{${fmt(syy)}} = ${fmt(bxy)} \\implies ${lineXonY}`,
        note: 'Minimizes horizontal squared residuals.',
      },
      {
        label: 'Verify r^2 = b_{yx} * b_{xy} and SSE',
        latex: `r^2 = b_{yx} \\cdot b_{xy} = ${fmt(byx)} \\times ${fmt(bxy)} = ${fmt(rSquared)} \\le 1, \\quad \\text{SSE} = \\sum (y_i - \\hat{y}_i)^2 = ${fmt(sse)}`,
        note: `r = ${fmt(r)} matches sign of regression coefficients.`,
      },
    ],
  };
}

export interface LinearEquation {
  a: number;
  b: number;
  c: number;
}

export interface IdentifyRegressionResult {
  meanX: number;
  meanY: number;
  byx: number;
  bxy: number;
  r: number;
  yOnXEquationIndex: 1 | 2;
  xOnYEquationIndex: 1 | 2;
}

export function identifyRegressionLines(
  eq1: LinearEquation,
  eq2: LinearEquation,
): StatResult<IdentifyRegressionResult> {
  const det = eq1.a * eq2.b - eq2.a * eq1.b;
  if (Math.abs(det) < 1e-12) {
    throw new Error('The two lines are parallel or identical; no unique intersection');
  }

  // Solve a1*x + b1*y + c1 = 0 and a2*x + b2*y + c2 = 0
  const meanX = (eq1.b * eq2.c - eq2.b * eq1.c) / det;
  const meanY = (eq1.c * eq2.a - eq2.c * eq1.a) / det;

  const steps: StatStep[] = [
    {
      label: 'Find intersection (xbar, ybar)',
      latex: `\\bar{x} = ${fmt(meanX)}, \\quad \\bar{y} = ${fmt(meanY)}`,
      note: 'Solved the two regression equations simultaneously.',
    },
  ];

  // Assumption 1: eq1 is Y on X (y = (-a1/b1)x - c1/b1), eq2 is X on Y (x = (-b2/a2)y - c2/a2)
  const cand1Byx = eq1.b !== 0 ? -eq1.a / eq1.b : Infinity;
  const cand1Bxy = eq2.a !== 0 ? -eq2.b / eq2.a : Infinity;
  const prod1 = cand1Byx * cand1Bxy;
  const valid1 =
    Number.isFinite(prod1) &&
    prod1 >= 0 &&
    prod1 <= 1 + 1e-9 &&
    cand1Byx * cand1Bxy >= 0;

  let byx: number;
  let bxy: number;
  let yOnXEquationIndex: 1 | 2;
  let xOnYEquationIndex: 1 | 2;

  if (valid1) {
    byx = cand1Byx;
    bxy = cand1Bxy;
    yOnXEquationIndex = 1;
    xOnYEquationIndex = 2;
    steps.push({
      label: 'Check Assumption 1 (Eq 1: Y on X, Eq 2: X on Y)',
      latex: `b_{yx} = ${fmt(byx)},\\; b_{xy} = ${fmt(bxy)},\\; b_{yx} \\cdot b_{xy} = ${fmt(prod1)} \\le 1`,
      note: 'Product is in [0, 1], so Assumption 1 is valid.',
    });
  } else {
    // Assumption 2: eq2 is Y on X, eq1 is X on Y
    const cand2Byx = eq2.b !== 0 ? -eq2.a / eq2.b : Infinity;
    const cand2Bxy = eq1.a !== 0 ? -eq1.b / eq1.a : Infinity;
    const prod2 = cand2Byx * cand2Bxy;

    if (!Number.isFinite(prod2) || prod2 < 0 || prod2 > 1 + 1e-9) {
      throw new Error(
        'Neither assignment yields valid regression coefficients with 0 <= byx * bxy <= 1',
      );
    }

    byx = cand2Byx;
    bxy = cand2Bxy;
    yOnXEquationIndex = 2;
    xOnYEquationIndex = 1;
    steps.push({
      label: 'Swap to Assumption 2 (Eq 2: Y on X, Eq 1: X on Y)',
      latex: `b_{yx} = ${fmt(byx)},\\; b_{xy} = ${fmt(bxy)},\\; b_{yx} \\cdot b_{xy} = ${fmt(prod2)} \\le 1`,
      note: `Assumption 1 failed (product = ${fmt(prod1)}); swapped assignment is valid.`,
    });
  }

  const product = Math.max(0, Math.min(1, byx * bxy));
  const r = (byx < 0 ? -1 : 1) * Math.sqrt(product);

  steps.push({
    label: 'Compute correlation coefficient r',
    latex: `r = ${byx < 0 ? '-' : '+'}\\sqrt{${fmt(byx)} \\times ${fmt(bxy)}} = ${fmt(r)}`,
    note: 'Sign of r matches the sign of byx and bxy.',
  });

  return {
    value: {
      meanX,
      meanY,
      byx,
      bxy,
      r,
      yOnXEquationIndex,
      xOnYEquationIndex,
    },
    steps,
  };
}
