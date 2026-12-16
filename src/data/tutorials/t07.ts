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
          title: 'Sum row X = 0',
          latex: `p_X(0) = p(0,0) + p(0,1) = 0.2 + 0.3 = ${r(p1Joint.value.pX[0])}`,
          explanation: 'Marginalize out Y by summing across the first row.',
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
          title: '1. Compute Marginals',
          latex: `p_X(1) = ${r(p2Joint.value.pX[0])}, \\quad p_Y(2) = ${r(p2Joint.value.pY[1])}`,
          explanation: 'Sum row 1 for p_X(1) and column 2 for p_Y(2).',
        },
        {
          title: '2. Multiply Marginals',
          latex: `p_X(1)p_Y(2) = ${r(p2Joint.value.pX[0])} \\times ${r(p2Joint.value.pY[1])} = ${r(p2Joint.value.cellChecks[1].marginalProduct)} = p(1,2)`,
          explanation: 'Matches p(1,2); in fact all cells match, so X and Y are independent.',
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
          title: 'Evaluate E[XY]',
          latex: `E[XY] = 1(1)(0.1) + 1(3)(0.2) + 2(1)(0.3) + 2(3)(0.4) = ${r(p3Joint.value.exy)}`,
          explanation: 'Sum x·y·p(x,y) over all four joint cells.',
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
          title: '1. Marginals for (0, 3)',
          latex: `p_X(0) = ${r(p4Joint.value.pX[0])}, \\quad p_Y(3) = ${r(p4Joint.value.pY[2])}`,
          explanation: 'Sum row 0 and column 3.',
        },
        {
          title: '2. Compare with Joint Cell',
          latex: `|p(0,3) - p_X(0)p_Y(3)| = |0.30 - ${r(p4Joint.value.cellChecks[2].marginalProduct)}| = ${r(p4Joint.value.cellChecks[2].diff)}`,
          explanation: `All cells satisfy p(x,y) = p_X(x)p_Y(y), so independent = ${p4Joint.value.isIndependent}.`,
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
          title: '1. Marginals & Expectations',
          latex: `E[X] = ${r(p5Joint.value.ex)}, \\quad E[Y] = ${r(p5Joint.value.ey)}, \\quad E[XY] = ${r(p5Joint.value.exy)}`,
          explanation: 'Compute marginals first, then expectations.',
        },
        {
          title: '2. Covariance & Independence',
          latex: `\\text{Cov}(X,Y) = ${r(p5Joint.value.exy)} - (${r(p5Joint.value.ex)})(${r(p5Joint.value.ey)}) = ${r(p5Joint.value.cov)}`,
          explanation: `Since Cov(X,Y) ≠ 0 (and p(0,1)=0.25 ≠ 0.40×0.40=0.16), X and Y are ${p5Joint.value.isIndependent ? 'independent' : 'dependent'}.`,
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
          title: '1. Expectations & Covariance',
          latex: `E[X] = ${r(p6Joint.value.ex)}, \\; E[Y] = ${r(p6Joint.value.ey)}, \\; E[XY] = ${r(p6Joint.value.exy)} \\implies \\text{Cov}(X,Y) = ${r(p6Joint.value.cov)}`,
          explanation: 'Covariance is 0 due to symmetry.',
        },
        {
          title: '2. Independence Check',
          latex: `p(0,0) = 0.20 \\ne p_X(0)p_Y(0) = 0.40 \\times 0.40 = ${r(p6Joint.value.cellChecks[2].marginalProduct)}`,
          explanation:
            'Classic exam trap: Cov(X,Y) = 0 does NOT imply independence. X and Y are dependent.',
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 't07-zero-cov-dependent',
    },
  ],
};
