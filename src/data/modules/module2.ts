import { ModuleMeta } from '../types';
import {
  pearsonDirect,
  pearsonAssumedMean,
  spearmanRank,
  regressionCoefficients,
  identifyRegressionLines,
} from '../../lib/stats/correlation';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets for Module 2 (zero hand-coded answers)
// ============================================================================

// Example 2.1 (Notes): Study hours X vs Test scores Y
const ex21X = [2, 4, 6, 8, 10];
const ex21Y = [50, 60, 65, 80, 95];
const ex21Pearson = pearsonDirect(ex21X, ex21Y);
const ex21Reg = regressionCoefficients(ex21X, ex21Y);
const ex21PredYat7 = ex21Reg.value.predictY(7);

// Example 2.2 (Notes): 8x - 10y + 66 = 0 and 40x - 18y - 214 = 0
const ex22Identify = identifyRegressionLines(
  { a: 8, b: -10, c: 66 },
  { a: 40, b: -18, c: -214 },
);
const ex22SigmaX = 3;
const ex22SigmaY = (ex22Identify.value.byx * ex22SigmaX) / ex22Identify.value.r;

// Example 2.3 (Notes): Spearman's Rank Correlation with ties
const ex23X = [10, 15, 15, 20, 25, 30];
const ex23Y = [12, 18, 20, 20, 20, 25];
const ex23Spearman = spearmanRank(ex23X, ex23Y);

// m2-t1 Practice & Checkpoint
const t1EasyX = [1, 2, 3, 4, 5];
const t1EasyY = [2, 4, 6, 8, 10];
const t1EasyPearson = pearsonDirect(t1EasyX, t1EasyY);

const t1MedX = [100, 102, 104, 106, 108];
const t1MedY = [50, 48, 45, 43, 40];
const t1MedPearson = pearsonAssumedMean(t1MedX, t1MedY, 104, 45);

const t1ExamX = [1, 2, 3, 4, 5, 6];
const t1ExamY = [10, 14, 13, 18, 20, 25];
const t1ExamPearson = pearsonDirect(t1ExamX, t1ExamY);

const t1CheckRFromReg = Math.sqrt(0.8 * 0.45);

// m2-t2 Practice & Checkpoint
const t2EasyX = [1, 2, 3, 4, 5];
const t2EasyY = [1, 3, 2, 5, 4];
const t2EasySpearman = spearmanRank(t2EasyX, t2EasyY);

const t2MedX = [50, 60, 70, 80, 90];
const t2MedY = [90, 80, 70, 60, 50];
const t2MedSpearman = spearmanRank(t2MedX, t2MedY);

const t2ExamX = [12, 18, 18, 24, 30];
const t2ExamY = [40, 50, 55, 55, 70];
const t2ExamSpearman = spearmanRank(t2ExamX, t2ExamY);

const t2CheckTieCF = (3 * (3 * 3 - 1)) / 12;

// m2-t3 Practice & Checkpoint
const t3EasyX = [1, 2, 3, 4, 5];
const t3EasyY = [3, 5, 7, 9, 11];
const t3EasyReg = regressionCoefficients(t3EasyX, t3EasyY);

const t3MedX = [2, 4, 6, 8];
const t3MedY = [10, 14, 22, 26];
const t3MedReg = regressionCoefficients(t3MedX, t3MedY);
const t3MedPredYat5 = t3MedReg.value.predictY(5);

const t3ExamIdentify = identifyRegressionLines(
  { a: 4, b: -5, c: 33 },
  { a: 20, b: -9, c: -107 },
);

const t3CheckReg = regressionCoefficients([1, 2, 3, 4], [2, 5, 6, 9]);

// m2-t4 Self-learning CS Applications
const t4CsX = [20, 40, 60, 80, 100]; // CPU %
const t4CsY = [15, 25, 40, 60, 85];  // Latency ms
const t4CsReg = regressionCoefficients(t4CsX, t4CsY);
const t4CsPred70 = t4CsReg.value.predictY(70);

const t4TrainX = [10, 20, 30, 40, 50]; // Dataset size (k)
const t4TrainY = [72, 78, 83, 87, 90]; // Accuracy %
const t4TrainReg = regressionCoefficients(t4TrainX, t4TrainY);
const t4TrainPred60 = t4TrainReg.value.predictY(60);

const t4MemX = [128, 256, 512, 1024]; // Memory MB
const t4MemY = [4.2, 3.5, 2.6, 1.8];  // Runtime s
const t4MemPearson = pearsonDirect(t4MemX, t4MemY);

export const module2: ModuleMeta = {
  id: 'm2',
  number: 2,
  title: 'Correlation and Regression',
  coCode: 'CO2',
  hours: 6,
  description:
    'Karl Pearson correlation, Spearman rank correlation, linear regression lines, and least squares.',
  topics: [
    // ========================================================================
    // m2-t1: Karl Pearson's Coefficient of Correlation
    // ========================================================================
    {
      id: 'm2-t1',
      moduleId: 'm2',
      title: "Karl Pearson's Coefficient of Correlation",
      coCode: 'CO2',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Measuring Linear Association Between Two Variables',
          bodyMarkdown:
            '**Correlation** quantifies the strength and direction of a linear relationship between two quantitative variables $X$ and $Y$. **Karl Pearson’s coefficient of correlation ($r$)** satisfies $-1 \\le r \\le 1$:\n\n' +
            '- $r = +1$: Perfect positive linear relationship.\n' +
            '- $r = -1$: Perfect negative linear relationship.\n' +
            '- $r = 0$: No *linear* correlation (nonlinear patterns like $y = x^2$ can still have $r = 0$).\n\n' +
            '$r$ is symmetric ($r_{xy} = r_{yx}$) and **independent of change of origin and scale** (if $u = \\frac{x-a}{h}, v = \\frac{y-b}{k}$ with $h,k > 0$, then $r_{xy} = r_{uv}$).',
          analogy:
            'Think of $r$ as a normalized dot product (cosine similarity of centered vectors) between two telemetry metrics like CPU usage and request latency: $+1$ means they move in lockstep, $0$ means linearly unrelated.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: "Karl Pearson's Direct & Covariance Formulas for r",
          latex:
            'r = \\frac{\\text{Cov}(X,Y)}{\\sigma_x \\sigma_y} = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}}',
          variables: [
            { symbol: 'r', meaning: 'Karl Pearson correlation coefficient (-1 <= r <= 1)' },
            { symbol: 'n', meaning: 'Number of paired observations (x_i, y_i)' },
            { symbol: '\\sum x_i, \\sum y_i', meaning: 'Sums of X and Y' },
            { symbol: '\\sum x_i y_i', meaning: 'Sum of cross-products' },
          ],
          whenToUse:
            'Use the direct raw-score form for small/integer values, and the assumed-mean form ($u_i = x_i - A, v_i = y_i - B$) when raw numbers are large.',
          whenNotToUse:
            'Do not use Pearson $r$ for ordinal/ranked data or strongly nonlinear relationships; use Spearman $\\rho$ instead.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Cauchy-Schwarz Guarantees -1 <= r <= 1',
          derivationSteps: [
            {
              latex: 'r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}',
              explanation:
                'This is the inner product of the centered vectors $\\tilde{x}$ and $\\tilde{y}$ divided by their Euclidean norms $\\|\\tilde{x}\\| \\|\\tilde{y}\\|$.',
            },
            {
              latex: '|\\langle \\tilde{x}, \\tilde{y} \\rangle| \\le \\|\\tilde{x}\\| \\|\\tilde{y}\\| \\implies |r| \\le 1',
              explanation:
                'By the Cauchy-Schwarz inequality, $r = \\cos\\theta$ where $\\theta$ is the angle between centered vectors, bounding $r$ strictly in $[-1, 1]$.',
            },
          ],
          intuition:
            'Because $r = \\cos\\theta$, shifting origin does not rotate the centered vectors and positive scaling does not change their angle.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm2-t1-ex1',
          problem:
            'Example 2.1 (Notes): Given study hours ($X$) and test scores ($Y$) for $n=5$ students: $X = [2, 4, 6, 8, 10]$, $Y = [50, 60, 65, 80, 95]$. Compute Karl Pearson’s $r$.',
          data: { x: ex21X, y: ex21Y },
          steps: [
            {
              title: 'Compute Raw-Score Sums',
              latex: `\\sum x = ${ex21Pearson.value.sumX},\\; \\sum y = ${ex21Pearson.value.sumY},\\; \\sum x^2 = ${ex21Pearson.value.sumX2},\\; \\sum y^2 = ${ex21Pearson.value.sumY2},\\; \\sum xy = ${ex21Pearson.value.sumXY}`,
              explanation: 'Tabulate $x^2, y^2, xy$ for all $n=5$ pairs.',
            },
            {
              title: 'Substitute into Direct Formula',
              latex: `r = \\frac{5(2320) - (30)(350)}{\\sqrt{[5(220) - 30^2][5(25750) - 350^2]}} = \\frac{1100}{\\sqrt{200 \\times 6250}} = ${fmt(ex21Pearson.value.r, 4)}`,
              explanation: 'Denominator is $\\sqrt{1250000} \\approx 1118.03$.',
              highlight: true,
            },
          ],
          finalAnswer: `r = ${fmt(ex21Pearson.value.r, 4)} (Very strong positive linear correlation)`,
          interpretation:
            'More study hours are strongly and positively associated with higher test scores.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'ScatterCorrelationLab',
          props: {
            initialX: ex21X,
            initialY: ex21Y,
            title: 'Interactive Scatter Plot & Pearson r Lab',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm2-t1-p1',
              difficulty: 'easy',
              question:
                'Compute Karl Pearson’s $r$ for $X = [1, 2, 3, 4, 5]$ and $Y = [2, 4, 6, 8, 10]$.',
              data: { x: t1EasyX, y: t1EasyY },
              answer: { value: t1EasyPearson.value.r, tolerance: 0.001 },
              hints: [
                'Notice $Y = 2X$ is an exact linear relationship with positive slope.',
                'Verify using $\\sum x=15, \\sum y=30, \\sum xy=110$.',
                'Check $r = \\frac{5(110)-15(30)}{\\sqrt{(5(55)-225)(5(220)-900)}}$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Paired Data and Sample Size',
                  latex: 'X = [1, 2, 3, 4, 5], \\quad Y = [2, 4, 6, 8, 10], \\quad n = 5',
                  explanation: 'We have $n = 5$ paired observations $(x_i, y_i)$.',
                },
                {
                  title: "Select Karl Pearson's Direct Formula",
                  latex: 'r = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}}',
                  explanation:
                    'Because the numbers are small integers, the direct raw-score formula is faster and avoids decimal rounding before the final step.',
                },
                {
                  title: 'Compute Raw Sums and Cross-Products',
                  latex: `\\sum x = ${t1EasyPearson.value.sumX},\\; \\sum y = ${t1EasyPearson.value.sumY},\\; \\sum x^2 = ${t1EasyPearson.value.sumX2},\\; \\sum y^2 = ${t1EasyPearson.value.sumY2},\\; \\sum xy = ${t1EasyPearson.value.sumXY}`,
                  explanation:
                    'Specifically, $\\sum x^2 = 1+4+9+16+25 = 55$, $\\sum y^2 = 4+16+36+64+100 = 220$, and $\\sum xy = 2+8+18+32+50 = 110$.',
                },
                {
                  title: 'Substitute into Formula and Evaluate',
                  latex: 'r = \\frac{5(110) - (15)(30)}{\\sqrt{[5(55) - 15^2][5(220) - 30^2]}} = \\frac{550 - 450}{\\sqrt{(275 - 225)(1100 - 900)}} = \\frac{100}{\\sqrt{50 \\times 200}} = \\frac{100}{100}',
                  explanation: 'Numerator is $100$ and denominator is $\\sqrt{10000} = 100$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `r = ${fmt(t1EasyPearson.value.r)}`,
                  explanation:
                    `Karl Pearson's $r = ${fmt(t1EasyPearson.value.r)}$, indicating a perfect positive linear relationship ($Y = 2X$).`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t1-p2',
              difficulty: 'medium',
              question:
                'Using assumed means $A = 104, B = 45$, compute Karl Pearson’s $r$ for $X = [100, 102, 104, 106, 108]$ and $Y = [50, 48, 45, 43, 40]$.',
              data: { x: t1MedX, y: t1MedY, assumedX: 104, assumedY: 45 },
              answer: { value: t1MedPearson.value.r, tolerance: 0.005 },
              hints: [
                'Compute $u = x - 104 = [-4, -2, 0, 2, 4]$ so $\\sum u = 0$.',
                'Compute $v = y - 45 = [5, 3, 0, -2, -5]$ so $\\sum v = 1$.',
                'Apply Pearson formula on $(u, v)$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Data, Sample Size, and Assumed Means',
                  latex: 'X = [100, 102, 104, 106, 108], \\; Y = [50, 48, 45, 43, 40], \\; n = 5, \\; A = 104, \\; B = 45',
                  explanation:
                    'Because the raw values are around $100$ and $45$, shifting origin via $u_i = x_i - A$ and $v_i = y_i - B$ keeps numbers small without changing $r$.',
                },
                {
                  title: 'State Assumed-Mean Pearson Formula',
                  latex: 'r = \\frac{n\\sum u_i v_i - (\\sum u_i)(\\sum v_i)}{\\sqrt{\\left[n\\sum u_i^2 - (\\sum u_i)^2\\right]\\left[n\\sum v_i^2 - (\\sum v_i)^2\\right]}}',
                  explanation: 'Correlation $r$ is invariant to origin shifts ($u_i = x_i - A, v_i = y_i - B$).',
                },
                {
                  title: 'Compute Shifted Deviations and Sums',
                  latex: `u = [-4, -2, 0, 2, 4] \\implies \\sum u = ${t1MedPearson.value.sumU}, \\; \\sum u^2 = 40; \\quad v = [5, 3, 0, -2, -5] \\implies \\sum v = ${t1MedPearson.value.sumV}, \\; \\sum v^2 = 63, \\; \\sum uv = ${t1MedPearson.value.sumUV}`,
                  explanation:
                    'Cross-products: $(-4)(5)+(-2)(3)+0(0)+2(-2)+4(-5) = -20 - 6 + 0 - 4 - 20 = -50$.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: 'r = \\frac{5(-50) - (0)(1)}{\\sqrt{[5(40) - 0^2][5(63) - 1^2]}} = \\frac{-250}{\\sqrt{200 \\times 314}} = \\frac{-250}{\\sqrt{62800}} \\approx \\frac{-250}{250.5993}',
                  explanation: 'Numerator is $-250$ and denominator is $\\sqrt{62800} \\approx 250.5993$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `r = ${fmt(t1MedPearson.value.r, 4)}`,
                  explanation:
                    `Karl Pearson's $r = ${fmt(t1MedPearson.value.r, 4)}$, showing an almost perfect negative linear correlation between $X$ and $Y$.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm2-t1-p3',
              difficulty: 'exam',
              question:
                'Compute Karl Pearson’s $r$ for $X = [1, 2, 3, 4, 5, 6]$ and $Y = [10, 14, 13, 18, 20, 25]$.',
              data: { x: t1ExamX, y: t1ExamY },
              answer: { value: t1ExamPearson.value.r, tolerance: 0.005 },
              hints: [
                'Compute $\\sum x = 21, \\sum y = 100, \\sum x^2 = 91, \\sum y^2 = 1814, \\sum xy = 398$.',
                'Numerator: $6(398) - 21(100) = 288$.',
                'Denominator: $\\sqrt{(6(91)-441)(6(1814)-10000)}$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Paired Data and Sample Size',
                  latex: 'X = [1, 2, 3, 4, 5, 6], \\quad Y = [10, 14, 13, 18, 20, 25], \\quad n = 6',
                  explanation: 'We have $n = 6$ paired observations $(x_i, y_i)$.',
                },
                {
                  title: "Select Karl Pearson's Direct Formula",
                  latex: 'r = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}}',
                  explanation: 'With small integer $X$ and $Y$ values, the direct raw-score formula is straightforward.',
                },
                {
                  title: 'Compute All Five Raw-Score Sums',
                  latex: `\\sum x = ${t1ExamPearson.value.sumX},\\; \\sum y = ${t1ExamPearson.value.sumY},\\; \\sum x^2 = ${t1ExamPearson.value.sumX2},\\; \\sum y^2 = ${t1ExamPearson.value.sumY2},\\; \\sum xy = ${t1ExamPearson.value.sumXY}`,
                  explanation:
                    'Cross-products: $1(10)+2(14)+3(13)+4(18)+5(20)+6(25) = 10+28+39+72+100+150 = 399$.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: `r = \\frac{6(${t1ExamPearson.value.sumXY}) - 21(100)}{\\sqrt{[6(91) - 21^2][6(1814) - 100^2]}} = \\frac{2394 - 2100}{\\sqrt{(546 - 441)(10884 - 10000)}} = \\frac{294}{\\sqrt{105 \\times 884}} \\approx \\frac{294}{304.6637}`,
                  explanation: 'Numerator is $294$ and denominator is $\\sqrt{92820} \\approx 304.6637$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `r = ${fmt(t1ExamPearson.value.r, 4)}`,
                  explanation:
                    `Karl Pearson's $r = ${fmt(t1ExamPearson.value.r, 4)}$, indicating a very strong positive linear correlation.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Concluding X causes Y whenever |r| is close to 1.',
              why: 'Correlation measures linear association, not causation; a lurking variable may drive both.',
              right: 'State that X and Y have strong linear association, and establish causation only via controlled experiments.',
            },
            {
              wrong: 'Assuming r = 0 means X and Y are completely independent.',
              why: 'r = 0 only means zero LINEAR correlation; Y = X^2 on [-2, 2] has r = 0 yet Y is fully determined by X.',
              right: 'Interpret r = 0 as absence of linear correlation.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm2-t1-c1',
              type: 'mcq',
              question: 'If u = (x - 50)/10 and v = (y - 20)/5, what is the relation between r_xy and r_uv?',
              options: [
                'r_xy = r_uv',
                'r_xy = 2 * r_uv',
                'r_xy = -r_uv',
                'r_xy = 0.5 * r_uv',
              ],
              correctIndex: 0,
              explanation: 'Both scale factors (10 and 5) are positive, and $r$ is independent of origin and positive scale.',
            },
            {
              id: 'm2-t1-c2',
              type: 'numeric',
              question: 'Given b_{yx} = 0.8 and b_{xy} = 0.45, find Karl Pearson correlation r.',
              answer: { value: t1CheckRFromReg, tolerance: 0.005 },
              explanation: `Both regression coefficients are positive, so $r = +\\sqrt{0.8 \\times 0.45} = ${fmt(t1CheckRFromReg)}$.`,
            },
            {
              id: 'm2-t1-c3',
              type: 'mcq',
              question: 'Which range of values is valid for Karl Pearson’s r?',
              options: ['-1 <= r <= 1', '0 <= r <= 1', '-infinity < r < infinity', '-3 <= r <= 3'],
              correctIndex: 0,
              explanation: 'By Cauchy-Schwarz inequality, $-1 \\le r \\le 1$ always.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m2-t2: Spearman's Rank Correlation Coefficient
    // ========================================================================
    {
      id: 'm2-t2',
      moduleId: 'm2',
      title: "Spearman's Rank Correlation Coefficient",
      coCode: 'CO2',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Measuring Monotonic Agreement Using Ranks',
          bodyMarkdown:
            '**Spearman’s rank correlation coefficient ($\\rho$)** is used when data is ordinal (ranks, preferences, judges’ scores) or non-normal/monotonic:\n\n' +
            '- **No Tied Ranks:** $\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}$, where $d_i = R_x(i) - R_y(i)$.\n' +
            '- **With Tied Ranks:** Assign the **average rank** to tied values and add the correction factor $\\text{CF} = \\sum \\frac{m(m^2 - 1)}{12}$ for each tied group of size $m$.',
          analogy:
            'When comparing two search ranking algorithms (say BM25 vs. semantic reranker) on the top-$n$ documents, exact scores differ in scale, so we compare their ranked orderings using Spearman’s $\\rho$.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: "Spearman's Rank Correlation (With and Without Ties)",
          latex:
            '\\rho = 1 - \\frac{6\\left(\\sum d_i^2 + \\text{CF}\\right)}{n(n^2 - 1)}, \\qquad \\text{CF} = \\sum \\frac{m(m^2 - 1)}{12}',
          variables: [
            { symbol: '\\rho', meaning: "Spearman's rank correlation coefficient (-1 <= rho <= 1)" },
            { symbol: 'd_i', meaning: 'Rank difference R_x(i) - R_y(i)' },
            { symbol: '\\sum d_i^2', meaning: 'Sum of squared rank differences' },
            { symbol: 'm', meaning: 'Size of each tied group (CF = 0 if no ties)' },
            { symbol: 'n', meaning: 'Number of paired items' },
          ],
          whenToUse:
            'Use Spearman $\\rho$ for ordinal rankings, monotonic nonlinear relationships, or datasets with severe outliers.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why the Tie Correction Factor Adds m(m^2 - 1)/12',
          derivationSteps: [
            {
              latex: '\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}, \\quad \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}',
              explanation:
                'Applying Pearson’s formula directly to untied integer ranks $1 \\dots n$ simplifies algebraically to $1 - \\frac{6\\sum d_i^2}{n(n^2-1)}$.',
            },
            {
              latex: '\\text{Variance reduction per tie of size } m = \\frac{m(m^2 - 1)}{12}',
              explanation:
                'Replacing $m$ distinct consecutive integers with their average reduces $\\sum R^2$ by $\\frac{m(m^2-1)}{12}$, which CF restores.',
            },
          ],
          intuition:
            'Averaging tied ranks compresses their spread slightly; the correction factor $\\text{CF}$ compensates so $\\rho$ remains exact.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm2-t2-ex1',
          problem:
            'Example 2.3 (Notes): Ranks/scores given by two judges for $n=6$ projects are $X = (10, 15, 15, 20, 25, 30)$ and $Y = (12, 18, 20, 20, 20, 25)$. Compute Spearman’s $\\rho$.',
          data: { x: ex23X, y: ex23Y },
          steps: [
            {
              title: 'Assign Average Ranks',
              latex: `R_x = [${ex23Spearman.value.ranksX.join(', ')}], \\quad R_y = [${ex23Spearman.value.ranksY.join(', ')}]`,
              explanation: 'Tie at $15$ ($m_1=2$, avg rank $2.5$) in $X$; tie at $20$ ($m_2=3$, avg rank $4$) in $Y$.',
            },
            {
              title: 'Compute sum d^2 and Correction Factor',
              latex: `\\sum d_i^2 = ${fmt(ex23Spearman.value.dSquaredSum)}, \\quad \\text{CF} = \\frac{2(4-1)}{12} + \\frac{3(9-1)}{12} = ${fmt(ex23Spearman.value.correctionFactor)}`,
              explanation: 'Differences $d_i = [0, 0.5, -1.5, 0, 1, 0]$ square and sum to $3.5$.',
            },
            {
              title: 'Compute Spearman rho',
              latex: `\\rho = 1 - \\frac{6(3.5 + 2.5)}{6(36 - 1)} = 1 - \\frac{36}{210} = ${fmt(ex23Spearman.value.rho, 4)}`,
              explanation: 'Strong positive rank agreement between the two judges.',
              highlight: true,
            },
          ],
          finalAnswer: `rho = ${fmt(ex23Spearman.value.rho, 4)}`,
          interpretation:
            'The two judges strongly agree on the relative ordering of the 6 projects.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'SpearmanRankTable',
          props: {
            initialX: ex23X,
            initialY: ex23Y,
            title: "Spearman's Rank & Tie Correction Table",
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm2-t2-p1',
              difficulty: 'easy',
              question:
                'Compute Spearman’s $\\rho$ for the ranks $X = [1, 2, 3, 4, 5]$ and $Y = [1, 3, 2, 5, 4]$.',
              data: { x: t2EasyX, y: t2EasyY },
              answer: { value: t2EasySpearman.value.rho, tolerance: 0.005 },
              hints: [
                'No ties exist; $d_i = [0, -1, 1, -1, 1]$.',
                '$\\sum d_i^2 = 4$ and $n(n^2 - 1) = 5(24) = 120$.',
                'Compute $1 - 6(4)/120$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Ranks and Sample Size',
                  latex: `R_x = [${t2EasySpearman.value.ranksX.join(', ')}], \\quad R_y = [${t2EasySpearman.value.ranksY.join(', ')}], \\quad n = 5`,
                  explanation: 'The values are already distinct integer ranks from $1$ to $5$, with no ties ($\\text{CF} = 0$).',
                },
                {
                  title: "Select Spearman's Rank Formula (No Ties)",
                  latex: '\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}, \\quad d_i = R_x(i) - R_y(i)',
                  explanation: 'Because there are no tied ranks, the untied Spearman formula applies directly.',
                },
                {
                  title: 'Compute Rank Differences d_i and Squared Sum',
                  latex: `d_i = [1-1, 2-3, 3-2, 4-5, 5-4] = [0, -1, 1, -1, 1] \\implies \\sum d_i^2 = 0 + 1 + 1 + 1 + 1 = ${t2EasySpearman.value.dSquaredSum}`,
                  explanation: 'Each non-zero difference has magnitude $1$, so $\\sum d_i^2 = 4$.',
                },
                {
                  title: 'Substitute into Formula and Evaluate',
                  latex: '\\rho = 1 - \\frac{6(4)}{5(5^2 - 1)} = 1 - \\frac{24}{5(24)} = 1 - \\frac{24}{120} = 1 - 0.2',
                  explanation: 'Numerator of fraction is $24$ and denominator is $5 \\times 24 = 120$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\rho = ${fmt(t2EasySpearman.value.rho)}`,
                  explanation:
                    `Spearman's rank correlation is $\\rho = ${fmt(t2EasySpearman.value.rho)}$, indicating strong positive monotonic agreement.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t2-p2',
              difficulty: 'medium',
              question:
                'Compute Spearman’s $\\rho$ for $X = [50, 60, 70, 80, 90]$ and $Y = [90, 80, 70, 60, 50]$.',
              data: { x: t2MedX, y: t2MedY },
              answer: { value: t2MedSpearman.value.rho, tolerance: 0.005 },
              hints: [
                '$X$ is strictly increasing while $Y$ is strictly decreasing.',
                '$R_x = [1,2,3,4,5], R_y = [5,4,3,2,1]$, so $\\sum d_i^2 = 16+4+0+4+16 = 40$.',
                'Compute $1 - 6(40)/120$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Data and Assign Ascending Ranks',
                  latex: `R_x = [${t2MedSpearman.value.ranksX.join(', ')}], \\quad R_y = [${t2MedSpearman.value.ranksY.join(', ')}], \\quad n = 5`,
                  explanation:
                    'Rank both $X$ and $Y$ in ascending order: $X$ increases ($1$ to $5$) while $Y$ decreases ($5$ to $1$), with no ties.',
                },
                {
                  title: "Select Spearman's Rank Formula (No Ties)",
                  latex: '\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}, \\quad d_i = R_x(i) - R_y(i)',
                  explanation: 'No tied values exist in either $X$ or $Y$, so $\\text{CF} = 0$.',
                },
                {
                  title: 'Compute Rank Differences d_i and Squared Sum',
                  latex: `d_i = [1-5, 2-4, 3-3, 4-2, 5-1] = [-4, -2, 0, 2, 4] \\implies \\sum d_i^2 = 16 + 4 + 0 + 4 + 16 = ${t2MedSpearman.value.dSquaredSum}`,
                  explanation: 'Squaring each difference and summing gives $\\sum d_i^2 = 40$.',
                },
                {
                  title: 'Substitute into Formula and Evaluate',
                  latex: '\\rho = 1 - \\frac{6(40)}{5(5^2 - 1)} = 1 - \\frac{240}{120} = 1 - 2',
                  explanation: 'Denominator is $5(24) = 120$, and $240 / 120 = 2$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\rho = ${fmt(t2MedSpearman.value.rho)}`,
                  explanation:
                    `Spearman's $\\rho = ${fmt(t2MedSpearman.value.rho)}$, confirming a perfect negative monotonic relationship (ranks are exact reverses).`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t2-p3',
              difficulty: 'exam',
              question:
                'Compute Spearman’s $\\rho$ with ties for $X = [12, 18, 18, 24, 30]$ and $Y = [40, 50, 55, 55, 70]$.',
              data: { x: t2ExamX, y: t2ExamY },
              answer: { value: t2ExamSpearman.value.rho, tolerance: 0.005 },
              hints: [
                'In $X$, $18$ ties twice ($m=2$, avg rank $2.5$). In $Y$, $55$ ties twice ($m=2$, avg rank $3.5$).',
                '$\\text{CF} = 0.5 + 0.5 = 1$.',
                'Compute $\\sum d_i^2$ and plug into the tie-corrected formula with $n=5$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Data and Assign Average Ranks for Ties',
                  latex: `R_x = [${t2ExamSpearman.value.ranksX.join(', ')}], \\quad R_y = [${t2ExamSpearman.value.ranksY.join(', ')}], \\quad n = 5`,
                  explanation:
                    'In $X$, $18$ ties for positions $2$ and $3$ ($m_1=2$, avg rank $2.5$). In $Y$, $55$ ties for positions $3$ and $4$ ($m_2=2$, avg rank $3.5$).',
                },
                {
                  title: "Select Tie-Corrected Spearman's Formula",
                  latex: '\\rho = 1 - \\frac{6\\left(\\sum d_i^2 + \\text{CF}\\right)}{n(n^2 - 1)}, \\qquad \\text{CF} = \\sum \\frac{m(m^2 - 1)}{12}',
                  explanation: 'Tie correction $\\text{CF}$ is required because averaging tied ranks compresses $\\sum R^2$.',
                },
                {
                  title: 'Compute sum d^2 and Correction Factor CF',
                  latex: `d_i = [0, 0.5, -1, 0.5, 0] \\implies \\sum d_i^2 = 0 + 0.25 + 1 + 0.25 + 0 = ${fmt(t2ExamSpearman.value.dSquaredSum)}, \\quad \\text{CF} = \\frac{2(4-1)}{12} + \\frac{2(4-1)}{12} = 0.5 + 0.5 = ${fmt(t2ExamSpearman.value.correctionFactor)}`,
                  explanation: 'Each tie group of size $m=2$ contributes $2(3)/12 = 0.5$, giving $\\text{CF} = 1$.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: `\\rho = 1 - \\frac{6(${fmt(t2ExamSpearman.value.dSquaredSum)} + ${fmt(t2ExamSpearman.value.correctionFactor)})}{5(5^2 - 1)} = 1 - \\frac{6(2.5)}{120} = 1 - \\frac{15}{120} = 1 - 0.125`,
                  explanation: 'Numerator is $6 \\times 2.5 = 15$ and denominator is $5 \\times 24 = 120$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\rho = ${fmt(t2ExamSpearman.value.rho, 4)}`,
                  explanation:
                    `Tie-corrected Spearman's $\\rho = ${fmt(t2ExamSpearman.value.rho, 4)}$, indicating strong positive rank agreement.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Assigning arbitrary distinct ranks (e.g. 2 and 3) to tied values.',
              why: 'Arbitrary tie-breaking depends on row order and biases sum d^2.',
              right: 'Always assign the average of the occupied positions and add CF = m(m^2 - 1)/12.',
            },
            {
              wrong: 'Forgetting to sort one variable in the same direction (both ascending or both descending).',
              why: 'Ranking X ascending and Y descending flips the sign of rho.',
              right: 'Rank both X and Y in ascending order (or both in descending order).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm2-t2-c1',
              type: 'mcq',
              question: 'If three items tie for ranks 2, 3, and 4, what rank is assigned to each?',
              options: ['3', '2', '4', '3.5'],
              correctIndex: 0,
              explanation: 'Average rank is $(2 + 3 + 4)/3 = 3$.',
            },
            {
              id: 'm2-t2-c2',
              type: 'numeric',
              question: 'What is the tie correction factor m(m^2 - 1)/12 for a single tied group of size m = 3?',
              answer: { value: t2CheckTieCF, tolerance: 0.01 },
              explanation: `$3(9 - 1)/12 = 24/12 = ${fmt(t2CheckTieCF)}$.`,
            },
            {
              id: 'm2-t2-c3',
              type: 'mcq',
              question: 'When is Spearman’s rho preferred over Karl Pearson’s r?',
              options: [
                'When data consists of ordinal ranks or has strong outliers',
                'When computing the slope of a least-squares line',
                'When finding the intersection of two regression lines',
                'Only when n > 100',
              ],
              correctIndex: 0,
              explanation: 'Spearman $\\rho$ works on ranks and resists outliers.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m2-t3: Linear Regression & Two Lines of Regression
    // ========================================================================
    {
      id: 'm2-t3',
      moduleId: 'm2',
      title: 'Linear Regression & Two Lines of Regression',
      coCode: 'CO2',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Method of Least Squares & Why Two Regression Lines Exist',
          bodyMarkdown:
            '**Regression** establishes a linear equation to predict one variable from another:\n\n' +
            '- **Line of $Y$ on $X$:** $y - \\bar{y} = b_{yx}(x - \\bar{x})$, minimizing **vertical** squared errors $\\sum (y_i - \\hat{y}_i)^2$.\n' +
            '- **Line of $X$ on $Y$:** $x - \\bar{x} = b_{xy}(y - \\bar{y})$, minimizing **horizontal** squared errors $\\sum (x_i - \\hat{x}_i)^2$.\n\n' +
            'Both lines always intersect at $(\\bar{x}, \\bar{y})$. They coincide only when $r = \\pm 1$ and are perpendicular ($90^\\circ$) when $r = 0$. Crucially, $b_{yx}, b_{xy}, r$ share the **same sign**, and $b_{yx} \\cdot b_{xy} = r^2 \\le 1$.',
          analogy:
            'In ML, Ordinary Least Squares (OLS) for predicting $Y$ from $X$ minimizes vertical MSE loss; swapping the target to predict $X$ from $Y$ minimizes horizontal loss, yielding a different line unless data is noiseless ($|r|=1$).',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Regression Coefficients (byx, bxy) & Two Lines of Regression',
          latex:
            'b_{yx} = r\\frac{\\sigma_y}{\\sigma_x} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}, \\qquad b_{xy} = r\\frac{\\sigma_x}{\\sigma_y} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum y^2 - (\\sum y)^2}',
          variables: [
            { symbol: 'b_{yx}', meaning: 'Regression coefficient of Y on X (slope for predicting Y)' },
            { symbol: 'b_{xy}', meaning: 'Regression coefficient of X on Y (slope for predicting X)' },
            { symbol: '(\\bar{x}, \\bar{y})', meaning: 'Intersection point of both regression lines' },
            { symbol: 'r^2', meaning: 'Coefficient of determination = byx * bxy <= 1' },
          ],
          whenToUse:
            'Use $Y$ on $X$ ($b_{yx}$) to predict $Y$ from $X$; use $X$ on $Y$ ($b_{xy}$) to predict $X$ from $Y$.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Deriving the Normal Equations via Calculus',
          derivationSteps: [
            {
              latex: '\\text{SSE}(a, b) = \\sum_{i=1}^{n} (y_i - a - bx_i)^2',
              explanation:
                'To fit $y = a + bx$, minimize the sum of squared vertical residuals.',
            },
            {
              latex: '\\frac{\\partial \\text{SSE}}{\\partial a} = 0 \\implies \\sum y_i = na + b\\sum x_i, \\qquad \\frac{\\partial \\text{SSE}}{\\partial b} = 0 \\implies \\sum x_i y_i = a\\sum x_i + b\\sum x_i^2',
              explanation:
                'Setting partial derivatives to zero yields the two Normal Equations, whose solution gives $b = b_{yx}$ and $a = \\bar{y} - b_{yx}\\bar{x}$.',
            },
          ],
          intuition:
            'Because $\\frac{\\partial \\text{SSE}}{\\partial a} = 0$, the regression line is forced to pass through the centroid $(\\bar{x}, \\bar{y})$.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'm2-t3-ex1',
          problem:
            'Examples 2.1 & 2.2 (Notes): (A) From Example 2.1 ($X=[2,4,6,8,10], Y=[50,60,65,80,95]$), find both regression lines and estimate $Y$ when $X=7$. (B) Given two regression equations $8x - 10y + 66 = 0$ and $40x - 18y = 214$, find $\\bar{x}, \\bar{y}, r$, and $\\sigma_y$ if $\\sigma_x = 3$.',
          data: { x: ex21X, y: ex21Y },
          steps: [
            {
              title: 'Part A: Regression Lines & Prediction (Example 2.1)',
              latex: `b_{yx} = ${fmt(ex21Reg.value.byx)} \\implies ${ex21Reg.value.lineYonX}, \\quad b_{xy} = ${fmt(ex21Reg.value.bxy)} \\implies ${ex21Reg.value.lineXonY}, \\quad \\hat{y}(7) = ${fmt(ex21PredYat7)}`,
              explanation: 'Computed $b_{yx} = 1100/200 = 5.5$ and $b_{xy} = 1100/6250 = 0.176$.',
            },
            {
              title: 'Part B: Intersection (Example 2.2)',
              latex: `\\bar{x} = ${fmt(ex22Identify.value.meanX)}, \\quad \\bar{y} = ${fmt(ex22Identify.value.meanY)}`,
              explanation: 'Solved $8\\bar{x} - 10\\bar{y} = -66$ and $40\\bar{x} - 18\\bar{y} = 214$ simultaneously.',
            },
            {
              title: 'Part B: Identify Lines, r, and sigma_y',
              latex: `b_{yx} = ${fmt(ex22Identify.value.byx)},\\; b_{xy} = ${fmt(ex22Identify.value.bxy)} \\implies b_{yx}b_{xy} = ${fmt(ex22Identify.value.byx * ex22Identify.value.bxy)} \\le 1 \\implies r = ${fmt(ex22Identify.value.r)},\\; \\sigma_y = ${fmt(ex22SigmaY)}`,
              explanation: 'Eq. 1 is $Y$ on $X$ and Eq. 2 is $X$ on $Y$; $\\sigma_y = b_{yx}\\sigma_x / r = 0.8(3)/0.6 = 4$.',
              highlight: true,
            },
          ],
          finalAnswer: `Ex 2.1: y = 5.5x + 37, y_hat(7) = ${fmt(ex21PredYat7)} | Ex 2.2: xbar = ${fmt(ex22Identify.value.meanX)}, ybar = ${fmt(ex22Identify.value.meanY)}, r = ${fmt(ex22Identify.value.r)}, sigma_y = ${fmt(ex22SigmaY)}`,
          interpretation:
            'Always verify $0 \\le b_{yx} \\cdot b_{xy} \\le 1$ when identifying which equation is $Y$ on $X$.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'RegressionLab',
          props: {
            initialX: ex21X,
            initialY: ex21Y,
            title: 'Interactive Two-Line Regression & Residuals Lab',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm2-t3-p1',
              difficulty: 'easy',
              question:
                'For $X = [1, 2, 3, 4, 5]$ and $Y = [3, 5, 7, 9, 11]$, find the regression coefficient $b_{yx}$.',
              data: { x: t3EasyX, y: t3EasyY },
              answer: { value: t3EasyReg.value.byx, tolerance: 0.01 },
              hints: [
                'Notice $Y = 2X + 1$.',
                'Compute $b_{yx} = \\frac{n\\sum xy - \\sum x \\sum y}{n\\sum x^2 - (\\sum x)^2}$.',
                'Since all points lie on $y = 2x + 1$, $b_{yx}$ equals the slope.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: 'X = [1, 2, 3, 4, 5], \\quad Y = [3, 5, 7, 9, 11], \\quad n = 5',
                  explanation: 'We have $n = 5$ paired observations and want the regression slope of $Y$ on $X$ ($b_{yx}$).',
                },
                {
                  title: 'Select Regression Coefficient Formula (Y on X)',
                  latex: 'b_{yx} = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{n\\sum x_i^2 - (\\sum x_i)^2}',
                  explanation: 'To predict $Y$ from $X$ (minimizing vertical squared errors), we use $b_{yx}$ with $X$-variance in the denominator.',
                },
                {
                  title: 'Compute Raw Sums',
                  latex: '\\sum x = 15, \\quad \\sum y = 35, \\quad \\sum x^2 = 1+4+9+16+25 = 55, \\quad \\sum xy = 3+10+21+36+55 = 125',
                  explanation: 'Tabulate $x_i^2$ and $x_i y_i$ for all 5 pairs.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: 'b_{yx} = \\frac{5(125) - (15)(35)}{5(55) - 15^2} = \\frac{625 - 525}{275 - 225} = \\frac{100}{50}',
                  explanation: 'Numerator is $100$ and denominator is $50$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `b_{yx} = ${fmt(t3EasyReg.value.byx)} \\quad (${t3EasyReg.value.lineYonX})`,
                  explanation:
                    `The regression coefficient is $b_{yx} = ${fmt(t3EasyReg.value.byx)}$: every $1$-unit increase in $X$ increases $Y$ by exactly $2$ units.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t3-p2',
              difficulty: 'medium',
              question:
                'Given $X = [2, 4, 6, 8]$ and $Y = [10, 14, 22, 26]$, fit the regression line of $Y$ on $X$ and predict $\\hat{y}$ when $X = 5$.',
              data: { x: t3MedX, y: t3MedY },
              answer: { value: t3MedPredYat5, tolerance: 0.01 },
              hints: [
                'Find $\\bar{x} = 5, \\bar{y} = 18$.',
                'Compute $b_{yx} = 56 / 20 = 2.8$.',
                'Since $X = 5 = \\bar{x}$, the regression line passes right through $(\\bar{x}, \\bar{y})$!',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data, Sample Size, and Means',
                  latex: 'X = [2, 4, 6, 8], \\; Y = [10, 14, 22, 26], \\; n = 4, \\; \\bar{x} = \\frac{20}{4} = 5, \\; \\bar{y} = \\frac{72}{4} = 18',
                  explanation: 'We have $n = 4$ pairs and need to predict $Y$ from $X$ at $X = 5$.',
                },
                {
                  title: 'Select Y-on-X Regression Formula',
                  latex: 'b_{yx} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}, \\qquad y - \\bar{y} = b_{yx}(x - \\bar{x})',
                  explanation: 'Predicting $Y$ from $X$ requires the $Y$-on-$X$ regression line (not $X$-on-$Y$).',
                },
                {
                  title: 'Compute Sums and Slope b_{yx}',
                  latex: `\\sum x^2 = 4+16+36+64 = 120, \\; \\sum xy = 20+56+132+208 = 416 \\implies b_{yx} = \\frac{4(416) - 20(72)}{4(120) - 20^2} = \\frac{1664 - 1440}{480 - 400} = \\frac{224}{80} = ${fmt(t3MedReg.value.byx)}`,
                  explanation: 'Numerator is $224$ and denominator is $80$, giving slope $b_{yx} = 2.8$.',
                },
                {
                  title: 'Form Line Equation and Substitute X = 5',
                  latex: `${t3MedReg.value.lineYonX} \\implies \\hat{y}(5) = 2.8(5) + 4 = 14 + 4`,
                  explanation: 'From $y - 18 = 2.8(x - 5)$, we get $\\hat{y} = 2.8x + 4$; evaluate at $x = 5$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\hat{y}(5) = ${fmt(t3MedPredYat5)}`,
                  explanation:
                    `The predicted value is $\\hat{y}(5) = ${fmt(t3MedPredYat5)}$, which equals $\\bar{y} = 18$ because the regression line always passes through $(\\bar{x}, \\bar{y}) = (5, 18)$.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t3-p3',
              difficulty: 'exam',
              question:
                'Given two regression equations $4x - 5y + 33 = 0$ and $20x - 9y = 107$, identify the lines and compute the correlation coefficient $r$.',
              answer: { value: t3ExamIdentify.value.r, tolerance: 0.005 },
              hints: [
                'Assume Eq. 1 is $Y$ on $X$: $b_{yx} = 4/5 = 0.8$.',
                'Assume Eq. 2 is $X$ on $Y$: $b_{xy} = 9/20 = 0.45$.',
                'Check $b_{yx} \\cdot b_{xy} \\le 1$, then $r = +\\sqrt{b_{yx} b_{xy}}$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Equations and Find Means',
                  latex: `4x - 5y = -33, \\quad 20x - 9y = 107 \\implies \\bar{x} = ${fmt(t3ExamIdentify.value.meanX)}, \\; \\bar{y} = ${fmt(t3ExamIdentify.value.meanY)}`,
                  explanation:
                    'Both regression lines intersect at $(\\bar{x}, \\bar{y})$. Multiplying Eq. 1 by $5$ gives $20x - 25y = -165$; subtracting from Eq. 2 gives $16y = 272 \\implies \\bar{y} = 17, \\bar{x} = 13$.',
                },
                {
                  title: 'State Line-Identification Rule',
                  latex: '0 \\le b_{yx} \\cdot b_{xy} = r^2 \\le 1, \\qquad \\text{sgn}(r) = \\text{sgn}(b_{yx}) = \\text{sgn}(b_{xy})',
                  explanation:
                    'Assume Eq. 1 is $Y$ on $X$ and Eq. 2 is $X$ on $Y$; if $b_{yx} b_{xy} > 1$, we must swap the assignment.',
                },
                {
                  title: 'Extract Slopes and Test Product',
                  latex: `b_{yx} = \\frac{4}{5} = ${fmt(t3ExamIdentify.value.byx)}, \\quad b_{xy} = \\frac{9}{20} = ${fmt(t3ExamIdentify.value.bxy)} \\implies b_{yx} b_{xy} = (0.8)(0.45) = 0.36 \\le 1`,
                  explanation:
                    'Eq. 1 ($y = 0.8x + 6.6$) and Eq. 2 ($x = 0.45y + 5.35$) satisfy $b_{yx} b_{xy} = 0.36 \\le 1$, so the assignment is valid.',
                },
                {
                  title: 'Compute r from b_{yx} and b_{xy}',
                  latex: 'r = +\\sqrt{b_{yx} \\cdot b_{xy}} = +\\sqrt{0.36}',
                  explanation: 'Take the positive square root because both $b_{yx} > 0$ and $b_{xy} > 0$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `r = ${fmt(t3ExamIdentify.value.r)}`,
                  explanation:
                    `Eq. 1 is $Y$ on $X$, Eq. 2 is $X$ on $Y$, and the correlation coefficient is $r = ${fmt(t3ExamIdentify.value.r)}$ (moderate positive linear association).`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Using the Y-on-X line algebraically solved for X to predict X from Y.',
              why: 'Unless |r| = 1, the X-on-Y line minimizes horizontal errors and differs from inverting Y-on-X.',
              right: 'Use Y on X to predict Y from X, and X on Y to predict X from Y.',
            },
            {
              wrong: 'Keeping b_{yx} * b_{xy} > 1 when identifying two regression equations.',
              why: 'Since r^2 = b_{yx} * b_{xy} <= 1, any product > 1 violates the bounds of correlation.',
              right: 'If the product exceeds 1, swap which equation is Y on X and which is X on Y.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm2-t3-c1',
              type: 'mcq',
              question: 'Where do the two regression lines ALWAYS intersect?',
              options: ['(xbar, ybar)', '(0, 0)', '(1, 1)', '(r, r^2)'],
              correctIndex: 0,
              explanation: 'Both equations are satisfied by $x = \\bar{x}, y = \\bar{y}$.',
            },
            {
              id: 'm2-t3-c2',
              type: 'numeric',
              question: 'Compute b_{yx} for X = [1, 2, 3, 4] and Y = [2, 5, 6, 9].',
              answer: { value: t3CheckReg.value.byx, tolerance: 0.01 },
              explanation: `Computed $b_{yx} = ${fmt(t3CheckReg.value.byx)}$.`,
            },
            {
              id: 'm2-t3-c3',
              type: 'mcq',
              question: 'If b_{yx} = -1.6, which of the following is a possible value for b_{xy}?',
              options: ['-0.5', '+0.5', '-0.8', '-1.2'],
              correctIndex: 0,
              explanation: '$b_{xy}$ must have the same sign (negative) and $|b_{yx} b_{xy}| \\le 1$. Only $-0.5$ gives $(-1.6)(-0.5) = 0.8 \\le 1$.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m2-t4 (selfLearning: true): Real-World CS Applications & Graphical Interpretation
    // ========================================================================
    {
      id: 'm2-t4',
      moduleId: 'm2',
      title: 'Real-World CS Applications & Graphical Interpretation',
      coCode: 'CO2',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Interpreting Scatter Plots, Slopes, and R² in Computer Science',
          bodyMarkdown:
            'In Computer Science, linear regression models **CPU utilization vs. response latency**, **training dataset size vs. model accuracy**, and **memory allocation vs. execution time**.\n\n' +
            '- On a scatter plot, tighter clustering around a straight line indicates $|r| \\to 1$.\n' +
            '- The slope $b_{yx}$ gives the **marginal change in $Y$ per unit increase in $X$**.\n' +
            '- $r^2$ (Coefficient of Determination) measures the **proportion of variance in $Y$ explained by $X$**.',
          analogy:
            'Capacity planners use $b_{yx}$ (ms of latency added per $1\\%$ CPU increase) and $r^2$ to decide whether scaling CPU alone will stabilize API latency or if I/O bottlenecks dominate.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Marginal Interpretation & Coefficient of Determination (r²)',
          latex:
            '\\hat{y} = a + b_{yx}x, \\qquad r^2 = b_{yx} \\cdot b_{xy} = 1 - \\frac{\\text{SSE}}{\\text{SST}}',
          variables: [
            { symbol: 'b_{yx}', meaning: 'Marginal change in Y per 1-unit increase in X' },
            { symbol: 'r^2', meaning: 'Fraction of Y variance explained by linear model (0 <= r^2 <= 1)' },
            { symbol: '\\text{SSE}', meaning: 'Sum of squared residuals sum (y_i - y_hat_i)^2' },
          ],
          whenToUse:
            'Use within the observed range of $X$ (interpolation); avoid blind extrapolation far outside observed $X$.',
          sourceTag: 'extra',
        },
        {
          type: 'whyItWorks',
          title: 'Why r² Quantifies Explained Variance',
          derivationSteps: [
            {
              latex: '\\sum (y_i - \\bar{y})^2 = \\sum (\\hat{y}_i - \\bar{y})^2 + \\sum (y_i - \\hat{y}_i)^2',
              explanation:
                'Total Sum of Squares (SST) decomposes orthogonally into Regression Sum of Squares (SSR) + Error Sum of Squares (SSE).',
            },
            {
              latex: 'r^2 = \\frac{\\text{SSR}}{\\text{SST}} = 1 - \\frac{\\text{SSE}}{\\text{SST}}',
              explanation:
                'Higher $r^2$ means residuals are small relative to total variance, indicating tighter clustering around the line.',
            },
          ],
          intuition:
            'If $r^2 = 0.92$, then $92\\%$ of latency variation is linearly explained by CPU load, leaving $8\\%$ to noise or other factors.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm2-t4-ex1',
          problem:
            'A backend team records CPU utilization ($X$ in $\\%$) and p95 latency ($Y$ in ms): $X = [20, 40, 60, 80, 100]$, $Y = [15, 25, 40, 60, 85]$. Compute $b_{yx}$, $r^2$, and predict latency at $70\\%$ CPU.',
          data: { x: t4CsX, y: t4CsY },
          steps: [
            {
              title: 'Fit Regression Line of Latency on CPU',
              latex: `b_{yx} = ${fmt(t4CsReg.value.byx, 4)}, \\quad ${t4CsReg.value.lineYonX}`,
              explanation: 'Each $1\\%$ rise in CPU adds $\\approx 0.875$ ms to latency.',
            },
            {
              title: 'Evaluate Fit (r²) and Predict at 70% CPU',
              latex: `r^2 = ${fmt(t4CsReg.value.rSquared, 4)}, \\quad \\hat{y}(70) = ${fmt(t4CsPred70, 2)}\\text{ ms}`,
              explanation: 'Over $97\\%$ of latency variance is explained by CPU utilization.',
              highlight: true,
            },
          ],
          finalAnswer: `byx = ${fmt(t4CsReg.value.byx, 4)} ms/%, r^2 = ${fmt(t4CsReg.value.rSquared, 4)}, y_hat(70) = ${fmt(t4CsPred70, 2)} ms`,
          interpretation:
            'Linear scaling holds well in the $20\\%\\text{--}100\\%$ range, though queueing delays near $100\\%$ CPU often curve upward.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'RegressionLab',
          props: {
            initialX: t4CsX,
            initialY: t4CsY,
            title: 'CS Telemetry Regression & Residual Explorer',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm2-t4-p1',
              difficulty: 'easy',
              question:
                'For CPU ($X$) and Latency ($Y$) above ($X = [20,40,60,80,100], Y = [15,25,40,60,85]$), what is the marginal latency increase $b_{yx}$ per $1\\%$ CPU?',
              data: { x: t4CsX, y: t4CsY },
              answer: { value: t4CsReg.value.byx, tolerance: 0.01, unit: 'ms/%' },
              hints: [
                'The marginal change in $Y$ per unit $X$ is the slope $b_{yx}$.',
                'Compute $\\bar{x} = 60, \\bar{y} = 45$.',
                'Use $b_{yx} = \\frac{n\\sum xy - \\sum x \\sum y}{n\\sum x^2 - (\\sum x)^2}$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Telemetry Variables and Sample Size',
                  latex: 'X = [20, 40, 60, 80, 100]\\text{ (\\%)}, \\quad Y = [15, 25, 40, 60, 85]\\text{ (ms)}, \\quad n = 5',
                  explanation: 'We have $n = 5$ pairs of CPU utilization ($X$) and p95 latency ($Y$).',
                },
                {
                  title: 'Select Y-on-X Slope Formula',
                  latex: 'b_{yx} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}',
                  explanation: 'The marginal change in latency $Y$ per $1\\%$ CPU increase is the $Y$-on-$X$ regression slope $b_{yx}$.',
                },
                {
                  title: 'Compute Raw-Score Sums',
                  latex: '\\sum x = 300, \\quad \\sum y = 225, \\quad \\sum x^2 = 400+1600+3600+6400+10000 = 22000, \\quad \\sum xy = 300+1000+2400+4800+8500 = 17000',
                  explanation: 'Compute $\\sum x$, $\\sum y$, $\\sum x^2$, and $\\sum xy$ across all 5 observations.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: 'b_{yx} = \\frac{5(17000) - (300)(225)}{5(22000) - 300^2} = \\frac{85000 - 67500}{110000 - 90000} = \\frac{17500}{20000}',
                  explanation: 'Numerator is $17500$ and denominator is $20000$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `b_{yx} = ${fmt(t4CsReg.value.byx, 4)}\\text{ ms/\\%}`,
                  explanation:
                    `The marginal latency increase is ${fmt(t4CsReg.value.byx, 4)} ms per $1\\%$ increase in CPU utilization.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm2-t4-p2',
              difficulty: 'medium',
              question:
                'Training dataset size $X = [10, 20, 30, 40, 50]$ (in k samples) yields model accuracy $Y = [72, 78, 83, 87, 90]\\%$. Predict linear accuracy at $X = 60$k.',
              data: { x: t4TrainX, y: t4TrainY },
              answer: { value: t4TrainPred60, tolerance: 0.05, unit: '%' },
              hints: [
                'Compute $\\bar{x} = 30, \\bar{y} = 82$.',
                'Fit $Y$ on $X$: $b_{yx} = 0.45$, intercept $= 68.5$.',
                'Evaluate $\\hat{y}(60) = 68.5 + 0.45(60)$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Dataset Variables, Sample Size, and Means',
                  latex: 'X = [10, 20, 30, 40, 50]\\text{ (k)}, \\; Y = [72, 78, 83, 87, 90]\\text{ (\\%)}, \\; n = 5, \\; \\bar{x} = 30, \\; \\bar{y} = 82',
                  explanation: 'We have $n = 5$ pairs and want to predict accuracy $Y$ at $X = 60$k samples.',
                },
                {
                  title: 'Select Y-on-X Regression Line Formulas',
                  latex: 'b_{yx} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}, \\qquad \\hat{y} = (\\bar{y} - b_{yx}\\bar{x}) + b_{yx}x',
                  explanation: 'Predicting accuracy $Y$ from dataset size $X$ uses the $Y$-on-$X$ least-squares line.',
                },
                {
                  title: 'Compute Sums and Slope b_{yx}',
                  latex: `\\sum x = 150, \\; \\sum y = 410, \\; \\sum x^2 = 5500, \\; \\sum xy = 12750 \\implies b_{yx} = \\frac{5(12750) - 150(410)}{5(5500) - 150^2} = \\frac{63750 - 61500}{27500 - 22500} = \\frac{2250}{5000} = ${fmt(t4TrainReg.value.byx)}`,
                  explanation: 'Slope $b_{yx} = 0.45\\%$ accuracy per $1$k samples; intercept $a = 82 - 0.45(30) = 68.5$.',
                },
                {
                  title: 'Substitute X = 60 into Regression Line',
                  latex: `${t4TrainReg.value.lineYonX} \\implies \\hat{y}(60) = 68.5 + 0.45(60) = 68.5 + 27`,
                  explanation: 'Evaluate the fitted equation at $x = 60$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\hat{y}(60) = ${fmt(t4TrainPred60, 2)}\\%`,
                  explanation:
                    `The linear model predicts ${fmt(t4TrainPred60, 2)}% accuracy at $60$k samples (note that real ML curves show diminishing returns near $100\\%$).`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm2-t4-p3',
              difficulty: 'exam',
              question:
                'Memory allocation $X = [128, 256, 512, 1024]$ MB vs execution time $Y = [4.2, 3.5, 2.6, 1.8]$ s. Compute Karl Pearson’s $r$ (negative indicates speedup with more RAM).',
              data: { x: t4MemX, y: t4MemY },
              answer: { value: t4MemPearson.value.r, tolerance: 0.005 },
              hints: [
                'More RAM reduces execution time, so $r < 0$.',
                'Compute $\\sum x = 1920, \\sum y = 12.1, \\sum xy = 4592.0$.',
                'Apply the direct Pearson formula on the 4 pairs.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Paired Variables and Sample Size',
                  latex: 'X = [128, 256, 512, 1024]\\text{ (MB)}, \\quad Y = [4.2, 3.5, 2.6, 1.8]\\text{ (s)}, \\quad n = 4',
                  explanation: 'We have $n = 4$ pairs of allocated RAM ($X$) and execution runtime ($Y$).',
                },
                {
                  title: "Select Karl Pearson's Direct Formula",
                  latex: 'r = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}}',
                  explanation: 'With only $n = 4$ pairs, the direct raw-score formula computes $r$ cleanly.',
                },
                {
                  title: 'Compute Raw-Score Sums',
                  latex: `\\sum x = ${t4MemPearson.value.sumX},\\; \\sum y = ${fmt(t4MemPearson.value.sumY, 2)},\\; \\sum x^2 = ${t4MemPearson.value.sumX2},\\; \\sum y^2 = ${fmt(t4MemPearson.value.sumY2, 2)},\\; \\sum xy = ${fmt(t4MemPearson.value.sumXY, 2)}`,
                  explanation:
                    'Cross-products: $128(4.2)+256(3.5)+512(2.6)+1024(1.8) = 537.6 + 896 + 1331.2 + 1843.2 = 4608$.',
                },
                {
                  title: 'Substitute and Evaluate Numerator & Denominator',
                  latex: `r = \\frac{4(${fmt(t4MemPearson.value.sumXY, 2)}) - (1920)(12.1)}{\\sqrt{[4(1392640) - 1920^2][4(39.89) - 12.1^2]}} = \\frac{18432 - 23232}{\\sqrt{1884160 \\times 13.15}} = \\frac{-4800}{\\sqrt{24776704}} \\approx \\frac{-4800}{4977.6203}`,
                  explanation: 'Numerator is $-4800$ and denominator is $\\sqrt{24776704} \\approx 4977.6203$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `r = ${fmt(t4MemPearson.value.r, 4)}`,
                  explanation:
                    `Karl Pearson's $r = ${fmt(t4MemPearson.value.r, 4)}$, confirming a strong negative linear correlation: allocating more RAM substantially reduces execution time.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              wrong: 'Extrapolating a linear accuracy model to predict 115% accuracy.',
              why: 'Linear models do not respect physical bounds (0-100%) or diminishing returns outside observed X.',
              right: 'Restrict linear predictions to the observed domain of X and check domain constraints.',
            },
            {
              wrong: 'Ignoring residual plots when r^2 is moderately high.',
              why: 'Curved relationships (like exponential latency near 100% CPU) can still yield high r^2 while systematically mispredicting.',
              right: 'Inspect residuals e_i = y_i - y_hat_i for curvature or patterns.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm2-t4-c1',
              type: 'mcq',
              question: 'In a linear regression model y_hat = a + b_yx * x, what does b_yx represent?',
              options: [
                'Marginal change in Y per 1-unit increase in X',
                'Predicted value of X when Y = 0',
                'Proportion of variance explained',
                'Correlation coefficient',
              ],
              correctIndex: 0,
              explanation: 'The slope $b_{yx}$ is $\\Delta \\hat{y} / \\Delta x$.',
            },
            {
              id: 'm2-t4-c2',
              type: 'numeric',
              question: 'If r = 0.9, what percentage of variance in Y is explained by X (enter as a decimal between 0 and 1, i.e. r^2)?',
              answer: { value: 0.9 * 0.9, tolerance: 0.001 },
              explanation: '$r^2 = 0.9^2 = 0.81$ ($81\\%$).',
            },
            {
              id: 'm2-t4-c3',
              type: 'mcq',
              question: 'As scatter points cluster more tightly around a straight line with negative slope:',
              options: [
                'r approaches -1',
                'r approaches +1',
                'r approaches 0',
                'b_yx becomes positive',
              ],
              correctIndex: 0,
              explanation: 'Tighter clustering around a downward-sloping line means $r \\to -1$.',
            },
          ],
        },
      ],
    },
  ],
};
