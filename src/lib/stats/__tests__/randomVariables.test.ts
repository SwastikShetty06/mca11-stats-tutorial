import { describe, expect, it } from 'vitest';
import {
  continuousCDF,
  continuousExpectation,
  continuousVariance,
  discreteExpectation,
  jointContinuousIndependenceCheck,
  jointDiscreteAnalysis,
  linearTransformEV,
  simpsonIntegrate,
  solveDiscreteK,
  validateDiscretePMF,
} from '../randomVariables';

describe('validateDiscretePMF', () => {
  it('accepts a valid PMF (Example 4.1)', () => {
    const res = validateDiscretePMF([0, 1, 2, 3], [0.1, 0.2, 0.3, 0.4]);
    expect(res.value.valid).toBe(true);
    expect(res.value.sum).toBeCloseTo(1, 10);
    expect(res.steps.length).toBeGreaterThan(0);
  });

  it('rejects PMF whose probabilities do not sum to 1', () => {
    const res = validateDiscretePMF([1, 2], [0.4, 0.4]);
    expect(res.value.valid).toBe(false);
    expect(res.value.errors.length).toBeGreaterThan(0);
  });

  it('rejects PMF with negative probabilities or length mismatch', () => {
    const neg = validateDiscretePMF([1, 2], [-0.2, 1.2]);
    expect(neg.value.valid).toBe(false);
    expect(neg.value.allNonNegative).toBe(false);

    const mismatch = validateDiscretePMF([1, 2, 3], [0.5, 0.5]);
    expect(mismatch.value.valid).toBe(false);
    expect(mismatch.value.sameLength).toBe(false);
  });
});

describe('discreteExpectation', () => {
  it('computes E[X], E[X^2], Var(X) for Example 4.1', () => {
    const res = discreteExpectation([0, 1, 2, 3], [0.1, 0.2, 0.3, 0.4]);
    expect(res.value.mean).toBeCloseTo(2.0, 10);
    expect(res.value.ex2).toBeCloseTo(5.0, 10);
    expect(res.value.variance).toBeCloseTo(1.0, 10);
    expect(res.value.sd).toBeCloseTo(1.0, 10);
  });

  it('computes moments for a fair 6-sided die', () => {
    const res = discreteExpectation([1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6));
    expect(res.value.mean).toBeCloseTo(3.5, 10);
    expect(res.value.variance).toBeCloseTo(35 / 12, 10);
  });

  it('computes moments for Bernoulli(0.3) and throws on invalid PMF', () => {
    const res = discreteExpectation([0, 1], [0.7, 0.3]);
    expect(res.value.mean).toBeCloseTo(0.3, 10);
    expect(res.value.variance).toBeCloseTo(0.21, 10);
    expect(() => discreteExpectation([0, 1], [0.5, 0.2])).toThrow();
  });
});

describe('linearTransformEV', () => {
  it('transforms E[2X + 3] and Var(2X + 3) on Example 4.1', () => {
    const res = linearTransformEV(2.0, 1.0, 2, 3);
    expect(res.value.mean).toBeCloseTo(7.0, 10);
    expect(res.value.variance).toBeCloseTo(4.0, 10);
    expect(res.value.sd).toBeCloseTo(2.0, 10);
  });

  it('handles negative scaling a = -3, b = 10', () => {
    const res = linearTransformEV(2.0, 1.0, -3, 10);
    expect(res.value.mean).toBeCloseTo(4.0, 10);
    expect(res.value.variance).toBeCloseTo(9.0, 10);
    expect(res.value.sd).toBeCloseTo(3.0, 10);
  });

  it('preserves variance under pure translation (a = 1, b = 5)', () => {
    const res = linearTransformEV(4.0, 2.5, 1, 5);
    expect(res.value.mean).toBeCloseTo(9.0, 10);
    expect(res.value.variance).toBeCloseTo(2.5, 10);
  });
});

describe('solveDiscreteK', () => {
  it('solves k for Example 4.1: weights [1, 2, 3, 4] -> k = 0.1', () => {
    const res = solveDiscreteK([0, 1, 2, 3], [1, 2, 3, 4]);
    expect(res.value.k).toBeCloseTo(0.1, 10);
    expect(res.value.probs[0]).toBeCloseTo(0.1, 10);
    expect(res.value.probs[3]).toBeCloseTo(0.4, 10);
  });

  it('solves uniform weights [1, 1, 1, 1] -> k = 0.25', () => {
    const res = solveDiscreteK([1, 2, 3, 4], [1, 1, 1, 1]);
    expect(res.value.k).toBeCloseTo(0.25, 10);
  });

  it('solves weights [2, 3, 5] -> k = 0.1', () => {
    const res = solveDiscreteK([10, 20, 30], [2, 3, 5]);
    expect(res.value.k).toBeCloseTo(0.1, 10);
    expect(res.value.probs.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
  });
});

describe('simpsonIntegrate', () => {
  it('integrates Example 4.2 PDF 6x(1-x) over [0, 1] to 1', () => {
    const integral = simpsonIntegrate((x) => 6 * x * (1 - x), 0, 1, 100);
    expect(integral).toBeCloseTo(1.0, 8);
  });

  it('integrates x^2 over [0, 1] to 1/3', () => {
    expect(simpsonIntegrate((x) => x * x, 0, 1, 100)).toBeCloseTo(1 / 3, 10);
  });

  it('integrates sin(x) over [0, pi] to 2', () => {
    expect(simpsonIntegrate(Math.sin, 0, Math.PI, 100)).toBeCloseTo(2.0, 7);
  });
});

describe('continuousExpectation', () => {
  it('computes E[X] = 0.5 for Example 4.2: f(x) = 6x(1-x) on [0, 1]', () => {
    const res = continuousExpectation((x) => 6 * x * (1 - x), 0, 1);
    expect(res.value).toBeCloseTo(0.5, 6);
  });

  it('computes E[X] = 5 for U(0, 10)', () => {
    const res = continuousExpectation(() => 0.1, 0, 10);
    expect(res.value).toBeCloseTo(5.0, 6);
  });

  it('computes E[X] = 2/3 for f(x) = 2x on [0, 1]', () => {
    const res = continuousExpectation((x) => 2 * x, 0, 1);
    expect(res.value).toBeCloseTo(2 / 3, 6);
  });
});

describe('continuousVariance', () => {
  it('computes Var(X) = 0.05 for Example 4.2: f(x) = 6x(1-x) on [0, 1]', () => {
    const res = continuousVariance((x) => 6 * x * (1 - x), 0, 1);
    expect(res.value.mean).toBeCloseTo(0.5, 6);
    expect(res.value.ex2).toBeCloseTo(0.3, 6);
    expect(res.value.variance).toBeCloseTo(0.05, 6);
  });

  it('computes Var(X) = 1/12 for U(0, 1)', () => {
    const res = continuousVariance(() => 1, 0, 1);
    expect(res.value.variance).toBeCloseTo(1 / 12, 6);
  });

  it('computes Var(X) = 1/18 for f(x) = 2x on [0, 1]', () => {
    const res = continuousVariance((x) => 2 * x, 0, 1);
    expect(res.value.variance).toBeCloseTo(1 / 18, 6);
  });
});

describe('continuousCDF', () => {
  it('computes P(X <= 0.5) = 0.5 for Example 4.2', () => {
    const res = continuousCDF((x) => 6 * x * (1 - x), 0, 0.5);
    expect(res.value).toBeCloseTo(0.5, 6);
  });

  it('computes F(3) = 0.3 for U(0, 10)', () => {
    const res = continuousCDF(() => 0.1, 0, 3);
    expect(res.value).toBeCloseTo(0.3, 6);
  });

  it('returns 0 when x <= a', () => {
    const res = continuousCDF(() => 0.1, 0, -1);
    expect(res.value).toBe(0);
  });
});

describe('jointDiscreteAnalysis', () => {
  it('verifies independence and Cov(X,Y)=0 for Example 4.3', () => {
    const res = jointDiscreteAnalysis(
      [1, 2],
      [1, 2],
      [
        [0.18, 0.42],
        [0.12, 0.28],
      ]
    );
    expect(res.value.pX[0]).toBeCloseTo(0.6, 8);
    expect(res.value.pX[1]).toBeCloseTo(0.4, 8);
    expect(res.value.pY[0]).toBeCloseTo(0.3, 8);
    expect(res.value.pY[1]).toBeCloseTo(0.7, 8);
    expect(res.value.isIndependent).toBe(true);
    expect(res.value.cov).toBeCloseTo(0, 8);
    expect(res.value.cellChecks).toHaveLength(4);
  });

  it('detects dependence and non-zero covariance', () => {
    const res = jointDiscreteAnalysis(
      [0, 1],
      [0, 1],
      [
        [0.5, 0],
        [0, 0.5],
      ]
    );
    expect(res.value.isIndependent).toBe(false);
    expect(res.value.cov).toBeCloseTo(0.25, 8);
  });

  it('distinguishes Cov = 0 from independence', () => {
    const res = jointDiscreteAnalysis(
      [-1, 0, 1],
      [0, 1],
      [
        [0, 0.25],
        [0.5, 0],
        [0, 0.25],
      ]
    );
    expect(res.value.cov).toBeCloseTo(0, 8);
    expect(res.value.isIndependent).toBe(false);
  });
});

describe('jointContinuousIndependenceCheck', () => {
  it('confirms independence for Example 4.4: f(x,y) = 4xy on [0,1]x[0,1]', () => {
    const res = jointContinuousIndependenceCheck((x, y) => 4 * x * y, [0, 1], [0, 1]);
    expect(res.value.isIndependent).toBe(true);
    expect(res.value.maxError).toBeLessThan(1e-6);
  });

  it('confirms independence for uniform f(x,y) = 0.5 on [0,1]x[0,2]', () => {
    const res = jointContinuousIndependenceCheck(() => 0.5, [0, 1], [0, 2]);
    expect(res.value.isIndependent).toBe(true);
  });

  it('detects dependence for f(x,y) = x + y on [0,1]x[0,1]', () => {
    const res = jointContinuousIndependenceCheck((x, y) => x + y, [0, 1], [0, 1]);
    expect(res.value.isIndependent).toBe(false);
  });
});
