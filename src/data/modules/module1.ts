import { ModuleMeta } from '../types';
import {
  meanRaw,
  medianRaw,
  modeRaw,
  meanDiscrete,
  medianDiscrete,
  modeDiscrete,
  groupedMeanStepDev,
  groupedMedian,
  groupedMode,
  groupedQuartile,
  rangeRaw,
  quartileDeviation,
  meanDeviation,
  sdRaw,
  cvRaw,
  groupedVarianceSD,
  combinedMean,
  combinedSD,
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
// Computed datasets for Module 1 (zero hand-coded answers)
// ============================================================================

// m1-t1: Raw data
const t1WorkedData = [12, 15, 18, 15, 22, 25, 15, 30];
const t1WorkedMean = meanRaw(t1WorkedData);
const t1WorkedMedian = medianRaw(t1WorkedData);
const t1WorkedMode = modeRaw(t1WorkedData);

const t1EasyData = [14, 18, 20, 22, 26];
const t1EasyMean = meanRaw(t1EasyData);

const t1MedData = [42, 18, 25, 30, 19, 36];
const t1MedMedian = medianRaw(t1MedData);

const t1ExamData = [10, 12, 12, 15, 18, 21, 90];
const t1ExamMedian = medianRaw(t1ExamData);
const t1ExamMode = modeRaw(t1ExamData);

const t1CheckNumData = [8, 12, 16, 20, 24];
const t1CheckNumMean = meanRaw(t1CheckNumData);

// Example 1.1 & 1.2 shared grouped dataset from MCA11_notes.tex
const ex11Classes: GroupedClass[] = [
  { lower: 0, upper: 10, frequency: 4 },
  { lower: 10, upper: 20, frequency: 6 },
  { lower: 20, upper: 30, frequency: 10 },
  { lower: 30, upper: 40, frequency: 20 },
  { lower: 40, upper: 50, frequency: 6 },
  { lower: 50, upper: 60, frequency: 4 },
];
const ex11Mean = groupedMeanStepDev(ex11Classes, 35, 10);
const ex11Median = groupedMedian(ex11Classes);
const ex11Mode = groupedMode(ex11Classes);
const ex11VarSD = groupedVarianceSD(ex11Classes, 35, 10);
const ex11Q1 = groupedQuartile(ex11Classes, 1);
const ex11Q3 = groupedQuartile(ex11Classes, 3);
const ex11QD = quartileDeviation(ex11Q1.value, ex11Q3.value);
const ex11Sk = karlPearsonSkewness({
  mean: ex11Mean.value,
  sd: ex11VarSD.value.sd,
  mode: ex11Mode.value,
});
const ex11SB = bowleySkewness(ex11Q1.value, ex11Median.value, ex11Q3.value);

// m1-t2: Discrete & Grouped Practice
const t2EasyX = [1, 2, 3, 4, 5];
const t2EasyF = [3, 5, 8, 3, 1];
const t2EasyMean = meanDiscrete(t2EasyX, t2EasyF);
const t2EasyMedian = medianDiscrete(t2EasyX, t2EasyF);
const t2EasyMode = modeDiscrete(t2EasyX, t2EasyF);

const t2MedClasses: GroupedClass[] = [
  { lower: 10, upper: 20, frequency: 5 },
  { lower: 20, upper: 30, frequency: 12 },
  { lower: 30, upper: 40, frequency: 18 },
  { lower: 40, upper: 50, frequency: 10 },
  { lower: 50, upper: 60, frequency: 5 },
];
const t2MedMedian = groupedMedian(t2MedClasses);

const t2ExamClasses: GroupedClass[] = [
  { lower: 10, upper: 19, frequency: 6 },
  { lower: 20, upper: 29, frequency: 14 },
  { lower: 30, upper: 39, frequency: 20 },
  { lower: 40, upper: 49, frequency: 10 },
];
const t2ExamMode = groupedMode(t2ExamClasses);

const t2CheckClasses: GroupedClass[] = [
  { lower: 0, upper: 20, frequency: 8 },
  { lower: 20, upper: 40, frequency: 12 },
  { lower: 40, upper: 60, frequency: 10 },
];
const t2CheckMean = groupedMeanStepDev(t2CheckClasses, 30, 20);

// m1-t3: Dispersion Practice
const t3EasyData = [10, 14, 18, 22, 26];
const t3EasyRange = rangeRaw(t3EasyData);
const t3EasySD = sdRaw(t3EasyData, false);

const t3MedData = [48, 50, 52, 50, 50];
const t3MedCV = cvRaw(t3MedData);
const t3MedMD = meanDeviation(t3MedData, 'mean');

const t3ExamCombMean = combinedMean(40, 62, 60, 72);
const t3ExamCombSD = combinedSD(40, 62, 6, 60, 72, 8);

const t3CheckSD = sdRaw([2, 4, 6, 8, 10], false);

// m1-t4: Skewness Practice
const t4EasySk = karlPearsonSkewness({ mean: 45, sd: 5, mode: 40 });
const t4MedSk = karlPearsonSkewness({ mean: 64, sd: 12, median: 60 });
const t4ExamSB = bowleySkewness(22, 30, 46);
const t4CheckSB = bowleySkewness(15, 25, 35);

// m1-t5: Graphical Representation Practice
const t5EasyAngleVal = (45 / 180) * 360;
const t5MedMedian = groupedMedian([
  { lower: 0, upper: 10, frequency: 5 },
  { lower: 10, upper: 20, frequency: 15 },
  { lower: 20, upper: 30, frequency: 20 },
  { lower: 30, upper: 40, frequency: 10 },
]);
const t5ExamMode = groupedMode([
  { lower: 0, upper: 10, frequency: 6 },
  { lower: 10, upper: 20, frequency: 18 },
  { lower: 20, upper: 30, frequency: 12 },
  { lower: 30, upper: 40, frequency: 4 },
]);

export const module1: ModuleMeta = {
  id: 'm1',
  number: 1,
  title: 'Descriptive Statistics',
  coCode: 'CO1',
  hours: 8,
  description:
    'Central tendency, dispersion, Karl Pearson & Bowley skewness, and graphical representation.',
  topics: [
    // ========================================================================
    // m1-t1: Central Tendency of Raw Data (Mean, Median, Mode)
    // ========================================================================
    {
      id: 'm1-t1',
      moduleId: 'm1',
      title: 'Central Tendency of Raw Data (Mean, Median, Mode)',
      coCode: 'CO1',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Summarizing Raw Observations into a Single Center',
          bodyMarkdown:
            'Descriptive statistics summarizes and organizes raw (ungrouped) observations $x_1, x_2, \\dots, x_n$ without making inferences beyond the observed data. A **measure of central tendency** identifies the typical or central value around which observations cluster:\n\n' +
            '- **Arithmetic Mean ($\\bar{x}$):** The arithmetic balance point computed from every observation.\n' +
            '- **Median ($M_d$):** The middle-most positional value after sorting in ascending order ($50\\%$ below, $50\\%$ above).\n' +
            '- **Mode ($M_o$):** The most frequently occurring value (highest concentration).',
          analogy:
            'Think of profiling API response latencies in a microservice: the Mean is total CPU time divided by request count (sensitive to a single 5-second timeout spike), the Median (p50) is the middle request latency unaffected by tail spikes, and the Mode is the most common latency bucket.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Raw Data Central Tendency Formulas',
          latex:
            '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}, \\qquad M_d = \\begin{cases} \\left(\\frac{n+1}{2}\\right)^{\\text{th}}\\text{ obs} & n \\text{ odd} \\\\ \\frac{\\left(\\frac{n}{2}\\right)^{\\text{th}} + \\left(\\frac{n}{2}+1\\right)^{\\text{th}}}{2} & n \\text{ even} \\end{cases}, \\qquad M_o = 3M_d - 2\\bar{x}\\text{ (empirical)}',
          variables: [
            { symbol: 'x_i', meaning: 'Individual raw observation', unit: 'data unit' },
            { symbol: 'n', meaning: 'Total number of observations' },
            { symbol: '\\bar{x}', meaning: 'Arithmetic mean of raw data' },
            { symbol: 'M_d', meaning: 'Median (after sorting ascending)' },
            { symbol: 'M_o', meaning: 'Mode (most frequent value)' },
          ],
          whenToUse:
            'Use Mean for symmetric, outlier-free numeric data; Median when extreme outliers or skewed distributions are present; Mode for nominal categories or peak-frequency identification.',
          whenNotToUse:
            'Avoid Mean as the sole summary when severe outliers distort the average; avoid Mode if every observation occurs only once.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Mean Minimizes Squared Error and Median Minimizes Absolute Error',
          derivationSteps: [
            {
              latex: 'S(c) = \\sum_{i=1}^{n} (x_i - c)^2',
              explanation:
                'Consider choosing a single representative constant $c$ to minimize total squared deviation across all $n$ observations.',
            },
            {
              latex: '\\frac{dS}{dc} = -2\\sum_{i=1}^{n}(x_i - c) = 0 \\implies nc = \\sum_{i=1}^{n} x_i \\implies c = \\bar{x}',
              explanation:
                'Setting the derivative to zero yields the Arithmetic Mean, proving $\\sum (x_i - \\bar{x}) = 0$ and $\\sum (x_i - \\bar{x})^2$ is minimum.',
            },
            {
              latex: 'y_i = ax_i + b \\implies \\bar{y} = a\\bar{x} + b',
              explanation:
                'Linearity under change of origin ($b$) and scale ($a$) makes $\\bar{x}$ algebraically tractable for combined means.',
            },
          ],
          intuition:
            'Mean acts like the physical center of mass on a number line, whereas Median acts like a rank-order split point where half the data lies on each side.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm1-t1-ex1',
          problem:
            'Find the Arithmetic Mean ($\\bar{x}$), Median ($M_d$), and Mode ($M_o$) for the following raw query execution times (in ms): $12, 15, 18, 15, 22, 25, 15, 30$.',
          data: { raw: t1WorkedData },
          steps: [
            {
              title: 'Compute Arithmetic Mean',
              latex: `\\bar{x} = \\frac{12+15+18+15+22+25+15+30}{8} = \\frac{152}{8} = ${fmt(t1WorkedMean.value)}`,
              explanation: 'Sum all $n=8$ observations and divide by $8$.',
            },
            {
              title: 'Sort Data and Compute Median',
              latex: `[12, 15, 15, 15, 18, 22, 25, 30] \\implies M_d = \\frac{x_{(4)} + x_{(5)}}{2} = \\frac{15 + 18}{2} = ${fmt(t1WorkedMedian.value)}`,
              explanation: 'Since $n=8$ is even, average the $4^{\\text{th}}$ and $5^{\\text{th}}$ sorted values.',
            },
            {
              title: 'Identify Mode',
              latex: `M_o = ${fmt(t1WorkedMode.value.modes[0])} \\quad (\\text{frequency} = ${t1WorkedMode.value.maxFrequency})`,
              explanation: 'The value $15$ occurs $3$ times, more than any other observation.',
              highlight: true,
            },
          ],
          finalAnswer: `Mean = ${fmt(t1WorkedMean.value)} ms, Median = ${fmt(t1WorkedMedian.value)} ms, Mode = ${fmt(t1WorkedMode.value.modes[0])} ms`,
          interpretation:
            'Because the single high value $30$ pulls the mean slightly above the median ($19 > 16.5 > 15$), the distribution has a mild positive skew.',
          sourceTag: 'extra',
        },
        {
          type: 'widget',
          component: 'DataEntryCalculator',
          props: {
            initialData: t1WorkedData,
            mode: 'centralTendency',
            title: 'Raw Data Central Tendency Explorer',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm1-t1-p1',
              difficulty: 'easy',
              question:
                'Compute the arithmetic mean of the 5 CPU temperatures (°C): $14, 18, 20, 22, 26$.',
              data: { raw: t1EasyData },
              answer: { value: t1EasyMean.value, tolerance: 0.01, unit: '°C' },
              hints: [
                'Add all 5 observations together.',
                'Divide the sum by $n = 5$.',
                'Check: $(14+18+20+22+26)/5$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: 'x = [14, 18, 20, 22, 26], \\quad n = 5',
                  explanation:
                    'We have $n = 5$ raw (ungrouped) CPU temperature observations $x_1, \\dots, x_5$ in °C.',
                },
                {
                  title: 'Select Arithmetic Mean Formula',
                  latex: '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}',
                  explanation:
                    'For ungrouped numeric data without extreme outliers, the raw-data arithmetic mean sums all observations and divides by $n$.',
                },
                {
                  title: 'Substitute Observations into Formula',
                  latex: '\\bar{x} = \\frac{14 + 18 + 20 + 22 + 26}{5}',
                  explanation: 'Place all 5 temperature readings in the numerator and $n = 5$ in the denominator.',
                },
                {
                  title: 'Compute Intermediate Sum',
                  latex: '\\sum_{i=1}^{5} x_i = 14 + 18 + 20 + 22 + 26 = 100',
                  explanation: 'Adding sequentially: $14+18=32$, $32+20=52$, $52+22=74$, $74+26=100$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\bar{x} = \\frac{100}{5} = ${fmt(t1EasyMean.value)}\\text{ °C}`,
                  explanation:
                    `The arithmetic mean CPU temperature is ${fmt(t1EasyMean.value)} °C, representing the exact balance point of the 5 readings.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t1-p2',
              difficulty: 'medium',
              question:
                'Find the median ($M_d$) of the unsorted packet-loss counts: $42, 18, 25, 30, 19, 36$.',
              data: { raw: t1MedData },
              answer: { value: t1MedMedian.value, tolerance: 0.01 },
              hints: [
                'Always sort the data in ascending order first!',
                'With $n = 6$ (even), average the 3rd and 4th sorted values.',
                'Sorted: $18, 19, 25, 30, 36, 42$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: 'x = [42, 18, 25, 30, 19, 36], \\quad n = 6 \\text{ (even)}',
                  explanation:
                    'We are given $n = 6$ unsorted packet-loss observations $x_1, \\dots, x_6$.',
                },
                {
                  title: 'Sort Data in Ascending Order',
                  latex: 'x_{\\text{sorted}} = [18, 19, 25, 30, 36, 42]',
                  explanation:
                    'Median is a positional average, so the observations must be ordered from smallest to largest before locating the middle.',
                },
                {
                  title: 'Select Even-n Median Formula',
                  latex: 'M_d = \\frac{x_{(n/2)} + x_{(n/2 + 1)}}{2} = \\frac{x_{(3)} + x_{(4)}}{2}',
                  explanation:
                    'Because $n = 6$ is even, there is no single middle item; we average the $3^{\\text{rd}}$ and $4^{\\text{th}}$ sorted values.',
                },
                {
                  title: 'Substitute Middle Values and Compute',
                  latex: 'x_{(3)} = 25, \\; x_{(4)} = 30 \\implies M_d = \\frac{25 + 30}{2} = \\frac{55}{2}',
                  explanation: 'Sum the two center values ($25 + 30 = 55$) and divide by $2$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_d = ${fmt(t1MedMedian.value)}`,
                  explanation:
                    `The median packet-loss count is ${fmt(t1MedMedian.value)}, splitting the ordered observations into three values below ($18, 19, 25$) and three above ($30, 36, 42$).`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm1-t1-p3',
              difficulty: 'exam',
              question:
                'For the latency dataset $10, 12, 12, 15, 18, 21, 90$, compute the Median ($M_d$). (Notice how the outlier $90$ affects $\\bar{x}$ vs $M_d$.)',
              data: { raw: t1ExamData },
              answer: { value: t1ExamMedian.value, tolerance: 0.01 },
              hints: [
                'The dataset is already sorted and has $n = 7$ (odd).',
                'For odd $n$, pick the $((n+1)/2)$-th observation.',
                'The 4th observation is the median.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: 'x = [10, 12, 12, 15, 18, 21, 90], \\quad n = 7 \\text{ (odd)}',
                  explanation:
                    'The $n = 7$ latency observations are already sorted in ascending order, with one extreme high value ($90$).',
                },
                {
                  title: 'Select Odd-n Median Formula',
                  latex: 'M_d = \\left(\\frac{n + 1}{2}\\right)^{\\text{th}} \\text{ sorted observation}',
                  explanation:
                    'Because $n = 7$ is odd, the median is the single center observation; Median is chosen over Mean here because it resists the outlier $90$.',
                },
                {
                  title: 'Substitute n = 7 to Find Position',
                  latex: '\\text{Position} = \\frac{7 + 1}{2} = \\frac{8}{2} = 4^{\\text{th}} \\text{ observation}',
                  explanation: 'Counting from the left: $x_{(1)}=10, x_{(2)}=12, x_{(3)}=12, x_{(4)}=15$.',
                },
                {
                  title: 'Compare with Mean and Mode',
                  latex: `\\bar{x} = \\frac{10+12+12+15+18+21+90}{7} = \\frac{178}{7} \\approx 25.43, \\quad M_o = ${fmt(t1ExamMode.value.modes[0])}`,
                  explanation:
                    'The single outlier $90$ pulls the mean up to $25.43$, whereas the mode ($12$, occurring twice) and median ($15$) stay in the main cluster.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_d = ${fmt(t1ExamMedian.value)}`,
                  explanation:
                    `The median latency is ${fmt(t1ExamMedian.value)}, which remains completely unaffected by the extreme tail spike of $90$.`,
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
              wrong: 'Computing Median directly on unsorted data.',
              why: 'Median is a positional average; middle position is meaningless unless values are ordered.',
              right: 'Always sort the raw observations in ascending order before locating the middle index.',
            },
            {
              wrong: 'Taking the (n/2)-th value as Median when n is even.',
              why: 'When $n$ is even, there is no single middle item—two items straddle the center.',
              right: 'Average the $(n/2)^{\\text{th}}$ and $(n/2 + 1)^{\\text{th}}$ sorted observations.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm1-t1-c1',
              type: 'mcq',
              question: 'Which property of the Arithmetic Mean is ALWAYS true?',
              options: [
                'Sum of deviations from the mean is zero: sum(x_i - xbar) = 0',
                'It is unaffected by extreme outliers',
                'It is always one of the observed values in the dataset',
                'It cannot be computed for negative numbers',
              ],
              correctIndex: 0,
              explanation:
                'By definition of $\\bar{x} = \\frac{\\sum x_i}{n}$, $\\sum (x_i - \\bar{x}) = \\sum x_i - n\\bar{x} = 0$.',
            },
            {
              id: 'm1-t1-c2',
              type: 'numeric',
              question: 'Find the arithmetic mean of $[8, 12, 16, 20, 24]$.',
              answer: { value: t1CheckNumMean.value, tolerance: 0.01 },
              explanation: `Sum = 80, divided by 5 gives ${fmt(t1CheckNumMean.value)}.`,
            },
            {
              id: 'm1-t1-c3',
              type: 'mcq',
              question:
                'For a dataset with a few extreme high outliers (e.g., server timeout spikes), which measure best represents a typical request?',
              options: ['Median', 'Mean', 'Range', 'Maximum'],
              correctIndex: 0,
              explanation:
                'Median is resistant to extreme outliers, whereas the Mean gets pulled toward the tail.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m1-t2: Central Tendency for Discrete & Grouped Data
    // ========================================================================
    {
      id: 'm1-t2',
      moduleId: 'm1',
      title: 'Central Tendency for Discrete & Grouped Data',
      coCode: 'CO1',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Frequency Distributions: Discrete vs. Grouped Classes',
          bodyMarkdown:
            '- **Discrete Frequency Data:** Distinct values $x_i$ paired with frequencies $f_i$, where $N = \\sum f_i$.\n' +
            '- **Grouped (Continuous) Frequency Data:** Observations grouped into class intervals $[L_i, U_i)$ with frequency $f_i$, class midpoint $x_i = \\frac{L_i + U_i}{2}$, and class width $h = U_i - L_i$.\n\n' +
            'If class intervals are **inclusive** (e.g., $10\\text{--}19, 20\\text{--}29$), convert them to **exclusive (continuous)** boundaries before computing Median, Mode, or Quartiles by subtracting $0.5$ from lower limits and adding $0.5$ to upper limits ($9.5\\text{--}19.5, 19.5\\text{--}29.5$, so $h = 10$).',
          analogy:
            'Think of a histogram bucketed in a monitoring dashboard like Prometheus: instead of storing 10,000 raw timestamps, you store bucket counts $f_i$ and estimate percentiles (Median) by linearly interpolating inside the target bucket.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Step-Deviation Mean, Grouped Median & Grouped Mode',
          latex:
            '\\bar{x} = A + \\left(\\frac{\\sum f_i u_i}{N}\\right)h, \\quad M_d = L + \\left(\\frac{\\frac{N}{2} - cf_{\\text{prev}}}{f}\\right)h, \\quad M_o = L + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h',
          variables: [
            { symbol: 'A', meaning: 'Assumed mean (typically middle class midpoint)' },
            { symbol: 'u_i', meaning: 'Step deviation (x_i - A) / h' },
            { symbol: 'N', meaning: 'Total frequency sum f_i' },
            { symbol: 'L', meaning: 'Lower exclusive boundary of median/modal class' },
            { symbol: 'cf_{\\text{prev}}', meaning: 'Cumulative frequency before median class' },
            { symbol: 'f_1, f_0, f_2', meaning: 'Frequencies of modal, preceding, and succeeding classes' },
            { symbol: 'h', meaning: 'Class width' },
          ],
          whenToUse:
            'Use Step-Deviation when class widths $h$ are equal; use Grouped Median/Mode on continuous (exclusive) class boundaries.',
          whenNotToUse:
            'Do not apply Grouped Mode when $2f_1 - f_0 - f_2 \\le 0$ or the distribution is bimodal; use $M_o = 3M_d - 2\\bar{x}$ instead.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Grouped Median Uses Linear Interpolation',
          derivationSteps: [
            {
              latex: '\\text{Position} = \\frac{N}{2} \\text{ lies in } [L, L+h)',
              explanation:
                'Cumulative frequency reaches $cf_{\\text{prev}}$ at $L$ and $cf_{\\text{prev}} + f$ at $L+h$.',
            },
            {
              latex: '\\frac{M_d - L}{h} = \\frac{\\frac{N}{2} - cf_{\\text{prev}}}{f}',
              explanation:
                'Assuming observations are uniformly distributed inside the median class, the fraction of width traversed equals the fraction of frequency needed.',
            },
          ],
          intuition:
            'Grouped Mode similarly shifts from the modal class midpoint toward whichever neighboring class ($f_0$ or $f_2$) has higher density.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm1-t2-ex1',
          problem:
            'Example 1.1 (Notes): Calculate Mean ($\\bar{x}$), Median ($M_d$), and Mode ($M_o$) for server response times (in ms): $[0,10): 4,\\; [10,20): 6,\\; [20,30): 10,\\; [30,40): 20,\\; [40,50): 6,\\; [50,60): 4$ ($N=50$).',
          data: { classes: ex11Classes },
          steps: [
            {
              title: 'Step-Deviation Mean (A = 35, h = 10)',
              latex: `\\sum f_i u_i = -20 \\implies \\bar{x} = 35 + \\left(\\frac{-20}{50}\\right)\\times 10 = ${fmt(ex11Mean.value)}\\text{ ms}`,
              explanation: 'Midpoints $x_i = 5, 15, 25, 35, 45, 55$ give $u_i = -3,-2,-1,0,1,2$.',
            },
            {
              title: 'Grouped Median',
              latex: `\\frac{N}{2} = 25 \\implies \\text{Median Class } 30\\text{--}40 \\implies M_d = 30 + \\left(\\frac{25 - 20}{20}\\right)\\times 10 = ${fmt(ex11Median.value)}\\text{ ms}`,
              explanation: 'Smallest $cf \\ge 25$ is $40$ in class $30\\text{--}40$ ($cf_{\\text{prev}} = 20, f = 20$).',
            },
            {
              title: 'Grouped Mode',
              latex: `\\text{Modal Class } 30\\text{--}40 \\implies M_o = 30 + \\left(\\frac{20 - 10}{2(20) - 10 - 6}\\right)\\times 10 = ${fmt(ex11Mode.value, 2)}\\text{ ms}`,
              explanation: 'Highest frequency is $f_1 = 20$, with $f_0 = 10$ and $f_2 = 6$.',
              highlight: true,
            },
          ],
          finalAnswer: `Mean = ${fmt(ex11Mean.value)} ms, Median = ${fmt(ex11Median.value)} ms, Mode = ${fmt(ex11Mode.value, 2)} ms`,
          interpretation:
            'Most server responses cluster in the $30\\text{--}40$ ms bucket, with a slight left tail pulling the mean down to $31$ ms.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'FrequencyTableBuilder',
          props: {
            initialClasses: ex11Classes,
            title: 'Grouped Frequency Table & Central Tendency Builder',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm1-t2-p1',
              difficulty: 'easy',
              question:
                'For discrete data $x = [1, 2, 3, 4, 5]$ with frequencies $f = [3, 5, 8, 3, 1]$, compute the arithmetic mean $\\bar{x}$.',
              data: { x: t2EasyX, f: t2EasyF },
              answer: { value: t2EasyMean.value, tolerance: 0.01 },
              hints: [
                'Compute $\\sum f_i x_i = 1(3)+2(5)+3(8)+4(3)+5(1)$.',
                'Compute $N = \\sum f_i = 20$.',
                'Divide $\\sum f_i x_i$ by $N$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Discrete Values and Frequencies',
                  latex: 'x_i = [1, 2, 3, 4, 5], \\quad f_i = [3, 5, 8, 3, 1]',
                  explanation:
                    'Each distinct value $x_i$ is weighted by its frequency $f_i$.',
                },
                {
                  title: 'Select Discrete Frequency Mean Formula',
                  latex: '\\bar{x} = \\frac{\\sum_{i=1}^{k} f_i x_i}{N}, \\quad N = \\sum_{i=1}^{k} f_i',
                  explanation:
                    'For a discrete frequency table, each value $x_i$ must be multiplied by its count $f_i$ before dividing by total frequency $N$.',
                },
                {
                  title: 'Compute Total Frequency N and Products f_i x_i',
                  latex: 'N = 3 + 5 + 8 + 3 + 1 = 20, \\quad \\sum f_i x_i = 1(3) + 2(5) + 3(8) + 4(3) + 5(1)',
                  explanation: 'Substitute each $(x_i, f_i)$ pair into the numerator and denominator.',
                },
                {
                  title: 'Evaluate Intermediate Arithmetic',
                  latex: '\\sum f_i x_i = 3 + 10 + 24 + 12 + 5 = 54',
                  explanation:
                    `Summing the 5 products gives $54$ (for reference, discrete median is ${fmt(t2EasyMedian.value)} and mode is ${fmt(t2EasyMode.value.modes[0])}).`,
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\bar{x} = \\frac{54}{20} = ${fmt(t2EasyMean.value)}`,
                  explanation:
                    `The weighted arithmetic mean of the discrete distribution is ${fmt(t2EasyMean.value)}.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t2-p2',
              difficulty: 'medium',
              question:
                'Find the grouped Median ($M_d$) for classes $[10,20): 5,\\; [20,30): 12,\\; [30,40): 18,\\; [40,50): 10,\\; [50,60): 5$.',
              data: { classes: t2MedClasses },
              answer: { value: t2MedMedian.value, tolerance: 0.01 },
              hints: [
                'Compute $N = 50$, so $N/2 = 25$.',
                'Cumulative frequencies: $5, 17, 35, 45, 50$. Median class is $30\\text{--}40$.',
                'Use $L=30, cf_{\\text{prev}}=17, f=18, h=10$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Classes, Frequencies, and Cumulative Frequencies',
                  latex: 'N = 5 + 12 + 18 + 10 + 5 = 50, \\quad cf = [5, 17, 35, 45, 50]',
                  explanation:
                    'The classes $[10,20), [20,30), [30,40), [40,50), [50,60)$ are already continuous (exclusive) with uniform width $h = 10$.',
                },
                {
                  title: 'Select Grouped Median Formula & Locate Median Class',
                  latex: '\\frac{N}{2} = \\frac{50}{2} = 25 \\implies \\text{Median Class } [30, 40), \\quad M_d = L + \\left(\\frac{\\frac{N}{2} - cf_{\\text{prev}}}{f}\\right)h',
                  explanation:
                    'The first cumulative frequency $\\ge 25$ is $35$, which belongs to $[30, 40)$. Thus $L = 30$, $cf_{\\text{prev}} = 17$, $f = 18$, and $h = 10$.',
                },
                {
                  title: 'Substitute Values into Grouped Median Formula',
                  latex: 'M_d = 30 + \\left(\\frac{25 - 17}{18}\\right) \\times 10',
                  explanation: 'Plug $L=30$, $N/2=25$, $cf_{\\text{prev}}=17$, $f=18$, and $h=10$ into the linear interpolation formula.',
                },
                {
                  title: 'Evaluate Intermediate Arithmetic',
                  latex: '25 - 17 = 8 \\implies \\frac{8}{18} \\times 10 = \\frac{80}{18} \\approx 4.4444',
                  explanation: 'Compute the offset inside the median class: $(8/18)\\times 10 = 40/9 \\approx 4.4444$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_d = 30 + 4.4444 = ${fmt(t2MedMedian.value, 4)}`,
                  explanation:
                    `The grouped median is ${fmt(t2MedMedian.value, 4)}, meaning half of the 50 observations lie below ${fmt(t2MedMedian.value, 4)}.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t2-p3',
              difficulty: 'exam',
              question:
                'Compute the grouped Mode ($M_o$) for the **inclusive** classes $10\\text{--}19: 6,\\; 20\\text{--}29: 14,\\; 30\\text{--}39: 20,\\; 40\\text{--}49: 10$.',
              data: { classes: t2ExamClasses },
              answer: { value: t2ExamMode.value, tolerance: 0.01 },
              hints: [
                'Convert inclusive classes to exclusive boundaries by $\\pm 0.5$!',
                'Modal class $30\\text{--}39$ becomes $29.5\\text{--}39.5$ ($L = 29.5, h = 10$).',
                'Apply $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}h$ with $f_1=20, f_0=14, f_2=10$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Convert Inclusive Classes to Exclusive Boundaries',
                  latex: '10\\text{--}19 \\to 9.5\\text{--}19.5, \\; 20\\text{--}29 \\to 19.5\\text{--}29.5, \\; 30\\text{--}39 \\to 29.5\\text{--}39.5, \\; 40\\text{--}49 \\to 39.5\\text{--}49.5',
                  explanation:
                    'Because there is a 1-unit gap between $19$ and $20$, subtract $0.5$ from each lower limit and add $0.5$ to each upper limit so $h = 39.5 - 29.5 = 10$.',
                },
                {
                  title: 'Identify Modal Class & Select Grouped Mode Formula',
                  latex: 'M_o = L + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h',
                  explanation:
                    'The highest frequency is $f_1 = 20$ in class $29.5\\text{--}39.5$, giving $L = 29.5$, $f_0 = 14$, $f_2 = 10$, and $h = 10$.',
                },
                {
                  title: 'Substitute Values into Mode Formula',
                  latex: 'M_o = 29.5 + \\left(\\frac{20 - 14}{2(20) - 14 - 10}\\right) \\times 10',
                  explanation: 'Substitute the exclusive lower boundary $L=29.5$ and adjacent frequencies $f_0=14, f_1=20, f_2=10$.',
                },
                {
                  title: 'Evaluate Numerator and Denominator',
                  latex: 'f_1 - f_0 = 20 - 14 = 6, \\quad 2f_1 - f_0 - f_2 = 40 - 14 - 10 = 16 \\implies \\frac{6}{16}\\times 10 = 3.75',
                  explanation: 'Multiply the fraction $6/16 = 0.375$ by the class width $h = 10$ to get $3.75$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_o = 29.5 + 3.75 = ${fmt(t2ExamMode.value)}`,
                  explanation:
                    `The grouped mode is ${fmt(t2ExamMode.value)}, the peak concentration point inside the $29.5\\text{--}39.5$ interval.`,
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
              wrong: 'Using L = 30 and h = 9 for inclusive class 30-39.',
              why: 'Inclusive classes have a gap of 1 between 29 and 30; failing to adjust shifts L and shrinks h.',
              right: 'Convert to exclusive boundaries (29.5-39.5) so L = 29.5 and h = 10.',
            },
            {
              wrong: 'Setting f_0 or f_2 to undefined when modal class is at the boundary.',
              why: 'First and last classes have no preceding or succeeding class.',
              right: 'Set f_0 = 0 if the modal class is the first class, and f_2 = 0 if it is the last class.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm1-t2-c1',
              type: 'mcq',
              question:
                'For inclusive intervals 10-19 and 20-29, what is the true class width h?',
              options: ['10', '9', '9.5', '11'],
              correctIndex: 0,
              explanation:
                'Exclusive boundaries are 9.5-19.5 and 19.5-29.5, so $h = 19.5 - 9.5 = 10$.',
            },
            {
              id: 'm1-t2-c2',
              type: 'numeric',
              question:
                'Find the grouped mean for $[0,20): 8,\\; [20,40): 12,\\; [40,60): 10$.',
              answer: { value: t2CheckMean.value, tolerance: 0.01 },
              explanation: `Midpoints are 10, 30, 50; sum fx = 80+360+500 = 940, N = 30, mean = ${fmt(t2CheckMean.value, 4)}.`,
            },
            {
              id: 'm1-t2-c3',
              type: 'mcq',
              question:
                'If the modal class is the first class in a frequency table, what value is assigned to f_0?',
              options: ['0', '1', 'f_1', 'f_2'],
              correctIndex: 0,
              explanation: 'There is no class before the first class, so $f_0 = 0$.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m1-t3: Measures of Dispersion (Absolute & Relative)
    // ========================================================================
    {
      id: 'm1-t3',
      moduleId: 'm1',
      title: 'Measures of Dispersion (Absolute & Relative)',
      coCode: 'CO1',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Why Averages Alone Are Incomplete: Absolute vs. Relative Spread',
          bodyMarkdown:
            'Two datasets can share the exact same mean yet behave completely differently (e.g., $\\{49, 50, 51\\}$ vs. $\\{10, 50, 90\\}$ both have $\\bar{x} = 50$). **Dispersion** quantifies scatter around the center:\n\n' +
            '- **Absolute Measures:** Expressed in the original data unit (Range $R$, Quartile Deviation $QD$, Mean Deviation $MD$, Standard Deviation $\\sigma$).\n' +
            '- **Relative Measures:** Dimensionless ratios or percentages used to compare variability across different units or scales (Coeff. of Range, Coeff. of QD, Coeff. of MD, **Coefficient of Variation $\\text{CV}$**). Lower $\\text{CV}$ means more consistent/uniform data.',
          analogy:
            'Two cloud servers both average 50 ms latency. Server A stays within 48–52 ms (low $\\sigma$, low CV), while Server B swings between 5 ms and 200 ms (high $\\sigma$, high CV). SLA reliability depends on low dispersion.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Standard Deviation, Coefficient of Variation & Quartile Deviation',
          latex:
            '\\sigma = h\\sqrt{\\frac{\\sum f_i u_i^2}{N} - \\left(\\frac{\\sum f_i u_i}{N}\\right)^2}, \\quad \\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100\\%, \\quad QD = \\frac{Q_3 - Q_1}{2}, \\quad \\text{Coeff. of QD} = \\frac{Q_3 - Q_1}{Q_3 + Q_1}',
          variables: [
            { symbol: '\\sigma', meaning: 'Standard deviation' },
            { symbol: '\\text{CV}', meaning: 'Coefficient of variation (relative dispersion)' },
            { symbol: 'Q_1, Q_3', meaning: 'First and third quartiles' },
            { symbol: 'QD', meaning: 'Quartile deviation (semi-interquartile range)' },
          ],
          whenToUse:
            'Use $\\sigma$ and $\\text{CV}$ for complete, algebraically sound comparisons; use $QD$ when data has open-ended classes or extreme outliers.',
          whenNotToUse:
            'Do not compare raw $\\sigma$ across datasets with different units (e.g., ms vs. MB) or widely different means—use $\\text{CV}$ instead.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Origin Invariance and Scale Dependence of Standard Deviation',
          derivationSteps: [
            {
              latex: 'y_i = x_i + b \\implies \\bar{y} = \\bar{x} + b \\implies y_i - \\bar{y} = x_i - \\bar{x}',
              explanation:
                'Adding a constant $b$ (change of origin) shifts all points equally, leaving deviations unchanged: $\\sigma_y = \\sigma_x$.',
            },
            {
              latex: 'y_i = ax_i \\implies \\sigma_y = |a|\\sigma_x',
              explanation:
                'Multiplying by $a$ (change of scale) stretches deviations by $|a|$, which is why step-deviation multiplies back by $h$.',
            },
          ],
          intuition:
            'Shifting a ruler does not change the width of an object; stretching the ruler scales the width.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'm1-t3-ex1',
          problem:
            'Examples 1.1 & 1.2 (Notes): Using the server response time distribution ($N=50, \\bar{x} = 31\\text{ ms}, A=35, h=10, \\sum f_i u_i = -20, \\sum f_i u_i^2 = 92$), compute $\\sigma$, $\\text{CV}$, $Q_1$, $Q_3$, $QD$, and $\\text{Coeff. of QD}$.',
          data: { classes: ex11Classes },
          steps: [
            {
              title: 'Compute Standard Deviation and CV (Example 1.1)',
              latex: `\\sigma = 10\\sqrt{\\frac{92}{50} - \\left(\\frac{-20}{50}\\right)^2} = 10\\sqrt{1.68} = ${fmt(ex11VarSD.value.sd, 2)}\\text{ ms}, \\quad \\text{CV} = \\frac{${fmt(ex11VarSD.value.sd, 2)}}{31}\\times 100 = ${fmt(ex11VarSD.value.cv, 2)}\\%`,
              explanation: 'Step-deviation formula avoids squaring large midpoints.',
            },
            {
              title: 'Compute Quartiles Q1 and Q3 (Example 1.2)',
              latex: `Q_1 = 20 + \\frac{12.5 - 10}{10}\\times 10 = ${fmt(ex11Q1.value)}\\text{ ms}, \\quad Q_3 = 30 + \\frac{37.5 - 20}{20}\\times 10 = ${fmt(ex11Q3.value)}\\text{ ms}`,
              explanation: 'Located $N/4 = 12.5$ in $[20,30)$ and $3N/4 = 37.5$ in $[30,40)$.',
            },
            {
              title: 'Compute QD and Coefficient of QD',
              latex: `QD = \\frac{${fmt(ex11Q3.value)} - ${fmt(ex11Q1.value)}}{2} = ${fmt(ex11QD.value.qd, 3)}\\text{ ms}, \\quad \\text{Coeff. of QD} = \\frac{16.25}{61.25} = ${fmt(ex11QD.value.coeffOfQD, 3)}`,
              explanation: 'Semi-interquartile range captures the spread of the middle $50\\%$ of observations.',
              highlight: true,
            },
          ],
          finalAnswer: `SD = ${fmt(ex11VarSD.value.sd, 2)} ms, CV = ${fmt(ex11VarSD.value.cv, 2)}%, QD = ${fmt(ex11QD.value.qd, 3)} ms, Coeff. of QD = ${fmt(ex11QD.value.coeffOfQD, 3)}`,
          interpretation:
            'A CV of $41.81\\%$ shows moderate relative variability in server response times.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'DataEntryCalculator',
          props: {
            initialData: [45, 50, 52, 48, 55, 60, 49],
            mode: 'dispersion',
            title: 'Raw Data Dispersion & CV Calculator',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm1-t3-p1',
              difficulty: 'easy',
              question:
                'Compute the population Standard Deviation ($\\sigma$) of the 5 values $[10, 14, 18, 22, 26]$. (Range is $16$, Coeff. of Range is $0.4444$.)',
              data: { raw: t3EasyData },
              answer: { value: t3EasySD.value, tolerance: 0.01 },
              hints: [
                'First find the mean $\\bar{x} = 18$.',
                'Squared deviations: $(-8)^2 + (-4)^2 + 0 + 4^2 + 8^2 = 160$.',
                'Divide by $n = 5$ and take the square root.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: `x = [10, 14, 18, 22, 26], \\quad n = 5, \\quad R = ${fmt(t3EasyRange.value.range)}`,
                  explanation:
                    'We have $n = 5$ raw observations with range $R = 26 - 10 = 16$.',
                },
                {
                  title: 'Select Population Standard Deviation Formula',
                  latex: '\\bar{x} = \\frac{\\sum x_i}{n}, \\qquad \\sigma = \\sqrt{\\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}}',
                  explanation:
                    'Population SD divides the sum of squared deviations from the mean by $n$ (not $n-1$) before taking the square root.',
                },
                {
                  title: 'Compute Mean and Substitute Deviations',
                  latex: '\\bar{x} = \\frac{10 + 14 + 18 + 22 + 26}{5} = \\frac{90}{5} = 18, \\quad (x_i - \\bar{x}) = [-8, -4, 0, 4, 8]',
                  explanation: 'Subtract $\\bar{x} = 18$ from each observation to get the deviations.',
                },
                {
                  title: 'Square Deviations and Compute Variance',
                  latex: '\\sum (x_i - \\bar{x})^2 = (-8)^2 + (-4)^2 + 0^2 + 4^2 + 8^2 = 64 + 16 + 0 + 16 + 64 = 160, \\quad \\sigma^2 = \\frac{160}{5} = 32',
                  explanation: 'Sum the 5 squared deviations ($160$) and divide by $n = 5$ to obtain population variance $\\sigma^2 = 32$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\sigma = \\sqrt{32} = ${fmt(t3EasySD.value, 4)}`,
                  explanation:
                    `The population standard deviation is ${fmt(t3EasySD.value, 4)}, measuring the typical spread of values around the mean $18$.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t3-p2',
              difficulty: 'medium',
              question:
                'Compute the Coefficient of Variation ($\\text{CV}$ in $\\%$) for the latencies $[48, 50, 52, 50, 50]$.',
              data: { raw: t3MedData },
              answer: { value: t3MedCV.value, tolerance: 0.01, unit: '%' },
              hints: [
                'Mean $\\bar{x} = 50$.',
                'Population SD $\\sigma = \\sqrt{(4 + 0 + 4 + 0 + 0)/5} = \\sqrt{1.6}$.',
                '$\\text{CV} = (\\sigma / \\bar{x}) \\times 100$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Data and Sample Size',
                  latex: 'x = [48, 50, 52, 50, 50], \\quad n = 5',
                  explanation: 'We have $n = 5$ latency measurements in the same unit.',
                },
                {
                  title: 'Select Coefficient of Variation Formula',
                  latex: '\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%, \\qquad \\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n}}',
                  explanation:
                    'CV expresses standard deviation as a percentage of the mean, providing a dimensionless measure of relative dispersion.',
                },
                {
                  title: 'Compute Mean and Squared Deviations',
                  latex: `\\bar{x} = \\frac{48 + 50 + 52 + 50 + 50}{5} = \\frac{250}{5} = 50, \\quad \\sum (x_i - 50)^2 = (-2)^2 + 0^2 + 2^2 + 0^2 + 0^2 = 8`,
                  explanation:
                    `All deviations are small (mean deviation is $MD(\\bar{x}) = ${fmt(t3MedMD.value.md)}$), and squared deviations sum to $8$.`,
                },
                {
                  title: 'Compute Population SD and Substitute into CV',
                  latex: '\\sigma = \\sqrt{\\frac{8}{5}} = \\sqrt{1.6} \\approx 1.2649 \\implies \\text{CV} = \\frac{1.2649}{50} \\times 100\\%',
                  explanation: 'Divide $\\sigma \\approx 1.2649$ by $\\bar{x} = 50$ and multiply by $100$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\text{CV} = ${fmt(t3MedCV.value, 4)}\\%`,
                  explanation:
                    `A CV of ${fmt(t3MedCV.value, 4)}% is very low, indicating highly consistent latencies tightly clustered around $50$.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t3-p3',
              difficulty: 'exam',
              question:
                'Two lab sections have sizes $n_1 = 40, \\bar{x}_1 = 62, \\sigma_1 = 6$ and $n_2 = 60, \\bar{x}_2 = 72, \\sigma_2 = 8$. Compute the **Combined Standard Deviation ($\\sigma_{12}$)**.',
              data: { n1: 40, mean1: 62, sd1: 6, n2: 60, mean2: 72, sd2: 8 },
              answer: { value: t3ExamCombSD.value.combinedSD, tolerance: 0.01 },
              hints: [
                'First find combined mean $\\bar{x}_{12} = (40(62) + 60(72))/100$.',
                'Find $d_1 = \\bar{x}_1 - \\bar{x}_{12}$ and $d_2 = \\bar{x}_2 - \\bar{x}_{12}$.',
                'Use $\\sigma_{12} = \\sqrt{\\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}}$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Group Parameters',
                  latex: 'n_1 = 40,\\; \\bar{x}_1 = 62,\\; \\sigma_1 = 6, \\qquad n_2 = 60,\\; \\bar{x}_2 = 72,\\; \\sigma_2 = 8',
                  explanation: 'We have two lab sections with total combined size $N = n_1 + n_2 = 100$.',
                },
                {
                  title: 'State Combined Mean and Combined SD Formulas',
                  latex: '\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}, \\qquad \\sigma_{12} = \\sqrt{\\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}}',
                  explanation:
                    'We cannot simply average $\\sigma_1$ and $\\sigma_2$; the combined SD formula includes $d_i = \\bar{x}_i - \\bar{x}_{12}$ to capture between-group variance.',
                },
                {
                  title: 'Compute Combined Mean and Group Deviations',
                  latex: `\\bar{x}_{12} = \\frac{40(62) + 60(72)}{40 + 60} = \\frac{2480 + 4320}{100} = ${fmt(t3ExamCombMean.value)}, \\quad d_1 = 62 - 68 = ${fmt(t3ExamCombSD.value.d1)}, \\quad d_2 = 72 - 68 = ${fmt(t3ExamCombSD.value.d2)}`,
                  explanation: 'Combined mean is $68$, giving $d_1 = -6$ and $d_2 = 4$.',
                },
                {
                  title: 'Substitute into Combined SD and Evaluate',
                  latex: '\\sigma_{12} = \\sqrt{\\frac{40(6^2 + (-6)^2) + 60(8^2 + 4^2)}{100}} = \\sqrt{\\frac{40(72) + 60(80)}{100}} = \\sqrt{\\frac{2880 + 4800}{100}} = \\sqrt{76.8}',
                  explanation: 'Numerator sums within-group and between-group terms: $2880 + 4800 = 7680$, divided by $100$ gives $76.8$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\sigma_{12} = ${fmt(t3ExamCombSD.value.combinedSD, 4)}`,
                  explanation:
                    `The combined standard deviation is ${fmt(t3ExamCombSD.value.combinedSD, 4)}, which is larger than both individual SDs ($6$ and $8$) because the two group means ($62$ and $72$) are separated.`,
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
              wrong: 'Averaging two group SDs directly as (sigma1 + sigma2)/2.',
              why: 'Variance between group means (d1^2 and d2^2) also contributes to total spread.',
              right: 'Use the combined SD formula incorporating d1 = xbar1 - xbar12 and d2 = xbar2 - xbar12.',
            },
            {
              wrong: 'Claiming a dataset with larger SD is always less consistent.',
              why: 'SD depends on units and scale; a larger mean naturally produces a larger SD.',
              right: 'Compare Coefficient of Variation (CV = sigma / xbar * 100%) across different scales.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm1-t3-c1',
              type: 'mcq',
              question: 'If every observation in a dataset is increased by 10, what happens to its Standard Deviation?',
              options: [
                'It remains unchanged',
                'It increases by 10',
                'It increases by sqrt(10)',
                'It multiplies by 10',
              ],
              correctIndex: 0,
              explanation: 'Standard deviation is independent of change of origin ($y = x + b \\implies \\sigma_y = \\sigma_x$).',
            },
            {
              id: 'm1-t3-c2',
              type: 'numeric',
              question: 'Compute the population SD of $[2, 4, 6, 8, 10]$.',
              answer: { value: t3CheckSD.value, tolerance: 0.01 },
              explanation: `Mean = 6, variance = (16+4+0+4+16)/5 = 8, SD = sqrt(8) = ${fmt(t3CheckSD.value, 4)}.`,
            },
            {
              id: 'm1-t3-c3',
              type: 'mcq',
              question: 'A lower Coefficient of Variation (CV) indicates:',
              options: [
                'Greater consistency and uniformity',
                'Higher skewness',
                'Larger arithmetic mean',
                'Wider range',
              ],
              correctIndex: 0,
              explanation: 'Lower CV means smaller relative spread around the mean.',
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m1-t4: Skewness: Karl Pearson's & Bowley's Coefficients
    // ========================================================================
    {
      id: 'm1-t4',
      moduleId: 'm1',
      title: "Skewness: Karl Pearson's & Bowley's Coefficients",
      coCode: 'CO1',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Measuring Asymmetry of a Distribution',
          bodyMarkdown:
            '**Skewness** measures the lack of symmetry in a distribution:\n\n' +
            '- **Symmetric ($S_k = 0$):** $\\bar{x} = M_d = M_o$.\n' +
            '- **Positively Skewed ($S_k > 0$):** Long right tail; $\\bar{x} > M_d > M_o$.\n' +
            '- **Negatively Skewed ($S_k < 0$):** Long left tail; $\\bar{x} < M_d < M_o$.\n\n' +
            '**Karl Pearson’s $S_k$** uses all observations via $\\bar{x}$ and $\\sigma$, whereas **Bowley’s $S_B$** uses quartiles ($Q_1, Q_2, Q_3$) and is ideal for open-ended classes or extreme outliers.',
          analogy:
            'Network request latencies are almost always positively skewed ($S_k > 0$): most requests finish fast near the mode, while a long right tail of slow requests pulls the mean above the median.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: "Karl Pearson's (Sk) & Bowley's (SB) Coefficients of Skewness",
          latex:
            'S_k = \\frac{\\bar{x} - M_o}{\\sigma} \\quad\\text{or}\\quad S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma}, \\qquad S_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}',
          variables: [
            { symbol: 'S_k', meaning: "Karl Pearson's coefficient of skewness (typically -3 <= Sk <= 3)" },
            { symbol: 'S_B', meaning: "Bowley's coefficient of skewness (strictly -1 <= SB <= 1)" },
            { symbol: '\\bar{x}, M_d, M_o', meaning: 'Mean, Median, Mode' },
            { symbol: 'Q_1, Q_2, Q_3', meaning: 'First, Second (Median), and Third quartiles' },
          ],
          whenToUse:
            'Use $S_k$ (mode form) when mode is well-defined, $S_k$ (median form) when mode is ill-defined, and $S_B$ for open-ended classes or outlier-heavy data.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Dividing by Dispersion Makes Skewness Dimensionless',
          derivationSteps: [
            {
              latex: '\\bar{x} - M_o \\text{ has the same unit as } x',
              explanation:
                'Raw distance between mean and mode grows if we switch units (e.g., seconds to milliseconds).',
            },
            {
              latex: 'S_k = \\frac{\\bar{x} - M_o}{\\sigma}, \\qquad S_B = \\frac{(Q_3 - Q_2) - (Q_2 - Q_1)}{(Q_3 - Q_2) + (Q_2 - Q_1)}',
              explanation:
                'Dividing by $\\sigma$ or $(Q_3 - Q_1)$ cancels units and bounds $S_B$ strictly between $-1$ and $+1$.',
            },
          ],
          intuition:
            'Bowley’s $S_B$ directly compares the upper quartile spread $(Q_3 - Q_2)$ against the lower quartile spread $(Q_2 - Q_1)$.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm1-t4-ex1',
          problem:
            'Examples 1.1 & 1.2 (Notes): For the server response times ($\\bar{x}=31, M_o=34.17, \\sigma=12.96, Q_1=22.5, Q_2=32.5, Q_3=38.75$), compute Karl Pearson’s $S_k$ and Bowley’s $S_B$.',
          steps: [
            {
              title: "Karl Pearson's Skewness (Example 1.1)",
              latex: `S_k = \\frac{\\bar{x} - M_o}{\\sigma} = \\frac{31 - ${fmt(ex11Mode.value, 2)}}{${fmt(ex11VarSD.value.sd, 2)}} = ${fmt(ex11Sk.value.sk, 3)}`,
              explanation: 'Negative value confirms a slight left tail.',
            },
            {
              title: "Bowley's Skewness (Example 1.2)",
              latex: `S_B = \\frac{38.75 + 22.5 - 2(32.5)}{38.75 - 22.5} = \\frac{-3.75}{16.25} = ${fmt(ex11SB.value.sb, 3)}`,
              explanation: 'Both coefficients agree on direction and mild magnitude.',
              highlight: true,
            },
          ],
          finalAnswer: `Sk = ${fmt(ex11Sk.value.sk, 3)}, SB = ${fmt(ex11SB.value.sb, 3)} (Slightly negatively skewed)`,
          interpretation:
            'Because $\\bar{x} < M_d < M_o$ ($31 < 32.5 < 34.17$), both $S_k$ and $S_B$ are negative.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'SkewnessLab',
          props: {
            mean: 31,
            median: 32.5,
            mode: 34.17,
            sd: 12.96,
            q1: 22.5,
            q3: 38.75,
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm1-t4-p1',
              difficulty: 'easy',
              question:
                "Given $\\bar{x} = 45, M_o = 40, \\sigma = 5$, compute Karl Pearson's coefficient of skewness $S_k$.",
              answer: { value: t4EasySk.value.sk, tolerance: 0.01 },
              hints: [
                'Use $S_k = (\\bar{x} - M_o) / \\sigma$.',
                'Compute $(45 - 40) / 5$.',
                'Positive $S_k$ means positively skewed.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Summary Statistics',
                  latex: '\\bar{x} = 45, \\quad M_o = 40, \\quad \\sigma = 5',
                  explanation: 'We are given the arithmetic mean ($\\bar{x}$), mode ($M_o$), and standard deviation ($\\sigma$).',
                },
                {
                  title: 'Select Karl Pearson Skewness Formula (Mode Form)',
                  latex: 'S_k = \\frac{\\bar{x} - M_o}{\\sigma}',
                  explanation:
                    'Because a unique mode $M_o = 40$ is explicitly given, we use the direct mode-based Karl Pearson formula.',
                },
                {
                  title: 'Substitute Given Values',
                  latex: 'S_k = \\frac{45 - 40}{5}',
                  explanation: 'Place $\\bar{x}=45, M_o=40$ in the numerator and $\\sigma=5$ in the denominator.',
                },
                {
                  title: 'Evaluate Numerator and Divide',
                  latex: '45 - 40 = 5 \\implies S_k = \\frac{5}{5}',
                  explanation: 'The mean exceeds the mode by $+5$, which is exactly $1$ standard deviation.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `S_k = ${fmt(t4EasySk.value.sk)}`,
                  explanation:
                    `Karl Pearson's skewness is ${fmt(t4EasySk.value.sk)} ($> 0$), confirming a positively skewed (right-tailed) distribution.`,
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm1-t4-p2',
              difficulty: 'medium',
              question:
                "When Mode is ill-defined and $\\bar{x} = 64, M_d = 60, \\sigma = 12$, compute Karl Pearson's $S_k$.",
              answer: { value: t4MedSk.value.sk, tolerance: 0.01 },
              hints: [
                'Use the median-based formula: $S_k = 3(\\bar{x} - M_d) / \\sigma$.',
                'Compute $3(64 - 60) / 12$.',
                'Check sign: $\\bar{x} > M_d \\implies S_k > 0$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Summary Statistics',
                  latex: '\\bar{x} = 64, \\quad M_d = 60, \\quad \\sigma = 12',
                  explanation: 'We are given mean ($\\bar{x}$), median ($M_d$), and standard deviation ($\\sigma$); Mode is ill-defined.',
                },
                {
                  title: 'Select Karl Pearson Skewness Formula (Median Form)',
                  latex: 'S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma}',
                  explanation:
                    'When Mode is ill-defined, we substitute the empirical relation $M_o \\approx 3M_d - 2\\bar{x}$ into $(\\bar{x} - M_o)/\\sigma$, yielding $3(\\bar{x} - M_d)/\\sigma$.',
                },
                {
                  title: 'Substitute Given Values',
                  latex: 'S_k = \\frac{3(64 - 60)}{12}',
                  explanation: 'Substitute $\\bar{x} = 64$, $M_d = 60$, and $\\sigma = 12$.',
                },
                {
                  title: 'Evaluate Intermediate Arithmetic',
                  latex: '64 - 60 = 4 \\implies 3(4) = 12 \\implies S_k = \\frac{12}{12}',
                  explanation: 'Multiply the difference $4$ by $3$ to get numerator $12$, then divide by $\\sigma = 12$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `S_k = ${fmt(t4MedSk.value.sk)}`,
                  explanation:
                    `Karl Pearson's skewness is ${fmt(t4MedSk.value.sk)} ($> 0$), showing positive skewness since $\\bar{x} > M_d$.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm1-t4-p3',
              difficulty: 'exam',
              question:
                "For a distribution with open-ended classes, $Q_1 = 22, Q_2 = 30, Q_3 = 46$. Compute Bowley's coefficient of skewness $S_B$.",
              answer: { value: t4ExamSB.value.sb, tolerance: 0.01 },
              hints: [
                'Use $S_B = (Q_3 + Q_1 - 2Q_2) / (Q_3 - Q_1)$.',
                'Numerator: $46 + 22 - 60 = 8$. Denominator: $46 - 22 = 24$.',
                'Simplify $8 / 24$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Given Quartiles',
                  latex: 'Q_1 = 22, \\quad Q_2 = 30, \\quad Q_3 = 46',
                  explanation: 'We are given the first ($Q_1$), second/median ($Q_2$), and third ($Q_3$) quartiles.',
                },
                {
                  title: "Select Bowley's Coefficient of Skewness Formula",
                  latex: 'S_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}',
                  explanation:
                    "Bowley's $S_B$ is chosen for open-ended classes because it relies solely on quartiles rather than extreme values or $\\bar{x}, \\sigma$.",
                },
                {
                  title: 'Substitute Quartiles into Formula',
                  latex: 'S_B = \\frac{46 + 22 - 2(30)}{46 - 22}',
                  explanation: 'Plug $Q_1=22, Q_2=30, Q_3=46$ into the numerator and interquartile range denominator.',
                },
                {
                  title: 'Evaluate Numerator and Denominator',
                  latex: '\\text{Numerator} = 68 - 60 = 8, \\quad \\text{Denominator} = 46 - 22 = 24 \\implies S_B = \\frac{8}{24} = \\frac{1}{3}',
                  explanation: 'Notice upper quartile spread $(46-30=16)$ is twice the lower quartile spread $(30-22=8)$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `S_B = ${fmt(t4ExamSB.value.sb, 4)}`,
                  explanation:
                    `Bowley's coefficient of skewness is ${fmt(t4ExamSB.value.sb, 4)} (within $[-1, 1]$), indicating moderate positive skewness.`,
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
              wrong: 'Forgetting the factor of 3 in Sk = 3(xbar - Md) / sigma.',
              why: 'Omitting 3 underestimates skewness by a factor of 3 compared to the mode formula.',
              right: 'Use (xbar - Mo)/sigma with Mode, or 3(xbar - Md)/sigma with Median.',
            },
            {
              wrong: 'Reporting SB outside [-1, 1].',
              why: 'Since Q1 <= Q2 <= Q3, |Q3 + Q1 - 2Q2| can never exceed Q3 - Q1.',
              right: 'Verify -1 <= SB <= 1 as a sanity check.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm1-t4-c1',
              type: 'mcq',
              question: 'In a positively skewed distribution, what is the order of Mean, Median, and Mode?',
              options: [
                'Mean > Median > Mode',
                'Mode > Median > Mean',
                'Mean = Median = Mode',
                'Median > Mean > Mode',
              ],
              correctIndex: 0,
              explanation: 'A long right tail pulls the Mean highest, followed by Median, then Mode.',
            },
            {
              id: 'm1-t4-c2',
              type: 'numeric',
              question: 'Compute Bowley skewness SB when Q1 = 15, Q2 = 25, Q3 = 35.',
              answer: { value: t4CheckSB.value.sb, tolerance: 0.01 },
              explanation: `SB = (35 + 15 - 50) / (35 - 15) = ${fmt(t4CheckSB.value.sb)} (perfectly symmetric).`,
            },
            {
              id: 'm1-t4-c3',
              type: 'mcq',
              question: 'Which skewness measure is best suited for open-ended class intervals?',
              options: [
                "Bowley's Coefficient (SB)",
                "Karl Pearson's Sk (Mean-Mode)",
                'Variance',
                'Coefficient of Variation',
              ],
              correctIndex: 0,
              explanation:
                "Bowley's $S_B$ depends only on quartiles $Q_1, Q_2, Q_3$, which do not require extreme class endpoints.",
            },
          ],
        },
      ],
    },

    // ========================================================================
    // m1-t5 (selfLearning: true): Graphical Representation of Data
    // ========================================================================
    {
      id: 'm1-t5',
      moduleId: 'm1',
      title: 'Graphical Representation of Data',
      coCode: 'CO1',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        'M.R. Spiegel, Schaum’s Outline of Probability and Statistics',
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Visualizing Categorical, Frequency, and Cumulative Distributions',
          bodyMarkdown:
            '- **Bar Diagram / Pie Chart:** For categorical/discrete data. Pie sector angle $= \\frac{\\text{Component Value}}{\\text{Total}} \\times 360^\\circ$.\n' +
            '- **Histogram:** Adjacent rectangles with continuous class boundaries on the X-axis and frequency density on the Y-axis. **Mode** is estimated graphically by joining top corners of the modal rectangle to adjacent rectangles.\n' +
            '- **Frequency Polygon & Curve:** Join midpoints of histogram tops with straight lines (polygon) or a smooth curve.\n' +
            '- **Ogives (Cumulative Frequency Curves):** Plot upper boundaries vs. $cf$ (*less-than ogive*) and lower boundaries vs. reverse $cf$ (*more-than ogive*). Their **X-intersection gives the Median**.',
          analogy:
            'In observability tools like Grafana, histograms show latency distribution buckets, frequency polygons compare two service versions side-by-side, and an ogive acts like an empirical CDF to read off p50/p95 percentiles.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Pie Sector Angle & Graphical Median / Mode Relationships',
          latex:
            '\\theta_i = \\frac{\\text{Value}_i}{\\text{Total}} \\times 360^\\circ, \\qquad \\text{Ogive Intersection } X = M_d',
          variables: [
            { symbol: '\\theta_i', meaning: 'Central angle of pie chart sector', unit: 'degrees' },
            { symbol: 'M_d', meaning: 'Median read from X-coordinate of ogive intersection' },
          ],
          whenToUse:
            'Use Pie/Bar charts for categorical breakdowns, Histograms for continuous grouped data, and Ogives for graphical percentiles and Median.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why the Intersection of Less-Than and More-Than Ogives Gives the Median',
          derivationSteps: [
            {
              latex: 'cf_{\\text{less}}(x) + cf_{\\text{more}}(x) = N',
              explanation:
                'At any boundary $x$, the number of values $\\le x$ plus the number of values $\\ge x$ equals total frequency $N$.',
            },
            {
              latex: 'cf_{\\text{less}}(x) = cf_{\\text{more}}(x) \\implies cf_{\\text{less}}(x) = \\frac{N}{2} \\implies x = M_d',
              explanation:
                'Where the two curves cross, both equal $N/2$, which by definition is the Median.',
            },
          ],
          intuition:
            'Going up from $0$ to $N$ and down from $N$ to $0$ linearly must cross right at $N/2$.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'm1-t5-ex1',
          problem:
            'In a cloud budget of $180$k USD, Compute takes $90$k, Storage $45$k, Network $30$k, and Monitoring $15$k. Find the pie chart angle for Storage, and identify the graphical Median of Example 1.1 ($N=50$).',
          steps: [
            {
              title: 'Pie Chart Sector Angle for Storage',
              latex: `\\theta_{\\text{Storage}} = \\frac{45}{180} \\times 360^\\circ = ${fmt(t5EasyAngleVal)}^\\circ`,
              explanation: 'Storage is $25\\%$ of total budget, corresponding to $90^\\circ$.',
            },
            {
              title: 'Ogive Intersection for Example 1.1',
              latex: `\\frac{N}{2} = 25 \\implies M_d = ${fmt(ex11Median.value)}\\text{ ms}`,
              explanation: 'Less-than and more-than ogives intersect at $(x = 32.5, y = 25)$.',
              highlight: true,
            },
          ],
          finalAnswer: `Storage angle = ${fmt(t5EasyAngleVal)}°, Ogive Median = ${fmt(ex11Median.value)} ms`,
          interpretation:
            'Graphical methods match analytical formulas while offering instant visual intuition.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'ChartGallery',
          props: {
            classes: ex11Classes,
            title: 'Histogram, Frequency Polygon & Ogive Explorer',
          },
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm1-t5-p1',
              difficulty: 'easy',
              question:
                'A component accounts for $45$ units out of a total of $180$ units. What is its pie chart sector angle (in degrees)?',
              answer: { value: t5EasyAngleVal, tolerance: 0.1, unit: '°' },
              hints: [
                'Use $\\theta = (\\text{Component} / \\text{Total}) \\times 360^\\circ$.',
                'Compute $(45 / 180) = 0.25$.',
                'Multiply $0.25 \\times 360^\\circ$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Component and Total Values',
                  latex: '\\text{Component Value} = 45, \\quad \\text{Total Value} = 180',
                  explanation: 'We want the central angle $\\theta$ for a categorical slice of size $45$ out of $180$.',
                },
                {
                  title: 'Select Pie Chart Sector Angle Formula',
                  latex: '\\theta = \\left(\\frac{\\text{Component Value}}{\\text{Total Value}}\\right) \\times 360^\\circ',
                  explanation: 'A full circle spans $360^\\circ$, so each category receives a proportional share of $360^\\circ$.',
                },
                {
                  title: 'Substitute Values into Formula',
                  latex: '\\theta = \\left(\\frac{45}{180}\\right) \\times 360^\\circ',
                  explanation: 'Form the fraction of the total and multiply by $360^\\circ$.',
                },
                {
                  title: 'Evaluate Proportion and Angle',
                  latex: '\\frac{45}{180} = \\frac{1}{4} = 0.25 \\implies 0.25 \\times 360^\\circ = 90^\\circ',
                  explanation: 'The component is $25\\%$ of the total, which is one-quarter of $360^\\circ$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `\\theta = ${fmt(t5EasyAngleVal)}^\\circ`,
                  explanation:
                    `The pie chart sector angle is ${fmt(t5EasyAngleVal)}°, representing one-quarter ($25\\%$) of the total distribution.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm1-t5-p2',
              difficulty: 'medium',
              question:
                'For classes $[0,10): 5,\\; [10,20): 15,\\; [20,30): 20,\\; [30,40): 10$, what X-coordinate do the less-than and more-than ogives intersect at (the Median)?',
              data: {
                classes: [
                  { lower: 0, upper: 10, frequency: 5 },
                  { lower: 10, upper: 20, frequency: 15 },
                  { lower: 20, upper: 30, frequency: 20 },
                  { lower: 30, upper: 40, frequency: 10 },
                ],
              },
              answer: { value: t5MedMedian.value, tolerance: 0.01 },
              hints: [
                'Intersection of ogives equals the Median $M_d$.',
                '$N = 50, N/2 = 25$. Median class is $[20, 30)$.',
                '$M_d = 20 + ((25 - 20)/20) \\times 10$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Classes, Frequencies, and Cumulative Frequencies',
                  latex: 'N = 5 + 15 + 20 + 10 = 50, \\quad cf = [5, 20, 40, 50]',
                  explanation:
                    'Classes $[0,10), [10,20), [20,30), [30,40)$ are continuous with width $h = 10$ and total frequency $N = 50$.',
                },
                {
                  title: 'Relate Ogive Intersection to Grouped Median Formula',
                  latex: '\\text{Ogive Intersection } \\iff cf = \\frac{N}{2} = 25 \\implies M_d = L + \\left(\\frac{\\frac{N}{2} - cf_{\\text{prev}}}{f}\\right)h',
                  explanation:
                    'Less-than and more-than ogives always intersect at $y = N/2 = 25$, whose $X$-coordinate is the Median. The first $cf \\ge 25$ is $40$ in $[20, 30)$, so $L=20, cf_{\\text{prev}}=20, f=20, h=10$.',
                },
                {
                  title: 'Substitute Values into Grouped Median Formula',
                  latex: 'M_d = 20 + \\left(\\frac{25 - 20}{20}\\right) \\times 10',
                  explanation: 'Substitute $L=20, N/2=25, cf_{\\text{prev}}=20, f=20, h=10$.',
                },
                {
                  title: 'Evaluate Intermediate Arithmetic',
                  latex: '25 - 20 = 5 \\implies \\frac{5}{20} \\times 10 = 0.25 \\times 10 = 2.5',
                  explanation: 'Compute the interpolation step inside $[20, 30)$: $(5/20)\\times 10 = 2.5$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_d = 20 + 2.5 = ${fmt(t5MedMedian.value)}`,
                  explanation:
                    `The less-than and more-than ogives intersect at $X = ${fmt(t5MedMedian.value)}$ (and $Y = 25$), which is the exact median of the distribution.`,
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm1-t5-p3',
              difficulty: 'exam',
              question:
                'On a histogram with classes $[0,10): 6,\\; [10,20): 18,\\; [20,30): 12,\\; [30,40): 4$, what Mode is estimated graphically from the modal rectangle?',
              data: {
                classes: [
                  { lower: 0, upper: 10, frequency: 6 },
                  { lower: 10, upper: 20, frequency: 18 },
                  { lower: 20, upper: 30, frequency: 12 },
                  { lower: 30, upper: 40, frequency: 4 },
                ],
              },
              answer: { value: t5ExamMode.value, tolerance: 0.05 },
              hints: [
                'Graphical cross-lines on a histogram give the exact grouped Mode formula!',
                'Modal class is $[10, 20)$ with $f_1=18, f_0=6, f_2=12$.',
                'Compute $10 + \\frac{18-6}{36-6-12}\\times 10$.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Identify Histogram Classes and Modal Rectangle',
                  latex: '[0,10): 6,\\; [10,20): 18,\\; [20,30): 12,\\; [30,40): 4',
                  explanation:
                    'The tallest histogram bar is $[10, 20)$ with $f_1 = 18$, preceded by $f_0 = 6$ and followed by $f_2 = 12$ ($L = 10, h = 10$).',
                },
                {
                  title: 'Select Grouped Mode Formula from Histogram Geometry',
                  latex: 'M_o = L + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h',
                  explanation:
                    'Joining the top-left and top-right corners of the modal bar to the adjacent bars produces two similar triangles whose intersection $X$-coordinate equals the grouped Mode formula.',
                },
                {
                  title: 'Substitute Values into Mode Formula',
                  latex: 'M_o = 10 + \\left(\\frac{18 - 6}{2(18) - 6 - 12}\\right) \\times 10',
                  explanation: 'Plug $L=10, f_1=18, f_0=6, f_2=12, h=10$ into the formula.',
                },
                {
                  title: 'Evaluate Numerator and Denominator',
                  latex: 'f_1 - f_0 = 18 - 6 = 12, \\quad 2f_1 - f_0 - f_2 = 36 - 6 - 12 = 18 \\implies \\frac{12}{18}\\times 10 = \\frac{20}{3} \\approx 6.6667',
                  explanation: 'Simplify $12/18 = 2/3$, then multiply by $h = 10$ to get $6.6667$.',
                },
                {
                  title: 'Final Answer & Interpretation',
                  latex: `M_o = 10 + 6.6667 = ${fmt(t5ExamMode.value, 4)}`,
                  explanation:
                    `The graphically estimated mode is ${fmt(t5ExamMode.value, 4)}, shifted toward the right neighbor $[20,30)$ because $f_2 = 12 > f_0 = 6$.`,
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
              wrong: 'Leaving gaps between bars in a Histogram.',
              why: 'Gaps imply discrete categories (Bar Chart), whereas a Histogram represents continuous intervals.',
              right: 'Ensure rectangles are adjacent on exclusive class boundaries.',
            },
            {
              wrong: 'Plotting a Less-Than Ogive against class midpoints.',
              why: 'Cumulative frequency "less than U" is reached at the upper boundary U, not the midpoint.',
              right: 'Plot Less-Than Ogive against upper class boundaries and More-Than Ogive against lower boundaries.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm1-t5-c1',
              type: 'mcq',
              question: 'The X-coordinate of the intersection of less-than and more-than ogives gives:',
              options: ['Median', 'Mean', 'Mode', 'Standard Deviation'],
              correctIndex: 0,
              explanation: 'Both ogives meet at cumulative frequency $N/2$, whose X-value is the Median.',
            },
            {
              id: 'm1-t5-c2',
              type: 'numeric',
              question: 'What pie chart angle (in degrees) corresponds to $25\\%$ of the total?',
              answer: { value: t5EasyAngleVal, tolerance: 0.01 },
              explanation: `$0.25 \\times 360^\\circ = ${fmt(t5EasyAngleVal)}^\\circ$.`,
            },
            {
              id: 'm1-t5-c3',
              type: 'mcq',
              question: 'Which graph is used to estimate the Mode graphically?',
              options: ['Histogram', 'Pie Chart', 'Ogive', 'Scatter Plot'],
              correctIndex: 0,
              explanation: 'Mode is estimated by joining top corners of the modal histogram bar to adjacent bars.',
            },
          ],
        },
      ],
    },
  ],
};
