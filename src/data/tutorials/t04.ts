import { TutorialLab } from '../types';
import {
  regressionCoefficients,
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

// Worked Model: Examples 2.1 & 2.2 from MCA11_notes.tex
const modelX = [2, 4, 6, 8, 10];
const modelY = [50, 60, 65, 80, 95];
const modelReg = regressionCoefficients(modelX, modelY);
const modelEstY = modelReg.value.predictY(7);

const ex22 = identifyRegressionLines(
  { a: 8, b: -10, c: 66 },
  { a: 40, b: -18, c: -214 },
);
const ex22SigmaX = 3;
const ex22SigmaY = (ex22.value.byx * ex22SigmaX) / ex22.value.r;

// P1 (easy): Regression slope b_yx
const p1X = [1, 2, 3, 4, 5];
const p1Y = [12, 19, 25, 31, 38];
const p1Reg = regressionCoefficients(p1X, p1Y);

// P2 (easy): Fit Y on X and predict Y at X = 6
const p2X = [1, 2, 3, 4, 5];
const p2Y = [10, 15, 19, 24, 30];
const p2Reg = regressionCoefficients(p2X, p2Y);
const p2PredY = p2Reg.value.predictY(6);

// P3 (medium): Fit X on Y and predict X at Y = 60
const p3X = [10, 20, 30, 40, 50];
const p3Y = [22, 35, 48, 62, 73];
const p3Reg = regressionCoefficients(p3X, p3Y);
const p3PredX = p3Reg.value.predictX(60);

// P4 (medium): Compute Sum of Squared Errors (SSE)
const p4X = [2, 4, 6, 8, 10];
const p4Y = [15, 22, 27, 36, 40];
const p4Reg = regressionCoefficients(p4X, p4Y);

// P5 (exam): Identify regression lines when initial assumption must be swapped
// Eq1: 5x - 2y - 11 = 0, Eq2: 4x - 5y + 5 = 0
// If Eq1 is Y on X -> byx = 2.5; Eq2 is X on Y -> bxy = 1.25 -> product = 3.125 > 1 (invalid!)
// Swap: Eq2 is Y on X -> byx = 0.8; Eq1 is X on Y -> bxy = 0.4 -> product = 0.32 <= 1 (valid!)
const p5Id = identifyRegressionLines(
  { a: 5, b: -2, c: -11 },
  { a: 4, b: -5, c: 5 },
);

// P6 (exam): Example 2.2 style - find sigma_y from two equations and sigma_x
const p6Id = identifyRegressionLines(
  { a: 3, b: -4, c: 10 },
  { a: 12, b: -5, c: -55 },
);
const p6SigmaX = 4;
const p6SigmaY = (p6Id.value.byx * p6SigmaX) / p6Id.value.r;

export const t04: TutorialLab = {
  id: 't04',
  number: 4,
  title: 'Fit Linear Regression and Estimate',
  aim: 'Fit the two least-squares regression lines (Y on X and X on Y), estimate unknown values, evaluate residual SSE, and identify regression lines from given linear equations.',
  prerequisites: [
    {
      moduleId: 'm2',
      topicId: 'm2-t1',
      label: "Karl Pearson's Coefficient of Correlation",
    },
    {
      moduleId: 'm2',
      topicId: 'm2-t3',
      label: 'Linear Regression & Two Lines of Regression',
    },
  ],
  workedModel: {
    id: 't04-model',
    problem:
      'Examples 2.1 & 2.2 (Notes): (A) For X = [2, 4, 6, 8, 10] and Y = [50, 60, 65, 80, 95], fit both regression lines and estimate Y at X = 7. (B) Given 8x - 10y + 66 = 0 and 40x - 18y = 214, find x_bar, y_bar, r, and sigma_y if sigma_x = 3.',
    data: { x: modelX, y: modelY, eq1: { a: 8, b: -10, c: 66 }, eq2: { a: 40, b: -18, c: -214 } },
    steps: [
      {
        title: 'Part A: Means and Regression Line Y on X',
        latex: `\\bar{x} = ${fmt(modelReg.value.meanX)},\\; \\bar{y} = ${fmt(modelReg.value.meanY)},\\; b_{yx} = ${fmt(modelReg.value.byx)} \\implies ${modelReg.value.lineYonX}`,
        explanation: modelReg.steps[1].note,
      },
      {
        title: 'Part A: Regression Line X on Y and Prediction at X = 7',
        latex: `${modelReg.value.lineXonY}, \\quad \\hat{y}(7) = ${fmt(modelReg.value.byx)}(7) + ${fmt(modelReg.value.interceptYonX)} = ${fmt(modelEstY)}`,
        explanation: 'Use Y on X to estimate Y from X.',
      },
      {
        title: 'Part B: Intersection (x_bar, y_bar) and Identification',
        latex: ex22.steps[0].latex + '; \\quad ' + ex22.steps[1].latex,
        explanation: ex22.steps[1].note,
      },
      {
        title: 'Part B: Correlation r and Standard Deviation sigma_y',
        latex: `r = ${fmt(ex22.value.r)}, \\quad \\sigma_y = \\frac{b_{yx}\\sigma_x}{r} = \\frac{${fmt(ex22.value.byx)} \\times 3}{${fmt(ex22.value.r)}} = ${fmt(ex22SigmaY)}`,
        explanation: 'Used b_yx = r * (sigma_y / sigma_x).',
      },
    ],
    finalAnswer: `Part A: ${modelReg.value.lineYonX}, ${modelReg.value.lineXonY}, y_hat(7) = ${fmt(modelEstY)}; Part B: x_bar = ${fmt(ex22.value.meanX)}, y_bar = ${fmt(ex22.value.meanY)}, r = ${fmt(ex22.value.r)}, sigma_y = ${fmt(ex22SigmaY)}`,
    interpretation:
      'Both regression lines always intersect at (x_bar, y_bar), and the product b_yx * b_xy = r^2 <= 1 uniquely identifies which equation is Y on X.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't04-p1',
      difficulty: 'easy',
      question: `For X = [${p1X.join(', ')}] and Y = [${p1Y.join(', ')}], compute the regression coefficient b_{yx} of Y on X.`,
      data: { x: p1X, y: p1Y },
      answer: { value: Number(p1Reg.value.byx.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Compute x_bar, y_bar, S_xx = n*sum(x^2) - (sum x)^2, and S_xy = n*sum(xy) - sum(x)*sum(y).',
        'b_{yx} = S_xy / S_xx.',
        'S_xx = 50 for X = [1, 2, 3, 4, 5].',
      ],
      fullSolutionSteps: p1Reg.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'regression-byx',
    },
    {
      id: 't04-p2',
      difficulty: 'easy',
      question: `Fit the regression line of Y on X for X = [${p2X.join(', ')}] and Y = [${p2Y.join(', ')}], and estimate Y when X = 6.`,
      data: { x: p2X, y: p2Y, predictAtX: 6 },
      answer: { value: Number(p2PredY.toFixed(3)), tolerance: 0.05 },
      hints: [
        `Find b_{yx} = ${fmt(p2Reg.value.byx)} and line ${p2Reg.value.lineYonX}.`,
        'Substitute X = 6 into the Y on X equation.',
        'Check that your prediction is slightly above Y(5) = 30.',
      ],
      fullSolutionSteps: [
        ...p2Reg.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
        {
          title: 'Estimate Y at X = 6',
          latex: `\\hat{y}(6) = ${fmt(p2Reg.value.byx)}(6) + ${fmt(p2Reg.value.interceptYonX)} = ${fmt(p2PredY)}`,
          explanation: 'Evaluated the fitted Y on X regression line at X = 6.',
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'regression-predict-y',
    },
    {
      id: 't04-p3',
      difficulty: 'medium',
      question: `Given X = [${p3X.join(', ')}] and Y = [${p3Y.join(', ')}], fit the regression line of X on Y and estimate X when Y = 60.`,
      data: { x: p3X, y: p3Y, predictAtY: 60 },
      answer: { value: Number(p3PredX.toFixed(3)), tolerance: 0.05 },
      hints: [
        'To estimate X from Y, you MUST use the regression line of X on Y (not Y on X).',
        `Compute b_{xy} = S_xy / S_yy = ${fmt(p3Reg.value.bxy, 4)}.`,
        `Use x - x_bar = b_{xy}(y - y_bar) and substitute y = 60.`,
      ],
      fullSolutionSteps: [
        ...p3Reg.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
        {
          title: 'Estimate X at Y = 60',
          latex: `\\hat{x}(60) = ${fmt(p3Reg.value.bxy)}(60) + ${fmt(p3Reg.value.interceptXonY)} = ${fmt(p3PredX)}`,
          explanation: 'Evaluated the fitted X on Y regression line at Y = 60.',
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'regression-predict-x',
    },
    {
      id: 't04-p4',
      difficulty: 'medium',
      question: `Fit the least-squares line of Y on X for X = [${p4X.join(', ')}] and Y = [${p4Y.join(', ')}], and compute the Sum of Squared Errors SSE = sum((y_i - y_hat_i)^2).`,
      data: { x: p4X, y: p4Y },
      answer: { value: Number(p4Reg.value.sse.toFixed(3)), tolerance: 0.05 },
      hints: [
        `First find the regression line ${p4Reg.value.lineYonX}.`,
        'Compute predicted values y_hat_i for each x_i and residuals e_i = y_i - y_hat_i.',
        'Square each residual and sum them.',
      ],
      fullSolutionSteps: p4Reg.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'regression-sse',
    },
    {
      id: 't04-p5',
      difficulty: 'exam',
      question:
        'Given two regression equations: 5x - 2y - 11 = 0 and 4x - 5y + 5 = 0. Identify the two lines and compute Karl Pearson’s correlation coefficient r.',
      data: { eq1: { a: 5, b: -2, c: -11 }, eq2: { a: 4, b: -5, c: 5 } },
      answer: { value: Number(p5Id.value.r.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Test Eq 1 as Y on X: b_{yx} = 5/2 = 2.5, Eq 2 as X on Y: b_{xy} = 5/4 = 1.25 -> product > 1 (invalid!).',
        'Swap: Eq 2 is Y on X (b_{yx} = 4/5 = 0.8) and Eq 1 is X on Y (b_{xy} = 2/5 = 0.4).',
        'Compute r = +sqrt(0.8 * 0.4).',
      ],
      fullSolutionSteps: p5Id.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'identify-regression-lines',
    },
    {
      id: 't04-p6',
      difficulty: 'exam',
      question:
        'Two regression equations are 3x - 4y + 10 = 0 and 12x - 5y - 55 = 0. If the standard deviation of X is sigma_x = 4, find the standard deviation of Y (sigma_y).',
      data: { eq1: { a: 3, b: -4, c: 10 }, eq2: { a: 12, b: -5, c: -55 }, sigmaX: 4 },
      answer: { value: Number(p6SigmaY.toFixed(3)), tolerance: 0.05 },
      hints: [
        `Identify lines: b_{yx} = ${fmt(p6Id.value.byx)}, b_{xy} = ${fmt(p6Id.value.bxy)}, r = ${fmt(p6Id.value.r)}.`,
        'Use the identity b_{yx} = r * (sigma_y / sigma_x).',
        'Solve for sigma_y = (b_{yx} * sigma_x) / r.',
      ],
      fullSolutionSteps: [
        ...p6Id.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
        {
          title: 'Compute sigma_y',
          latex: `\\sigma_y = \\frac{b_{yx} \\cdot \\sigma_x}{r} = \\frac{${fmt(p6Id.value.byx)} \\times ${p6SigmaX}}{${fmt(p6Id.value.r)}} = ${fmt(p6SigmaY)}`,
          explanation: 'Solved b_yx = r * (sigma_y / sigma_x) for sigma_y.',
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'regression-sigma-y',
    },
  ],
};
