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
      fullSolutionSteps: [
        {
          title: 'Given Paired Data & Means',
          latex: `X = [${p1X.join(', ')}], \\; Y = [${p1Y.join(', ')}], \\; n = 5, \\; \\bar{x} = \\frac{15}{5} = 3, \\; \\bar{y} = \\frac{125}{5} = 25`,
          explanation: 'List the n = 5 paired observations and compute sample means x_bar = 3 and y_bar = 25.',
        },
        {
          title: 'Regression Coefficient b_{yx} Formula',
          latex: `b_{yx} = \\frac{S_{xy}}{S_{xx}} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}`,
          explanation: 'The slope of the least-squares regression line of Y on X minimizes vertical squared residuals sum((y_i - y_hat_i)^2).',
        },
        {
          title: 'Table Sums Breakdown',
          latex: `\\sum x = 15,\\; \\sum y = 125,\\; \\sum x^2 = 55,\\; \\sum xy = 12 + 38 + 75 + 124 + 190 = 439`,
          explanation: 'Compute x^2 = [1, 4, 9, 16, 25] (sum 55) and xy = [12, 38, 75, 124, 190] (sum 439).',
        },
        {
          title: 'Numerator S_{xy} & Denominator S_{xx}',
          latex: `S_{xy} = 5(439) - 15(125) = 2195 - 1875 = 320, \\qquad S_{xx} = 5(55) - 15^2 = 275 - 225 = 50`,
          explanation: 'Evaluate S_xy = 320 and S_xx = 50, then divide: b_yx = 320 / 50.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `b_{yx} = ${fmt(p1Reg.value.byx)}`,
          explanation: `b_{yx} = ${fmt(p1Reg.value.byx)}, meaning Y increases by ${fmt(p1Reg.value.byx)} units on average for each 1-unit increase in X.`,
          highlight: true,
        },
      ],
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
        {
          title: 'Given Paired Data & Means',
          latex: `X = [${p2X.join(', ')}], \\; Y = [${p2Y.join(', ')}], \\; n = 5, \\; \\bar{x} = \\frac{15}{5} = 3, \\; \\bar{y} = \\frac{98}{5} = 19.6`,
          explanation: 'Compute the sample means x_bar = 3 and y_bar = 19.6 from sum(x) = 15 and sum(y) = 98.',
        },
        {
          title: 'Regression Line Y on X Formula',
          latex: `\\hat{y} = b_{yx}x + a, \\qquad b_{yx} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}, \\qquad a = \\bar{y} - b_{yx}\\bar{x}`,
          explanation: 'Use the Y on X regression line because we are predicting Y from a given X = 6.',
        },
        {
          title: 'Table Sums, Slope & Intercept',
          latex: `\\sum x^2 = 55,\\; \\sum xy = 343 \\implies S_{xy} = 5(343) - 15(98) = 245,\\; S_{xx} = 50 \\implies b_{yx} = \\frac{245}{50} = 4.9`,
          explanation: 'Compute xy = [10, 30, 57, 96, 150] (sum 343), giving S_xy = 245 and b_yx = 4.9. Intercept a = 19.6 - 4.9(3) = 4.9.',
        },
        {
          title: 'Fitted Equation & Substitution at X = 6',
          latex: `${p2Reg.value.lineYonX} \\implies \\hat{y}(6) = ${fmt(p2Reg.value.byx)}(6) + ${fmt(p2Reg.value.interceptYonX)} = 29.4 + 4.9`,
          explanation: 'Substitute X = 6 into the fitted regression line y = 4.9x + 4.9.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\hat{y}(6) = ${fmt(p2PredY)}`,
          explanation: `The estimated value of Y at X = 6 is ${fmt(p2PredY)}, consistent with the upward trend from Y(5) = 30.`,
          highlight: true,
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
        {
          title: 'Given Paired Data & Means',
          latex: `X = [${p3X.join(', ')}], \\; Y = [${p3Y.join(', ')}], \\; n = 5, \\; \\bar{x} = \\frac{150}{5} = 30, \\; \\bar{y} = \\frac{240}{5} = 48`,
          explanation: 'Compute sample means x_bar = 30 and y_bar = 48.',
        },
        {
          title: 'Regression Line X on Y Formula',
          latex: `\\hat{x} - \\bar{x} = b_{xy}(y - \\bar{y}), \\qquad b_{xy} = \\frac{S_{xy}}{S_{yy}} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum y^2 - (\\sum y)^2}`,
          explanation: 'To predict X from Y = 60, we must fit X on Y (minimizing horizontal squared errors in X).',
        },
        {
          title: 'Table Sums & Slope b_{xy}',
          latex: `\\sum y^2 = 13186,\\; \\sum xy = 8490 \\implies S_{xy} = 5(8490) - 150(240) = 6450,\\; S_{yy} = 5(13186) - 240^2 = 8330`,
          explanation: 'S_xy = 42450 - 36000 = 6450 and S_yy = 65930 - 57600 = 8330, so b_xy = 6450 / 8330 = 0.7743.',
        },
        {
          title: 'Fitted Equation & Substitution at Y = 60',
          latex: `${p3Reg.value.lineXonY} \\implies \\hat{x}(60) = ${fmt(p3Reg.value.bxy)}(60) + (${fmt(p3Reg.value.interceptXonY)}) = 30 + 0.7743(60 - 48)`,
          explanation: 'Evaluate x_hat(60) = 30 + 0.77431 * 12 = 30 + 9.2917.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\hat{x}(60) = ${fmt(p3PredX)}`,
          explanation: `At Y = 60, the estimated value of X is ${fmt(p3PredX)}.`,
          highlight: true,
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
      fullSolutionSteps: [
        {
          title: 'Given Data, Means & Table Sums',
          latex: `\\bar{x} = \\frac{30}{5} = 6,\\; \\bar{y} = \\frac{140}{5} = 28,\\; \\sum x^2 = 220,\\; \\sum xy = 968`,
          explanation: 'Compute means x_bar = 6, y_bar = 28, sum(x^2) = 220, and sum(xy) = 968 across the 5 pairs.',
        },
        {
          title: 'Fit Least-Squares Line Y on X',
          latex: `b_{yx} = \\frac{5(968) - 30(140)}{5(220) - 30^2} = \\frac{640}{200} = 3.2, \\quad a = 28 - 3.2(6) = 8.8 \\implies ${p4Reg.value.lineYonX}`,
          explanation: 'Find slope b_yx = 3.2 and intercept a = 8.8, giving y_hat = 3.2x + 8.8.',
        },
        {
          title: 'Predicted Values & Residuals e_i = y_i - \\hat{y}_i',
          latex: `\\hat{y} = [15.2,\\, 21.6,\\, 28.0,\\, 34.4,\\, 40.8] \\implies e_i = [-0.2,\\, 0.4,\\, -1.0,\\, 1.6,\\, -0.8]`,
          explanation: 'Evaluate y_hat_i = 3.2x_i + 8.8 at x = 2, 4, 6, 8, 10 and subtract from observed y_i = [15, 22, 27, 36, 40].',
        },
        {
          title: 'Squared Residuals Summation',
          latex: `SSE = \\sum_{i=1}^{5} e_i^2 = (-0.2)^2 + 0.4^2 + (-1.0)^2 + 1.6^2 + (-0.8)^2 = 0.04 + 0.16 + 1.00 + 2.56 + 0.64`,
          explanation: 'Square each residual and sum all 5 squared errors.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `SSE = ${fmt(p4Reg.value.sse, 3)}`,
          explanation: `The Sum of Squared Errors is SSE = ${fmt(p4Reg.value.sse, 3)}, confirming a very tight linear fit.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Linear Equations',
          latex: `\\text{Eq 1: } 5x - 2y - 11 = 0, \\qquad \\text{Eq 2: } 4x - 5y + 5 = 0`,
          explanation: 'One equation is the regression of Y on X and the other is X on Y; we must determine which is which.',
        },
        {
          title: 'Test Initial Assignment (Eq 1 as Y on X)',
          latex: `b_{yx}^{(1)} = \\frac{5}{2} = 2.5, \\quad b_{xy}^{(1)} = \\frac{5}{4} = 1.25 \\implies b_{yx}^{(1)} \\cdot b_{xy}^{(1)} = 3.125 > 1 \\;(\\text{Invalid!})`,
          explanation: 'Since r^2 = b_yx * b_xy cannot exceed 1, Eq 1 cannot be Y on X and Eq 2 cannot be X on Y.',
        },
        {
          title: 'Swap Assignment (Eq 2 as Y on X, Eq 1 as X on Y)',
          latex: `\\text{Eq 2: } y = \\frac{4}{5}x + 1 \\implies b_{yx} = 0.8; \\qquad \\text{Eq 1: } x = \\frac{2}{5}y + \\frac{11}{5} \\implies b_{xy} = 0.4`,
          explanation: 'Reversing the roles yields slopes b_yx = 0.8 and b_xy = 0.4.',
        },
        {
          title: 'Verify Product & Compute r',
          latex: `b_{yx} \\cdot b_{xy} = 0.8 \\times 0.4 = 0.32 \\le 1 \\implies r = +\\sqrt{0.32}`,
          explanation: 'Product 0.32 <= 1 is valid; take the positive square root because both slopes are positive.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `r = ${fmt(p5Id.value.r, 4)} \\quad (\\text{Y on X: Eq 2, X on Y: Eq 1})`,
          explanation: `Eq 2 (4x - 5y + 5 = 0) is Y on X, Eq 1 (5x - 2y - 11 = 0) is X on Y, and r = ${fmt(p5Id.value.r, 4)}.`,
          highlight: true,
        },
      ],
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
        {
          title: 'Given Regression Equations & \\sigma_x',
          latex: `\\text{Eq 1: } 3x - 4y + 10 = 0, \\qquad \\text{Eq 2: } 12x - 5y - 55 = 0, \\qquad \\sigma_x = 4`,
          explanation: 'Identify the two regression lines first so we know b_yx and r, then solve for sigma_y.',
        },
        {
          title: 'Identify Y on X and X on Y',
          latex: `\\text{Eq 1 (Y on X): } b_{yx} = \\frac{3}{4} = 0.75; \\qquad \\text{Eq 2 (X on Y): } b_{xy} = \\frac{5}{12} \\approx 0.4167`,
          explanation: 'Check product: (3/4)(5/12) = 15/48 = 5/16 = 0.3125 <= 1, so Eq 1 is Y on X and Eq 2 is X on Y.',
        },
        {
          title: 'Compute Correlation Coefficient r',
          latex: `r = +\\sqrt{b_{yx} \\cdot b_{xy}} = \\sqrt{\\frac{5}{16}} = \\frac{\\sqrt{5}}{4} = ${fmt(p6Id.value.r, 4)}`,
          explanation: 'Both slopes are positive, so r is the positive square root of 0.3125.',
        },
        {
          title: 'Solve for \\sigma_y Using Slope Identity',
          latex: `b_{yx} = r \\frac{\\sigma_y}{\\sigma_x} \\implies \\sigma_y = \\frac{b_{yx} \\cdot \\sigma_x}{r} = \\frac{0.75 \\times 4}{${fmt(p6Id.value.r, 4)}} = \\frac{3}{${fmt(p6Id.value.r, 4)}}`,
          explanation: 'Rearrange b_yx = r * (sigma_y / sigma_x) to isolate sigma_y and substitute b_yx = 0.75, sigma_x = 4, and r = 0.5590.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\sigma_y = ${fmt(p6SigmaY, 3)}`,
          explanation: `The standard deviation of Y is sigma_y = ${fmt(p6SigmaY, 3)}.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'regression-sigma-y',
    },
  ],
};
