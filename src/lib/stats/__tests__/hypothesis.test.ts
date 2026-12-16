import { describe, expect, it } from 'vitest';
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
} from '../hypothesis';

describe('zTestMean', () => {
  it('rejects H0 for large sample mean difference (z = 4)', () => {
    const res = zTestMean({ sampleMean: 52, popMean: 50, popSd: 5, n: 100 });
    expect(res.value.statistic).toBeCloseTo(4, 6);
    expect(res.value.criticalValue).toBeCloseTo(1.96, 2);
    expect(res.value.rejectH0).toBe(true);
  });

  it('fails to reject H0 when |z| < 1.96', () => {
    const res = zTestMean({ sampleMean: 50.5, popMean: 50, popSd: 5, n: 100 });
    expect(res.value.statistic).toBeCloseTo(1, 6);
    expect(res.value.rejectH0).toBe(false);
  });

  it('supports right-tailed test at alpha = 0.05 (crit ≈ 1.645)', () => {
    const res = zTestMean({
      sampleMean: 50.85,
      popMean: 50,
      popSd: 5,
      n: 100,
      alpha: 0.05,
      tail: 'right',
    });
    expect(res.value.statistic).toBeCloseTo(1.7, 6);
    expect(res.value.criticalValue).toBeCloseTo(1.6449, 3);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('zTestTwoMeans', () => {
  it('rejects H0 when two large samples differ significantly', () => {
    const res = zTestTwoMeans({
      mean1: 85,
      mean2: 80,
      sd1: 10,
      sd2: 10,
      n1: 50,
      n2: 50,
    });
    expect(res.value.statistic).toBeCloseTo(2.5, 6);
    expect(res.value.rejectH0).toBe(true);
  });

  it('fails to reject H0 for small difference', () => {
    const res = zTestTwoMeans({
      mean1: 81,
      mean2: 80,
      sd1: 10,
      sd2: 10,
      n1: 50,
      n2: 50,
    });
    expect(res.value.statistic).toBeCloseTo(0.5, 6);
    expect(res.value.rejectH0).toBe(false);
  });

  it('supports left-tailed test', () => {
    const res = zTestTwoMeans({
      mean1: 75,
      mean2: 80,
      sd1: 10,
      sd2: 10,
      n1: 50,
      n2: 50,
      tail: 'left',
    });
    expect(res.value.statistic).toBeCloseTo(-2.5, 6);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('zTestProportion', () => {
  it('rejects fair-coin H0 for 60/100 heads at alpha = 0.05', () => {
    const res = zTestProportion({ pHat: 0.6, p0: 0.5, n: 100 });
    expect(res.value.statistic).toBeCloseTo(2.0, 6);
    expect(res.value.rejectH0).toBe(true);
  });

  it('fails to reject for 52/100 heads', () => {
    const res = zTestProportion({ pHat: 0.52, p0: 0.5, n: 100 });
    expect(res.value.statistic).toBeCloseTo(0.4, 6);
    expect(res.value.rejectH0).toBe(false);
  });

  it('supports right-tailed proportion test', () => {
    const res = zTestProportion({ pHat: 0.59, p0: 0.5, n: 100, tail: 'right' });
    expect(res.value.statistic).toBeCloseTo(1.8, 6);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('zTestTwoProportions', () => {
  it('detects significant difference between p1=0.6 and p2=0.4 (n=100 each)', () => {
    const res = zTestTwoProportions({ p1: 0.6, p2: 0.4, n1: 100, n2: 100 });
    expect(res.value.statistic).toBeCloseTo(2.8284, 3);
    expect(res.value.rejectH0).toBe(true);
  });

  it('returns z = 0 when proportions are equal', () => {
    const res = zTestTwoProportions({ p1: 0.5, p2: 0.5, n1: 100, n2: 100 });
    expect(res.value.statistic).toBe(0);
    expect(res.value.rejectH0).toBe(false);
  });

  it('supports right-tailed test', () => {
    const res = zTestTwoProportions({ p1: 0.6, p2: 0.45, n1: 100, n2: 100, tail: 'right' });
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('tTestOneSample', () => {
  it('matches Example 6.1: n=10, xbar=27, mu0=24, s=5 -> t ≈ 1.897, fail to reject', () => {
    const res = tTestOneSample({
      sampleMean: 27,
      popMean: 24,
      sampleSd: 5,
      n: 10,
      alpha: 0.05,
    });
    expect(res.value.df).toBe(9);
    expect(res.value.statistic).toBeCloseTo(1.897367, 3);
    expect(res.value.criticalValue).toBeCloseTo(2.262, 3);
    expect(res.value.rejectH0).toBe(false);
  });

  it('rejects H0 when sampleMean = 30 in Example 6.1 setup', () => {
    const res = tTestOneSample({ sampleMean: 30, popMean: 24, sampleSd: 5, n: 10 });
    expect(res.value.statistic).toBeCloseTo(3.7947, 3);
    expect(res.value.rejectH0).toBe(true);
  });

  it('rejects H0 in right-tailed test on Example 6.1 data', () => {
    const res = tTestOneSample({
      sampleMean: 27,
      popMean: 24,
      sampleSd: 5,
      n: 10,
      tail: 'right',
    });
    expect(res.value.criticalValue).toBeCloseTo(1.833, 3);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('tTestTwoSample', () => {
  it('returns t = 0 and fails to reject when group means are equal', () => {
    const res = tTestTwoSample({
      mean1: 10,
      mean2: 10,
      sd1: 2,
      sd2: 3,
      n1: 8,
      n2: 10,
    });
    expect(res.value.df).toBe(16);
    expect(res.value.statistic).toBe(0);
    expect(res.value.rejectH0).toBe(false);
  });

  it('detects significant difference between two small samples', () => {
    const res = tTestTwoSample({
      mean1: 88,
      mean2: 80,
      sd1: 4,
      sd2: 5,
      n1: 12,
      n2: 12,
    });
    expect(res.value.df).toBe(22);
    expect(res.value.statistic).toBeCloseTo(4.327, 2);
    expect(res.value.rejectH0).toBe(true);
  });

  it('supports left-tailed two-sample t-test', () => {
    const res = tTestTwoSample({
      mean1: 72,
      mean2: 80,
      sd1: 4,
      sd2: 5,
      n1: 12,
      n2: 12,
      tail: 'left',
    });
    expect(res.value.statistic).toBeLessThan(0);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('tTestPaired', () => {
  it('detects significant paired improvement', () => {
    const res = tTestPaired({
      before: [60, 65, 70, 75, 80],
      after: [68, 72, 78, 82, 88],
    });
    expect(res.value.df).toBe(4);
    expect(res.value.statistic).toBeLessThan(-10);
    expect(res.value.rejectH0).toBe(true);
  });

  it('fails to reject when paired differences fluctuate around zero', () => {
    const res = tTestPaired({
      before: [10, 12, 14, 16, 18],
      after: [11, 11, 15, 15, 18],
    });
    expect(res.value.df).toBe(4);
    expect(res.value.rejectH0).toBe(false);
  });

  it('supports right-tailed paired test (before > after)', () => {
    const res = tTestPaired({
      before: [80, 85, 90, 95, 100],
      after: [70, 74, 82, 84, 90],
      tail: 'right',
    });
    expect(res.value.statistic).toBeGreaterThan(5);
    expect(res.value.rejectH0).toBe(true);
  });
});

describe('chiSquareGoodnessOfFit', () => {
  it('returns chi2 = 0 when observed equals expected', () => {
    const res = chiSquareGoodnessOfFit({
      observed: [20, 20, 20, 20, 20],
      expected: [20, 20, 20, 20, 20],
    });
    expect(res.value.statistic).toBe(0);
    expect(res.value.df).toBe(4);
    expect(res.value.rejectH0).toBe(false);
  });

  it('rejects biased die frequencies', () => {
    const exp = Array(6).fill(100 / 6);
    const res = chiSquareGoodnessOfFit({
      observed: [40, 10, 10, 10, 15, 15],
      expected: exp,
    });
    expect(res.value.df).toBe(5);
    expect(res.value.rejectH0).toBe(true);
  });

  it('fails to reject Mendel 3:1 ratio (740, 260 vs 750, 250)', () => {
    const res = chiSquareGoodnessOfFit({
      observed: [740, 260],
      expected: [750, 250],
    });
    expect(res.value.statistic).toBeCloseTo(0.5333, 3);
    expect(res.value.df).toBe(1);
    expect(res.value.rejectH0).toBe(false);
  });
});

describe('chiSquareIndependence', () => {
  it('matches Example 6.2: OS vs Algorithm preference -> chi2 = 6.25, reject H0', () => {
    const res = chiSquareIndependence({
      observedTable: [
        [30, 10],
        [30, 30],
      ],
      alpha: 0.05,
    });
    expect(res.value.df).toBe(1);
    expect(res.value.statistic).toBeCloseTo(6.25, 6);
    expect(res.value.criticalValue).toBeCloseTo(3.841, 3);
    expect(res.value.rejectH0).toBe(true);
    expect(res.value.expectedTable).toEqual([
      [24, 16],
      [36, 24],
    ]);
  });

  it('returns chi2 = 0 for perfectly proportional table', () => {
    const res = chiSquareIndependence({
      observedTable: [
        [20, 30],
        [40, 60],
      ],
    });
    expect(res.value.statistic).toBeCloseTo(0, 10);
    expect(res.value.rejectH0).toBe(false);
  });

  it('handles 2x3 contingency table with df = 2', () => {
    const res = chiSquareIndependence({
      observedTable: [
        [10, 20, 30],
        [30, 20, 10],
      ],
    });
    expect(res.value.df).toBe(2);
    expect(res.value.rejectH0).toBe(true);
  });
});
