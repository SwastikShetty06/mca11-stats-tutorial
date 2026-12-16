import { StatResult, StatStep } from './types';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

function assertProb(p: number, name = 'probability'): void {
  if (!Number.isFinite(p) || p < -1e-12 || p > 1 + 1e-12) {
    throw new Error(`${name} must be in [0, 1], got ${p}`);
  }
}

export type SampleSpaceExperiment = 'coin1' | 'coin2' | 'die1' | 'die2' | 'cards';

export function buildSampleSpace(
  experiment: SampleSpaceExperiment,
): StatResult<string[]> {
  let outcomes: string[];
  let description: string;

  switch (experiment) {
    case 'coin1':
      outcomes = ['H', 'T'];
      description = 'Single fair coin toss';
      break;
    case 'coin2':
      outcomes = ['HH', 'HT', 'TH', 'TT'];
      description = 'Two fair coin tosses';
      break;
    case 'die1':
      outcomes = ['1', '2', '3', '4', '5', '6'];
      description = 'Single six-sided die roll';
      break;
    case 'die2': {
      outcomes = [];
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          outcomes.push(`(${d1},${d2})`);
        }
      }
      description = 'Two six-sided dice rolls';
      break;
    }
    case 'cards': {
      const suits = ['S', 'H', 'D', 'C'];
      const ranks = [
        'A',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        'J',
        'Q',
        'K',
      ];
      outcomes = [];
      for (const suit of suits) {
        for (const rank of ranks) {
          outcomes.push(`${rank}${suit}`);
        }
      }
      description = 'Standard 52-card deck';
      break;
    }
  }

  return {
    value: outcomes,
    steps: [
      {
        label: `Construct sample space S (${description})`,
        latex: `n(S) = ${outcomes.length}`,
        note: `Generated all ${outcomes.length} equally likely outcomes for ${experiment}.`,
      },
    ],
  };
}

export interface EventAlgebraResult {
  union: string[];
  intersection: string[];
  complementA: string[];
  complementB: string[];
  differenceAB: string[];
  differenceBA: string[];
  isMutuallyExclusive: boolean;
  isExhaustive: boolean;
}

export function eventAlgebra(
  sampleSpace: string[],
  eventA: string[],
  eventB: string[],
): StatResult<EventAlgebraResult> {
  const spaceSet = new Set(sampleSpace);
  const setA = new Set(eventA.filter((x) => spaceSet.has(x)));
  const setB = new Set(eventB.filter((x) => spaceSet.has(x)));

  const union = sampleSpace.filter((x) => setA.has(x) || setB.has(x));
  const intersection = sampleSpace.filter((x) => setA.has(x) && setB.has(x));
  const complementA = sampleSpace.filter((x) => !setA.has(x));
  const complementB = sampleSpace.filter((x) => !setB.has(x));
  const differenceAB = sampleSpace.filter((x) => setA.has(x) && !setB.has(x));
  const differenceBA = sampleSpace.filter((x) => setB.has(x) && !setA.has(x));

  const isMutuallyExclusive = intersection.length === 0;
  const isExhaustive = union.length === spaceSet.size;

  return {
    value: {
      union,
      intersection,
      complementA,
      complementB,
      differenceAB,
      differenceBA,
      isMutuallyExclusive,
      isExhaustive,
    },
    steps: [
      {
        label: 'Union and Intersection',
        latex: `n(A \\cup B) = ${union.length}, \\quad n(A \\cap B) = ${intersection.length}`,
        note: isMutuallyExclusive
          ? 'A and B are mutually exclusive (disjoint).'
          : 'A and B share common outcomes.',
      },
      {
        label: 'Complements and Differences',
        latex: `n(A') = ${complementA.length},\\; n(B') = ${complementB.length},\\; n(A - B) = ${differenceAB.length},\\; n(B - A) = ${differenceBA.length}`,
        note: isExhaustive
          ? 'A and B are exhaustive (A U B = S).'
          : 'A U B is a proper subset of S.',
      },
    ],
  };
}

export function additionTheorem(
  pA: number,
  pB: number,
  pAandB: number,
): StatResult<number> {
  assertProb(pA, 'P(A)');
  assertProb(pB, 'P(B)');
  assertProb(pAandB, 'P(A ∩ B)');
  if (pAandB > Math.min(pA, pB) + 1e-12) {
    throw new Error('P(A ∩ B) cannot exceed min(P(A), P(B))');
  }

  const value = Math.max(0, Math.min(1, pA + pB - pAandB));

  return {
    value,
    steps: [
      {
        label: 'Apply Addition Theorem',
        latex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${fmt(pA)} + ${fmt(pB)} - ${fmt(pAandB)} = ${fmt(value)}`,
        note:
          pAandB === 0
            ? 'Events are mutually exclusive, so P(A ∩ B) = 0.'
            : 'Subtracted P(A ∩ B) to avoid double counting.',
      },
    ],
  };
}

export function conditionalProbability(
  pAandB: number,
  pB: number,
): StatResult<number> {
  assertProb(pAandB, 'P(A ∩ B)');
  assertProb(pB, 'P(B)');
  if (pB <= 0) {
    throw new Error('P(B) must be greater than 0 for conditional probability');
  }
  if (pAandB > pB + 1e-12) {
    throw new Error('P(A ∩ B) cannot exceed P(B)');
  }

  const value = Math.min(1, pAandB / pB);

  return {
    value,
    steps: [
      {
        label: 'Apply Conditional Probability formula',
        latex: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${fmt(pAandB)}}{${fmt(pB)}} = ${fmt(value)}`,
        note: 'Reduced sample space to event B.',
      },
    ],
  };
}

export function multiplicationTheorem(
  pA: number,
  pBGivenA: number,
): StatResult<number> {
  assertProb(pA, 'P(A)');
  assertProb(pBGivenA, 'P(B | A)');
  const value = pA * pBGivenA;

  return {
    value,
    steps: [
      {
        label: 'Apply Multiplication Theorem',
        latex: `P(A \\cap B) = P(A) \\cdot P(B \\mid A) = ${fmt(pA)} \\times ${fmt(pBGivenA)} = ${fmt(value)}`,
        note: 'Joint probability of A and B occurring together.',
      },
    ],
  };
}

export interface IndependenceCheckResult {
  isIndependent: boolean;
  product: number;
  pAandB: number;
  difference: number;
}

export function independenceCheck(
  pA: number,
  pB: number,
  pAandB: number,
  tolerance = 1e-9,
): StatResult<IndependenceCheckResult> {
  assertProb(pA, 'P(A)');
  assertProb(pB, 'P(B)');
  assertProb(pAandB, 'P(A ∩ B)');

  const product = pA * pB;
  const difference = Math.abs(pAandB - product);
  const isIndependent = difference <= tolerance;

  return {
    value: { isIndependent, product, pAandB, difference },
    steps: [
      {
        label: 'Compare P(A ∩ B) with P(A) * P(B)',
        latex: `P(A) \\cdot P(B) = ${fmt(pA)} \\times ${fmt(pB)} = ${fmt(product)}, \\quad P(A \\cap B) = ${fmt(pAandB)}`,
        note: isIndependent
          ? 'Since P(A ∩ B) = P(A)P(B), events A and B are independent.'
          : 'Since P(A ∩ B) != P(A)P(B), events A and B are dependent.',
      },
    ],
  };
}

function assertPartition(priors: number[], likelihoods: number[]): void {
  if (priors.length === 0) {
    throw new Error('priors must contain at least one event');
  }
  if (priors.length !== likelihoods.length) {
    throw new Error('priors and likelihoods must have the same length');
  }
  let priorSum = 0;
  for (let i = 0; i < priors.length; i++) {
    assertProb(priors[i], `priors[${i}]`);
    assertProb(likelihoods[i], `likelihoods[${i}]`);
    priorSum += priors[i];
  }
  if (Math.abs(priorSum - 1) > 1e-6) {
    throw new Error(`Priors must sum to 1, got ${priorSum}`);
  }
}

export function totalProbability(
  priors: number[],
  likelihoods: number[],
): StatResult<number> {
  assertPartition(priors, likelihoods);

  const joints = priors.map((p, i) => p * likelihoods[i]);
  const totalProb = joints.reduce((acc, j) => acc + j, 0);

  const terms = priors
    .map((p, i) => `(${fmt(p)})(${fmt(likelihoods[i])})`)
    .join(' + ');

  return {
    value: totalProb,
    steps: [
      {
        label: 'Apply Law of Total Probability',
        latex: `P(A) = \\sum_{j=1}^{${priors.length}} P(B_j)P(A \\mid B_j) = ${terms} = ${fmt(totalProb)}`,
        note: 'Summed joint probabilities across all partition events.',
      },
    ],
  };
}

export interface BayesPosteriorResult {
  totalProb: number;
  posteriors: number[];
  joints: number[];
  labels: string[];
}

export function bayesPosterior(
  priors: number[],
  likelihoods: number[],
  labels?: string[],
): StatResult<BayesPosteriorResult> {
  assertPartition(priors, likelihoods);
  const eventLabels =
    labels ?? priors.map((_, i) => `B_${i + 1}`);
  if (eventLabels.length !== priors.length) {
    throw new Error('labels length must match priors length');
  }

  const joints = priors.map((p, i) => p * likelihoods[i]);
  const totalProb = joints.reduce((acc, j) => acc + j, 0);
  if (totalProb <= 0) {
    throw new Error('Total probability P(A) is 0; posterior probabilities are undefined');
  }

  const posteriors = joints.map((j) => j / totalProb);

  const steps: StatStep[] = [
    {
      label: 'Compute joint probabilities P(B_i) * P(A | B_i)',
      latex: joints
        .map((j, i) => `P(${eventLabels[i]} \\cap A) = ${fmt(j, 6)}`)
        .join(', \\; '),
      note: 'Multiplied each prior by its corresponding likelihood.',
    },
    {
      label: 'Compute Total Probability P(A)',
      latex: `P(A) = \\sum P(B_j)P(A \\mid B_j) = ${fmt(totalProb, 6)}`,
      note: 'Normalizing denominator for Bayes theorem.',
    },
    {
      label: 'Compute Posterior Probabilities P(B_i | A)',
      latex: posteriors
        .map(
          (post, i) =>
            `P(${eventLabels[i]} \\mid A) = \\frac{${fmt(joints[i], 6)}}{${fmt(totalProb, 6)}} = ${fmt(post, 4)}`,
        )
        .join(', \\; '),
      note: 'Posterior probabilities sum to 1.',
    },
  ];

  return {
    value: {
      totalProb,
      posteriors,
      joints,
      labels: eventLabels,
    },
    steps,
  };
}
