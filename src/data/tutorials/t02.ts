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
      fullSolutionSteps: [
        {
          title: 'Given Summary Statistics',
          latex: `\\bar{x} = 48, \\quad M_o = 42, \\quad \\sigma = 8`,
          explanation: 'Identify the given arithmetic mean, mode, and standard deviation of the unimodal distribution.',
        },
        {
          title: "Karl Pearson's Skewness Formula (Mode Form)",
          latex: `S_k = \\frac{\\bar{x} - M_o}{\\sigma}`,
          explanation: 'When the mode is well-defined and given directly, Karl Pearson’s skewness measures the standardized distance between mean and mode.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `S_k = \\frac{48 - 42}{8}`,
          explanation: 'Substitute mean = 48, mode = 42, and standard deviation = 8.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `\\bar{x} - M_o = 48 - 42 = 6 \\implies S_k = \\frac{6}{8} = 0.75`,
          explanation: 'Subtracting the mode from the mean gives +6; dividing by 8 yields 0.75.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_k = ${fmt(p1Sk.value.sk)} \\quad (\\text{${p1Sk.value.interpretation}})`,
          explanation: `Since S_k = ${fmt(p1Sk.value.sk)} > 0 (mean > mode), the distribution is positively (right) skewed.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Quartiles',
          latex: `Q_1 = 24, \\quad Q_2 = 30, \\quad Q_3 = 42`,
          explanation: 'List the first quartile Q_1, median Q_2, and third quartile Q_3.',
        },
        {
          title: "Bowley's Coefficient of Skewness Formula",
          latex: `S_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}`,
          explanation: 'Bowley’s skewness compares the upper quartile spread (Q_3 - Q_2) and lower quartile spread (Q_2 - Q_1) relative to the interquartile range.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `S_B = \\frac{42 + 24 - 2(30)}{42 - 24}`,
          explanation: 'Substitute Q_1 = 24, Q_2 = 30, and Q_3 = 42 into the numerator and denominator.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `\\text{Numerator} = 66 - 60 = 6, \\quad \\text{Denominator} = 42 - 24 = 18 \\implies S_B = \\frac{6}{18} = \\frac{1}{3}`,
          explanation: 'The numerator simplifies to 6 and the interquartile range (denominator) is 18; 6/18 reduces to 1/3.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_B = ${fmt(p2SB.value.sb)} \\quad (\\text{${p2SB.value.interpretation}})`,
          explanation: `S_B = ${fmt(p2SB.value.sb)} > 0 indicates positive (right) skewness because Q_3 is farther from Q_2 (12 units) than Q_1 is (6 units).`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Summary Statistics',
          latex: `\\bar{x} = 64.5, \\quad M_d = 66, \\quad \\sigma = 9`,
          explanation: 'List the given mean, median, and standard deviation. The mode is not provided.',
        },
        {
          title: "Karl Pearson's Empirical Median Formula",
          latex: `S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma}`,
          explanation: 'Using the empirical relation Mean - Mode ≈ 3(Mean - Median) for moderately skewed distributions, we express S_k in terms of the median.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `S_k = \\frac{3(64.5 - 66)}{9}`,
          explanation: 'Substitute x_bar = 64.5, M_d = 66, and sigma = 9.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `\\bar{x} - M_d = -1.5 \\implies 3(-1.5) = -4.5 \\implies S_k = \\frac{-4.5}{9} = -0.5`,
          explanation: 'Compute 64.5 - 66 = -1.5, multiply by 3 to get -4.5, then divide by 9.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_k = ${fmt(p3Sk.value.sk)} \\quad (\\text{${p3Sk.value.interpretation}})`,
          explanation: `S_k = ${fmt(p3Sk.value.sk)} < 0 (mean < median), confirming moderate negative (left) skewness.`,
          highlight: true,
        },
      ],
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
        {
          title: 'Cumulative Frequency Table & Quartile Positions',
          latex: `cf = [8,\\, 24,\\, 36,\\, 44,\\, 50],\\; N = 50 \\implies \\frac{N}{4} = 12.5,\\; \\frac{N}{2} = 25,\\; \\frac{3N}{4} = 37.5`,
          explanation: 'Build cumulative frequencies from f = [8, 16, 12, 8, 6] (N = 50). Locate the quartile classes: Q_1 in 10–20, Q_2 in 20–30, Q_3 in 30–40.',
        },
        {
          title: "Grouped Quartile & Bowley's Formulas",
          latex: `Q_k = L + \\frac{\\frac{kN}{4} - cf_{\\text{prev}}}{f} \\times h, \\qquad S_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}`,
          explanation: 'Interpolate Q_1, Q_2, and Q_3 within their respective classes (h = 10), then compute Bowley’s S_B.',
        },
        {
          title: 'Quartile Substitutions & Values',
          latex: `Q_1 = 10 + \\frac{12.5 - 8}{16}\\times 10 = ${fmt(p4Q1.value)}, \\; Q_2 = 20 + \\frac{25 - 24}{12}\\times 10 = ${fmt(p4Q2.value)}, \\; Q_3 = 30 + \\frac{37.5 - 36}{8}\\times 10 = ${fmt(p4Q3.value)}`,
          explanation: 'Evaluate each quartile: Q_1 = 12.8125, Q_2 = 20.8333, and Q_3 = 31.875.',
        },
        {
          title: "Bowley's Skewness Substitution & Arithmetic",
          latex: `S_B = \\frac{${fmt(p4Q3.value)} + ${fmt(p4Q1.value)} - 2(${fmt(p4Q2.value)})}{${fmt(p4Q3.value)} - ${fmt(p4Q1.value)}} = \\frac{44.6875 - 41.6667}{19.0625} = \\frac{3.0208}{19.0625}`,
          explanation: 'Sum Q_3 + Q_1 = 44.6875, subtract 2*Q_2 = 41.6667 to get numerator 3.0208, and divide by IQR = 19.0625.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_B = ${fmt(p4SB.value.sb, 3)} \\quad (\\text{${p4SB.value.interpretation}})`,
          explanation: `Bowley’s coefficient is S_B = ${fmt(p4SB.value.sb, 3)} > 0, indicating mild positive (right) skewness.`,
          highlight: true,
        },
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
        {
          title: 'Class Midpoints & Step-Deviation Setup',
          latex: `x_i = [15, 25, 35, 45, 55],\\; f_i = [5, 15, 12, 5, 3],\\; N = 40,\\; A = 35,\\; h = 10,\\; u_i = [-2, -1, 0, 1, 2]`,
          explanation: 'List class midpoints x_i and frequencies f_i (total N = 40). Define u_i = (x_i - 35)/10; modal class is 20–30 (f_1 = 15).',
        },
        {
          title: 'Step-Deviation Sums & Grouped Formulas',
          latex: `\\sum f_i u_i = -10 - 15 + 0 + 5 + 6 = -14, \\quad \\sum f_i u_i^2 = 20 + 15 + 0 + 5 + 12 = 52`,
          explanation: 'Compute f_i*u_i = [-10, -15, 0, 5, 6] and f_i*u_i^2 = [20, 15, 0, 5, 12].',
        },
        {
          title: 'Grouped Mean & Grouped Mode',
          latex: `\\bar{x} = 35 + 10\\left(\\frac{-14}{40}\\right) = ${fmt(p5Mean.value)}, \\qquad M_o = 20 + \\frac{15 - 5}{2(15) - 5 - 12}\\times 10 = 20 + \\frac{100}{13} = ${fmt(p5Mode.value)}`,
          explanation: 'Mean is 35 - 3.5 = 31.5; Mode uses L = 20, f_1 = 15, f_0 = 5, f_2 = 12, h = 10 to give 27.6923.',
        },
        {
          title: 'Grouped Standard Deviation & S_k Substitution',
          latex: `\\sigma = 10\\sqrt{\\frac{52}{40} - \\left(\\frac{-14}{40}\\right)^2} = 10\\sqrt{1.3 - 0.1225} = ${fmt(p5VarSD.value.sd)}, \\quad S_k = \\frac{${fmt(p5Mean.value)} - ${fmt(p5Mode.value)}}{${fmt(p5VarSD.value.sd)}}`,
          explanation: 'Variance factor 1.3 - 0.1225 = 1.1775 gives SD = 10.8513. Substitute mean, mode, and SD into S_k = (x_bar - M_o)/sigma.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_k = ${fmt(p5Sk.value.sk, 3)} \\quad (\\text{${p5Sk.value.interpretation}})`,
          explanation: `Karl Pearson’s skewness is S_k = ${fmt(p5Sk.value.sk, 3)} > 0, confirming a right-skewed query-time distribution.`,
          highlight: true,
        },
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
        {
          title: 'Midpoints, Cumulative Frequencies & Step-Deviation Setup',
          latex: `x_i = [10, 30, 50, 70, 90],\\; cf = [18, 40, 50, 56, 60],\\; N = 60,\\; A = 50,\\; h = 20,\\; u_i = [-2, -1, 0, 1, 2]`,
          explanation: 'Compute midpoints, cumulative frequencies (N = 60), and u_i = (x_i - 50)/20. Median position N/2 = 30 falls in class 20–40.',
        },
        {
          title: 'Frequency-Weighted Sums',
          latex: `\\sum f_i u_i = -36 - 22 + 0 + 6 + 8 = -44, \\qquad \\sum f_i u_i^2 = 72 + 22 + 0 + 6 + 16 = 116`,
          explanation: 'Compute f_i*u_i = [-36, -22, 0, 6, 8] and f_i*u_i^2 = [72, 22, 0, 6, 16].',
        },
        {
          title: 'Grouped Mean & Grouped Median',
          latex: `\\bar{x} = 50 + 20\\left(\\frac{-44}{60}\\right) = ${fmt(p6Mean.value)}, \\qquad M_d = 20 + \\frac{30 - 18}{22}\\times 20 = ${fmt(p6Median.value)}`,
          explanation: 'Mean is 50 - 14.6667 = 35.3333; Median interpolates in 20–40 (L = 20, cf_prev = 18, f = 22) to give 30.9091.',
        },
        {
          title: 'Grouped Standard Deviation & S_k Substitution',
          latex: `\\sigma = 20\\sqrt{\\frac{116}{60} - \\left(\\frac{-44}{60}\\right)^2} = 20\\sqrt{1.9333 - 0.5378} = ${fmt(p6VarSD.value.sd)}, \\quad S_k = \\frac{3(${fmt(p6Mean.value)} - ${fmt(p6Median.value)})}{${fmt(p6VarSD.value.sd)}}`,
          explanation: 'SD = 23.6267; substitute x_bar, M_d, and sigma into the empirical median skewness formula S_k = 3(x_bar - M_d)/sigma.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `S_k = ${fmt(p6Sk.value.sk, 3)} \\quad (\\text{${p6Sk.value.interpretation}})`,
          explanation: `S_k = ${fmt(p6Sk.value.sk, 3)} > 0 confirms substantial right skewness in packet delays.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'grouped-karl-pearson-median',
    },
  ],
};
