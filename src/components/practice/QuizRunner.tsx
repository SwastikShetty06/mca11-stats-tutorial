import React, { useMemo, useState } from 'react';
import type { CheckpointQuestion } from '../../data/types';
import { useProgress } from '../../store/useProgress';
import { RichMathText } from '../learn/Callout';
import {
  NumericAnswerInput,
  checkNumericAnswer,
  formatExpectedAnswer,
} from './NumericAnswerInput';
import styles from './QuizRunner.module.css';

export type QuizQuestion = CheckpointQuestion & {
  topicId?: string;
  topicTitle?: string;
};

export interface QuizRunnerProps {
  moduleId: string;
  questions: QuizQuestion[];
  title?: string;
  onComplete?: (result: { score: number; total: number; weakTopicIds: string[] }) => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  moduleId,
  questions,
  title = 'Module Quiz',
  onComplete,
}) => {
  const recordQuizAttempt = useProgress((s) => s.recordQuizAttempt);
  const activeQuestions = useMemo(() => questions.slice(0, 10), [questions]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  if (activeQuestions.length === 0) {
    return <div className={styles.container}><p>No quiz questions available for this module yet.</p></div>;
  }

  const isCorrect = (q: QuizQuestion) =>
    q.type === 'mcq'
      ? mcqAnswers[q.id] === q.correctIndex
      : checkNumericAnswer(numAnswers[q.id] ?? '', q.answer);

  const isAnswered = (q: QuizQuestion) =>
    q.type === 'mcq'
      ? mcqAnswers[q.id] !== undefined
      : (numAnswers[q.id] ?? '').trim().length > 0;

  const handleFinish = () => {
    const score = activeQuestions.filter(isCorrect).length;
    const weakTopicIds = Array.from(
      new Set(activeQuestions.filter((q) => !isCorrect(q) && q.topicId).map((q) => q.topicId as string))
    );
    recordQuizAttempt({
      moduleId,
      dateISO: new Date().toISOString(),
      score,
      total: activeQuestions.length,
      weakTopicIds,
      mode: 'quiz',
    });
    setFinished(true);
    onComplete?.({ score, total: activeQuestions.length, weakTopicIds });
  };

  const handleRetake = () => {
    setMcqAnswers({});
    setNumAnswers({});
    setCurrentIdx(0);
    setFinished(false);
  };

  if (finished) {
    const score = activeQuestions.filter(isCorrect).length;
    const weakTopics = Array.from(
      new Set(
        activeQuestions
          .filter((q) => !isCorrect(q))
          .map((q) => q.topicTitle ?? q.topicId)
          .filter((v): v is string => Boolean(v))
      )
    );

    return (
      <section className={styles.container}>
        <div className={styles.summaryHeader}>
          <div>
            <h2 className={styles.title}>{title} — Results</h2>
            <div className={styles.scoreBig}>
              {score} / {activeQuestions.length} ({Math.round((score / activeQuestions.length) * 100)}%)
            </div>
          </div>
          <button type="button" className={styles.btnPrimary} onClick={handleRetake}>
            Retake Quiz
          </button>
        </div>

        {weakTopics.length > 0 && (
          <div className={styles.weakBox}>
            <strong>Topics to review:</strong> {weakTopics.join(', ')}
          </div>
        )}

        <div className={styles.reviewList}>
          {activeQuestions.map((q, idx) => {
            const ok = isCorrect(q);
            const userAns =
              q.type === 'mcq'
                ? mcqAnswers[q.id] !== undefined ? q.options[mcqAnswers[q.id]] : 'No answer'
                : numAnswers[q.id]?.trim() || 'No answer';
            const expected =
              q.type === 'mcq' ? q.options[q.correctIndex] : formatExpectedAnswer(q.answer);

            return (
              <div key={q.id} className={`${styles.reviewItem} ${ok ? styles.reviewCorrect : styles.reviewWrong}`}>
                <div className={styles.reviewMeta}>Q{idx + 1} · {ok ? '✓ Correct' : '✗ Incorrect'}</div>
                <div><RichMathText text={q.question} /></div>
                <div className={styles.reviewExplain}>
                  <div><strong>Your answer:</strong> <RichMathText text={userAns} /></div>
                  {!ok && <div><strong>Correct answer:</strong> <RichMathText text={expected} /></div>}
                  <div><strong>Explanation:</strong> <RichMathText text={q.explanation} /></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const q = activeQuestions[currentIdx];
  const answeredCount = activeQuestions.filter(isAnswered).length;

  return (
    <section className={styles.container}>
      <div className={styles.topBar}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.counter}>
          Question {currentIdx + 1} of {activeQuestions.length} ({answeredCount} answered)
        </span>
      </div>

      <div className={styles.pills}>
        {activeQuestions.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={[styles.pill, idx === currentIdx ? styles.pillActive : '', isAnswered(item) ? styles.pillAnswered : ''].filter(Boolean).join(' ')}
            onClick={() => setCurrentIdx(idx)}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className={styles.questionBox}><RichMathText text={q.question} /></div>

      {q.type === 'mcq' ? (
        <div className={styles.options}>
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              className={`${styles.optionBtn} ${mcqAnswers[q.id] === idx ? styles.optionSelected : ''}`}
              onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
            >
              <strong>{String.fromCharCode(65 + idx)}.</strong>
              <span><RichMathText text={opt} /></span>
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.numericBox}>
          <NumericAnswerInput
            answer={q.answer}
            value={numAnswers[q.id] ?? ''}
            onChange={(val) => setNumAnswers((prev) => ({ ...prev, [q.id]: val }))}
            showSubmitButton={false}
            hideFeedback
          />
        </div>
      )}

      <div className={styles.navRow}>
        <button
          type="button"
          className={styles.btn}
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
        >
          ← Previous
        </button>
        {currentIdx < activeQuestions.length - 1 ? (
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
          >
            Next →
          </button>
        ) : (
          <button type="button" className={styles.btnPrimary} onClick={handleFinish}>
            Submit Quiz
          </button>
        )}
      </div>
    </section>
  );
};

export default QuizRunner;
