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
      fullSolutionSteps: [
        {
          title: 'Given Paired Data & Sample Size',
          latex: `X = [${p1X.join(', ')}], \\quad Y = [${p1Y.join(', ')}], \\quad n = ${p1X.length}`,
          explanation: 'List the n = 5 paired observations of CPU cores (X) and throughput (Y).',
        },
        {
          title: "Karl Pearson's Direct Formula",
          latex: `r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{\\left[n\\sum x^2 - (\\sum x)^2\\right]\\left[n\\sum y^2 - (\\sum y)^2\\right]}}`,
          explanation: 'Use the computational direct formula S_xy / sqrt(S_xx * S_yy) since X and Y values are small integers.',
        },
        {
          title: 'Table Sums Breakdown',
          latex: `\\sum x = 15,\\; \\sum y = 90,\\; \\sum x^2 = 55,\\; \\sum y^2 = 1780,\\; \\sum xy = 310`,
          explanation: 'Compute x^2 = [1, 4, 9, 16, 25], y^2 = [100, 196, 324, 484, 676], and xy = [10, 28, 54, 88, 130], then sum each column.',
        },
        {
          title: 'Cross-Product & Sum-of-Squares Substitution',
          latex: `S_{xy} = 5(310) - 15(90) = 200,\\; S_{xx} = 5(55) - 15^2 = 50,\\; S_{yy} = 5(1780) - 90^2 = 800`,
          explanation: 'Evaluate S_xy = 1550 - 1350 = 200, S_xx = 275 - 225 = 50, and S_yy = 8900 - 8100 = 800; r = 200 / sqrt(50 * 800) = 200 / 200.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p1Pearson.value.r, 4)}`,
          explanation: `r = ${fmt(p1Pearson.value.r, 4)} indicates a perfect positive linear relationship (Y = 4X + 6).`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Paired Data & Sample Size',
          latex: `X = [${p2X.join(', ')}], \\quad Y = [${p2Y.join(', ')}], \\quad n = ${p2X.length}`,
          explanation: 'List the n = 5 paired observations of cache size (X) and page-fault rate (Y). Notice Y decreases as X increases.',
        },
        {
          title: "Karl Pearson's Direct Formula",
          latex: `r = \\frac{S_{xy}}{\\sqrt{S_{xx} \\cdot S_{yy}}} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{\\left[n\\sum x^2 - (\\sum x)^2\\right]\\left[n\\sum y^2 - (\\sum y)^2\\right]}}`,
          explanation: 'Apply the direct product-moment correlation formula.',
        },
        {
          title: 'Table Sums Breakdown',
          latex: `\\sum x = 15,\\; \\sum y = 140,\\; \\sum x^2 = 55,\\; \\sum y^2 = 4318,\\; \\sum xy = 357`,
          explanation: 'Compute y^2 = [1600, 1225, 784, 484, 225] (sum 4318) and xy = [40, 70, 84, 88, 75] (sum 357).',
        },
        {
          title: 'Cross-Product & Sum-of-Squares Substitution',
          latex: `S_{xy} = 5(357) - 15(140) = -315,\\; S_{xx} = 50,\\; S_{yy} = 5(4318) - 140^2 = 1990 \\implies r = \\frac{-315}{\\sqrt{50 \\times 1990}}`,
          explanation: 'S_xy = 1785 - 2100 = -315, S_yy = 21590 - 19600 = 1990, and sqrt(99500) = 315.4362.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p2Pearson.value.r, 4)}`,
          explanation: `r = ${fmt(p2Pearson.value.r, 4)} shows a near-perfect negative linear correlation: larger cache size strongly reduces page faults.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Shift Origin Using Assumed Means',
          latex: `u_i = x_i - 106 = [-4, -2, 0, 2, 4], \\qquad v_i = y_i - 48 = [-6, -3, 0, 4, 10], \\qquad n = 5`,
          explanation: 'Subtract assumed means A = 106 from X and B = 48 from Y to obtain smaller centered variables u and v.',
        },
        {
          title: 'Assumed-Mean Correlation Formula',
          latex: `r_{xy} = r_{uv} = \\frac{n\\sum uv - (\\sum u)(\\sum v)}{\\sqrt{\\left[n\\sum u^2 - (\\sum u)^2\\right]\\left[n\\sum v^2 - (\\sum v)^2\\right]}}`,
          explanation: 'Karl Pearson’s r is invariant under change of origin (and positive scale), so computing r on (u, v) gives the exact r for (X, Y).',
        },
        {
          title: 'Table Sums on Shifted Variables',
          latex: `\\sum u = 0,\\; \\sum v = 5,\\; \\sum u^2 = 40,\\; \\sum v^2 = 161,\\; \\sum uv = 78`,
          explanation: 'Compute u^2 = [16, 4, 0, 4, 16] (sum 40), v^2 = [36, 9, 0, 16, 100] (sum 161), and uv = [24, 6, 0, 8, 40] (sum 78).',
        },
        {
          title: 'Full Substitution & Intermediate Arithmetic',
          latex: `S_{uv} = 5(78) - 0(5) = 390,\\; S_{uu} = 5(40) - 0 = 200,\\; S_{vv} = 5(161) - 25 = 780 \\implies r = \\frac{390}{\\sqrt{200 \\times 780}}`,
          explanation: 'S_uv = 390, S_uu = 200, S_vv = 780, and sqrt(156000) = 394.9684.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p3Pearson.value.r, 4)}`,
          explanation: `r = ${fmt(p3Pearson.value.r, 4)} indicates a very strong positive linear correlation between X and Y.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Assign Ranks with Averaged Ties',
          latex: `R_X = [1,\\, 2.5,\\, 2.5,\\, 4,\\, 5,\\, 6], \\qquad R_Y = [1,\\, 2,\\, 4,\\, 4,\\, 4,\\, 6], \\qquad n = 6`,
          explanation: 'Rank X and Y in ascending order: in X, two 15s share ranks 2 and 3 (avg 2.5); in Y, three 20s share ranks 3, 4, and 5 (avg 4).',
        },
        {
          title: "Spearman's Tie-Corrected Formula",
          latex: `\\rho = 1 - \\frac{6\\left(\\sum d_i^2 + CF\\right)}{n(n^2 - 1)}, \\qquad CF = \\sum \\frac{m(m^2 - 1)}{12}`,
          explanation: 'When ties occur, add the tie correction factor CF for each tied group of size m to sum(d^2).',
        },
        {
          title: 'Rank Differences & Squared Differences',
          latex: `d_i = R_X - R_Y = [0,\\, 0.5,\\, -1.5,\\, 0,\\, 1,\\, 0] \\implies \\sum d_i^2 = 0 + 0.25 + 2.25 + 0 + 1 + 0 = 3.5`,
          explanation: 'Subtract R_Y from R_X for each project, square the differences, and sum them to get 3.5.',
        },
        {
          title: 'Tie Correction Factor & Full Substitution',
          latex: `CF = \\frac{2(2^2 - 1)}{12} + \\frac{3(3^2 - 1)}{12} = 0.5 + 2 = 2.5 \\implies \\rho = 1 - \\frac{6(3.5 + 2.5)}{6(36 - 1)} = 1 - \\frac{36}{210}`,
          explanation: 'Add CF = 2.5 to sum(d^2) = 3.5 to get 6.0; multiply by 6 to get 36 and divide by 6 * 35 = 210.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\rho = ${fmt(p4Spearman.value.rho, 4)}`,
          explanation: `Spearman’s rank correlation is rho = ${fmt(p4Spearman.value.rho, 4)}, showing strong monotonic agreement between the two judges.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Paired Data & Sample Size',
          latex: `X = [${p5X.join(', ')}], \\quad Y = [${p5Y.join(', ')}], \\quad n = ${p5X.length}`,
          explanation: 'List the n = 6 server observations of memory allocation X (GB) and response score Y.',
        },
        {
          title: "Karl Pearson's Direct Formula",
          latex: `r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{\\left[n\\sum x^2 - (\\sum x)^2\\right]\\left[n\\sum y^2 - (\\sum y)^2\\right]}}`,
          explanation: 'Use the computational direct formula S_xy / sqrt(S_xx * S_yy).',
        },
        {
          title: 'Table Sums Breakdown',
          latex: `\\sum x = 117,\\; \\sum y = 263,\\; \\sum x^2 = 2439,\\; \\sum y^2 = 11913,\\; \\sum xy = 5373`,
          explanation: 'Sum each column across all 6 servers: x^2 sums to 2439, y^2 to 11913, and xy to 5373.',
        },
        {
          title: 'Cross-Product & Sum-of-Squares Substitution',
          latex: `S_{xy} = 6(5373) - 117(263) = 1467,\\; S_{xx} = 6(2439) - 117^2 = 945,\\; S_{yy} = 6(11913) - 263^2 = 2309`,
          explanation: 'S_xy = 32238 - 30771 = 1467, S_xx = 14634 - 13689 = 945, S_yy = 71478 - 69169 = 2309; r = 1467 / sqrt(945 * 2309) = 1467 / 1477.1611.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p5Pearson.value.r, 4)}`,
          explanation: `r = ${fmt(p5Pearson.value.r, 4)} shows an extremely strong positive linear relationship between memory allocation and response score.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Regression Equations',
          latex: `\\text{Eq 1: } 6x - 5y + 20 = 0, \\qquad \\text{Eq 2: } 15x - 8y - 45 = 0`,
          explanation: 'We have two linear regression equations and must identify which is Y on X and which is X on Y.',
        },
        {
          title: 'Consistency Rule for Regression Slopes',
          latex: `r^2 = b_{yx} \\cdot b_{xy} \\le 1, \\qquad \\text{sgn}(r) = \\text{sgn}(b_{yx}) = \\text{sgn}(b_{xy})`,
          explanation: 'Since r^2 cannot exceed 1, the correct assignment must satisfy b_yx * b_xy <= 1 and both slopes must share the same sign.',
        },
        {
          title: 'Test Assignment: Eq 1 as Y on X, Eq 2 as X on Y',
          latex: `\\text{Eq 1: } y = \\frac{6}{5}x + 4 \\implies b_{yx} = \\frac{6}{5} = 1.2; \\qquad \\text{Eq 2: } x = \\frac{8}{15}y + 3 \\implies b_{xy} = \\frac{8}{15}`,
          explanation: 'Solving Eq 1 for y gives slope b_yx = 1.2; solving Eq 2 for x gives slope b_xy = 8/15 = 0.5333. (Reversing them gives 1.5625 > 1, which is impossible.)',
        },
        {
          title: 'Verify Product & Compute r',
          latex: `b_{yx} \\cdot b_{xy} = \\frac{6}{5} \\times \\frac{8}{15} = \\frac{48}{75} = 0.64 \\le 1 \\implies r = +\\sqrt{0.64}`,
          explanation: 'The product 0.64 <= 1 confirms the assignment. Take the positive square root because both regression coefficients are positive.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p6Id.value.r, 4)}`,
          explanation: `Eq 1 is the regression line of Y on X, Eq 2 is X on Y, and Karl Pearson’s correlation coefficient is r = ${fmt(p6Id.value.r, 4)}.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'identify-regression-lines',
    },
  ],
};
