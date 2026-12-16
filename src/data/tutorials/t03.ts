import { TutorialLab } from '../types';
import {
  pearsonDirect,
  pearsonAssumedMean,
  spearmanRank,
  identifyRegressionLines,
} from '../../lib/stats/correlation';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets (all numeric answers derived via src/lib/stats/correlation)
// ============================================================================

// Worked Model: Example 2.1 from MCA11_notes.tex
const modelX = [2, 4, 6, 8, 10];
const modelY = [50, 60, 65, 80, 95];
const modelPearson = pearsonDirect(modelX, modelY);

// P1 (easy): Direct Pearson positive
const p1X = [1, 2, 3, 4, 5];
const p1Y = [10, 14, 18, 22, 26];
const p1Pearson = pearsonDirect(p1X, p1Y);

// P2 (easy): Direct Pearson negative
const p2X = [1, 2, 3, 4, 5];
const p2Y = [40, 35, 28, 22, 15];
const p2Pearson = pearsonDirect(p2X, p2Y);

// P3 (medium): Assumed mean Pearson
const p3X = [102, 104, 106, 108, 110];
const p3Y = [42, 45, 48, 52, 58];
const p3Pearson = pearsonAssumedMean(p3X, p3Y, 106, 48);

// P4 (medium): Example 2.3 Spearman's Rank Correlation with ties (from notes)
const p4X = [10, 15, 15, 20, 25, 30];
const p4Y = [12, 18, 20, 20, 20, 25];
const p4Spearman = spearmanRank(p4X, p4Y);

// P5 (exam): n=6 paired dataset
const p5X = [12, 15, 18, 21, 24, 27];
const p5Y = [32, 38, 40, 47, 50, 56];
const p5Pearson = pearsonDirect(p5X, p5Y);

// P6 (exam): Identifying regression lines to compute r
const p6Id = identifyRegressionLines(
  { a: 6, b: -5, c: 20 },
  { a: 15, b: -8, c: -45 },
);

export const t03: TutorialLab = {
  id: 't03',
  number: 3,
  title: "Karl Pearson's Correlation",
  aim: "Compute Karl Pearson's product-moment correlation coefficient r using both direct and assumed-mean methods, and compare with Spearman's rank correlation when ties occur.",
  prerequisites: [
    {
      moduleId: 'm2',
      topicId: 'm2-t1',
      label: "Karl Pearson's Coefficient of Correlation",
    },
    {
      moduleId: 'm2',
      topicId: 'm2-t2',
      label: "Spearman's Rank Correlation Coefficient",
    },
  ],
  workedModel: {
    id: 't03-model',
    problem:
      'Example 2.1 (Notes): Given study hours (X) and test scores (Y) for n = 5 students: X = [2, 4, 6, 8, 10], Y = [50, 60, 65, 80, 95]. Compute Karl Pearson’s correlation coefficient r.',
    data: { x: modelX, y: modelY },
    steps: modelPearson.steps.map((s) => ({
      title: s.label,
      latex: s.latex,
      explanation: s.note,
    })),
    finalAnswer: `r = ${fmt(modelPearson.value.r, 4)}`,
    interpretation:
      'r is very close to +1, indicating a strong positive linear relationship between study hours and test scores.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't03-p1',
      difficulty: 'easy',
      question: `Compute Karl Pearson's r for CPU cores X = [${p1X.join(', ')}] and throughput Y = [${p1Y.join(', ')}].`,
      data: { x: p1X, y: p1Y },
      answer: { value: Number(p1Pearson.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Compute sum(x), sum(y), sum(x^2), sum(y^2), and sum(xy).',
        'Notice Y increases by a constant +4 whenever X increases by +1.',
        'Exact linear increase implies r = +1.',
      ],
      fullSolutionSteps: p1Pearson.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'pearson-direct',
    },
    {
      id: 't03-p2',
      difficulty: 'easy',
      question: `Find Karl Pearson's r for cache size X = [${p2X.join(', ')}] and page-fault rate Y = [${p2Y.join(', ')}].`,
      data: { x: p2X, y: p2Y },
      answer: { value: Number(p2Pearson.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'As X increases, Y decreases — expect a negative r.',
        'Compute S_xy = n*sum(xy) - sum(x)*sum(y).',
        'Divide S_xy by sqrt(S_xx * S_yy).',
      ],
      fullSolutionSteps: p2Pearson.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'pearson-direct',
    },
    {
      id: 't03-p3',
      difficulty: 'medium',
      question: `Using assumed means A = 106 and B = 48, compute Karl Pearson's r for X = [${p3X.join(', ')}] and Y = [${p3Y.join(', ')}].`,
      data: { x: p3X, y: p3Y, assumedX: 106, assumedY: 48 },
      answer: { value: Number(p3Pearson.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Define u = x - 106 and v = y - 48 to keep numbers small.',
        'Karl Pearson r is invariant under change of origin (r_xy = r_uv).',
        'Apply the Pearson formula to u and v.',
      ],
      fullSolutionSteps: p3Pearson.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'pearson-assumed-mean',
    },
    {
      id: 't03-p4',
      difficulty: 'medium',
      question: `Example 2.3 (Notes): Two judges scored n = 6 projects: X = [${p4X.join(', ')}] and Y = [${p4Y.join(', ')}]. Compute Spearman's rank correlation coefficient rho with tie correction.`,
      data: { x: p4X, y: p4Y },
      answer: { value: Number(p4Spearman.value.rho.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Assign average ranks to tied values (15 in X gets 2.5; 20 in Y gets 4).',
        'Compute correction factor CF = sum(m(m^2 - 1)/12) for m = 2 and m = 3.',
        'rho = 1 - 6*(sum(d^2) + CF) / (n*(n^2 - 1)).',
      ],
      fullSolutionSteps: p4Spearman.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'notes',
      generatorKey: 'spearman-rank',
    },
    {
      id: 't03-p5',
      difficulty: 'exam',
      question: `For n = 6 servers, memory allocation X (GB) = [${p5X.join(', ')}] and response score Y = [${p5Y.join(', ')}]. Calculate Karl Pearson's r.`,
      data: { x: p5X, y: p5Y },
      answer: { value: Number(p5Pearson.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Tabulate x, y, x^2, y^2, and xy for all 6 pairs.',
        'Compute S_xx, S_yy, and S_xy.',
        'Substitute into r = S_xy / sqrt(S_xx * S_yy).',
      ],
      fullSolutionSteps: p5Pearson.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'pearson-direct',
    },
    {
      id: 't03-p6',
      difficulty: 'exam',
      question:
        'Given two regression equations: 6x - 5y + 20 = 0 and 15x - 8y - 45 = 0. Identify which is Y on X and X on Y, and find Karl Pearson’s correlation coefficient r.',
      data: { eq1: { a: 6, b: -5, c: 20 }, eq2: { a: 15, b: -8, c: -45 } },
      answer: { value: Number(p6Id.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Test Eq 1 as Y on X (byx = 6/5 = 1.2) and Eq 2 as X on Y (bxy = 8/15).',
        'Check product byx * bxy = 1.2 * (8/15) = 0.64 <= 1.',
        'Take r = +sqrt(byx * bxy) since both slopes are positive.',
      ],
      fullSolutionSteps: p6Id.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'identify-regression-lines',
    },
  ],
};
