import { TutorialLab } from '../types';
import {
  meanRaw,
  cvRaw,
  meanDiscrete,
  meanDeviation,
  groupedMeanStepDev,
  groupedMedian,
  groupedMode,
  groupedVarianceSD,
  groupedQuartile,
  quartileDeviation,
} from '../../lib/stats/descriptive';
import { GroupedClass } from '../../lib/stats/types';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets (all numeric answers derived via src/lib/stats/descriptive)
// ============================================================================

// Worked Model: Example 1.1 from MCA11_notes.tex
const modelClasses: GroupedClass[] = [
  { lower: 0, upper: 10, frequency: 4 },
  { lower: 10, upper: 20, frequency: 6 },
  { lower: 20, upper: 30, frequency: 10 },
  { lower: 30, upper: 40, frequency: 20 },
  { lower: 40, upper: 50, frequency: 6 },
  { lower: 50, upper: 60, frequency: 4 },
];
const modelMean = groupedMeanStepDev(modelClasses, 35, 10);
const modelMedian = groupedMedian(modelClasses);
const modelMode = groupedMode(modelClasses);
const modelVarSD = groupedVarianceSD(modelClasses, 35, 10);
const modelQ1 = groupedQuartile(modelClasses, 1);
const modelQ3 = groupedQuartile(modelClasses, 3);
const modelQD = quartileDeviation(modelQ1.value, modelQ3.value);

// P1 (easy): Raw arithmetic mean
const p1Data = [12, 18, 15, 21, 15, 24, 15];
const p1Mean = meanRaw(p1Data);

// P2 (easy): Coefficient of Variation (raw)
const p2Data = [10, 12, 14, 16, 18];
const p2CV = cvRaw(p2Data);

// P3 (medium): Discrete frequency mean
const p3X = [0, 1, 2, 3, 4];
const p3F = [6, 14, 18, 8, 4];
const p3Mean = meanDiscrete(p3X, p3F);

// P4 (medium): Coefficient of Mean Deviation about Mean
const p4Data = [8, 12, 16, 20, 24];
const p4MD = meanDeviation(p4Data, 'mean');

// P5 (exam): Grouped Mode with inclusive class intervals
const p5Classes: GroupedClass[] = [
  { lower: 10, upper: 19, frequency: 5 },
  { lower: 20, upper: 29, frequency: 11 },
  { lower: 30, upper: 39, frequency: 22 },
  { lower: 40, upper: 49, frequency: 12 },
  { lower: 50, upper: 59, frequency: 5 },
];
const p5Mode = groupedMode(p5Classes);

// P6 (exam): Grouped Coefficient of Variation
const p6Classes: GroupedClass[] = [
  { lower: 0, upper: 20, frequency: 6 },
  { lower: 20, upper: 40, frequency: 14 },
  { lower: 40, upper: 60, frequency: 20 },
  { lower: 60, upper: 80, frequency: 7 },
  { lower: 80, upper: 100, frequency: 3 },
];
const p6VarSD = groupedVarianceSD(p6Classes, 50, 20);
const p6Q1 = groupedQuartile(p6Classes, 1);
const p6Q3 = groupedQuartile(p6Classes, 3);
const p6QD = quartileDeviation(p6Q1.value, p6Q3.value);

export const t01: TutorialLab = {
  id: 't01',
  number: 1,
  title: 'Mean, Median, Mode & Coefficient of Deviation',
  aim: 'Compute central tendency (Mean, Median, Mode) and relative measures of deviation (Coefficient of Mean Deviation, Coefficient of Quartile Deviation, and Coefficient of Variation) for raw, discrete, and grouped frequency data.',
  prerequisites: [
    {
      moduleId: 'm1',
      topicId: 'm1-t1',
      label: 'Central Tendency of Raw Data (Mean, Median, Mode)',
    },
    {
      moduleId: 'm1',
      topicId: 'm1-t2',
      label: 'Central Tendency for Discrete & Grouped Data',
    },
    {
      moduleId: 'm1',
      topicId: 'm1-t3',
      label: 'Measures of Dispersion (Absolute & Relative)',
    },
  ],
  workedModel: {
    id: 't01-model',
    problem:
      'Example 1.1 (Notes): Calculate Mean, Median, Mode, Standard Deviation, Coefficient of Variation (CV), and Coefficient of Quartile Deviation for the following server response times (in ms): [0–10: 4, 10–20: 6, 20–30: 10, 30–40: 20, 40–50: 6, 50–60: 4].',
    data: { classes: modelClasses, assumedMean: 35, stepSize: 10 },
    steps: [
      {
        title: 'Step-Deviation Mean (A = 35, h = 10)',
        latex: modelMean.steps[1].latex,
        explanation: modelMean.steps[1].note,
      },
      {
        title: 'Grouped Median',
        latex: modelMedian.steps[1].latex,
        explanation: modelMedian.steps[1].note,
      },
      {
        title: 'Grouped Mode',
        latex: modelMode.steps[1].latex,
        explanation: modelMode.steps[1].note,
      },
      {
        title: 'Grouped Standard Deviation & Coefficient of Variation',
        latex: `${modelVarSD.steps[1].latex}, \\quad ${modelVarSD.steps[2].latex}`,
        explanation: modelVarSD.steps[2].note,
      },
      {
        title: 'Quartile Deviation & Coefficient of QD',
        latex: `Q_1 = ${fmt(modelQ1.value)},\\; Q_3 = ${fmt(modelQ3.value)} \\implies ${modelQD.steps[1].latex}`,
        explanation: modelQD.steps[1].note,
      },
    ],
    finalAnswer: `Mean = ${fmt(modelMean.value)} ms, Median = ${fmt(modelMedian.value)} ms, Mode = ${fmt(modelMode.value, 2)} ms, SD = ${fmt(modelVarSD.value.sd, 2)} ms, CV = ${fmt(modelVarSD.value.cv, 2)}%, Coeff. of QD = ${fmt(modelQD.value.coeffOfQD, 3)}`,
    interpretation:
      'The center lies between 31 and 34.17 ms, while CV = 41.81% and Coeff. of QD = 0.265 quantify relative spread independent of units.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't01-p1',
      difficulty: 'easy',
      question: `Find the arithmetic mean of the following API response latencies (in ms): ${p1Data.join(', ')}.`,
      data: { values: p1Data },
      answer: { value: Number(p1Mean.value.toFixed(4)), tolerance: 0.05, unit: 'ms' },
      hints: [
        'Add all n = 7 observations together.',
        'Divide the sum by n = 7.',
        'Use x_bar = (sum x_i) / n.',
      ],
      fullSolutionSteps: p1Mean.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'raw-mean',
    },
    {
      id: 't01-p2',
      difficulty: 'easy',
      question: `Compute the Coefficient of Variation (CV, in %) for the batch execution times (in sec): ${p2Data.join(', ')}.`,
      data: { values: p2Data },
      answer: { value: Number(p2CV.value.toFixed(2)), tolerance: 0.1, unit: '%' },
      hints: [
        'First find the arithmetic mean x_bar.',
        'Compute population standard deviation sigma = sqrt(sum((x_i - x_bar)^2) / n).',
        'CV = (sigma / x_bar) * 100%.',
      ],
      fullSolutionSteps: p2CV.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'cv-raw',
    },
    {
      id: 't01-p3',
      difficulty: 'medium',
      question: `For the discrete distribution of defects per software build: x = [${p3X.join(', ')}] with frequencies f = [${p3F.join(', ')}], calculate the arithmetic mean.`,
      data: { x: p3X, f: p3F },
      answer: { value: Number(p3Mean.value.toFixed(4)), tolerance: 0.02 },
      hints: [
        'Multiply each value x_i by its frequency f_i.',
        'Sum f_i * x_i and divide by total frequency N = sum(f_i).',
        'N = 50 in this distribution.',
      ],
      fullSolutionSteps: p3Mean.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'discrete-mean',
    },
    {
      id: 't01-p4',
      difficulty: 'medium',
      question: `Find the Coefficient of Mean Deviation about the Mean for the dataset: ${p4Data.join(', ')}.`,
      data: { values: p4Data },
      answer: { value: Number(p4MD.value.coeffOfMD.toFixed(4)), tolerance: 0.01 },
      hints: [
        'First compute the arithmetic mean x_bar.',
        'Find MD(x_bar) = sum(|x_i - x_bar|) / n.',
        'Coefficient of Mean Deviation = MD(x_bar) / x_bar.',
      ],
      fullSolutionSteps: p4MD.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'coeff-mean-deviation',
    },
    {
      id: 't01-p5',
      difficulty: 'exam',
      question:
        'Compute the Mode for the following inclusive grouped distribution of memory usage (MB): 10–19 (5), 20–29 (11), 30–39 (22), 40–49 (12), 50–59 (5).',
      data: { classes: p5Classes },
      answer: { value: Number(p5Mode.value.toFixed(2)), tolerance: 0.05, unit: 'MB' },
      hints: [
        'Convert inclusive classes to exclusive boundaries by subtracting/adding 0.5.',
        'The modal class is 29.5–39.5 (highest frequency f_1 = 22, width h = 10).',
        'Apply Mo = L + ((f_1 - f_0) / (2*f_1 - f_0 - f_2)) * h.',
      ],
      fullSolutionSteps: p5Mode.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'grouped-mode-inclusive',
    },
    {
      id: 't01-p6',
      difficulty: 'exam',
      question:
        'For the grouped distribution of daily network throughput (Mbps): 0–20 (6), 20–40 (14), 40–60 (20), 60–80 (7), 80–100 (3), compute the Coefficient of Variation (CV, in %).',
      data: { classes: p6Classes, assumedMean: 50, stepSize: 20 },
      answer: { value: Number(p6VarSD.value.cv.toFixed(2)), tolerance: 0.1, unit: '%' },
      hints: [
        'Use step-deviation u_i = (x_i - 50) / 20 to compute mean and standard deviation.',
        'Compute sigma = h * sqrt(sum(f*u^2)/N - (sum(f*u)/N)^2).',
        `CV = (sigma / x_bar) * 100%. (For reference, Coeff. of QD = ${fmt(p6QD.value.coeffOfQD, 3)}).`,
      ],
      fullSolutionSteps: p6VarSD.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'grouped-cv',
    },
  ],
};
