import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PracticeQuestionData } from '../../data/types';
import { useProgress } from '../../store/useProgress';
import { RichMathText } from '../learn/Callout';
import { StepStepper } from '../learn/StepStepper';
import { NumericAnswerInput, checkNumericAnswer, formatExpectedAnswer } from './NumericAnswerInput';
import styles from './ExamModeRunner.module.css';

export type ExamQuestion = PracticeQuestionData & { topicId?: string };

export interface ExamModeRunnerProps {
  moduleId: string;
  questions: ExamQuestion[];
  title?: string;
}

const DURATIONS = [15, 25, 40] as const;
const MARKS_PER_QUESTION = 5;

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export const ExamModeRunner: React.FC<ExamModeRunnerProps> = ({
  moduleId,
  questions,
  title = 'Timed Exam Mode',
}) => {
  const recordQuizAttempt = useProgress((s) => s.recordQuizAttempt);
  const activeQuestions = useMemo(() => questions.slice(0, 5), [questions]);
  const [durationMin, setDurationMin] = useState<number>(25);
  const [phase, setPhase] = useState<'setup' | 'running' | 'finished'>('setup');
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const recordedRef = useRef(false);

  const finishExam = useCallback(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const correctCount = activeQuestions.filter((q) => checkNumericAnswer(answers[q.id] ?? '', q.answer)).length;
    const weakTopicIds = Array.from(
      new Set(
        activeQuestions
          .filter((q) => !checkNumericAnswer(answers[q.id] ?? '', q.answer) && q.topicId)
          .map((q) => q.topicId as string)
      )
    );
    recordQuizAttempt({
      moduleId,
      dateISO: new Date().toISOString(),
      score: correctCount * MARKS_PER_QUESTION,
      total: activeQuestions.length * MARKS_PER_QUESTION,
      weakTopicIds,
      mode: 'exam',
    });
    setPhase('finished');
  }, [activeQuestions, answers, moduleId, recordQuizAttempt]);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) finishExam();
  }, [phase, secondsLeft, finishExam]);

  const startExam = () => {
    recordedRef.current = false;
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(durationMin * 60);
    setPhase('running');
  };

  if (activeQuestions.length === 0) {
    return <div className={styles.container}><p>No exam questions available.</p></div>;
  }

  if (phase === 'setup') {
    return (
      <section className={`${styles.container} ${styles.setupCard}`}>
        <h2 className={styles.title}>{title}</h2>
        <ul className={styles.rules}>
          <li>{activeQuestions.length} questions · {MARKS_PER_QUESTION} marks each (Total {activeQuestions.length * MARKS_PER_QUESTION} marks)</li>
          <li>No hints and no immediate answer checks during the exam</li>
          <li>Full step-by-step solutions are revealed after you submit</li>
        </ul>
        <div className={styles.durationRow}>
          <span>Select duration:</span>
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              className={`${styles.durBtn} ${durationMin === d ? styles.durActive : ''}`}
              onClick={() => setDurationMin(d)}
            >
              {d} min
            </button>
          ))}
        </div>
        <button type="button" className={styles.btnPrimary} onClick={startExam}>
          Start Exam ({durationMin} min)
        </button>
      </section>
    );
  }

  if (phase === 'finished') {
    const correctCount = activeQuestions.filter((q) => checkNumericAnswer(answers[q.id] ?? '', q.answer)).length;
    const marks = correctCount * MARKS_PER_QUESTION;
    const maxMarks = activeQuestions.length * MARKS_PER_QUESTION;

    return (
      <section className={styles.container}>
        <div className={styles.scoreBanner}>
          <div>
            <h2 className={styles.title}>{title} — Results</h2>
            <div className={styles.marksBig}>
              {marks} / {maxMarks} marks ({correctCount}/{activeQuestions.length} correct)
            </div>
          </div>
          <button type="button" className={styles.btnPrimary} onClick={() => setPhase('setup')}>
            Retake Exam
          </button>
        </div>

        <div className={styles.reviewList}>
          {activeQuestions.map((q, idx) => {
            const ok = checkNumericAnswer(answers[q.id] ?? '', q.answer);
            return (
              <div key={q.id} className={`${styles.reviewItem} ${ok ? styles.reviewCorrect : styles.reviewWrong}`}>
                <div className={styles.reviewHeader}>
                  <span>Question {idx + 1}</span>
                  <span>{ok ? `+${MARKS_PER_QUESTION}` : '0'} / {MARKS_PER_QUESTION}</span>
                </div>
                <RichMathText text={q.question} />
                <div className={styles.answerMeta}>
                  <strong>Your answer:</strong> {answers[q.id]?.trim() || 'No answer'} ·{' '}
                  <strong>Expected:</strong> {formatExpectedAnswer(q.answer)}
                </div>
                {q.fullSolutionSteps.length > 0 && <StepStepper steps={q.fullSolutionSteps} />}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const q = activeQuestions[currentIdx];
  const dataEntries = q.data ? Object.entries(q.data) : [];

  return (
    <section className={styles.container}>
      <div className={styles.topBar}>
        <h2 className={styles.title}>
          Question {currentIdx + 1} of {activeQuestions.length} ({MARKS_PER_QUESTION} marks)
        </h2>
        <div className={`${styles.timer} ${secondsLeft < 120 ? styles.timerWarn : ''}`} aria-live="polite">
          ⏱ {formatClock(secondsLeft)}
        </div>
      </div>

      <div className={styles.pills}>
        {activeQuestions.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={[styles.pill, idx === currentIdx ? styles.pillActive : '', (answers[item.id] ?? '').trim() ? styles.pillAnswered : ''].filter(Boolean).join(' ')}
            onClick={() => setCurrentIdx(idx)}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className={styles.question}><RichMathText text={q.question} /></div>

      {dataEntries.length > 0 && (
        <div className={styles.dataGrid}>
          {dataEntries.map(([k, v]) => (
            <div key={k} className={styles.dataChip}>{k}: {Array.isArray(v) ? v.join(', ') : String(v)}</div>
          ))}
        </div>
      )}

      <NumericAnswerInput
        answer={q.answer}
        value={answers[q.id] ?? ''}
        onChange={(val) => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
        showSubmitButton={false}
        hideFeedback
      />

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
          <button type="button" className={styles.btnPrimary} onClick={finishExam}>
            Submit Exam
          </button>
        )}
      </div>
    </section>
  );
};

export default ExamModeRunner;
