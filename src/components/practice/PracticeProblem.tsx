import React, { useEffect, useState } from 'react';
import type { Difficulty, PracticeQuestionData } from '../../data/types';
import { useProgress } from '../../store/useProgress';
import { RichMathText, SourceBadge } from '../learn/Callout';
import { HintLadder } from '../learn/HintLadder';
import { StepStepper } from '../learn/StepStepper';
import { NumericAnswerInput } from './NumericAnswerInput';
import styles from './PracticeProblem.module.css';

export interface PracticeProblemProps {
  problem: PracticeQuestionData;
  onGenerateSimilar?: () => PracticeQuestionData;
}

const DIFF_CLASS: Record<Difficulty, string> = {
  easy: styles.diffEasy,
  medium: styles.diffMedium,
  exam: styles.diffExam,
};

function formatDataVal(val: unknown): string {
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (item !== null && typeof item === 'object') {
          const obj = item as Record<string, unknown>;
          if ('lower' in obj && 'upper' in obj && ('freq' in obj || 'f' in obj)) {
            return `${obj.lower}–${obj.upper} (f=${obj.freq ?? obj.f})`;
          }
          if ('x' in obj && 'f' in obj) {
            return `${obj.x} (f=${obj.f})`;
          }
          return JSON.stringify(obj);
        }
        return String(item);
      })
      .join(', ');
  }
  if (val !== null && typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

export const PracticeProblem: React.FC<PracticeProblemProps> = ({
  problem,
  onGenerateSimilar,
}) => {
  const recordPracticeAttempt = useProgress((s) => s.recordPracticeAttempt);
  const [current, setCurrent] = useState<PracticeQuestionData>(problem);
  const [inputValue, setInputValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  useEffect(() => {
    setCurrent(problem);
    setInputValue('');
    setSubmitted(false);
    setShowSolution(false);
    setHintsUsed(0);
  }, [problem]);

  const handleGenerate = () => {
    if (!onGenerateSimilar) return;
    const next = onGenerateSimilar();
    setCurrent(next);
    setInputValue('');
    setSubmitted(false);
    setShowSolution(false);
    setHintsUsed(0);
  };

  const handleSubmit = (result: { isCorrect: boolean }) => {
    setSubmitted(true);
    setShowSolution(true);
    recordPracticeAttempt(current.id, result.isCorrect, hintsUsed);
  };

  const dataEntries = current.data ? Object.entries(current.data) : [];

  return (
    <article className={styles.card}>
      <div className={styles.topBar}>
        <div className={styles.badges}>
          <span className={`${styles.diffBadge} ${DIFF_CLASS[current.difficulty]}`}>
            {current.difficulty}
          </span>
          <SourceBadge sourceTag={current.sourceTag} />
        </div>
        {onGenerateSimilar && (
          <button
            type="button"
            className={styles.genBtn}
            onClick={handleGenerate}
          >
            ↻ Generate similar problem
          </button>
        )}
      </div>

      <div className={styles.question}>
        <RichMathText text={current.question} />
      </div>

      {dataEntries.length > 0 && (
        <div className={styles.dataGrid}>
          {dataEntries.map(([k, v]) => (
            <div key={k} className={styles.dataChip}>
              <span className={styles.dataKey}>{k}:</span>
              <span>{formatDataVal(v)}</span>
            </div>
          ))}
        </div>
      )}

      <NumericAnswerInput
        answer={current.answer}
        value={inputValue}
        onChange={(v) => {
          setInputValue(v);
          if (submitted) setSubmitted(false);
        }}
        externalSubmitted={submitted}
        onSubmit={handleSubmit}
      />

      <HintLadder hints={current.hints} onHintReveal={setHintsUsed} />

      {current.fullSolutionSteps.length > 0 && (
        <div className={styles.solutionToggleRow}>
          <button
            type="button"
            className={styles.solutionToggleBtn}
            onClick={() => setShowSolution((prev) => !prev)}
            aria-expanded={showSolution}
          >
            {showSolution ? 'Hide Solution' : 'Show Full Solution'}
          </button>
        </div>
      )}

      {showSolution && current.fullSolutionSteps.length > 0 && (
        <div className={`${styles.solutionBox} step-reveal`}>
          <div className={styles.solutionTitle}>Step-by-step Solution</div>
          <StepStepper
            steps={current.fullSolutionSteps}
            initialVisible={current.fullSolutionSteps.length}
          />
        </div>
      )}
    </article>
  );
};

export default PracticeProblem;
