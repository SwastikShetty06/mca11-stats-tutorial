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
      fullSolutionSteps: [
        {
          title: 'Given Observations & Count',
          latex: `x = [${p1Data.join(', ')}], \\quad x_{\\text{sorted}} = [12, 15, 15, 15, 18, 21, 24], \\quad n = ${p1Data.length}`,
          explanation: 'List all 7 raw API latency measurements (in ms) and note the sample size n = 7.',
        },
        {
          title: 'Arithmetic Mean Formula',
          latex: `\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i`,
          explanation: 'For ungrouped raw observations, the arithmetic mean is the sum of all values divided by n.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `\\bar{x} = \\frac{12 + 18 + 15 + 21 + 15 + 24 + 15}{7}`,
          explanation: 'Substitute each of the 7 latency values into the numerator and n = 7 into the denominator.',
        },
        {
          title: 'Intermediate Summation & Division',
          latex: `\\sum_{i=1}^{7} x_i = 120 \\implies \\bar{x} = \\frac{120}{7} = 17.142857\\ldots`,
          explanation: 'Summing the 7 latencies gives 120 ms; dividing 120 by 7 yields approximately 17.1429 ms.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\bar{x} = ${fmt(p1Mean.value)} \\text{ ms}`,
          explanation: `The average API response latency across the 7 requests is ${fmt(p1Mean.value)} ms.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Values & Arithmetic Mean',
          latex: `x = [${p2Data.join(', ')}], \\quad n = ${p2Data.length}, \\quad \\sum x_i = 70 \\implies \\bar{x} = \\frac{70}{5} = 14 \\text{ s}`,
          explanation: 'First compute the mean of the 5 batch execution times: (10 + 12 + 14 + 16 + 18) / 5 = 14 s.',
        },
        {
          title: 'Standard Deviation & CV Formulas',
          latex: `\\sigma = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}, \\qquad CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%`,
          explanation: 'CV expresses population standard deviation as a percentage of the mean, giving a unit-free relative measure of dispersion.',
        },
        {
          title: 'Deviations & Squared Deviations',
          latex: `(x_i - 14):\\; [-4,\\,-2,\\,0,\\,2,\\,4] \\implies (x_i - 14)^2:\\; [16,\\,4,\\,0,\\,4,\\,16]`,
          explanation: 'Subtract the mean 14 from each observation and square each deviation.',
        },
        {
          title: 'Intermediate Variance, SD & CV Arithmetic',
          latex: `\\sum (x_i - 14)^2 = 40,\\; \\sigma = \\sqrt{\\frac{40}{5}} = \\sqrt{8} \\approx 2.8284,\\; CV = \\frac{2.8284}{14} \\times 100\\%`,
          explanation: 'The sum of squared deviations is 40, variance is 40/5 = 8, SD is sqrt(8) = 2.8284 s, and we divide by 14 s.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `CV = ${fmt(p2CV.value, 2)}\\%`,
          explanation: `The Coefficient of Variation is ${fmt(p2CV.value, 2)}%, indicating moderate relative spread around the 14 s mean.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Discrete Distribution & Total Frequency',
          latex: `x = [${p3X.join(', ')}], \\quad f = [${p3F.join(', ')}], \\quad N = \\sum f_i = 6 + 14 + 18 + 8 + 4 = 50`,
          explanation: 'List the defect counts x_i, their frequencies f_i, and sum the frequencies to get N = 50 builds.',
        },
        {
          title: 'Discrete Frequency Mean Formula',
          latex: `\\bar{x} = \\frac{\\sum f_i x_i}{N}`,
          explanation: 'Each distinct value x_i is weighted by its frequency f_i before dividing by total frequency N.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `\\bar{x} = \\frac{0(6) + 1(14) + 2(18) + 3(8) + 4(4)}{50}`,
          explanation: 'Multiply each defect count by its corresponding frequency and divide the total by N = 50.',
        },
        {
          title: 'Intermediate Products & Summation',
          latex: `f_i x_i = [0,\\,14,\\,36,\\,24,\\,16] \\implies \\sum f_i x_i = 0 + 14 + 36 + 24 + 16 = 90`,
          explanation: 'Adding the five products gives total defects = 90 across 50 builds; 90 / 50 = 1.8.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\bar{x} = ${fmt(p3Mean.value)} \\text{ defects/build}`,
          explanation: `On average, there are ${fmt(p3Mean.value)} defects per software build.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Given Dataset & Arithmetic Mean',
          latex: `x = [${p4Data.join(', ')}], \\quad n = ${p4Data.length}, \\quad \\bar{x} = \\frac{8 + 12 + 16 + 20 + 24}{5} = \\frac{80}{5} = 16`,
          explanation: 'The dataset is already sorted; its sum is 80 and the arithmetic mean is 80 / 5 = 16.',
        },
        {
          title: 'Mean Deviation & Coefficient Formulas',
          latex: `MD(\\bar{x}) = \\frac{1}{n} \\sum_{i=1}^{n} |x_i - \\bar{x}|, \\qquad \\text{Coeff. of } MD = \\frac{MD(\\bar{x})}{\\bar{x}}`,
          explanation: 'Mean Deviation averages the absolute distances from the mean; dividing by the mean gives the dimensionless coefficient.',
        },
        {
          title: 'Absolute Deviations Breakdown',
          latex: `|8 - 16| = 8,\\; |12 - 16| = 4,\\; |16 - 16| = 0,\\; |20 - 16| = 4,\\; |24 - 16| = 8`,
          explanation: 'Compute |x_i - 16| for each of the 5 observations.',
        },
        {
          title: 'Intermediate Summation & Ratio',
          latex: `\\sum |x_i - 16| = 8 + 4 + 0 + 4 + 8 = 24 \\implies MD(\\bar{x}) = \\frac{24}{5} = 4.8 \\implies \\frac{4.8}{16}`,
          explanation: 'The sum of absolute deviations is 24, so MD(x_bar) = 4.8; dividing 4.8 by x_bar = 16 gives 0.3.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `\\text{Coeff. of } MD = ${fmt(p4MD.value.coeffOfMD)}`,
          explanation: `The Coefficient of Mean Deviation about the Mean is ${fmt(p4MD.value.coeffOfMD)} (30% of the mean).`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Exclusive Class Boundaries & Modal Class',
          latex: `9.5\\text{–}19.5\\,(5),\\; 19.5\\text{–}29.5\\,(11),\\; \\mathbf{29.5\\text{–}39.5\\,(22)},\\; 39.5\\text{–}49.5\\,(12),\\; 49.5\\text{–}59.5\\,(5)`,
          explanation: 'Subtract 0.5 from lower limits and add 0.5 to upper limits to make inclusive classes continuous. The highest frequency f_1 = 22 identifies 29.5–39.5 as the modal class.',
        },
        {
          title: 'Grouped Mode Formula',
          latex: `M_o = L + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h`,
          explanation: 'Grouped mode interpolates within the modal class using the excess of modal frequency over its neighboring classes.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `L = 29.5,\\; f_1 = 22,\\; f_0 = 11,\\; f_2 = 12,\\; h = 10 \\implies M_o = 29.5 + \\left(\\frac{22 - 11}{2(22) - 11 - 12}\\right) \\times 10`,
          explanation: 'Substitute lower boundary L = 29.5, modal frequency f_1 = 22, preceding f_0 = 11, succeeding f_2 = 12, and width h = 10.',
        },
        {
          title: 'Intermediate Arithmetic',
          latex: `f_1 - f_0 = 11,\\quad 2f_1 - f_0 - f_2 = 44 - 23 = 21 \\implies M_o = 29.5 + \\frac{11}{21} \\times 10 = 29.5 + 5.2381`,
          explanation: 'Numerator is 11 and denominator is 21; (11/21) * 10 = 5.2381, which adds to 29.5.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `M_o = ${fmt(p5Mode.value, 2)} \\text{ MB}`,
          explanation: `The modal memory usage is ${fmt(p5Mode.value, 2)} MB, lying near the center of the 29.5–39.5 MB modal class.`,
          highlight: true,
        },
      ],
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
      fullSolutionSteps: [
        {
          title: 'Class Midpoints & Step-Deviation Setup',
          latex: `x_i = [10, 30, 50, 70, 90],\\; f_i = [6, 14, 20, 7, 3],\\; N = 50,\\; A = 50,\\; h = 20,\\; u_i = \\frac{x_i - 50}{20} = [-2, -1, 0, 1, 2]`,
          explanation: 'Compute class midpoints x_i, total frequency N = 50, and step-deviations u_i centered at assumed mean A = 50 with class width h = 20.',
        },
        {
          title: 'Step-Deviation Mean, SD & CV Formulas',
          latex: `\\bar{x} = A + h\\frac{\\sum f_i u_i}{N}, \\quad \\sigma = h\\sqrt{\\frac{\\sum f_i u_i^2}{N} - \\left(\\frac{\\sum f_i u_i}{N}\\right)^2}, \\quad CV = \\frac{\\sigma}{\\bar{x}}\\times 100\\%`,
          explanation: 'Step-deviation simplifies grouped arithmetic by scaling midpoints to small integers u_i.',
        },
        {
          title: 'Frequency-Weighted Sums',
          latex: `\\sum f_i u_i = 6(-2)+14(-1)+20(0)+7(1)+3(2) = -13, \\quad \\sum f_i u_i^2 = 24+14+0+7+12 = 57`,
          explanation: 'Compute f_i*u_i = [-12, -14, 0, 7, 6] summing to -13, and f_i*u_i^2 = [24, 14, 0, 7, 12] summing to 57.',
        },
        {
          title: 'Grouped Mean Calculation',
          latex: `\\bar{x} = 50 + 20\\left(\\frac{-13}{50}\\right) = 50 - 5.2 = 44.8 \\text{ Mbps}`,
          explanation: 'Substitute sum(f*u) = -13 and N = 50 into the mean formula to obtain x_bar = 44.8 Mbps.',
        },
        {
          title: 'Standard Deviation & CV Substitution',
          latex: `\\sigma = 20\\sqrt{\\frac{57}{50} - (-0.26)^2} = 20\\sqrt{1.14 - 0.0676} = 20\\sqrt{1.0724} \\approx 20.7113, \\quad CV = \\frac{20.7113}{44.8}\\times 100\\%`,
          explanation: 'Inside the square root: 57/50 = 1.14 and (-13/50)^2 = 0.0676, giving sqrt(1.0724) = 1.03557, times 20 = 20.7113 Mbps.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `CV = ${fmt(p6VarSD.value.cv, 2)}\\%`,
          explanation: `The Coefficient of Variation is ${fmt(p6VarSD.value.cv, 2)}%, showing high relative variability in daily network throughput.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'grouped-cv',
    },
  ],
};
