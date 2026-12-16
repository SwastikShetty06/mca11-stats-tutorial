import { TutorialLab } from '../types';
import {
  groupedMeanStepDev,
  groupedMedian,
  groupedMode,
  groupedVarianceSD,
  groupedQuartile,
  karlPearsonSkewness,
  bowleySkewness,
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

// Worked Model: Example 1.1 & 1.2 from MCA11_notes.tex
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
const modelSk = karlPearsonSkewness({
  mean: modelMean.value,
  sd: modelVarSD.value.sd,
  mode: modelMode.value,
});
const modelQ1 = groupedQuartile(modelClasses, 1);
const modelQ3 = groupedQuartile(modelClasses, 3);
const modelSB = bowleySkewness(modelQ1.value, modelMedian.value, modelQ3.value);

// P1 (easy): Karl Pearson's Sk (mode formula)
const p1Sk = karlPearsonSkewness({ mean: 48, mode: 42, sd: 8 });

// P2 (easy): Bowley's SB from quartiles
const p2SB = bowleySkewness(24, 30, 42);

// P3 (medium): Karl Pearson's Sk (empirical median formula)
const p3Sk = karlPearsonSkewness({ mean: 64.5, median: 66, sd: 9 });

// P4 (medium): Grouped Bowley's SB
const p4Classes: GroupedClass[] = [
  { lower: 0, upper: 10, frequency: 8 },
  { lower: 10, upper: 20, frequency: 16 },
  { lower: 20, upper: 30, frequency: 12 },
  { lower: 30, upper: 40, frequency: 8 },
  { lower: 40, upper: 50, frequency: 6 },
];
const p4Q1 = groupedQuartile(p4Classes, 1);
const p4Q2 = groupedMedian(p4Classes);
const p4Q3 = groupedQuartile(p4Classes, 3);
const p4SB = bowleySkewness(p4Q1.value, p4Q2.value, p4Q3.value);

// P5 (exam): Grouped Karl Pearson's Sk
const p5Classes: GroupedClass[] = [
  { lower: 10, upper: 20, frequency: 5 },
  { lower: 20, upper: 30, frequency: 15 },
  { lower: 30, upper: 40, frequency: 12 },
  { lower: 40, upper: 50, frequency: 5 },
  { lower: 50, upper: 60, frequency: 3 },
];
const p5Mean = groupedMeanStepDev(p5Classes, 35, 10);
const p5Mode = groupedMode(p5Classes);
const p5VarSD = groupedVarianceSD(p5Classes, 35, 10);
const p5Sk = karlPearsonSkewness({
  mean: p5Mean.value,
  mode: p5Mode.value,
  sd: p5VarSD.value.sd,
});

// P6 (exam): Right-skewed grouped distribution -> Sk via median formula
const p6Classes: GroupedClass[] = [
  { lower: 0, upper: 20, frequency: 18 },
  { lower: 20, upper: 40, frequency: 22 },
  { lower: 40, upper: 60, frequency: 10 },
  { lower: 60, upper: 80, frequency: 6 },
  { lower: 80, upper: 100, frequency: 4 },
];
const p6Mean = groupedMeanStepDev(p6Classes, 50, 20);
const p6Median = groupedMedian(p6Classes);
const p6VarSD = groupedVarianceSD(p6Classes, 50, 20);
const p6Sk = karlPearsonSkewness({
  mean: p6Mean.value,
  median: p6Median.value,
  sd: p6VarSD.value.sd,
});

export const t02: TutorialLab = {
  id: 't02',
  number: 2,
  title: "Karl Pearson's and Bowley's Skewness",
  aim: "Measure distributional asymmetry using Karl Pearson's coefficient of skewness (mode and median forms) and Bowley's quartile-based coefficient of skewness.",
  prerequisites: [
    {
      moduleId: 'm1',
      topicId: 'm1-t3',
      label: 'Measures of Dispersion (Absolute & Relative)',
    },
    {
      moduleId: 'm1',
      topicId: 'm1-t4',
      label: "Skewness: Karl Pearson's & Bowley's Coefficients",
    },
  ],
  workedModel: {
    id: 't02-model',
    problem:
      "Example 1.2 (Notes): Using the server response times from Example 1.1 [0–10: 4, 10–20: 6, 20–30: 10, 30–40: 20, 40–50: 6, 50–60: 4] (N = 50), compute Karl Pearson's S_k and Bowley's S_B.",
    data: { classes: modelClasses },
    steps: [
      {
        title: 'Summary Statistics from Example 1.1',
        latex: `\\bar{x} = ${fmt(modelMean.value)},\\; M_d = ${fmt(modelMedian.value)},\\; M_o = ${fmt(modelMode.value, 2)},\\; \\sigma = ${fmt(modelVarSD.value.sd, 2)}`,
        explanation: 'Computed via step-deviation and grouped interpolation.',
      },
      {
        title: "Karl Pearson's Skewness (S_k)",
        latex: modelSk.steps[0].latex,
        explanation: modelSk.steps[0].note,
      },
      {
        title: 'Quartiles Q1 and Q3 (Example 1.2)',
        latex: `Q_1 = ${fmt(modelQ1.value)}, \\quad Q_2 = M_d = ${fmt(modelMedian.value)}, \\quad Q_3 = ${fmt(modelQ3.value)}`,
        explanation: 'Located N/4 = 12.5 and 3N/4 = 37.5 in cumulative frequencies.',
      },
      {
        title: "Bowley's Skewness (S_B)",
        latex: modelSB.steps[0].latex,
        explanation: modelSB.steps[0].note,
      },
    ],
    finalAnswer: `S_k = ${fmt(modelSk.value.sk, 3)} (${modelSk.value.interpretation}), S_B = ${fmt(modelSB.value.sb, 3)} (${modelSB.value.interpretation})`,
    interpretation:
      'Both coefficients are negative, confirming a slight left (negative) tail caused by a few very fast response times.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't02-p1',
      difficulty: 'easy',
      question:
        "For a unimodal distribution with mean 48, mode 42, and standard deviation 8, compute Karl Pearson's coefficient of skewness S_k.",
      data: { mean: 48, mode: 42, sd: 8 },
      answer: { value: Number(p1Sk.value.sk.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Use the direct mode formula: S_k = (x_bar - M_o) / sigma.',
        'Substitute x_bar = 48, M_o = 42, sigma = 8.',
        'Since mean > mode, S_k is positive.',
      ],
      fullSolutionSteps: p1Sk.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'karl-pearson-mode',
    },
    {
      id: 't02-p2',
      difficulty: 'easy',
      question:
        "Given quartiles Q_1 = 24, Q_2 = 30, and Q_3 = 42, compute Bowley's coefficient of skewness S_B.",
      data: { q1: 24, q2: 30, q3: 42 },
      answer: { value: Number(p2SB.value.sb.toFixed(4)), tolerance: 0.01 },
      hints: [
        'Use S_B = (Q_3 + Q_1 - 2*Q_2) / (Q_3 - Q_1).',
        'Numerator = 42 + 24 - 60 = 6.',
        'Denominator = 42 - 24 = 18.',
      ],
      fullSolutionSteps: p2SB.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'bowley-quartiles',
    },
    {
      id: 't02-p3',
      difficulty: 'medium',
      question:
        "A distribution has mean 64.5, median 66, and standard deviation 9. Compute Karl Pearson's coefficient of skewness using the empirical median formula.",
      data: { mean: 64.5, median: 66, sd: 9 },
      answer: { value: Number(p3Sk.value.sk.toFixed(4)), tolerance: 0.01 },
      hints: [
        'When mode is ill-defined or unavailable, use S_k = 3 * (x_bar - M_d) / sigma.',
        'Compute 3 * (64.5 - 66) = -4.5.',
        'Divide by sigma = 9.',
      ],
      fullSolutionSteps: p3Sk.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'karl-pearson-median',
    },
    {
      id: 't02-p4',
      difficulty: 'medium',
      question:
        "Compute Bowley's coefficient of skewness S_B for the grouped data: 0–10 (8), 10–20 (16), 20–30 (12), 30–40 (8), 40–50 (6).",
      data: { classes: p4Classes },
      answer: { value: Number(p4SB.value.sb.toFixed(3)), tolerance: 0.02 },
      hints: [
        'N = 50, so Q_1 is at N/4 = 12.5, Q_2 at N/2 = 25, Q_3 at 3N/4 = 37.5.',
        `Interpolate Q_1 = ${fmt(p4Q1.value, 2)}, Q_2 = ${fmt(p4Q2.value, 2)}, Q_3 = ${fmt(p4Q3.value, 2)}.`,
        'Substitute into S_B = (Q_3 + Q_1 - 2*Q_2) / (Q_3 - Q_1).',
      ],
      fullSolutionSteps: [
        ...p4Q1.steps.map((s) => ({ title: `Q1: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p4Q2.steps.map((s) => ({ title: `Q2: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p4Q3.steps.map((s) => ({ title: `Q3: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p4SB.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
      ],
      sourceTag: 'extra',
      generatorKey: 'grouped-bowley',
    },
    {
      id: 't02-p5',
      difficulty: 'exam',
      question:
        "Compute Karl Pearson's coefficient of skewness S_k (mode formula) for the grouped query-time distribution: 10–20 (5), 20–30 (15), 30–40 (12), 40–50 (5), 50–60 (3).",
      data: { classes: p5Classes },
      answer: { value: Number(p5Sk.value.sk.toFixed(3)), tolerance: 0.02 },
      hints: [
        `Compute grouped mean = ${fmt(p5Mean.value, 3)} and grouped mode = ${fmt(p5Mode.value, 3)}.`,
        `Compute grouped SD sigma = ${fmt(p5VarSD.value.sd, 3)}.`,
        'Substitute into S_k = (x_bar - M_o) / sigma.',
      ],
      fullSolutionSteps: [
        ...p5Mean.steps.map((s) => ({ title: `Mean: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p5Mode.steps.map((s) => ({ title: `Mode: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p5VarSD.steps.map((s) => ({ title: `SD: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p5Sk.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
      ],
      sourceTag: 'extra',
      generatorKey: 'grouped-karl-pearson',
    },
    {
      id: 't02-p6',
      difficulty: 'exam',
      question:
        "For the right-skewed packet-delay distribution 0–20 (18), 20–40 (22), 40–60 (10), 60–80 (6), 80–100 (4), compute Karl Pearson's S_k using the empirical median formula S_k = 3(x_bar - M_d)/sigma.",
      data: { classes: p6Classes },
      answer: { value: Number(p6Sk.value.sk.toFixed(3)), tolerance: 0.02 },
      hints: [
        `Find grouped mean = ${fmt(p6Mean.value, 2)} and grouped median = ${fmt(p6Median.value, 2)}.`,
        `Find grouped standard deviation sigma = ${fmt(p6VarSD.value.sd, 2)}.`,
        'Compute S_k = 3 * (x_bar - M_d) / sigma.',
      ],
      fullSolutionSteps: [
        ...p6Mean.steps.map((s) => ({ title: `Mean: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p6Median.steps.map((s) => ({ title: `Median: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p6VarSD.steps.map((s) => ({ title: `SD: ${s.label}`, latex: s.latex, explanation: s.note })),
        ...p6Sk.steps.map((s) => ({ title: s.label, latex: s.latex, explanation: s.note })),
      ],
      sourceTag: 'extra',
      generatorKey: 'grouped-karl-pearson-median',
    },
  ],
};
