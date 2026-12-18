import { TutorialLab } from '../types';
import {
  totalProbability,
  bayesPosterior,
} from '../../lib/stats/probability';

const fmt = (n: number, decimals = 4): string => {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

// ============================================================================
// Computed datasets (all numeric answers derived via src/lib/stats/probability)
// ============================================================================

// Worked Model: Example 3.2 from MCA11_notes.tex
const modelPriors = [0.25, 0.35, 0.4];
const modelLikes = [0.05, 0.04, 0.02];
const modelBayes = bayesPosterior(modelPriors, modelLikes, ['M_1', 'M_2', 'M_3']);

// P1 (easy): Law of Total Probability
const p1Total = totalProbability([0.6, 0.4], [0.03, 0.05]);

// P2 (easy): Two-branch Bayes
const p2Bayes = bayesPosterior([0.6, 0.4], [0.02, 0.06], ['F_1', 'F_2']);

// P3 (medium): Spam filter Bayes
const p3Bayes = bayesPosterior([0.3, 0.7], [0.8, 0.1], ['\\text{Spam}', '\\text{Ham}']);

// P4 (medium): Three machines Bayes
const p4Bayes = bayesPosterior([0.3, 0.45, 0.25], [0.02, 0.03, 0.04], ['A', 'B', 'C']);

// P5 (exam): Medical test base-rate problem
const p5Bayes = bayesPosterior([0.01, 0.99], [0.98, 0.05], ['D', "D'"]);

// P6 (exam): Four network routers
const p6Bayes = bayesPosterior(
  [0.2, 0.3, 0.35, 0.15],
  [0.01, 0.02, 0.04, 0.06],
  ['R_1', 'R_2', 'R_3', 'R_4'],
);

export const t06: TutorialLab = {
  id: 't06',
  number: 6,
  title: "Bayes' Theorem & Posterior Inference",
  aim: "Apply the Law of Total Probability and Bayes' Theorem to update prior probabilities into posterior probabilities given observed evidence.",
  prerequisites: [
    {
      moduleId: 'm3',
      topicId: 'm3-t3',
      label: 'Conditional Probability, Multiplication Theorem & Independence',
    },
    {
      moduleId: 'm3',
      topicId: 'm3-t4',
      label: "Law of Total Probability & Bayes' Theorem",
    },
    {
      moduleId: 'm3',
      topicId: 'm3-t5',
      label: "Advanced Applications of Bayes' Theorem",
    },
  ],
  workedModel: {
    id: 't06-model',
    problem:
      'Example 3.2 (Notes): In a server farm, three clusters M_1, M_2, M_3 handle 25%, 35%, and 40% of requests respectively, with error rates 5%, 4%, and 2%. A request fails (A). Find P(A) and the probability it came from M_2, i.e., P(M_2 | A).',
    data: { priors: modelPriors, likelihoods: modelLikes, labels: ['M_1', 'M_2', 'M_3'] },
    steps: modelBayes.steps.map((s) => ({
      title: s.label,
      latex: s.latex,
      explanation: s.note,
    })),
    finalAnswer: `P(A) = ${fmt(modelBayes.value.totalProb, 4)}, P(M_2 | A) = ${fmt(modelBayes.value.posteriors[1], 4)} (28/69)`,
    interpretation:
      'M_2 accounts for 40.58% of all failed requests—the highest share among the three clusters.',
    sourceTag: 'notes',
  },
  problems: [
    {
      id: 't06-p1',
      difficulty: 'easy',
      question:
        'Two factories F_1 and F_2 supply 60% and 40% of microchips respectively. Their defect rates are 3% and 5%. Find the overall probability P(Defective) that a randomly chosen chip is defective.',
      data: { priors: [0.6, 0.4], likelihoods: [0.03, 0.05] },
      answer: { value: Number(p1Total.value.toFixed(4)), tolerance: 0.002 },
      hints: [
        'Use the Law of Total Probability: P(D) = P(F_1)P(D|F_1) + P(F_2)P(D|F_2).',
        'Compute 0.60 * 0.03 = 0.018 and 0.40 * 0.05 = 0.020.',
        'Add the two joint probabilities.',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Partition Events & Likelihoods',
          latex: `P(F_1) = 0.60,\\; P(F_2) = 0.40, \\qquad P(D \\mid F_1) = 0.03,\\; P(D \\mid F_2) = 0.05`,
          explanation: 'Factories F_1 and F_2 form a mutually exclusive, exhaustive partition of all microchips (0.60 + 0.40 = 1).',
        },
        {
          title: 'Law of Total Probability Formula',
          latex: `P(D) = P(F_1)P(D \\mid F_1) + P(F_2)P(D \\mid F_2)`,
          explanation: 'Sum the probability of obtaining a defective chip across each factory branch.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(D) = (0.60)(0.03) + (0.40)(0.05)`,
          explanation: 'Substitute each factory’s supply share and its defect rate.',
        },
        {
          title: 'Intermediate Branch Products & Summation',
          latex: `P(F_1 \\cap D) = 0.018, \\quad P(F_2 \\cap D) = 0.020 \\implies P(D) = 0.018 + 0.020 = 0.038`,
          explanation: 'Factory 1 contributes 0.018 and Factory 2 contributes 0.020; summing gives 0.038.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(\\text{Defective}) = ${fmt(p1Total.value, 4)}`,
          explanation: `The overall probability that a randomly chosen microchip is defective is ${fmt(p1Total.value, 4)} (3.8%).`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'total-probability',
    },
    {
      id: 't06-p2',
      difficulty: 'easy',
      question:
        'Factories F_1 and F_2 produce 60% and 40% of sensors with defect rates 2% and 6%. Given a randomly selected sensor is defective, find P(F_2 | Defective).',
      data: { priors: [0.6, 0.4], likelihoods: [0.02, 0.06], targetIndex: 1 },
      answer: { value: Number(p2Bayes.value.posteriors[1].toFixed(4)), tolerance: 0.005 },
      hints: [
        'Compute joints: 0.60*0.02 = 0.012 and 0.40*0.06 = 0.024.',
        `Total probability P(D) = ${fmt(p2Bayes.value.totalProb, 4)}.`,
        'Divide P(F_2 n D) by P(D).',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Partition Events & Likelihoods',
          latex: `P(F_1) = 0.60,\\; P(F_2) = 0.40, \\qquad P(D \\mid F_1) = 0.02,\\; P(D \\mid F_2) = 0.06`,
          explanation: 'List the prior production shares and conditional defect rates for F_1 and F_2.',
        },
        {
          title: "Bayes' Theorem Formula",
          latex: `P(F_2 \\mid D) = \\frac{P(F_2)P(D \\mid F_2)}{P(F_1)P(D \\mid F_1) + P(F_2)P(D \\mid F_2)}`,
          explanation: 'Bayes’ Theorem divides the joint probability of F_2 and D by the total probability of D.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(F_2 \\mid D) = \\frac{(0.40)(0.06)}{(0.60)(0.02) + (0.40)(0.06)}`,
          explanation: 'Substitute the priors and likelihoods into the numerator and denominator.',
        },
        {
          title: 'Numerator & Denominator Breakdown',
          latex: `\\text{Numerator} = 0.024, \\quad P(D) = 0.012 + 0.024 = ${fmt(p2Bayes.value.totalProb, 4)} \\implies P(F_2 \\mid D) = \\frac{0.024}{0.036} = \\frac{2}{3}`,
          explanation: 'Joint probabilities are 0.012 (F_1) and 0.024 (F_2), summing to P(D) = 0.036; 0.024 / 0.036 reduces to 2/3.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(F_2 \\mid D) = ${fmt(p2Bayes.value.posteriors[1], 4)}`,
          explanation: `Given the sensor is defective, there is a ${fmt(p2Bayes.value.posteriors[1], 4)} (66.67%) probability it came from Factory F_2.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'bayes-two-branch',
    },
    {
      id: 't06-p3',
      difficulty: 'medium',
      question:
        'A spam filter observes that 30% of incoming emails are Spam. A suspicious keyword appears in 80% of Spam emails and 10% of Ham emails. If an email contains this keyword, find P(Spam | keyword).',
      data: { priors: [0.3, 0.7], likelihoods: [0.8, 0.1], targetIndex: 0 },
      answer: { value: Number(p3Bayes.value.posteriors[0].toFixed(4)), tolerance: 0.005 },
      hints: [
        'P(Ham) = 1 - 0.30 = 0.70.',
        `Compute P(keyword) = 0.30*0.80 + 0.70*0.10 = ${fmt(p3Bayes.value.totalProb, 4)}.`,
        'Apply Bayes: P(Spam | keyword) = (0.30*0.80) / P(keyword).',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Prior Events & Keyword Likelihoods',
          latex: `P(\\text{Spam}) = 0.30,\\; P(\\text{Ham}) = 1 - 0.30 = 0.70, \\qquad P(K \\mid \\text{Spam}) = 0.80,\\; P(K \\mid \\text{Ham}) = 0.10`,
          explanation: 'Let K be the event that the email contains the suspicious keyword. Ham is the complement of Spam.',
        },
        {
          title: "Bayes' Theorem Formula",
          latex: `P(\\text{Spam} \\mid K) = \\frac{P(\\text{Spam})P(K \\mid \\text{Spam})}{P(\\text{Spam})P(K \\mid \\text{Spam}) + P(\\text{Ham})P(K \\mid \\text{Ham})}`,
          explanation: 'Update the prior spam probability (30%) using the observed keyword evidence K.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(\\text{Spam} \\mid K) = \\frac{(0.30)(0.80)}{(0.30)(0.80) + (0.70)(0.10)}`,
          explanation: 'Substitute the priors (0.30, 0.70) and keyword likelihoods (0.80, 0.10).',
        },
        {
          title: 'Numerator & Denominator Breakdown',
          latex: `\\text{Numerator} = 0.24, \\quad P(K) = 0.24 + 0.07 = ${fmt(p3Bayes.value.totalProb, 4)} \\implies P(\\text{Spam} \\mid K) = \\frac{0.24}{0.31} = \\frac{24}{31}`,
          explanation: 'True spam with keyword = 0.24, ham with keyword = 0.07, so total P(K) = 0.31; divide 0.24 by 0.31.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(\\text{Spam} \\mid K) = ${fmt(p3Bayes.value.posteriors[0], 4)}`,
          explanation: `Seeing the keyword raises the probability of Spam from 30% to ${fmt(p3Bayes.value.posteriors[0], 4)} (77.42%).`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'bayes-spam',
    },
    {
      id: 't06-p4',
      difficulty: 'medium',
      question:
        'Three machines A, B, C produce 30%, 45%, and 25% of bolts with defect rates 2%, 3%, and 4% respectively. A bolt drawn at random is defective. Find P(B | Defective).',
      data: { priors: [0.3, 0.45, 0.25], likelihoods: [0.02, 0.03, 0.04], targetIndex: 1 },
      answer: { value: Number(p4Bayes.value.posteriors[1].toFixed(4)), tolerance: 0.005 },
      hints: [
        'Compute joints: 0.30*0.02 = 0.006, 0.45*0.03 = 0.0135, 0.25*0.04 = 0.010.',
        `Total P(D) = ${fmt(p4Bayes.value.totalProb, 4)}.`,
        'Divide 0.0135 by P(D).',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Three Machine Partitions & Defect Rates',
          latex: `P(A) = 0.30,\\; P(B) = 0.45,\\; P(C) = 0.25, \\qquad P(D \\mid A) = 0.02,\\; P(D \\mid B) = 0.03,\\; P(D \\mid C) = 0.04`,
          explanation: 'Machines A, B, and C partition total bolt production (0.30 + 0.45 + 0.25 = 1).',
        },
        {
          title: "Bayes' Theorem for Three Hypotheses",
          latex: `P(B \\mid D) = \\frac{P(B)P(D \\mid B)}{P(A)P(D \\mid A) + P(B)P(D \\mid B) + P(C)P(D \\mid C)}`,
          explanation: 'Divide machine B’s defective joint probability by the total defect probability across all three machines.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(B \\mid D) = \\frac{(0.45)(0.03)}{(0.30)(0.02) + (0.45)(0.03) + (0.25)(0.04)}`,
          explanation: 'Substitute each machine’s share and defect rate.',
        },
        {
          title: 'Numerator & Denominator Breakdown',
          latex: `\\text{Joints} = [0.006,\\; 0.0135,\\; 0.010], \\quad P(D) = 0.006 + 0.0135 + 0.010 = ${fmt(p4Bayes.value.totalProb, 4)} \\implies \\frac{0.0135}{0.0295}`,
          explanation: 'Numerator is 0.0135 and total P(D) = 0.0295; 0.0135 / 0.0295 = 27 / 59.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(B \\mid D) = ${fmt(p4Bayes.value.posteriors[1], 4)}`,
          explanation: `Given a bolt is defective, there is a ${fmt(p4Bayes.value.posteriors[1], 4)} (45.76%) probability it was produced by machine B.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'bayes-three-branch',
    },
    {
      id: 't06-p5',
      difficulty: 'exam',
      question:
        'A rare anomaly affects 1% of network nodes (P(D) = 0.01). A detector flags 98% of anomalous nodes (P(+ | D) = 0.98) and falsely flags 5% of healthy nodes (P(+ | D\') = 0.05). Given a node is flagged, find P(D | +).',
      data: { priors: [0.01, 0.99], likelihoods: [0.98, 0.05], targetIndex: 0 },
      answer: { value: Number(p5Bayes.value.posteriors[0].toFixed(4)), tolerance: 0.005 },
      hints: [
        'True positive joint = 0.01 * 0.98 = 0.0098; false positive joint = 0.99 * 0.05 = 0.0495.',
        `Total P(+) = ${fmt(p5Bayes.value.totalProb, 4)}.`,
        'Notice how the low 1% base rate makes false positives outnumber true positives!',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Anomaly Base Rate & Detector Rates',
          latex: `P(D) = 0.01,\\; P(D') = 0.99, \\qquad P(+ \\mid D) = 0.98,\\; P(+ \\mid D') = 0.05`,
          explanation: 'D denotes an anomalous node (1% base rate) and + denotes a positive detector flag.',
        },
        {
          title: "Bayes' Theorem Formula",
          latex: `P(D \\mid +) = \\frac{P(D)P(+ \\mid D)}{P(D)P(+ \\mid D) + P(D')P(+ \\mid D')}`,
          explanation: 'Compare true-positive flags against all positive flags (true positives + false positives).',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(D \\mid +) = \\frac{(0.01)(0.98)}{(0.01)(0.98) + (0.99)(0.05)}`,
          explanation: 'Substitute the 1% prior, 98% sensitivity, 99% healthy rate, and 5% false-positive rate.',
        },
        {
          title: 'Numerator & Denominator Breakdown',
          latex: `\\text{TP} = 0.0098,\\; \\text{FP} = 0.0495 \\implies P(+) = 0.0098 + 0.0495 = ${fmt(p5Bayes.value.totalProb, 4)} \\implies \\frac{0.0098}{0.0593}`,
          explanation: 'Even with 98% sensitivity, false positives (0.0495) are over 5 times larger than true positives (0.0098), giving P(+) = 0.0593.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(D \\mid +) = ${fmt(p5Bayes.value.posteriors[0], 4)}`,
          explanation: `Despite 98% sensitivity, only ${fmt(p5Bayes.value.posteriors[0], 4)} (16.53%) of flagged nodes are truly anomalous due to the low 1% base rate.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'bayes-base-rate',
    },
    {
      id: 't06-p6',
      difficulty: 'exam',
      question:
        'Network packets are routed via four routers R_1, R_2, R_3, R_4 with traffic shares 20%, 30%, 35%, and 15%, and packet-loss rates 1%, 2%, 4%, and 6% respectively. Given a packet is lost, find P(R_3 | Lost).',
      data: { priors: [0.2, 0.3, 0.35, 0.15], likelihoods: [0.01, 0.02, 0.04, 0.06], targetIndex: 2 },
      answer: { value: Number(p6Bayes.value.posteriors[2].toFixed(4)), tolerance: 0.005 },
      hints: [
        'Multiply each traffic share by its packet-loss rate to get the 4 joint probabilities.',
        `Sum the 4 joints to get P(Lost) = ${fmt(p6Bayes.value.totalProb, 4)}.`,
        'Divide P(R_3 n Lost) = 0.35 * 0.04 = 0.014 by P(Lost).',
      ],
      fullSolutionSteps: [
        {
          title: 'Define Router Shares & Loss Likelihoods',
          latex: `P(R_1..R_4) = [0.20, 0.30, 0.35, 0.15], \\qquad P(\\text{Lost} \\mid R_1..R_4) = [0.01, 0.02, 0.04, 0.06]`,
          explanation: 'The four routers partition all network traffic (0.20 + 0.30 + 0.35 + 0.15 = 1).',
        },
        {
          title: "Bayes' Theorem for Four Routers",
          latex: `P(R_3 \\mid \\text{Lost}) = \\frac{P(R_3)P(\\text{Lost} \\mid R_3)}{\\sum_{i=1}^{4} P(R_i)P(\\text{Lost} \\mid R_i)}`,
          explanation: 'Divide the joint probability of packet loss on R_3 by the total packet-loss probability across all four routers.',
        },
        {
          title: 'Full Numerical Substitution',
          latex: `P(R_3 \\mid \\text{Lost}) = \\frac{(0.35)(0.04)}{(0.20)(0.01) + (0.30)(0.02) + (0.35)(0.04) + (0.15)(0.06)}`,
          explanation: 'Substitute each router’s traffic share and packet-loss rate.',
        },
        {
          title: 'Joint Probabilities & Total P(Lost)',
          latex: `\\text{Joints} = [0.002,\\; 0.006,\\; 0.014,\\; 0.009], \\quad P(\\text{Lost}) = 0.031 \\implies P(R_3 \\mid \\text{Lost}) = \\frac{0.014}{0.031}`,
          explanation: 'Summing the four joint probabilities (0.002 + 0.006 + 0.014 + 0.009) gives P(Lost) = 0.031; divide 0.014 by 0.031.',
        },
        {
          title: 'Final Answer & Interpretation',
          latex: `P(R_3 \\mid \\text{Lost}) = ${fmt(p6Bayes.value.posteriors[2], 4)}`,
          explanation: `Given a packet is lost, there is a ${fmt(p6Bayes.value.posteriors[2], 4)} (45.16%) probability it was routed through R_3.`,
          highlight: true,
        },
      ],
      sourceTag: 'extra',
      generatorKey: 'bayes-four-branch',
    },
  ],
};
