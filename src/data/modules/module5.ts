import { ModuleMeta } from '../types';
import {
  binomialCDF,
  binomialPMF,
  binomialStats,
  normalCDF,
  normalIntervalProb,
  normalInverseCDF,
  poissonCDF,
  poissonPMF,
  poissonStats,
  standardiseZ,
} from '../../lib/stats/distributions';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Precomputed values for Module 5 via src/lib/stats/distributions.ts

// Topic 1: Binomial Distribution (Example 5.1 & Practice)
const ex51P0 = binomialPMF(5, 0.1, 0);
const ex51P1 = binomialPMF(5, 0.1, 1);
const ex51Cdf = binomialCDF(5, 0.1, 1);

const p51Easy = binomialStats(20, 0.3);
const p51Med = binomialPMF(6, 0.5, 4);
const p51Exam = 1 - binomialCDF(4, 0.2, 1).value;
const cp51Num = binomialStats(10, 0.4);

// Topic 2: Poisson Distribution (Example 5.2 & Practice)
const ex52P0 = poissonPMF(3, 0);
const ex52P1 = poissonPMF(3, 1);
const ex52Cdf1 = poissonCDF(3, 1);
const ex52Ge2 = 1 - ex52Cdf1.value;

const p52Easy = poissonStats(4.5);
const p52Med = poissonPMF(2, 3);
const p52Exam = 1 - poissonCDF(1.5, 1).value;
const cp52Num = poissonPMF(2, 0);

// Topic 3: Normal Distribution (Example 5.3 & Practice)
const ex53Z1 = standardiseZ(60, 70, 10);
const ex53Z2 = standardiseZ(85, 70, 10);
const ex53Int = normalIntervalProb(60, 85, 70, 10);
const ex53Z3 = standardiseZ(90, 70, 10);
const ex53Gt90 = normalIntervalProb(90, Infinity, 70, 10);

const p53Easy = standardiseZ(85, 75, 5);
const p53Med = normalIntervalProb(45, 60, 50, 10);
const p53Exam = normalInverseCDF(0.95, 100, 15);
const cp53Num = normalCDF(70, 70, 12);

// Topic 4: Properties of Standard Normal Variate (Self-Learning)
const ex54Emp1 = normalIntervalProb(-1, 1, 0, 1);
const ex54Emp2 = normalIntervalProb(-2, 2, 0, 1);
const ex54Emp3 = normalIntervalProb(-3, 3, 0, 1);

const p54Easy = normalIntervalProb(-1, 1, 0, 1);
const p54Med = normalIntervalProb(0, 1.5, 0, 1);
const p54Exam = normalInverseCDF(0.975, 0, 1);
const cp54Num = normalIntervalProb(-2, 2, 0, 1);

export const module5: ModuleMeta = {
  id: 'm5',
  number: 5,
  title: 'Theoretical Probability Distributions',
  coCode: 'CO5',
  hours: 6,
  description:
    'Binomial, Poisson, and Normal distributions with standard normal variate properties.',
  topics: [
    {
      id: 'm5-t1',
      moduleId: 'm5',
      title: 'Binomial Distribution',
      coCode: 'CO5',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Binomial Distribution X ~ B(n, p)',
          bodyMarkdown:
            'A discrete RV $X$ follows a **Binomial Distribution** $X \\sim B(n, p)$ when it counts the number of successes in $n$ trials satisfying four assumptions: (1) Fixed $n$ trials; (2) Only 2 outcomes (Success/Failure); (3) Trials are independent; (4) Constant probability of success $p$ (with $q = 1 - p$).',
          analogy:
            'Think of sending $n$ independent network packets where each packet independently succeeds or fails with fixed probability $p$: $X$ counts how many packets arrive corrupted.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Binomial PMF, Mean & Variance',
          latex:
            'P(X = r) = \\binom{n}{r} p^r q^{n-r}, \\quad r = 0, 1, \\dots, n \\qquad \\text{Mean } = np, \\qquad \\text{Variance } = npq \\; (\\text{Mean} > \\text{Variance})',
          variables: [
            { symbol: 'n', meaning: 'Fixed number of independent Bernoulli trials' },
            { symbol: 'p', meaning: 'Probability of success in a single trial' },
            { symbol: 'q', meaning: 'Probability of failure, q = 1 - p' },
            { symbol: 'r', meaning: 'Number of successes (0 ≤ r ≤ n)' },
          ],
          whenToUse:
            'Use when counting successes in a fixed number n of independent yes/no trials with constant p.',
          whenNotToUse:
            'Do not use when trials are dependent (sampling without replacement from a small population) or when n → ∞ and p → 0 (use Poisson instead).',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Mean > Variance in Binomial Distribution',
          derivationSteps: [
            {
              latex: '\\text{Mean} = np, \\qquad \\text{Variance} = npq = np(1 - p)',
              explanation: 'For 0 < p < 1, we also have 0 < q < 1.',
            },
            {
              latex: '0 < q < 1 \\implies npq < np \\implies \\text{Variance} < \\text{Mean}',
              explanation: 'Multiplying np by a proper fraction q strictly reduces it (equality only at degenerate p=0 or p=1).',
            },
          ],
          intuition:
            'Because q < 1, Variance = npq is always smaller than Mean = np — a quick exam check to distinguish Binomial from Poisson (Mean = Variance).',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-5-1',
          problem:
            'Example 5.1 (Notes): A network transmits $n=5$ packets independently. Probability of packet corruption is $p = 0.1$ ($q = 0.9$). Find the probability that at most $1$ packet is corrupted.',
          data: { n: 5, p: 0.1, rMax: 1 },
          steps: [
            {
              title: '1. Compute P(X = 0)',
              latex: `P(X = 0) = \\binom{5}{0}(0.1)^0(0.9)^5 = ${r(ex51P0.value)}`,
              explanation: 'Probability of zero corrupted packets.',
            },
            {
              title: '2. Compute P(X = 1)',
              latex: `P(X = 1) = \\binom{5}{1}(0.1)^1(0.9)^4 = ${r(ex51P1.value)}`,
              explanation: 'Probability of exactly one corrupted packet.',
            },
            {
              title: '3. Sum for P(X ≤ 1)',
              latex: `P(X \\le 1) = P(X=0) + P(X=1) = ${r(ex51P0.value)} + ${r(ex51P1.value)} = ${r(ex51Cdf.value)}`,
              explanation: '"At most 1" means X = 0 or X = 1.',
              highlight: true,
            },
          ],
          finalAnswer: `P(X ≤ 1) = ${r(ex51Cdf.value)}`,
          interpretation:
            'Over 91.8% of 5-packet transmissions experience at most 1 corrupted packet.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'BinomialExplorer',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm5-t1-p1',
              difficulty: 'easy',
              question: 'If $X \\sim B(20, 0.3)$, find the variance $\\sigma^2 = npq$.',
              answer: { value: r(p51Easy.value.variance), tolerance: 0.01 },
              hints: [
                'Identify n = 20, p = 0.3, so q = 1 - 0.3 = 0.7.',
                'Use Variance = npq.',
                'Compute 20 × 0.3 × 0.7.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Compute npq',
                  latex: `\\sigma^2 = npq = 20(0.3)(0.7) = ${r(p51Easy.value.variance)}`,
                  explanation: 'Direct application of Binomial variance.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t1-p2',
              difficulty: 'medium',
              question:
                'A fair coin ($p = 0.5$) is tossed $n = 6$ times. Find the probability of getting exactly $r = 4$ heads.',
              answer: { value: r(p51Med.value), tolerance: 0.002 },
              hints: [
                'Use P(X = r) = C(n, r) p^r q^(n-r).',
                'Here n = 6, r = 4, p = 0.5, q = 0.5.',
                'C(6,4) = 15, so compute 15 × (0.5)^6.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Evaluate Binomial PMF',
                  latex: `P(X = 4) = \\binom{6}{4}(0.5)^4(0.5)^2 = 15 \\times \\frac{1}{64} = ${r(p51Med.value)}`,
                  explanation: 'Exact probability of 4 heads in 6 tosses.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t1-p3',
              difficulty: 'exam',
              question:
                'In a batch of $n = 4$ microservices, each has probability $p = 0.2$ of failing during a stress test. Find $P(X \\ge 2)$ (at least 2 fail).',
              answer: { value: r(p51Exam), tolerance: 0.002 },
              hints: [
                'Use the complement: P(X ≥ 2) = 1 - P(X ≤ 1).',
                'Compute P(X = 0) + P(X = 1) for B(4, 0.2).',
                'Subtract from 1.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Apply complement rule',
                  latex: `P(X \\ge 2) = 1 - [P(X=0) + P(X=1)] = 1 - ${r(binomialCDF(4, 0.2, 1).value)} = ${r(p51Exam)}`,
                  explanation: 'Complement avoids summing r = 2, 3, 4.',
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
              wrong: 'Confusing "at most 1" (X ≤ 1) with "at least 1" (X ≥ 1).',
              why: 'At most 1 includes X = 0 and 1; at least 1 means X = 1, 2, ..., n.',
              right: 'Translate wording carefully: "at most r" -> P(X ≤ r); "at least r" -> 1 - P(X ≤ r-1).',
            },
            {
              wrong: 'Forgetting the C(n, r) combination coefficient in P(X = r).',
              why: 'r successes can occur in C(n, r) distinct orderings across n trials.',
              right: 'Always include nCr before p^r q^(n-r).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm5-t1-c1',
              type: 'mcq',
              question: 'Which relationship always holds for a non-degenerate Binomial distribution $B(n, p)$?',
              options: [
                'Mean < Variance',
                'Mean = Variance',
                'Mean > Variance',
                'Mean = 0',
              ],
              correctIndex: 2,
              explanation: 'Since 0 < q < 1, Variance = npq < np = Mean.',
            },
            {
              id: 'm5-t1-c2',
              type: 'numeric',
              question: 'If $X \\sim B(10, 0.4)$, what is the mean $E[X]$?',
              answer: { value: r(cp51Num.value.mean), tolerance: 0.01 },
              explanation: `Mean = np = 10 × 0.4 = ${r(cp51Num.value.mean)}.`,
            },
            {
              id: 'm5-t1-c3',
              type: 'mcq',
              question: 'Which is NOT an assumption of the Binomial distribution?',
              options: [
                'Fixed number of trials n',
                'Trials are independent',
                'Constant probability p',
                'Mean equals variance',
              ],
              correctIndex: 3,
              explanation: 'Mean equals variance is a property of the Poisson distribution, not Binomial.',
            },
          ],
        },
      ],
    },
    {
      id: 'm5-t2',
      moduleId: 'm5',
      title: 'Poisson Distribution',
      coCode: 'CO5',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Poisson Distribution X ~ Poisson(λ)',
          bodyMarkdown:
            'The **Poisson Distribution** models the number of rare events occurring in a fixed interval of time or space. It arises as the **limiting case of the Binomial distribution** when $n \\to \\infty$, $p \\to 0$, and the average rate $\\lambda = np$ remains finite.',
          analogy:
            'Counting error logs per hour on a web server or page faults per second: individual failures are rare ($p$ tiny), opportunities are huge ($n$ huge), and we know the average rate $\\lambda$ per unit time.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Poisson PMF, Mean & Variance',
          latex:
            'P(X = r) = \\frac{e^{-\\lambda}\\lambda^r}{r!}, \\quad r = 0, 1, 2, \\dots \\qquad \\text{Mean } = \\lambda, \\qquad \\text{Variance } = \\lambda',
          variables: [
            { symbol: '\\lambda', meaning: 'Average rate of occurrence (λ = np > 0)' },
            { symbol: 'r', meaning: 'Non-negative integer count (0, 1, 2, ...)' },
            { symbol: 'e', meaning: "Euler's constant (≈ 2.71828)" },
          ],
          whenToUse:
            'Use for counts of rare events in a fixed interval of time/space, or to approximate B(n, p) when n is large (n ≥ 20) and p is small (p ≤ 0.05).',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Poisson as the Limit of Binomial',
          derivationSteps: [
            {
              latex: '\\lambda = np \\implies p = \\frac{\\lambda}{n}',
              explanation: 'Substitute p = λ/n into the Binomial PMF.',
            },
            {
              latex: '\\lim_{n \\to \\infty} \\binom{n}{r}\\left(\\frac{\\lambda}{n}\\right)^r\\left(1 - \\frac{\\lambda}{n}\\right)^{n-r} = \\frac{e^{-\\lambda}\\lambda^r}{r!}',
              explanation: 'As n → ∞, (1 - λ/n)^n → e^(-λ) and n(n-1)...(n-r+1)/n^r → 1.',
            },
          ],
          intuition:
            'Poisson captures the exact limit of infinitely many tiny independent trials with finite expected count λ.',
          sourceTag: 'notes',
        },
        {
          type: 'workedExample',
          id: 'ex-5-2',
          problem:
            'Example 5.2 (Notes — Tutorial 9): A web server receives an average of $\\lambda = 3$ error logs per hour. Find the probability of receiving (i) no errors, (ii) at least $2$ errors in an hour.',
          data: { lambda: 3 },
          steps: [
            {
              title: '1. (i) No errors: P(X = 0)',
              latex: `P(X = 0) = \\frac{e^{-3} \\cdot 3^0}{0!} = e^{-3} = ${r(ex52P0.value)}`,
              explanation: 'Substitute λ = 3 and r = 0.',
              highlight: true,
            },
            {
              title: '2. Compute P(X = 1)',
              latex: `P(X = 1) = \\frac{e^{-3} \\cdot 3^1}{1!} = 3e^{-3} = ${r(ex52P1.value)}`,
              explanation: 'Needed for the complement P(X ≤ 1).',
            },
            {
              title: '3. (ii) At least 2 errors: P(X ≥ 2)',
              latex: `P(X \\ge 2) = 1 - [P(X=0) + P(X=1)] = 1 - ${r(ex52Cdf1.value)} = ${r(ex52Ge2)}`,
              explanation: 'Use the complement 1 - P(X ≤ 1).',
              highlight: true,
            },
          ],
          finalAnswer: `(i) P(X = 0) = ${r(ex52P0.value)}, (ii) P(X ≥ 2) = ${r(ex52Ge2)}`,
          interpretation:
            'With an average of 3 errors/hour, there is only about a 5% chance of zero errors and an 80.1% chance of 2 or more errors.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'PoissonExplorer',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm5-t2-p1',
              difficulty: 'easy',
              question: 'If $X \\sim \\text{Poisson}(\\lambda = 4.5)$, what is $\\text{Var}(X)$?',
              answer: { value: r(p52Easy.value.variance), tolerance: 0.01 },
              hints: [
                'Recall the hallmark property of Poisson.',
                'Mean = Variance = λ.',
                'Here λ = 4.5.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Poisson Variance',
                  latex: `\\text{Var}(X) = \\lambda = ${r(p52Easy.value.variance)}`,
                  explanation: 'In a Poisson distribution, Mean = Variance = λ.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t2-p2',
              difficulty: 'medium',
              question:
                'A system experiences an average of $\\lambda = 2$ timeouts per day. Find the probability of exactly $r = 3$ timeouts in a day.',
              answer: { value: r(p52Med.value), tolerance: 0.002 },
              hints: [
                'Use P(X = r) = e^(-λ) λ^r / r!.',
                'Substitute λ = 2 and r = 3.',
                'Evaluate e^(-2) × 8 / 6.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Evaluate Poisson PMF',
                  latex: `P(X = 3) = \\frac{e^{-2} \\cdot 2^3}{3!} = \\frac{8e^{-2}}{6} = ${r(p52Med.value)}`,
                  explanation: 'Exact probability for r = 3.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t2-p3',
              difficulty: 'exam',
              question:
                'Suppose $1.5\\%$ of SSDs in a data center fail per year. In a rack of $n = 100$ SSDs, use the Poisson approximation ($\\lambda = np = 1.5$) to find $P(X \\ge 2)$.',
              answer: { value: r(p52Exam), tolerance: 0.002 },
              hints: [
                'Set λ = np = 100 × 0.015 = 1.5.',
                'Use P(X ≥ 2) = 1 - [P(X = 0) + P(X = 1)].',
                'Compute 1 - (e^(-1.5) + 1.5 e^(-1.5)).',
              ],
              fullSolutionSteps: [
                {
                  title: '1. Compute λ and P(X ≤ 1)',
                  latex: `\\lambda = np = 1.5, \\quad P(X \\le 1) = e^{-1.5}(1 + 1.5) = ${r(poissonCDF(1.5, 1).value)}`,
                  explanation: 'Sum P(X = 0) and P(X = 1).',
                },
                {
                  title: '2. Complement',
                  latex: `P(X \\ge 2) = 1 - ${r(poissonCDF(1.5, 1).value)} = ${r(p52Exam)}`,
                  explanation: 'Probability of 2 or more SSD failures.',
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
              wrong: 'Using λ for a 1-hour rate when the question asks about a 2-hour window.',
              why: 'λ must match the exact interval of time or space in the question.',
              right: 'Scale λ proportionally to the target interval (e.g., 3/hr -> 6 per 2 hrs).',
            },
            {
              wrong: 'Forgetting 0! = 1 when computing P(X = 0).',
              why: '0! equals 1, not 0.',
              right: 'P(X = 0) = e^(-λ) λ^0 / 0! = e^(-λ).',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm5-t2-c1',
              type: 'mcq',
              question: 'For a Poisson distribution with parameter $\\lambda$, which statement is true?',
              options: [
                'Mean > Variance',
                'Mean < Variance',
                'Mean = Variance = λ',
                'Mean = λ, Variance = λ²',
              ],
              correctIndex: 2,
              explanation: 'Both the mean and variance of Poisson(λ) equal λ.',
            },
            {
              id: 'm5-t2-c2',
              type: 'numeric',
              question: 'If $X \\sim \\text{Poisson}(2)$, find $P(X = 0)$ (to 4 decimal places).',
              answer: { value: r(cp52Num.value), tolerance: 0.002 },
              explanation: `P(X = 0) = e^(-2) ≈ ${r(cp52Num.value)}.`,
            },
            {
              id: 'm5-t2-c3',
              type: 'mcq',
              question: 'When is Poisson a good approximation to Binomial $B(n, p)$?',
              options: [
                'n is small and p = 0.5',
                'n is large, p is small, and λ = np is finite',
                'n is large and p → 1',
                'Whenever Variance > Mean',
              ],
              correctIndex: 1,
              explanation: 'Poisson is the limit of Binomial as n → ∞ and p → 0 with λ = np finite.',
            },
          ],
        },
      ],
    },
    {
      id: 'm5-t3',
      moduleId: 'm5',
      title: 'Normal Distribution',
      coCode: 'CO5',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: false,
      blocks: [
        {
          type: 'concept',
          title: 'Normal Distribution N(μ, σ²)',
          bodyMarkdown:
            'The **Normal (Gaussian) Distribution** $X \\sim N(\\mu, \\sigma^2)$ is the most important continuous probability distribution, characterized by its symmetric bell-shaped curve centered at mean $\\mu$ with spread controlled by standard deviation $\\sigma$. Any normal distribution can be standardized to $Z \\sim N(0, 1)$ using $Z = \\frac{X - \\mu}{\\sigma}$.',
          analogy:
            'Standardizing $X$ to $Z$ is like normalizing any measurement scale (e.g., exam scores out of 100 or response times in ms) into "number of standard deviations from the mean" so one universal $Z$-table works for all problems.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Normal PDF & Standardization Formula',
          latex:
            'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x - \\mu}{\\sigma}\\right)^2}, \\qquad Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)',
          variables: [
            { symbol: '\\mu', meaning: 'Population mean (center of symmetry)' },
            { symbol: '\\sigma', meaning: 'Population standard deviation (σ > 0)' },
            { symbol: 'Z', meaning: 'Standard Normal Variate with mean 0 and variance 1' },
          ],
          whenToUse:
            'Use for continuous natural/measurement data (exam scores, heights, sensor noise) and large-sample approximations.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Standardization Maps Every Normal to N(0, 1)',
          derivationSteps: [
            {
              latex: 'E[Z] = E\\left[\\frac{X - \\mu}{\\sigma}\\right] = \\frac{E[X] - \\mu}{\\sigma} = \\frac{\\mu - \\mu}{\\sigma} = 0',
              explanation: 'By linearity of expectation, subtracting μ centers the mean at 0.',
            },
            {
              latex: '\\text{Var}(Z) = \\text{Var}\\left(\\frac{1}{\\sigma}X - \\frac{\\mu}{\\sigma}\\right) = \\frac{1}{\\sigma^2}\\text{Var}(X) = \\frac{\\sigma^2}{\\sigma^2} = 1',
              explanation: 'Dividing by σ scales the variance to 1.',
            },
          ],
          intuition:
            'Subtracting μ shifts the bell curve to 0, and dividing by σ stretches/compresses it to unit width.',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-5-3',
          problem:
            'Example 5.3 (Notes — Tutorial 10): Exam scores follow $N(\\mu = 70, \\sigma^2 = 100)$, so $\\sigma = 10$. Find: (i) $P(60 \\le X \\le 85)$, (ii) $P(X > 90)$.',
          data: { mean: 70, sd: 10 },
          steps: [
            {
              title: '1. (i) Standardize 60 and 85',
              latex: `z_1 = \\frac{60 - 70}{10} = ${r(ex53Z1.value)}, \\qquad z_2 = \\frac{85 - 70}{10} = ${r(ex53Z2.value)}`,
              explanation: 'Convert X bounds to Z-scores.',
            },
            {
              title: '2. (i) Area between z₁ = -1 and z₂ = 1.5',
              latex: `P(60 \\le X \\le 85) = P(-1 \\le Z \\le 1.5) = \\Phi(1.5) - \\Phi(-1) = ${r(ex53Int.value)}`,
              explanation: 'Sum areas P(0 ≤ Z ≤ 1) + P(0 ≤ Z ≤ 1.5).',
              highlight: true,
            },
            {
              title: '3. (ii) Standardize 90 and find upper tail',
              latex: `z = \\frac{90 - 70}{10} = ${r(ex53Z3.value)} \\implies P(X > 90) = P(Z > 2) = ${r(ex53Gt90.value)}`,
              explanation: 'Upper tail area = 0.5 - P(0 ≤ Z ≤ 2).',
              highlight: true,
            },
          ],
          finalAnswer: `(i) P(60 ≤ X ≤ 85) = ${r(ex53Int.value)}, (ii) P(X > 90) = ${r(ex53Gt90.value)}`,
          interpretation:
            'About 77.45% of students score between 60 and 85, while only 2.28% score above 90.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'NormalExplorer',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm5-t3-p1',
              difficulty: 'easy',
              question: 'If $X \\sim N(75, 25)$ (so $\\sigma = 5$), find the $Z$-score for $X = 85$.',
              answer: { value: r(p53Easy.value), tolerance: 0.01 },
              hints: [
                'Note that σ² = 25 means σ = 5.',
                'Use Z = (X - μ) / σ.',
                'Compute (85 - 75) / 5.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Standardize X = 85',
                  latex: `Z = \\frac{85 - 75}{5} = ${r(p53Easy.value)}`,
                  explanation: '85 is 2 standard deviations above the mean.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t3-p2',
              difficulty: 'medium',
              question: 'For $X \\sim N(\\mu = 50, \\sigma^2 = 100)$, find $P(45 \\le X \\le 60)$.',
              answer: { value: r(p53Med.value), tolerance: 0.002 },
              hints: [
                'Here σ = √100 = 10.',
                'Standardize 45 -> z₁ = -0.5 and 60 -> z₂ = 1.0.',
                'Compute Φ(1.0) - Φ(-0.5).',
              ],
              fullSolutionSteps: [
                {
                  title: 'Standardize & Integrate',
                  latex: `P(-0.5 \\le Z \\le 1.0) = \\Phi(1.0) - \\Phi(-0.5) = ${r(p53Med.value)}`,
                  explanation: 'Area under the normal curve between 45 and 60.',
                  highlight: true,
                },
              ],
              sourceTag: 'extra',
            },
            {
              id: 'm5-t3-p3',
              difficulty: 'exam',
              question:
                'Server response times follow $N(\\mu = 100\\text{ ms}, \\sigma^2 = 225)$ ($\\sigma = 15$ ms). Find the 95th percentile $x$ such that $P(X \\le x) = 0.95$.',
              answer: { value: r(p53Exam.value, 2), tolerance: 0.2, unit: 'ms' },
              hints: [
                'Find z such that Φ(z) = 0.95 (z ≈ 1.645).',
                'Use x = μ + z·σ.',
                'Compute 100 + 1.6449 × 15.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Inverse Normal CDF',
                  latex: `x = 100 + \\Phi^{-1}(0.95) \\cdot 15 = ${r(p53Exam.value, 2)}\\text{ ms}`,
                  explanation: '95% of responses complete within this latency.',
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
              wrong: 'Using variance σ² instead of standard deviation σ in Z = (X - μ) / σ.',
              why: 'Notation N(μ, σ²) gives variance as the second parameter.',
              right: 'Always take the square root of σ² to get σ before dividing.',
            },
            {
              wrong: 'Reading Φ(z) when the question asks for P(X > x) = 1 - Φ(z).',
              why: 'Φ(z) gives the left-tail area P(Z ≤ z).',
              right: 'For right-tail P(Z > z), subtract Φ(z) from 1.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm5-t3-c1',
              type: 'mcq',
              question: 'In the notation $X \\sim N(70, 100)$, what is the standard deviation $\\sigma$?',
              options: ['100', '10', '70', '50'],
              correctIndex: 1,
              explanation: 'The second parameter is variance σ² = 100, so σ = √100 = 10.',
            },
            {
              id: 'm5-t3-c2',
              type: 'numeric',
              question: 'For $X \\sim N(70, 144)$, what is $P(X \\le 70)$?',
              answer: { value: r(cp53Num.value), tolerance: 0.005 },
              explanation: `Since the normal curve is symmetric about μ = 70, P(X ≤ 70) = ${r(cp53Num.value)}.`,
            },
            {
              id: 'm5-t3-c3',
              type: 'mcq',
              question: 'Which transformation converts $X \\sim N(\\mu, \\sigma^2)$ to $Z \\sim N(0, 1)$?',
              options: [
                'Z = (X + μ) / σ',
                'Z = (X - μ) / σ²',
                'Z = (X - μ) / σ',
                'Z = (μ - X) / σ²',
              ],
              correctIndex: 2,
              explanation: 'Standardization subtracts the mean μ and divides by the standard deviation σ.',
            },
          ],
        },
      ],
    },
    {
      id: 'm5-t4',
      moduleId: 'm5',
      title: 'Properties of Standard Normal Variate',
      coCode: 'CO5',
      refBooks: [
        'S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics',
        "Schaum's Outline of Probability and Statistics",
      ],
      selfLearning: true,
      blocks: [
        {
          type: 'concept',
          title: 'Key Properties of Z ~ N(0, 1) & the Empirical Rule',
          bodyMarkdown:
            'The **Standard Normal Variate** $Z = \\frac{X - \\mu}{\\sigma}$ has four core properties: (1) Mean $= 0$, Variance $= 1$; (2) The curve is symmetric about $Z = 0$, so $P(Z \\ge 0) = P(Z \\le 0) = 0.5$ and $P(-a \\le Z \\le 0) = P(0 \\le Z \\le a)$; (3) Total area under the curve is $1$, with the **Empirical Rule** ($68.27\\%$ within $\\pm 1\\sigma$, $95.45\\%$ within $\\pm 2\\sigma$, $99.73\\%$ within $\\pm 3\\sigma$); (4) Mean = Median = Mode = $\\mu$, Skewness = $0$, and points of inflection occur at $x = \\mu \\pm \\sigma$.',
          analogy:
            'Because $Z$ is symmetric around 0, any negative $Z$-score lookup is just a mirror image of the positive side — like folding a symmetric array in half.',
          sourceTag: 'notes',
        },
        {
          type: 'formula',
          name: 'Symmetry & Empirical Rule',
          latex:
            '\\Phi(-z) = 1 - \\Phi(z), \\qquad P(-a \\le Z \\le a) = 2\\Phi(a) - 1, \\qquad \\text{Inflection points: } x = \\mu \\pm \\sigma',
          variables: [
            { symbol: '\\Phi(z)', meaning: 'Standard Normal CDF P(Z ≤ z)' },
            { symbol: 'a', meaning: 'Non-negative Z bound' },
          ],
          whenToUse:
            'Use symmetry to look up negative Z values from a positive-only Z-table, and use the Empirical Rule for quick 1σ/2σ/3σ estimates.',
          sourceTag: 'notes',
        },
        {
          type: 'whyItWorks',
          title: 'Why Points of Inflection Occur at μ ± σ',
          derivationSteps: [
            {
              latex: 'f(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-z^2/2} \\implies f\'(z) = -z f(z)',
              explanation: 'First derivative of the standard normal PDF.',
            },
            {
              latex: 'f\'\'(z) = (z^2 - 1) f(z) = 0 \\implies z = \\pm 1 \\implies x = \\mu \\pm \\sigma',
              explanation: 'Setting the second derivative to zero gives z = ±1, where curvature changes sign.',
            },
          ],
          intuition:
            'At ±1σ, the bell curve switches from concave-down (around the peak) to concave-up (in the tails).',
          sourceTag: 'extra',
        },
        {
          type: 'workedExample',
          id: 'ex-5-4',
          problem:
            'Verify the Empirical Rule probabilities for $Z \\sim N(0, 1)$ at $\\pm 1\\sigma$, $\\pm 2\\sigma$, and $\\pm 3\\sigma$.',
          steps: [
            {
              title: '1. Within ±1σ',
              latex: `P(-1 \\le Z \\le 1) = \\Phi(1) - \\Phi(-1) = ${r(ex54Emp1.value)} \\; (${r(ex54Emp1.value * 100, 2)}\\%)`,
              explanation: 'Approximately 68.27% of data falls within 1 SD of the mean.',
            },
            {
              title: '2. Within ±2σ',
              latex: `P(-2 \\le Z \\le 2) = \\Phi(2) - \\Phi(-2) = ${r(ex54Emp2.value)} \\; (${r(ex54Emp2.value * 100, 2)}\\%)`,
              explanation: 'Approximately 95.45% of data falls within 2 SDs of the mean.',
              highlight: true,
            },
            {
              title: '3. Within ±3σ',
              latex: `P(-3 \\le Z \\le 3) = \\Phi(3) - \\Phi(-3) = ${r(ex54Emp3.value)} \\; (${r(ex54Emp3.value * 100, 2)}\\%)`,
              explanation: 'Approximately 99.73% of data falls within 3 SDs of the mean.',
            },
          ],
          finalAnswer: `±1σ: ${r(ex54Emp1.value * 100, 2)}%, ±2σ: ${r(ex54Emp2.value * 100, 2)}%, ±3σ: ${r(ex54Emp3.value * 100, 2)}%`,
          interpretation:
            'These three benchmarks allow instant anomaly detection: values beyond ±3σ occur less than 0.3% of the time.',
          sourceTag: 'notes',
        },
        {
          type: 'widget',
          component: 'NormalExplorer',
        },
        {
          type: 'practice',
          problems: [
            {
              id: 'm5-t4-p1',
              difficulty: 'easy',
              question: 'For $Z \\sim N(0, 1)$, compute $P(-1 \\le Z \\le 1)$.',
              answer: { value: r(p54Easy.value), tolerance: 0.002 },
              hints: [
                'Use the Empirical Rule for ±1σ.',
                'P(-1 ≤ Z ≤ 1) = Φ(1) - Φ(-1).',
                'Value is approximately 0.6827.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Compute ±1σ area',
                  latex: `P(-1 \\le Z \\le 1) = ${r(p54Easy.value)}`,
                  explanation: 'Matches the 68.27% Empirical Rule benchmark.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm5-t4-p2',
              difficulty: 'medium',
              question: 'For $Z \\sim N(0, 1)$, find $P(0 \\le Z \\le 1.5)$.',
              answer: { value: r(p54Med.value), tolerance: 0.002 },
              hints: [
                'Use Φ(1.5) - Φ(0).',
                'Since Φ(0) = 0.5, subtract 0.5 from Φ(1.5).',
                'Value is 0.4332.',
              ],
              fullSolutionSteps: [
                {
                  title: 'Half-interval from 0 to 1.5',
                  latex: `P(0 \\le Z \\le 1.5) = \\Phi(1.5) - 0.5 = ${r(p54Med.value)}`,
                  explanation: 'Matches the table value used in Example 5.3.',
                  highlight: true,
                },
              ],
              sourceTag: 'notes',
            },
            {
              id: 'm5-t4-p3',
              difficulty: 'exam',
              question: 'Find the positive critical value $z$ such that $P(-z \\le Z \\le z) = 0.95$.',
              answer: { value: r(p54Exam.value, 3), tolerance: 0.01 },
              hints: [
                'If the central area is 0.95, the two tails total 0.05.',
                'Each tail has area 0.025, so Φ(z) = 1 - 0.025 = 0.975.',
                'Look up Φ^(-1)(0.975).',
              ],
              fullSolutionSteps: [
                {
                  title: 'Inverse CDF at 0.975',
                  latex: `\\Phi(z) = 0.975 \\implies z = ${r(p54Exam.value, 3)}`,
                  explanation: 'The classic 95% two-tailed critical value z = 1.96.',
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
              wrong: 'Thinking 95% of N(0, 1) lies within ±2σ (it is 95.45%, whereas 95% exact is ±1.96σ).',
              why: '1.96 vs 2.00 is a common source of rounding errors in hypothesis testing.',
              right: 'Use ±1.96 for exact 95% confidence/two-tailed α=0.05, and ±2σ for the 95.45% Empirical Rule.',
            },
          ],
        },
        {
          type: 'checkpoint',
          questions: [
            {
              id: 'm5-t4-c1',
              type: 'mcq',
              question: 'Where are the points of inflection of a Normal distribution $N(\\mu, \\sigma^2)$ located?',
              options: ['x = μ', 'x = μ ± σ', 'x = μ ± 2σ', 'x = μ ± 3σ'],
              correctIndex: 1,
              explanation: 'The second derivative f\'\'(x) = 0 at x = μ ± σ.',
            },
            {
              id: 'm5-t4-c2',
              type: 'numeric',
              question: 'For $Z \\sim N(0, 1)$, what is $P(-2 \\le Z \\le 2)$ (to 4 decimal places)?',
              answer: { value: r(cp54Num.value), tolerance: 0.002 },
              explanation: `P(-2 ≤ Z ≤ 2) = ${r(cp54Num.value)} (95.45%).`,
            },
            {
              id: 'm5-t4-c3',
              type: 'mcq',
              question: 'What is the skewness of any Normal distribution?',
              options: ['-1', '0', '1', 'Depends on σ'],
              correctIndex: 1,
              explanation: 'Because the Normal curve is perfectly symmetric about μ, its skewness is 0.',
            },
          ],
        },
      ],
    },
  ],
};
