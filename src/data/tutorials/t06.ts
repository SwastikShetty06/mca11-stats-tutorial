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
      fullSolutionSteps: p1Total.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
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
      fullSolutionSteps: p2Bayes.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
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
      fullSolutionSteps: p3Bayes.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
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
      fullSolutionSteps: p4Bayes.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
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
      fullSolutionSteps: p5Bayes.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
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
      fullSolutionSteps: p6Bayes.steps.map((s) => ({
        title: s.label,
        latex: s.latex,
        explanation: s.note,
      })),
      sourceTag: 'extra',
      generatorKey: 'bayes-four-branch',
    },
  ],
};
