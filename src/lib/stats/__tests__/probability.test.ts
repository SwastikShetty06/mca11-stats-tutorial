import { describe, expect, it } from 'vitest';
import {
  additionTheorem,
  bayesPosterior,
  buildSampleSpace,
  conditionalProbability,
  eventAlgebra,
  independenceCheck,
  multiplicationTheorem,
  totalProbability,
} from '../probability';

describe('MCA11 Notes Examples 3.1 & 3.2', () => {
  it('verifies Example 3.1: Bug solved by independent developers A, B, C', () => {
    const pA = 1 / 2;
    const pB = 1 / 3;
    const pC = 1 / 4;

    const pNotA = 1 - pA;
    const pNotB = 1 - pB;
    const pNotC = 1 - pC;

    // P(A' ∩ B' ∩ C') using multiplicationTheorem for independent events
    const pNotAandNotB = multiplicationTheorem(pNotA, pNotB).value;
    const pNone = multiplicationTheorem(pNotAandNotB, pNotC).value;
    expect(pNone).toBeCloseTo(1 / 4, 6);

    const pSolved = 1 - pNone;
    expect(pSolved).toBeCloseTo(3 / 4, 6);

    // P(A ∪ B) via additionTheorem for independent A, B
    const pAandB = multiplicationTheorem(pA, pB).value;
    const pAorB = additionTheorem(pA, pB, pAandB).value;
    expect(pAorB).toBeCloseTo(2 / 3, 6);

    // (ii) P(exactly one solves) = 11/24
    const pExactlyOne =
      pA * pNotB * pNotC + pNotA * pB * pNotC + pNotA * pNotB * pC;
    expect(pExactlyOne).toBeCloseTo(11 / 24, 6);
  });

  it('verifies Example 3.2: Bayes Theorem for server farm clusters M1, M2, M3', () => {
    const priors = [0.25, 0.35, 0.4];
    const likelihoods = [0.05, 0.04, 0.02];
    const labels = ['M_1', 'M_2', 'M_3'];

    const totalRes = totalProbability(priors, likelihoods);
    expect(totalRes.value).toBeCloseTo(0.0345, 6);

    const bayesRes = bayesPosterior(priors, likelihoods, labels);
    expect(bayesRes.value.totalProb).toBeCloseTo(0.0345, 6);
    expect(bayesRes.value.joints[0]).toBeCloseTo(0.0125, 6);
    expect(bayesRes.value.joints[1]).toBeCloseTo(0.014, 6);
    expect(bayesRes.value.joints[2]).toBeCloseTo(0.008, 6);
    expect(bayesRes.value.posteriors[1]).toBeCloseTo(28 / 69, 6);
    expect(bayesRes.value.posteriors[1]).toBeCloseTo(0.4058, 4);
    expect(
      bayesRes.value.posteriors.reduce((a, b) => a + b, 0),
    ).toBeCloseTo(1, 6);
  });
});

describe('Probability unit tests (3+ per function)', () => {
  it('buildSampleSpace generates exact outcomes for all 5 experiments', () => {
    expect(buildSampleSpace('coin1').value).toEqual(['H', 'T']);
    expect(buildSampleSpace('coin2').value).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(buildSampleSpace('die1').value).toEqual(['1', '2', '3', '4', '5', '6']);
    expect(buildSampleSpace('die2').value.length).toBe(36);
    expect(buildSampleSpace('cards').value.length).toBe(52);
  });

  it('eventAlgebra computes union, intersection, complements, differences, and flags', () => {
    const s = buildSampleSpace('die1').value;

    const r1 = eventAlgebra(s, ['1', '2', '3'], ['3', '4', '5']).value;
    expect(r1.union).toEqual(['1', '2', '3', '4', '5']);
    expect(r1.intersection).toEqual(['3']);
    expect(r1.complementA).toEqual(['4', '5', '6']);
    expect(r1.differenceAB).toEqual(['1', '2']);
    expect(r1.differenceBA).toEqual(['4', '5']);
    expect(r1.isMutuallyExclusive).toBe(false);
    expect(r1.isExhaustive).toBe(false);

    const r2 = eventAlgebra(s, ['1', '3', '5'], ['2', '4', '6']).value;
    expect(r2.isMutuallyExclusive).toBe(true);
    expect(r2.isExhaustive).toBe(true);

    const r3 = eventAlgebra(['H', 'T'], ['H'], []).value;
    expect(r3.union).toEqual(['H']);
    expect(r3.complementB).toEqual(['H', 'T']);
  });

  it('additionTheorem handles overlapping, disjoint, and certain events', () => {
    expect(additionTheorem(0.5, 0.4, 0.2).value).toBeCloseTo(0.7, 6);
    expect(additionTheorem(0.3, 0.5, 0).value).toBeCloseTo(0.8, 6);
    expect(additionTheorem(0.6, 0.4, 0).value).toBeCloseTo(1, 6);
  });

  it('conditionalProbability computes P(A|B) and validates P(B) > 0', () => {
    expect(conditionalProbability(0.15, 0.5).value).toBeCloseTo(0.3, 6);
    expect(conditionalProbability(0.25, 0.25).value).toBeCloseTo(1, 6);
    expect(conditionalProbability(0, 0.4).value).toBe(0);
    expect(() => conditionalProbability(0, 0)).toThrow();
  });

  it('multiplicationTheorem computes joint probabilities', () => {
    expect(multiplicationTheorem(0.5, 0.6).value).toBeCloseTo(0.3, 6);
    expect(multiplicationTheorem(0.25, 0.04).value).toBeCloseTo(0.01, 6);
    expect(multiplicationTheorem(0, 0.9).value).toBe(0);
  });

  it('independenceCheck distinguishes independent vs dependent vs disjoint events', () => {
    expect(independenceCheck(0.5, 0.5, 0.25).value.isIndependent).toBe(true);
    expect(independenceCheck(0.5, 0.4, 0.1).value.isIndependent).toBe(false);
    // Mutually exclusive events with positive probabilities are never independent
    expect(independenceCheck(0.3, 0.4, 0).value.isIndependent).toBe(false);
  });

  it('totalProbability computes P(A) across 3 partitions', () => {
    expect(totalProbability([0.5, 0.5], [0.1, 0.3]).value).toBeCloseTo(0.2, 6);
    expect(totalProbability([0.2, 0.3, 0.5], [0.1, 0.2, 0.4]).value).toBeCloseTo(0.28, 6);
    expect(totalProbability([1], [0.75]).value).toBeCloseTo(0.75, 6);
  });

  it('bayesPosterior computes posteriors for medical screening, binary channel, and 3-urn cases', () => {
    // Rare disease screening: P(D) = 0.01, P(+|D) = 0.99, P(+|D') = 0.05
    const med = bayesPosterior([0.01, 0.99], [0.99, 0.05], ['Disease', 'Healthy']).value;
    expect(med.totalProb).toBeCloseTo(0.0594, 4);
    expect(med.posteriors[0]).toBeCloseTo(0.0099 / 0.0594, 6);

    // Binary symmetric channel
    const bsc = bayesPosterior([0.4, 0.6], [0.9, 0.1]).value;
    expect(bsc.totalProb).toBeCloseTo(0.42, 6);
    expect(bsc.posteriors[0]).toBeCloseTo(0.36 / 0.42, 6);

    // Equal priors
    const eq = bayesPosterior([0.5, 0.5], [0.8, 0.2]).value;
    expect(eq.posteriors[0]).toBeCloseTo(0.8, 6);
    expect(eq.posteriors[1]).toBeCloseTo(0.2, 6);
  });
});
