import { describe, expect, it } from 'vitest';
import {
  binomialCDF,
  binomialPMF,
  binomialStats,
  normalCDF,
  normalIntervalProb,
  normalInverseCDF,
  normalPDF,
  poissonCDF,
  poissonPMF,
  poissonStats,
  standardiseZ,
} from '../distributions';

describe('binomialPMF', () => {
  it('computes P(X = 3) for n = 10, p = 0.5 as 0.1171875', () => {
    const res = binomialPMF(10, 0.5, 3);
    expect(res.value).toBeCloseTo(0.1171875, 10);
  });

  it('computes Example 5.1 individual terms (n = 5, p = 0.1)', () => {
    expect(binomialPMF(5, 0.1, 0).value).toBeCloseTo(0.59049, 5);
    expect(binomialPMF(5, 0.1, 1).value).toBeCloseTo(0.32805, 5);
  });

  it('handles boundary p = 0, r = 0', () => {
    expect(binomialPMF(5, 0, 0).value).toBe(1);
    expect(binomialPMF(5, 1, 5).value).toBe(1);
  });
});

describe('binomialCDF', () => {
  it('computes Example 5.1: P(X <= 1) for B(5, 0.1) ≈ 0.91854', () => {
    const res = binomialCDF(5, 0.1, 1);
    expect(res.value).toBeCloseTo(0.91854, 4);
  });

  it('computes P(X <= 2) for B(4, 0.5) = 11/16', () => {
    expect(binomialCDF(4, 0.5, 2).value).toBeCloseTo(0.6875, 10);
  });

  it('returns 1 at r = n and 0 for r < 0', () => {
    expect(binomialCDF(6, 0.3, 6).value).toBeCloseTo(1, 10);
    expect(binomialCDF(6, 0.3, -1).value).toBe(0);
  });
});

describe('binomialStats', () => {
  it('computes mean = np and var = npq for B(10, 0.5)', () => {
    const res = binomialStats(10, 0.5);
    expect(res.value.mean).toBeCloseTo(5, 10);
    expect(res.value.variance).toBeCloseTo(2.5, 10);
  });

  it('computes stats for Example 5.1: B(5, 0.1)', () => {
    const res = binomialStats(5, 0.1);
    expect(res.value.mean).toBeCloseTo(0.5, 10);
    expect(res.value.variance).toBeCloseTo(0.45, 10);
  });

  it('computes stats for B(100, 0.2)', () => {
    const res = binomialStats(100, 0.2);
    expect(res.value.mean).toBeCloseTo(20, 10);
    expect(res.value.variance).toBeCloseTo(16, 10);
    expect(res.value.sd).toBeCloseTo(4, 10);
  });
});

describe('poissonPMF', () => {
  it('computes P(X = 0) = e^-2 for lambda = 2', () => {
    const res = poissonPMF(2, 0);
    expect(res.value).toBeCloseTo(Math.exp(-2), 10);
  });

  it('computes Example 5.2 (i): lambda = 3, P(X = 0) ≈ 0.0498', () => {
    const res = poissonPMF(3, 0);
    expect(res.value).toBeCloseTo(0.049787, 4);
  });

  it('computes P(X = 1) for lambda = 3 as 3*e^-3', () => {
    expect(poissonPMF(3, 1).value).toBeCloseTo(3 * Math.exp(-3), 10);
  });
});

describe('poissonCDF', () => {
  it('computes Example 5.2 (ii): P(X >= 2) = 1 - P(X <= 1) ≈ 0.8008', () => {
    const pAtMost1 = poissonCDF(3, 1).value;
    expect(1 - pAtMost1).toBeCloseTo(0.80085, 4);
  });

  it('computes P(X <= 0) = e^-2 for lambda = 2', () => {
    expect(poissonCDF(2, 0).value).toBeCloseTo(Math.exp(-2), 10);
  });

  it('returns 0 for r < 0', () => {
    expect(poissonCDF(3, -1).value).toBe(0);
  });
});

describe('poissonStats', () => {
  it('computes mean = variance = lambda for lambda = 3', () => {
    const res = poissonStats(3);
    expect(res.value.mean).toBe(3);
    expect(res.value.variance).toBe(3);
  });

  it('computes sd = 2 for lambda = 4', () => {
    const res = poissonStats(4);
    expect(res.value.sd).toBe(2);
  });

  it('computes mean = variance = 5.5 for lambda = 5.5', () => {
    const res = poissonStats(5.5);
    expect(res.value.mean).toBe(5.5);
    expect(res.value.variance).toBe(5.5);
  });
});

describe('normalPDF', () => {
  it('computes standard normal peak at x = 0 as 1/sqrt(2*pi)', () => {
    expect(normalPDF(0, 0, 1).value).toBeCloseTo(1 / Math.sqrt(2 * Math.PI), 10);
  });

  it('is symmetric around mean', () => {
    expect(normalPDF(60, 70, 10).value).toBeCloseTo(normalPDF(80, 70, 10).value, 10);
  });

  it('computes f(1) for N(0, 1)', () => {
    expect(normalPDF(1, 0, 1).value).toBeCloseTo(Math.exp(-0.5) / Math.sqrt(2 * Math.PI), 10);
  });
});

describe('normalCDF', () => {
  it('computes Phi(1.96) ≈ 0.975', () => {
    expect(normalCDF(1.96, 0, 1).value).toBeCloseTo(0.975, 4);
  });

  it('computes Phi(0) = 0.5', () => {
    expect(normalCDF(0, 0, 1).value).toBeCloseTo(0.5, 10);
  });

  it('computes Phi(-1.96) ≈ 0.025', () => {
    expect(normalCDF(-1.96, 0, 1).value).toBeCloseTo(0.025, 4);
  });
});

describe('normalInverseCDF', () => {
  it('computes Phi^-1(0.975) ≈ 1.96', () => {
    expect(normalInverseCDF(0.975, 0, 1).value).toBeCloseTo(1.959964, 5);
  });

  it('computes median of N(70, 10^2) as 70', () => {
    expect(normalInverseCDF(0.5, 70, 10).value).toBeCloseTo(70, 10);
  });

  it('computes 95th percentile of N(0, 1) ≈ 1.64485', () => {
    expect(normalInverseCDF(0.95, 0, 1).value).toBeCloseTo(1.64485, 4);
  });
});

describe('standardiseZ', () => {
  it('computes z-scores for Example 5.3 (mu = 70, sigma = 10)', () => {
    expect(standardiseZ(60, 70, 10).value).toBeCloseTo(-1, 10);
    expect(standardiseZ(85, 70, 10).value).toBeCloseTo(1.5, 10);
    expect(standardiseZ(90, 70, 10).value).toBeCloseTo(2, 10);
  });
});

describe('normalIntervalProb', () => {
  it('computes Example 5.3 (i): P(60 <= X <= 85) ≈ 0.7745 for N(70, 10^2)', () => {
    const res = normalIntervalProb(60, 85, 70, 10);
    expect(res.value).toBeCloseTo(0.7745, 3);
  });

  it('computes Example 5.3 (ii): P(X > 90) ≈ 0.0228 for N(70, 10^2)', () => {
    const res = normalIntervalProb(90, Infinity, 70, 10);
    expect(res.value).toBeCloseTo(0.02275, 4);
  });

  it('verifies empirical rule P(-1 <= Z <= 1) ≈ 0.6827', () => {
    const res = normalIntervalProb(-1, 1, 0, 1);
    expect(res.value).toBeCloseTo(0.6827, 3);
  });
});
