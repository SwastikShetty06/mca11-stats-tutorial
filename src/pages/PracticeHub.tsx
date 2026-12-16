import React, { useMemo, useState } from 'react';
import { MODULES_META } from '../data/courseData';
import type { Difficulty, PracticeQuestionData } from '../data/types';
import { useProgress } from '../store/useProgress';
import { PracticeProblem } from '../components/practice/PracticeProblem';
import { QuizRunner, QuizQuestion } from '../components/practice/QuizRunner';
import { ExamModeRunner, ExamQuestion } from '../components/practice/ExamModeRunner';
import styles from './PracticeHub.module.css';

type HubMode = 'practice' | 'quiz' | 'exam';
type DiffFilter = 'all' | Difficulty;

interface TaggedProblem {
  problem: PracticeQuestionData;
  moduleId: string;
  moduleNumber: number;
  topicId: string;
  topicTitle: string;
}

export const PracticeHub: React.FC = () => {
  const practiceRecords = useProgress((s) => s.practiceRecords);
  const [mode, setMode] = useState<HubMode>('practice');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('all');

  const allProblems = useMemo<TaggedProblem[]>(() => {
    const list: TaggedProblem[] = [];
    for (const mod of MODULES_META) {
      for (const topic of mod.topics) {
        for (const block of topic.blocks) {
          if (block.type === 'practice') {
            for (const p of block.problems) {
              list.push({
                problem: p,
                moduleId: mod.id,
                moduleNumber: mod.number,
                topicId: topic.id,
                topicTitle: topic.title,
              });
            }
          }
        }
      }
    }
    return list;
  }, []);

  const filteredProblems = useMemo(
    () =>
      allProblems.filter((item) => {
        if (moduleFilter !== 'all' && item.moduleId !== moduleFilter) return false;
        if (diffFilter !== 'all' && item.problem.difficulty !== diffFilter) return false;
        return true;
      }),
    [allProblems, moduleFilter, diffFilter]
  );

  const quizQuestions = useMemo<QuizQuestion[]>(() => {
    const qs: QuizQuestion[] = [];
    for (const mod of MODULES_META) {
      if (moduleFilter !== 'all' && mod.id !== moduleFilter) continue;
      for (const topic of mod.topics) {
        for (const block of topic.blocks) {
          if (block.type === 'checkpoint') {
            for (const q of block.questions) {
              qs.push({ ...q, topicId: topic.id, topicTitle: topic.title });
            }
          }
        }
      }
    }
    return qs;
  }, [moduleFilter]);

  const examQuestions = useMemo<ExamQuestion[]>(() => {
    const pool = filteredProblems.map((item) => ({
      ...item.problem,
      topicId: item.topicId,
    }));
    const examFirst = pool.filter((p) => p.difficulty === 'exam');
    return examFirst.length >= 5 ? examFirst : pool;
  }, [filteredProblems]);

  const activeModuleTitle =
    moduleFilter === 'all'
      ? 'All Modules'
      : MODULES_META.find((m) => m.id === moduleFilter)?.title ?? moduleFilter;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Practice Hub</h1>
          <p className={styles.subtitle}>
            Drill problems by module and difficulty, take a module quiz, or enter timed exam mode.
          </p>
        </div>

        <div className={styles.modeTabs} role="tablist" aria-label="Practice mode">
          {(
            [
              ['practice', `Practice Problems (${filteredProblems.length})`],
              ['quiz', `Module Quiz (${Math.min(10, quizQuestions.length)} Qs)`],
              ['exam', 'Timed Exam Mode'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={`${styles.modeTab} ${mode === id ? styles.modeActive : ''}`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className={styles.filters}>
          <label className={styles.filterGroup}>
            <span className={styles.filterLabel}>Module:</span>
            <select
              className={styles.select}
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filter by module"
            >
              <option value="all">All Modules</option>
              {MODULES_META.map((m) => (
                <option key={m.id} value={m.id}>
                  M{m.number}: {m.title}
                </option>
              ))}
            </select>
          </label>

          {mode !== 'quiz' && (
            <div className={styles.filterGroup} role="group" aria-label="Filter by difficulty">
              <span className={styles.filterLabel}>Difficulty:</span>
              {(['all', 'easy', 'medium', 'exam'] as DiffFilter[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`${styles.pill} ${diffFilter === d ? styles.pillActive : ''}`}
                  onClick={() => setDiffFilter(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {mode === 'practice' && (
        <div className={styles.list}>
          {filteredProblems.length === 0 ? (
            <div className={styles.empty}>No practice problems match your filters.</div>
          ) : (
            filteredProblems.map((item) => (
              <div key={item.problem.id} className={styles.itemWrap}>
                <div className={styles.itemMeta}>
                  <span>
                    Module {item.moduleNumber} · {item.topicTitle}
                  </span>
                  {practiceRecords[item.problem.id]?.correct && (
                    <span className={styles.solvedTag}>✓ Solved</span>
                  )}
                </div>
                <PracticeProblem problem={item.problem} />
              </div>
            ))
          )}
        </div>
      )}

      {mode === 'quiz' && (
        <QuizRunner
          key={`quiz-${moduleFilter}`}
          moduleId={moduleFilter}
          questions={quizQuestions}
          title={`${activeModuleTitle} — Quiz`}
        />
      )}

      {mode === 'exam' && (
        <ExamModeRunner
          key={`exam-${moduleFilter}-${diffFilter}`}
          moduleId={moduleFilter}
          questions={examQuestions}
          title={`${activeModuleTitle} — Timed Exam`}
        />
      )}
    </div>
  );
};

export default PracticeHub;
