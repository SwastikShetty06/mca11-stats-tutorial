import { describe, expect, it } from 'vitest';
import {
  bowleySkewness,
  combinedMean,
  combinedSD,
  cvRaw,
  groupedDecile,
  groupedMeanAssumed,
  groupedMeanDirect,
  groupedMeanStepDev,
  groupedMedian,
  groupedMode,
  groupedQuartile,
  groupedVarianceSD,
  karlPearsonSkewness,
  meanDeviation,
  meanDiscrete,
  meanRaw,
  medianDiscrete,
  medianRaw,
  modeDiscrete,
  modeRaw,
  quartileDeviation,
  rangeRaw,
  sdRaw,
  varianceRaw,
} from '../descriptive';
import { GroupedClass } from '../types';

// Example 1.1 & 1.2 dataset from docs/notes/MCA11_notes.tex
const example11Classes: GroupedClass[] = [
  { lower: 0, upper: 10, frequency: 4 },
  { lower: 10, upper: 20, frequency: 6 },
  { lower: 20, upper: 30, frequency: 10 },
  { lower: 30, upper: 40, frequency: 20 },
  { lower: 40, upper: 50, frequency: 6 },
  { lower: 50, upper: 60, frequency: 4 },
];

// Inclusive class intervals dataset (Exam Trap in MCA11_notes.tex)
const inclusiveClasses: GroupedClass[] = [
  { lower: 10, upper: 19, frequency: 5 },
  { lower: 20, upper: 29, frequency: 10 },
  { lower: 30, upper: 39, frequency: 15 },
  { lower: 40, upper: 49, frequency: 10 },
];

// Uniform frequency / simple grouped dataset
const simpleGrouped: GroupedClass[] = [
  { lower: 0, upper: 20, frequency: 5 },
  { lower: 20, upper: 40, frequency: 15 },
  { lower: 40, upper: 60, frequency: 10 },
];

describe('MCA11 Notes Examples 1.1 & 1.2', () => {
  it('verifies Example 1.1: grouped mean, median, mode, SD, CV, Karl Pearson Sk', () => {
    const meanRes = groupedMeanStepDev(example11Classes, 35, 10);
    expect(meanRes.value).toBeCloseTo(31, 6);
    expect(meanRes.steps.length).toBeGreaterThan(0);

    const medianRes = groupedMedian(example11Classes);
    expect(medianRes.value).toBeCloseTo(32.5, 6);

    const modeRes = groupedMode(example11Classes);
    expect(modeRes.value).toBeCloseTo(34.1667, 3);

    const varSdRes = groupedVarianceSD(example11Classes, 35, 10);
    expect(varSdRes.value.mean).toBeCloseTo(31, 6);
    expect(varSdRes.value.sd).toBeCloseTo(12.9615, 3);
    expect(varSdRes.value.cv).toBeCloseTo(41.81, 1);

    const skRes = karlPearsonSkewness({
      mean: meanRes.value,
      mode: modeRes.value,
      sd: varSdRes.value.sd,
    });
    expect(skRes.value.sk).toBeCloseTo(-0.244, 2);
  });

  it('verifies Example 1.2: Q1, Q3, QD, Coeff of QD, and Bowley SB', () => {
    const q1 = groupedQuartile(example11Classes, 1);
    const q2 = groupedQuartile(example11Classes, 2);
    const q3 = groupedQuartile(example11Classes, 3);

    expect(q1.value).toBeCloseTo(22.5, 6);
    expect(q2.value).toBeCloseTo(32.5, 6);
    expect(q3.value).toBeCloseTo(38.75, 6);

    const qdRes = quartileDeviation(q1.value, q3.value);
    expect(qdRes.value.qd).toBeCloseTo(8.125, 6);
    expect(qdRes.value.coeffOfQD).toBeCloseTo(0.265, 3);

    const sbRes = bowleySkewness(q1.value, q2.value, q3.value);
    expect(sbRes.value.sb).toBeCloseTo(-0.2308, 3);
  });
});

describe('Raw data measures', () => {
  it('meanRaw computes arithmetic mean across 3 cases', () => {
    expect(meanRaw([10, 20, 30, 40, 50]).value).toBe(30);
    expect(meanRaw([49, 50, 51]).value).toBe(50);
    expect(meanRaw([2, 4, 6, 8, 10]).value).toBe(6);
  });

  it('medianRaw handles odd, even, and unsorted arrays', () => {
    expect(medianRaw([30, 10, 20]).value).toBe(20);
    expect(medianRaw([10, 40, 20, 30]).value).toBe(25);
    expect(medianRaw([5, 1, 9, 3, 7, 11]).value).toBe(6);
  });

  it('modeRaw handles unimodal, bimodal, and no-mode datasets', () => {
    const uni = modeRaw([1, 2, 2, 3, 4]).value;
    expect(uni.modes).toEqual([2]);
    expect(uni.classification).toBe('unimodal');

    const bi = modeRaw([1, 2, 2, 3, 3, 4]).value;
    expect(bi.modes).toEqual([2, 3]);
    expect(bi.classification).toBe('bimodal');

    const none = modeRaw([10, 20, 30, 40]).value;
    expect(none.modes).toEqual([]);
    expect(none.classification).toBe('no-mode');
  });
});

describe('Discrete frequency measures', () => {
  it('meanDiscrete computes weighted mean across 3 datasets', () => {
    expect(meanDiscrete([10, 20, 30], [2, 5, 3]).value).toBeCloseTo(21, 6);
    expect(meanDiscrete([1, 2, 3, 4], [4, 3, 2, 1]).value).toBeCloseTo(2, 6);
    expect(meanDiscrete([0, 1, 2, 3], [1, 2, 3, 4]).value).toBeCloseTo(2, 6);
  });

  it('medianDiscrete finds median using cumulative frequency', () => {
    expect(medianDiscrete([10, 20, 30], [2, 5, 3]).value).toBe(20);
    expect(medianDiscrete([5, 10, 15, 20], [1, 2, 4, 2]).value).toBe(15);
    expect(medianDiscrete([30, 10, 20], [3, 4, 1]).value).toBe(20);
  });

  it('modeDiscrete handles single and tied discrete modes', () => {
    expect(modeDiscrete([10, 20, 30], [2, 5, 3]).value.modes).toEqual([20]);
    expect(modeDiscrete([1, 2, 3, 4], [5, 8, 8, 2]).value.modes).toEqual([2, 3]);
    expect(modeDiscrete([100, 200], [10, 4]).value.maxFrequency).toBe(10);
  });
});

describe('Grouped data measures', () => {
  it('groupedMeanDirect matches step-deviation and works on inclusive classes', () => {
    expect(groupedMeanDirect(example11Classes).value).toBeCloseTo(31, 6);
    expect(groupedMeanDirect(simpleGrouped).value).toBeCloseTo(33.3333, 4);
    expect(groupedMeanDirect(inclusiveClasses).value).toBeCloseTo(32, 6);
  });

  it('groupedMeanAssumed matches direct mean regardless of assumed mean A', () => {
    expect(groupedMeanAssumed(example11Classes, 25).value).toBeCloseTo(31, 6);
    expect(groupedMeanAssumed(example11Classes, 35).value).toBeCloseTo(31, 6);
    expect(groupedMeanAssumed(simpleGrouped, 30).value).toBeCloseTo(33.3333, 4);
  });

  it('groupedMeanStepDev matches direct mean across datasets', () => {
    expect(groupedMeanStepDev(example11Classes, 25, 10).value).toBeCloseTo(31, 6);
    expect(groupedMeanStepDev(inclusiveClasses, 24.5, 10).value).toBeCloseTo(32, 6);
    expect(groupedMeanStepDev(simpleGrouped, 30, 20).value).toBeCloseTo(33.3333, 4);
  });

  it('groupedMedian handles exclusive and inclusive classes', () => {
    expect(groupedMedian(example11Classes).value).toBeCloseTo(32.5, 6);
    expect(groupedMedian(inclusiveClasses).value).toBeCloseTo(32.8333, 3);
    expect(groupedMedian(simpleGrouped).value).toBeCloseTo(33.3333, 4);
  });

  it('groupedMode handles standard, first-class modal, and inclusive classes', () => {
    expect(groupedMode(example11Classes).value).toBeCloseTo(34.1667, 3);
    expect(groupedMode(inclusiveClasses).value).toBeCloseTo(34.5, 6);
    const firstModal: GroupedClass[] = [
      { lower: 0, upper: 10, frequency: 20 },
      { lower: 10, upper: 20, frequency: 10 },
      { lower: 20, upper: 30, frequency: 5 },
    ];
    expect(groupedMode(firstModal).value).toBeCloseTo(6.6667, 3);
  });

  it('groupedQuartile computes Q1, Q2, Q3 accurately', () => {
    expect(groupedQuartile(inclusiveClasses, 1).value).toBeCloseTo(24.5, 6);
    expect(groupedQuartile(inclusiveClasses, 2).value).toBeCloseTo(32.8333, 3);
    expect(groupedQuartile(simpleGrouped, 3).value).toBeCloseTo(45, 6);
  });

  it('groupedDecile computes D1, D5 (=Median), and D9', () => {
    expect(groupedDecile(example11Classes, 1).value).toBeCloseTo(11.6667, 3);
    expect(groupedDecile(example11Classes, 5).value).toBeCloseTo(32.5, 6);
    expect(groupedDecile(example11Classes, 9).value).toBeCloseTo(48.3333, 3);
  });
});

describe('Dispersion and Skewness measures', () => {
  it('rangeRaw computes range and coefficient of range', () => {
    const r1 = rangeRaw([10, 50, 90]).value;
    expect(r1.range).toBe(80);
    expect(r1.coeffOfRange).toBeCloseTo(0.8, 6);

    const r2 = rangeRaw([5, 5, 5]).value;
    expect(r2.range).toBe(0);
    expect(r2.coeffOfRange).toBe(0);

    const r3 = rangeRaw([12, 4, 28, 16]).value;
    expect(r3.range).toBe(24);
    expect(r3.coeffOfRange).toBeCloseTo(24 / 32, 6);
  });

  it('quartileDeviation computes QD and Coeff of QD', () => {
    expect(quartileDeviation(20, 40).value.qd).toBe(10);
    expect(quartileDeviation(20, 40).value.coeffOfQD).toBeCloseTo(1 / 3, 6);
    expect(quartileDeviation(15, 15).value.qd).toBe(0);
  });

  it('meanDeviation computes MD about mean and median for raw and discrete data', () => {
    const rawMean = meanDeviation([2, 4, 6, 8, 10], 'mean').value;
    expect(rawMean.center).toBe(6);
    expect(rawMean.md).toBeCloseTo(2.4, 6);

    const rawMed = meanDeviation([10, 20, 30, 40, 100], 'median').value;
    expect(rawMed.center).toBe(30);
    expect(rawMed.md).toBeCloseTo(22, 6);

    const disc = meanDeviation([10, 20, 30], 'mean', [2, 6, 2]).value;
    expect(disc.center).toBe(20);
    expect(disc.md).toBeCloseTo(4, 6);
  });

  it('varianceRaw and sdRaw compute population and sample dispersion', () => {
    expect(varianceRaw([2, 4, 6, 8, 10]).value).toBeCloseTo(8, 6);
    expect(varianceRaw([2, 4, 6, 8, 10], true).value).toBeCloseTo(10, 6);
    expect(sdRaw([49, 50, 51]).value).toBeCloseTo(Math.sqrt(2 / 3), 6);
    expect(sdRaw([10, 50, 90]).value).toBeCloseTo(Math.sqrt(3200 / 3), 6);
    expect(sdRaw([5, 5, 5]).value).toBe(0);
  });

  it('cvRaw computes coefficient of variation', () => {
    expect(cvRaw([49, 50, 51]).value).toBeCloseTo(1.633, 2);
    expect(cvRaw([10, 50, 90]).value).toBeCloseTo(65.3197, 2);
    expect(cvRaw([20, 20, 20]).value).toBe(0);
  });

  it('groupedVarianceSD computes variance, sd, mean, cv', () => {
    const r1 = groupedVarianceSD(example11Classes).value;
    expect(r1.sd).toBeCloseTo(12.9615, 3);
    const r2 = groupedVarianceSD(inclusiveClasses).value;
    expect(r2.mean).toBeCloseTo(32, 6);
    expect(r2.variance).toBeCloseTo(93.75, 4);
    const r3 = groupedVarianceSD(simpleGrouped).value;
    expect(r3.mean).toBeCloseTo(33.3333, 4);
  });

  it('combinedMean and combinedSD compute pooled statistics', () => {
    expect(combinedMean(10, 50, 20, 65).value).toBe(60);
    expect(combinedMean(50, 40, 50, 60).value).toBe(50);
    expect(combinedMean(3, 10, 7, 20).value).toBe(17);

    const c1 = combinedSD(50, 40, 4, 50, 60, 4).value;
    expect(c1.combinedMean).toBe(50);
    expect(c1.combinedSD).toBeCloseTo(Math.sqrt(116), 6);

    const c2 = combinedSD(10, 20, 3, 10, 20, 3).value;
    expect(c2.combinedSD).toBeCloseTo(3, 6);

    const c3 = combinedSD(40, 50, 5, 60, 40, 6).value;
    expect(c3.combinedMean).toBe(44);
    expect(c3.d1).toBe(6);
    expect(c3.d2).toBe(-4);
  });

  it('karlPearsonSkewness supports both mode and median formulas', () => {
    const m1 = karlPearsonSkewness({ mean: 50, mode: 45, sd: 5 }).value;
    expect(m1.sk).toBe(1);
    expect(m1.method).toBe('mode');

    const m2 = karlPearsonSkewness({ mean: 50, median: 48, sd: 6 }).value;
    expect(m2.sk).toBe(1);
    expect(m2.method).toBe('median');

    const sym = karlPearsonSkewness({ mean: 30, mode: 30, sd: 4 }).value;
    expect(sym.sk).toBe(0);
    expect(sym.interpretation).toBe('Symmetric');
  });

  it('bowleySkewness computes SB in [-1, 1]', () => {
    expect(bowleySkewness(20, 30, 40).value.sb).toBe(0);
    expect(bowleySkewness(10, 20, 50).value.sb).toBeCloseTo(0.5, 6);
    expect(bowleySkewness(10, 40, 50).value.sb).toBeCloseTo(-0.5, 6);
  });
});
