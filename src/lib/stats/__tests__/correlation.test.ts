import { describe, expect, it } from 'vitest';
import {
  identifyRegressionLines,
  pearsonAssumedMean,
  pearsonDirect,
  regressionCoefficients,
  spearmanRank,
} from '../correlation';

describe('MCA11 Notes Examples 2.1, 2.2 & 2.3', () => {
  it('verifies Example 2.1: Karl Pearson r, regression lines, and estimation', () => {
    const x = [2, 4, 6, 8, 10];
    const y = [50, 60, 65, 80, 95];

    const pRes = pearsonDirect(x, y);
    expect(pRes.value.sumX).toBe(30);
    expect(pRes.value.sumY).toBe(350);
    expect(pRes.value.sumX2).toBe(220);
    expect(pRes.value.sumY2).toBe(25750);
    expect(pRes.value.sumXY).toBe(2320);
    expect(pRes.value.r).toBeCloseTo(0.9839, 3);

    const regRes = regressionCoefficients(x, y);
    expect(regRes.value.byx).toBeCloseTo(5.5, 6);
    expect(regRes.value.interceptYonX).toBeCloseTo(37, 6);
    expect(regRes.value.bxy).toBeCloseTo(0.176, 6);
    expect(regRes.value.interceptXonY).toBeCloseTo(-6.32, 2);
    expect(regRes.value.predictY(7)).toBeCloseTo(75.5, 6);
    expect(regRes.value.rSquared).toBeCloseTo(5.5 * 0.176, 6);
  });

  it('verifies Example 2.2: Identifying regression lines from two equations', () => {
    // 8x - 10y + 66 = 0 and 40x - 18y - 214 = 0
    const res = identifyRegressionLines(
      { a: 8, b: -10, c: 66 },
      { a: 40, b: -18, c: -214 },
    );
    expect(res.value.meanX).toBeCloseTo(13, 6);
    expect(res.value.meanY).toBeCloseTo(17, 6);
    expect(res.value.byx).toBeCloseTo(0.8, 6);
    expect(res.value.bxy).toBeCloseTo(0.45, 6);
    expect(res.value.r).toBeCloseTo(0.6, 6);
    expect(res.value.yOnXEquationIndex).toBe(1);
    expect(res.value.xOnYEquationIndex).toBe(2);
  });

  it('verifies Example 2.3: Spearman rank correlation with ties', () => {
    const x = [10, 15, 15, 20, 25, 30];
    const y = [12, 18, 20, 20, 20, 25];

    const res = spearmanRank(x, y);
    expect(res.value.ranksX).toEqual([1, 2.5, 2.5, 4, 5, 6]);
    expect(res.value.ranksY).toEqual([1, 2, 4, 4, 4, 6]);
    expect(res.value.dSquaredSum).toBeCloseTo(3.5, 6);
    expect(res.value.correctionFactor).toBeCloseTo(2.5, 6);
    expect(res.value.rho).toBeCloseTo(0.8286, 4);
  });
});

describe('Correlation and Regression unit tests (3+ per function)', () => {
  it('pearsonDirect handles positive, negative, and zero linear correlation', () => {
    expect(pearsonDirect([1, 2, 3, 4], [2, 4, 6, 8]).value.r).toBeCloseTo(1, 6);
    expect(pearsonDirect([1, 2, 3, 4], [8, 6, 4, 2]).value.r).toBeCloseTo(-1, 6);
    expect(pearsonDirect([-2, -1, 0, 1, 2], [4, 1, 0, 1, 4]).value.r).toBeCloseTo(0, 6);
  });

  it('pearsonAssumedMean matches pearsonDirect for any A and B', () => {
    const x = [102, 104, 106, 108, 110];
    const y = [250, 260, 265, 280, 295];
    const direct = pearsonDirect(x, y).value.r;

    const assumed1 = pearsonAssumedMean(x, y, 106, 265);
    expect(assumed1.value.r).toBeCloseTo(direct, 6);

    const assumed2 = pearsonAssumedMean(x, y, 100, 200);
    expect(assumed2.value.r).toBeCloseTo(direct, 6);

    const assumed3 = pearsonAssumedMean([10, 20, 30], [30, 20, 10], 20, 20);
    expect(assumed3.value.r).toBeCloseTo(-1, 6);
  });

  it('spearmanRank handles no ties, perfect inverse, and multiple ties', () => {
    const noTies = spearmanRank([1, 2, 3, 4, 5], [10, 20, 30, 40, 50]).value;
    expect(noTies.hasTies).toBe(false);
    expect(noTies.rho).toBeCloseTo(1, 6);

    const inverse = spearmanRank([1, 2, 3, 4], [40, 30, 20, 10]).value;
    expect(inverse.rho).toBeCloseTo(-1, 6);

    const tied = spearmanRank([5, 5, 10, 15], [1, 2, 3, 4]).value;
    expect(tied.hasTies).toBe(true);
    expect(tied.correctionFactor).toBeCloseTo(0.5, 6);
    expect(tied.rho).toBeCloseTo(0.9, 6);
  });

  it('regressionCoefficients computes residuals, SSE, and both predictions', () => {
    const perfect = regressionCoefficients([1, 2, 3], [3, 5, 7]).value;
    expect(perfect.byx).toBeCloseTo(2, 6);
    expect(perfect.bxy).toBeCloseTo(0.5, 6);
    expect(perfect.sse).toBeCloseTo(0, 6);
    expect(perfect.predictY(5)).toBeCloseTo(11, 6);
    expect(perfect.predictX(11)).toBeCloseTo(5, 6);

    const neg = regressionCoefficients([1, 2, 3, 4], [10, 8, 6, 4]).value;
    expect(neg.byx).toBeCloseTo(-2, 6);
    expect(neg.bxy).toBeCloseTo(-0.5, 6);
    expect(neg.r).toBeCloseTo(-1, 6);

    const noisy = regressionCoefficients([1, 2, 3, 4], [2, 3, 5, 4]).value;
    expect(noisy.residuals.length).toBe(4);
    expect(noisy.sse).toBeGreaterThan(0);
    expect(noisy.rSquared).toBeCloseTo(noisy.byx * noisy.bxy, 6);
  });

  it('identifyRegressionLines swaps assumptions when needed and handles negative r', () => {
    // Swapped order of Example 2.2
    const swapped = identifyRegressionLines(
      { a: 40, b: -18, c: -214 },
      { a: 8, b: -10, c: 66 },
    ).value;
    expect(swapped.meanX).toBeCloseTo(13, 6);
    expect(swapped.meanY).toBeCloseTo(17, 6);
    expect(swapped.byx).toBeCloseTo(0.8, 6);
    expect(swapped.bxy).toBeCloseTo(0.45, 6);
    expect(swapped.yOnXEquationIndex).toBe(2);

    // Negative correlation lines: y = -0.5x + 10 (0.5x + y - 10 = 0), x = -0.8y + 12 (x + 0.8y - 12 = 0)
    const neg = identifyRegressionLines(
      { a: 0.5, b: 1, c: -10 },
      { a: 1, b: 0.8, c: -12 },
    ).value;
    expect(neg.byx).toBeCloseTo(-0.5, 6);
    expect(neg.bxy).toBeCloseTo(-0.8, 6);
    expect(neg.r).toBeCloseTo(-Math.sqrt(0.4), 6);
  });
});
