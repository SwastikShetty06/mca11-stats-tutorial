import { TutorialLab } from '../types';
import { jointDiscreteAnalysis } from '../../lib/stats/randomVariables';

const r = (n: number, d = 4): number => Number(n.toFixed(d));

// Worked Model: Example 4.3 from MCA11_notes.tex
const modelEx43 = jointDiscreteAnalysis(
  [1, 2],
  [1, 2],
  [
    [0.18, 0.42],
    [0.12, 0.28],
  ]
);

// Graded Problems (2 easy, 2 medium, 2 exam)
const p1Joint = jointDiscreteAnalysis(
  [0, 1],
  [0, 1],
  [
    [0.2, 0.3],
    [0.1, 0.4],
  ]
);

const p2Joint = jointDiscreteAnalysis(
  [1, 2],
  [1, 2],
  [
    [0.15, 0.35],
    [0.15, 0.35],
  ]
);

const p3Joint = jointDiscreteAnalysis(
  [1, 2],
  [1, 3],
  [
    [0.1, 0.2],
    [0.3, 0.4],
  ]
);

const p4Joint = jointDiscreteAnalysis(
  [0, 1],
  [1, 2, 3],
  [
    [0.12, 0.18, 0.3],
    [0.08, 0.12, 0.2],
  ]
);

const p5Joint = jointDiscreteAnalysis(
  [0, 2],
  [1, 3],
  [
    [0.25, 0.15],
    [0.15, 0.45],
  ]
);

const p6Joint = jointDiscreteAnalysis(
  [-1, 0, 1],
  [0, 1],
  [
    [0.1, 0.2],
    [0.2, 0.2],
    [0.1, 0.2],
  ]
);

export const t07: TutorialLab = {
  id: 't07',
  number: 7,
  title: 'Independence of Discrete Random Variables',
  aim: 'Verify stochastic independence of two discrete random variables (X, Y) by computing marginal PMFs p_X(x) and p_Y(y), checking p(x,y) = p_X(x)p_Y(y) for every cell, and evaluating Cov(X,Y) = E[XY] - E[X]E[Y].',
  prerequisites: [
    {
      moduleId: 'm4',
      topicId: 'm4-t1',
      label: 'Discrete Random Variables & PMF',
    },
    {
      moduleId: 'm4',
      topicId: 'm4-t3',
      label: 'Expectation, Variance & Basic Properties',
    },
    {
      moduleId: 'm4',
      topicId: 'm4-t4',
      label: '2D Random Variables, Joint Distribution, Independence & Covariance',
    },
  ],
  workedModel: {
    id: 't07-model',
    problem:
      'Example 4.3 (Notes — Tutorial 7): Given joint PMF p(x,y) for X ∈ {1, 2} and Y ∈ {1, 2}: p(1,1)=0.18, p(1,2)=0.42, p(2,1)=0.12, p(2,2)=0.28. Check whether X and Y are stochastically independent and find Cov(X,Y).',
    data: {
      xValues: [1, 2],
      yValues: [1, 2],
      table: [
        [0.18, 0.42],
        [0.12, 0.28],
      ],
    },
    steps: [
      {
        title: '1. Compute Marginal PMFs',
        latex: `p_X(1) = 0.18 + 0.42 = ${r(modelEx43.value.pX[0])}, \\; p_X(2) = 0.12 + 0.28 = ${r(modelEx43.value.pX[1])}; \\quad p_Y(1) = ${r(modelEx43.value.pY[0])}, \\; p_Y(2) = ${r(modelEx43.value.pY[1])}`,
        explanation: 'Sum across each row for p_X(x) and down each column for p_Y(y).',
      },
      {
        title: '2. Check Every Cell p(x,y) = p_X(x) · p_Y(y)',
        latex: modelEx43.value.cellChecks
          .map(
            (c) =>
              `p(${c.x},${c.y})=${r(c.joint)} = ${r(c.marginalProduct)} \\; (${c.independent ? '\\checkmark' : '\\times'})`
          )
          .join(', \\quad '),
        explanation: `Every joint probability equals the product of its marginals, so X and Y are ${modelEx43.value.isIndependent ? 'stochastically independent' : 'dependent'}.`,
        highlight: true,
      },
      {
        title: '3. Compute E[X], E[Y], E[XY], and Cov(X,Y)',
        latex: `E[X] = ${r(modelEx43.value.ex)}, \\; E[Y] = ${r(modelEx43.value.ey)}, \\; E[XY] = ${r(modelEx43.value.exy)} \\implies \\text{Cov}(X,Y) = ${r(modelEx43.value.exy)} - (${r(modelEx43.value.ex)})(${r(modelEx43.value.ey)}) = ${r(modelEx43.value.cov)}`,
        explanation: 'Independent random variables always have zero covariance.',
      },
    ],
    finalAnswer: `Independent = ${modelEx43.value.isIndependent}, Cov(X,Y) = ${r(modelEx43.value.cov)}`,
    interpretation:
      'Because p(x,y) = p_X(x)p_Y(y) holds for all four (x,y) pairs, X and Y are stochastically independent and Cov(X,Y) = 0.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't07-p1',
      difficulty: 'easy',
      question:
        'For the joint PMF p(0,0)=0.2, p(0,1)=0.3, p(1,0)=0.1, p(1,1)=0.4, find the marginal probability p_X(0).',
      data: {
        xValues: [0, 1],
        yValues: [0, 1],
        table: [
          [0.2, 0.3],
          [0.1, 0.4],
        ],
      },
      answer: { value: r(p1Joint.value.pX[0]), tolerance: 0.005 },
      hints: [
        'Marginal p_X(0) sums p(0,y) over all values of Y.',
        'Add p(0,0) and p(0,1).',
        'Compute 0.2 + 0.3.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Joint PMF Table',
          latex: `X \\in \\{0, 1\\}, \\; Y \\in \\{0, 1\\}; \\quad p(0,0)=0.2, \\; p(0,1)=0.3, \\; p(1,0)=0.1, \\; p(1,1)=0.4`,
          explanation: 'Identify the support of X and Y and all four joint probability entries (total sum = 0.2 + 0.3 + 0.1 + 0.4 = 1.0).',
        },
        {
          title: '2. Marginal PMF Formula',
          latex: `p_X(x) = \\sum_{y} p(x, y)`,
          explanation: 'To find the marginal probability of X = 0, sum the joint probabilities across all possible values of Y in row X = 0.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `p_X(0) = p(0, 0) + p(0, 1) = 0.2 + 0.3`,
          explanation: 'Substitute the two joint entries from the X = 0 row (y = 0 and y = 1).',
        },
        {
          title: '4. Intermediate Arithmetic & Other Marginals',
          latex: `p_X(0) = 0.50; \\quad p_X(1) = 0.1 + 0.4 = ${r(p1Joint.value.pX[1])}, \\quad p_Y(0) = 0.2 + 0.1 = ${r(p1Joint.value.pY[0])}, \\; p_Y(1) = 0.3 + 0.4 = ${r(p1Joint.value.pY[1])}`,
          explanation: 'Verify that the row marginals sum to 0.5 + 0.5 = 1.0 and column marginals sum to 0.3 + 0.7 = 1.0.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `p_X(0) = ${r(p1Joint.value.pX[0])}`,
          explanation: 'There is a 50% marginal probability that X takes the value 0 regardless of Y.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-marginal-px',
    },
    {
      id: 't07-p2',
      difficulty: 'easy',
      question:
        'Given joint PMF for X ∈ {1,2} and Y ∈ {1,2} with p(1,1)=0.15, p(1,2)=0.35, p(2,1)=0.15, p(2,2)=0.35, compute the marginal product p_X(1)·p_Y(2) to check cell (1,2).',
      data: {
        xValues: [1, 2],
        yValues: [1, 2],
        table: [
          [0.15, 0.35],
          [0.15, 0.35],
        ],
      },
      answer: { value: r(p2Joint.value.cellChecks[1].marginalProduct), tolerance: 0.005 },
      hints: [
        'First compute p_X(1) = p(1,1) + p(1,2) and p_Y(2) = p(1,2) + p(2,2).',
        'Multiply p_X(1) by p_Y(2) and compare with p(1,2) = 0.35.',
        '0.50 × 0.70 = 0.35.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Joint PMF Table',
          latex: `X \\in \\{1, 2\\}, \\; Y \\in \\{1, 2\\}; \\quad p(1,1)=0.15, \\; p(1,2)=0.35, \\; p(2,1)=0.15, \\; p(2,2)=0.35`,
          explanation: 'Identify the 2×2 joint probability table; we want to test cell (1, 2) where p(1,2) = 0.35.',
        },
        {
          title: '2. Independence Condition Formula',
          latex: `p_X(x) = \\sum_{y} p(x,y), \\quad p_Y(y) = \\sum_{x} p(x,y), \\quad \\text{check } p(x,y) \\stackrel{?}{=} p_X(x)\\cdot p_Y(y)`,
          explanation: 'Two discrete random variables are independent iff every joint probability equals the product of its corresponding marginal probabilities.',
        },
        {
          title: '3. Compute Marginals for X = 1 and Y = 2',
          latex: `p_X(1) = p(1,1) + p(1,2) = 0.15 + 0.35 = ${r(p2Joint.value.pX[0])}, \\quad p_Y(2) = p(1,2) + p(2,2) = 0.35 + 0.35 = ${r(p2Joint.value.pY[1])}`,
          explanation: 'Sum row 1 for p_X(1) and column 2 for p_Y(2). (Also p_X(2) = 0.50 and p_Y(1) = 0.30.)',
        },
        {
          title: '4. Cell Product & Comparison',
          latex: `p_X(1) \\cdot p_Y(2) = ${r(p2Joint.value.pX[0])} \\times ${r(p2Joint.value.pY[1])} = ${r(p2Joint.value.cellChecks[1].marginalProduct)} = p(1,2)`,
          explanation: 'Compare the product 0.35 with the given joint entry p(1,2) = 0.35. Checking the remaining cells: p(1,1)=0.15=0.5×0.3, p(2,1)=0.15=0.5×0.3, p(2,2)=0.35=0.5×0.7.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `p_X(1)\\cdot p_Y(2) = ${r(p2Joint.value.cellChecks[1].marginalProduct)} \\quad (\\text{Independent} = ${p2Joint.value.isIndependent})`,
          explanation: 'The marginal product equals 0.35, matching p(1,2) exactly; all four cells match, so X and Y are stochastically independent.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-marginal-product',
    },
    {
      id: 't07-p3',
      difficulty: 'medium',
      question:
        'For X ∈ {1,2} and Y ∈ {1,3} with p(1,1)=0.1, p(1,3)=0.2, p(2,1)=0.3, p(2,3)=0.4, compute E[XY].',
      data: {
        xValues: [1, 2],
        yValues: [1, 3],
        table: [
          [0.1, 0.2],
          [0.3, 0.4],
        ],
      },
      answer: { value: r(p3Joint.value.exy), tolerance: 0.01 },
      hints: [
        'E[XY] = Σ_x Σ_y x·y·p(x,y).',
        'Compute 1·1·(0.1) + 1·3·(0.2) + 2·1·(0.3) + 2·3·(0.4).',
        '0.1 + 0.6 + 0.6 + 2.4 = 3.7.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Joint PMF Table',
          latex: `X \\in \\{1, 2\\}, \\; Y \\in \\{1, 3\\}; \\quad p(1,1)=0.1, \\; p(1,3)=0.2, \\; p(2,1)=0.3, \\; p(2,3)=0.4`,
          explanation: 'List all (x, y) pairs in the joint support and their probabilities (sum = 0.1 + 0.2 + 0.3 + 0.4 = 1.0).',
        },
        {
          title: '2. Joint Expectation Formula',
          latex: `E[XY] = \\sum_{x} \\sum_{y} x \\cdot y \\cdot p(x, y)`,
          explanation: 'The expectation of the product XY is the probability-weighted sum of x·y across every cell in the joint table.',
        },
        {
          title: '3. Full Numerical Substitution',
          latex: `E[XY] = (1)(1)(0.1) + (1)(3)(0.2) + (2)(1)(0.3) + (2)(3)(0.4)`,
          explanation: 'Substitute each (x, y) pair and its joint probability p(x, y).',
        },
        {
          title: '4. Intermediate Arithmetic Breakdown',
          latex: `E[XY] = 0.1 + 0.6 + 0.6 + 2.4 = 3.7`,
          explanation: 'Evaluate each term: 1·1·0.1 = 0.1, 1·3·0.2 = 0.6, 2·1·0.3 = 0.6, and 2·3·0.4 = 2.4; then sum the four terms.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `E[XY] = ${r(p3Joint.value.exy)}`,
          explanation: 'The expected value of the product XY is 3.7 (note E[X] = 1.7, E[Y] = 2.2, so E[X]E[Y] = 3.74 ≠ 3.7, indicating slight negative covariance).',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-exy',
    },
    {
      id: 't07-p4',
      difficulty: 'medium',
      question:
        'A 2×3 joint PMF for X ∈ {0,1} and Y ∈ {1,2,3} has row 0 = [0.12, 0.18, 0.30] and row 1 = [0.08, 0.12, 0.20]. Find the absolute difference |p(0,3) - p_X(0)p_Y(3)|.',
      data: {
        xValues: [0, 1],
        yValues: [1, 2, 3],
        table: [
          [0.12, 0.18, 0.3],
          [0.08, 0.12, 0.2],
        ],
      },
      answer: { value: r(p4Joint.value.cellChecks[2].diff), tolerance: 0.001 },
      hints: [
        'Compute p_X(0) by summing row 0, and p_Y(3) by summing column 3.',
        'p_X(0) = 0.60, p_Y(3) = 0.50.',
        'Compare p(0,3) = 0.30 with 0.60 × 0.50.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given 2×3 Joint PMF Table',
          latex: `X \\in \\{0, 1\\}, \\; Y \\in \\{1, 2, 3\\}; \\quad \\text{Row }0: [0.12, 0.18, 0.30], \\; \\text{Row }1: [0.08, 0.12, 0.20]`,
          explanation: 'Identify the target cell (x=0, y=3) with joint probability p(0,3) = 0.30.',
        },
        {
          title: '2. Marginal & Cell-Difference Formula',
          latex: `p_X(0) = \\sum_{y=1}^{3} p(0,y), \\quad p_Y(3) = \\sum_{x=0}^{1} p(x,3), \\quad \\Delta = |p(0,3) - p_X(0)p_Y(3)|`,
          explanation: 'Independence at cell (0,3) requires the discrepancy |p(0,3) - p_X(0)p_Y(3)| to be 0.',
        },
        {
          title: '3. Compute Marginals p_X(0) and p_Y(3)',
          latex: `p_X(0) = 0.12 + 0.18 + 0.30 = ${r(p4Joint.value.pX[0])}, \\quad p_Y(3) = 0.30 + 0.20 = ${r(p4Joint.value.pY[2])}`,
          explanation: 'Sum across row 0 for p_X(0) and down column 3 for p_Y(3).',
        },
        {
          title: '4. Product & Absolute Difference',
          latex: `p_X(0)p_Y(3) = ${r(p4Joint.value.pX[0])} \\times ${r(p4Joint.value.pY[2])} = ${r(p4Joint.value.cellChecks[2].marginalProduct)}, \\quad |0.30 - ${r(p4Joint.value.cellChecks[2].marginalProduct)}| = ${r(p4Joint.value.cellChecks[2].diff)}`,
          explanation: 'Multiply the marginals (0.60 × 0.50 = 0.30) and take the absolute difference with p(0,3) = 0.30.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `|p(0,3) - p_X(0)p_Y(3)| = ${r(p4Joint.value.cellChecks[2].diff)} \\quad (\\text{Independent} = ${p4Joint.value.isIndependent})`,
          explanation: `The discrepancy is 0, and checking all 6 cells confirms p(x,y) = p_X(x)p_Y(y) everywhere, so X and Y are independent.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-cell-diff',
    },
    {
      id: 't07-p5',
      difficulty: 'exam',
      question:
        'Given X ∈ {0,2} and Y ∈ {1,3} with joint PMF p(0,1)=0.25, p(0,3)=0.15, p(2,1)=0.15, p(2,3)=0.45, compute Cov(X,Y). (Are X and Y independent?)',
      data: {
        xValues: [0, 2],
        yValues: [1, 3],
        table: [
          [0.25, 0.15],
          [0.15, 0.45],
        ],
      },
      answer: { value: r(p5Joint.value.cov), tolerance: 0.01 },
      hints: [
        'Find p_X = (0.40, 0.60) and p_Y = (0.40, 0.60).',
        'Compute E[X], E[Y], and E[XY].',
        'Cov(X,Y) = E[XY] - E[X]E[Y]. Since Cov ≠ 0, X and Y are dependent.',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given Joint PMF & Marginals',
          latex: `p_X(0) = 0.25 + 0.15 = ${r(p5Joint.value.pX[0])}, \\; p_X(2) = 0.15 + 0.45 = ${r(p5Joint.value.pX[1])}; \\quad p_Y(1) = 0.25 + 0.15 = ${r(p5Joint.value.pY[0])}, \\; p_Y(3) = 0.15 + 0.45 = ${r(p5Joint.value.pY[1])}`,
          explanation: 'Compute row sums for p_X(x) and column sums for p_Y(y) from X ∈ {0,2}, Y ∈ {1,3}.',
        },
        {
          title: '2. Covariance Formula',
          latex: `\\text{Cov}(X,Y) = E[XY] - E[X]E[Y]`,
          explanation: 'Covariance measures linear association; if Cov(X,Y) ≠ 0, X and Y cannot be independent.',
        },
        {
          title: '3. Compute E[X], E[Y], and E[XY]',
          latex: `E[X] = 0(0.40) + 2(0.60) = ${r(p5Joint.value.ex)}, \\; E[Y] = 1(0.40) + 3(0.60) = ${r(p5Joint.value.ey)}, \\; E[XY] = 0(1)(0.25) + 0(3)(0.15) + 2(1)(0.15) + 2(3)(0.45) = 0 + 0 + 0.30 + 2.70 = ${r(p5Joint.value.exy)}`,
          explanation: 'Substitute every value and probability into the expectation formulas.',
        },
        {
          title: '4. Intermediate Arithmetic & Cell Check',
          latex: `E[X]E[Y] = (${r(p5Joint.value.ex)})(${r(p5Joint.value.ey)}) = ${r(p5Joint.value.ex * p5Joint.value.ey)}; \\quad p(0,1) = 0.25 \\ne p_X(0)p_Y(1) = 0.40 \\times 0.40 = 0.16`,
          explanation: 'Calculate E[X]E[Y] = 1.2 × 2.2 = 2.64, and note cell (0,1) also fails the independence product check.',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `\\text{Cov}(X,Y) = ${r(p5Joint.value.exy)} - ${r(p5Joint.value.ex * p5Joint.value.ey)} = ${r(p5Joint.value.cov)} \\quad (\\text{Independent} = ${p5Joint.value.isIndependent})`,
          explanation: `Since Cov(X,Y) = 0.36 ≠ 0, X and Y are positively correlated and stochastically dependent.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-covariance',
    },
    {
      id: 't07-p6',
      difficulty: 'exam',
      question:
        'Let X ∈ {-1, 0, 1} and Y ∈ {0, 1} have joint PMF: row(-1)=[0.1, 0.2], row(0)=[0.2, 0.2], row(1)=[0.1, 0.2]. Compute Cov(X,Y) and note whether zero covariance implies independence here.',
      data: {
        xValues: [-1, 0, 1],
        yValues: [0, 1],
        table: [
          [0.1, 0.2],
          [0.2, 0.2],
          [0.1, 0.2],
        ],
      },
      answer: { value: r(p6Joint.value.cov), tolerance: 0.005 },
      hints: [
        'Compute p_X = (0.3, 0.4, 0.3) and p_Y = (0.4, 0.6).',
        'By symmetry of X around 0, E[X] = 0 and E[XY] = 0.',
        'Even though Cov(X,Y) = 0, check p(0,0) = 0.20 vs p_X(0)p_Y(0) = 0.40 × 0.40 = 0.16!',
      ],
      fullSolutionSteps: [
        {
          title: '1. Given 3×2 Joint PMF & Marginals',
          latex: `p_X(-1)=0.3, \\; p_X(0)=0.4, \\; p_X(1)=0.3; \\quad p_Y(0)=0.1+0.2+0.1=0.4, \\; p_Y(1)=0.2+0.2+0.2=0.6`,
          explanation: 'Sum each row for p_X(x) and each column for p_Y(y) over X ∈ {-1, 0, 1} and Y ∈ {0, 1}.',
        },
        {
          title: '2. Covariance vs Independence Formulas',
          latex: `\\text{Cov}(X,Y) = E[XY] - E[X]E[Y], \\quad \\text{Independence: } p(x,y) = p_X(x)p_Y(y) \\; \\forall (x,y)`,
          explanation: 'Independence implies Cov(X,Y) = 0, but Cov(X,Y) = 0 does NOT guarantee independence.',
        },
        {
          title: '3. Compute E[X], E[Y], and E[XY]',
          latex: `E[X] = (-1)(0.3) + 0(0.4) + 1(0.3) = ${r(p6Joint.value.ex)}, \\; E[Y] = 0(0.4) + 1(0.6) = ${r(p6Joint.value.ey)}, \\; E[XY] = (-1)(1)(0.2) + 0 + (1)(1)(0.2) = ${r(p6Joint.value.exy)}`,
          explanation: 'Substitute all terms; symmetry around X = 0 makes both E[X] = 0 and E[XY] = 0.',
        },
        {
          title: '4. Covariance & Cell-by-Cell Independence Check',
          latex: `\\text{Cov}(X,Y) = ${r(p6Joint.value.exy)} - (0)(${r(p6Joint.value.ey)}) = ${r(p6Joint.value.cov)}; \\quad p(0,0) = 0.20 \\ne p_X(0)p_Y(0) = 0.40 \\times 0.40 = ${r(p6Joint.value.cellChecks[2].marginalProduct)}`,
          explanation: 'Covariance is 0, yet cell (0,0) has joint probability 0.20 while the marginal product is 0.16 (and p(-1,0)=0.10 ≠ 0.12).',
        },
        {
          title: '5. Final Answer & Interpretation',
          latex: `\\text{Cov}(X,Y) = ${r(p6Joint.value.cov)}, \\quad \\text{Independent} = ${p6Joint.value.isIndependent}`,
          explanation: 'Classic exam trap: Cov(X,Y) = 0 only rules out linear correlation, NOT nonlinear dependence. X and Y are dependent.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-zero-cov-dependent',
    },
  ],
};
