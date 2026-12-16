export type Difficulty = 'easy' | 'medium' | 'exam';
export type SourceTag = 'notes' | 'extra';
export type COCode = 'CO1' | 'CO2' | 'CO3' | 'CO4' | 'CO5' | 'CO6';

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface DerivationStep {
  latex: string;
  explanation: string;
}

export interface WorkedStep {
  title: string;
  latex: string;
  explanation: string;
  highlight?: boolean;
}

export interface PracticeAnswer {
  value?: number;
  values?: number[];
  tolerance: number;
  unit?: string;
}

export interface PracticeQuestionData {
  id: string;
  difficulty: Difficulty;
  question: string;
  data?: Record<string, unknown>;
  answer: PracticeAnswer;
  hints: [string, string, string];
  fullSolutionSteps: WorkedStep[];
  sourceTag: SourceTag;
  generatorKey?: string;
}

export interface CheckpointMCQ {
  id: string;
  type: 'mcq';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CheckpointNumeric {
  id: string;
  type: 'numeric';
  question: string;
  answer: PracticeAnswer;
  explanation: string;
}

export type CheckpointQuestion = CheckpointMCQ | CheckpointNumeric;

export interface MistakeItem {
  wrong: string;
  why: string;
  right: string;
}

export type WidgetName =
  | 'DataEntryCalculator'
  | 'FrequencyTableBuilder'
  | 'SkewnessLab'
  | 'ChartGallery'
  | 'ScatterCorrelationLab'
  | 'SpearmanRankTable'
  | 'RegressionLab'
  | 'SampleSpaceExplorer'
  | 'VennDiagram'
  | 'ProbabilityTree'
  | 'BayesLab'
  | 'DiscreteRVBuilder'
  | 'ContinuousPDFLab'
  | 'JointDistributionTable'
  | 'BinomialExplorer'
  | 'PoissonExplorer'
  | 'NormalExplorer'
  | 'HypothesisFlow'
  | 'ErrorsVisualizer'
  | 'ZTestCalculator'
  | 'TTestCalculator'
  | 'ChiSquareCalculator'
  | 'SamplingMethods';

export type Block =
  | {
      type: 'concept';
      title: string;
      bodyMarkdown: string;
      analogy?: string;
      sourceTag?: SourceTag;
    }
  | {
      type: 'formula';
      name: string;
      latex: string;
      variables: FormulaVariable[];
      whenToUse: string;
      whenNotToUse?: string;
      sourceTag?: SourceTag;
    }
  | {
      type: 'whyItWorks';
      title: string;
      derivationSteps: DerivationStep[];
      intuition: string;
      sourceTag?: SourceTag;
    }
  | {
      type: 'workedExample';
      id: string;
      problem: string;
      data?: Record<string, unknown>;
      steps: WorkedStep[];
      finalAnswer: string;
      interpretation: string;
      sourceTag: SourceTag;
    }
  | {
      type: 'widget';
      component: WidgetName;
      props?: Record<string, unknown>;
    }
  | {
      type: 'mistakes';
      items: MistakeItem[];
    }
  | {
      type: 'practice';
      problems: PracticeQuestionData[];
    }
  | {
      type: 'checkpoint';
      questions: CheckpointQuestion[];
    };

export interface Topic {
  id: string;
  moduleId: string;
  title: string;
  coCode: COCode;
  refBooks: string[];
  selfLearning: boolean;
  blocks: Block[];
}

export interface ModuleMeta {
  id: string;
  number: number;
  title: string;
  coCode: COCode;
  hours: number;
  description: string;
  topics: Topic[];
}

export interface TutorialLab {
  id: string;
  number: number;
  title: string;
  aim: string;
  prerequisites: { topicId: string; moduleId: string; label: string }[];
  workedModel: {
    id: string;
    problem: string;
    data?: Record<string, unknown>;
    steps: WorkedStep[];
    finalAnswer: string;
    interpretation: string;
    sourceTag: SourceTag;
  };
  problems: PracticeQuestionData[];
}
