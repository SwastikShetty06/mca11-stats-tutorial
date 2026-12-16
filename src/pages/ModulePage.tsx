import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MODULES_META } from '../data/courseData';
import { useProgress } from '../store/useProgress';
import { ProgressRing } from '../components/layout/ProgressRing';
import { QuizRunner, type QuizQuestion } from '../components/practice/QuizRunner';
import { ExamModeRunner, type ExamQuestion } from '../components/practice/ExamModeRunner';
import styles from './ModulePage.module.css';

type ModuleTab = 'topics' | 'quiz' | 'exam';

export const ModulePage: React.FC = () => {
  const { moduleId } = useParams();
  const [tab, setTab] = useState<ModuleTab>('topics');
  const completedTopics = useProgress((s) => s.completedTopics);

  const mod = useMemo(
    () => MODULES_META.find((m) => m.id === moduleId),
    [moduleId]
  );

  const quizQuestions: QuizQuestion[] = useMemo(() => {
    if (!mod) return [];
    const collected: QuizQuestion[] = [];
    for (const topic of mod.topics) {
      for (const block of topic.blocks) {
        if (block.type === 'checkpoint') {
          for (const q of block.questions) {
            collected.push({ ...q, topicId: topic.id, topicTitle: topic.title });
          }
        }
      }
    }
    return collected.slice(0, 10);
  }, [mod]);

  const examQuestions: ExamQuestion[] = useMemo(() => {
    if (!mod) return [];
    const collected: ExamQuestion[] = [];
    for (const topic of mod.topics) {
      for (const block of topic.blocks) {
        if (block.type === 'practice') {
          for (const p of block.problems) {
            collected.push({ ...p, topicId: topic.id });
          }
        }
      }
    }
    const prioritized = [
      ...collected.filter((q) => q.difficulty === 'exam'),
      ...collected.filter((q) => q.difficulty === 'medium'),
      ...collected.filter((q) => q.difficulty === 'easy'),
    ];
    return prioritized.slice(0, 5);
  }, [mod]);

  if (!mod) {
    return (
      <div className={styles.emptyCard}>
        <h1>Module not found</h1>
        <p>We could not find module "{moduleId}".</p>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  const total = mod.topics.length;
  const done = mod.topics.filter((t) => completedTopics.includes(t.id)).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Module {mod.number}</span>
      </nav>

      <header className={styles.headerCard}>
        <div>
          <div className={styles.metaRow}>
            <span className={styles.coBadge}>{mod.coCode}</span>
            <span className={styles.hours}>{mod.hours} Hours</span>
          </div>
          <h1>
            Module {mod.number}: {mod.title}
          </h1>
          <p className={styles.desc}>{mod.description}</p>
        </div>
        <ProgressRing percent={percent} size={64} />
      </header>

      <div className={styles.tabs} role="tablist" aria-label="Module sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'topics'}
          className={`${styles.tabBtn} ${tab === 'topics' ? styles.tabActive : ''}`}
          onClick={() => setTab('topics')}
        >
          Topics ({total})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'quiz'}
          className={`${styles.tabBtn} ${tab === 'quiz' ? styles.tabActive : ''}`}
          onClick={() => setTab('quiz')}
        >
          Module Quiz (10 Qs)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'exam'}
          className={`${styles.tabBtn} ${tab === 'exam' ? styles.tabActive : ''}`}
          onClick={() => setTab('exam')}
        >
          Exam Mode (25 Marks)
        </button>
      </div>

      {tab === 'topics' && (
        <section className={styles.topicList}>
          {mod.topics.length === 0 ? (
            <div className={styles.emptyCard}>
              Topics for Module {mod.number} are being loaded.
            </div>
          ) : (
            mod.topics.map((topic, idx) => {
              const isDone = completedTopics.includes(topic.id);
              return (
                <Link
                  key={topic.id}
                  to={`/module/${mod.id}/topic/${topic.id}`}
                  className={styles.topicCard}
                >
                  <div className={styles.topicLeft}>
                    <span
                      className={`${styles.statusIcon} ${isDone ? styles.statusDone : ''}`}
                      aria-label={isDone ? 'Completed' : 'Not completed'}
                    >
                      {isDone ? '✓' : idx + 1}
                    </span>
                    <div>
                      <div className={styles.topicTitle}>{topic.title}</div>
                      <div className={styles.topicSub}>
                        {topic.coCode} · {isDone ? 'Completed' : 'Not started'}
                      </div>
                    </div>
                  </div>
                  <div className={styles.topicBadges}>
                    {topic.selfLearning && (
                      <span className={styles.selfBadge}>📚 Self-learning</span>
                    )}
                    <span>Open →</span>
                  </div>
                </Link>
              );
            })
          )}
        </section>
      )}

      {tab === 'quiz' && (
        <QuizRunner
          moduleId={mod.id}
          questions={quizQuestions}
          title={`Module ${mod.number} Quiz`}
        />
      )}

      {tab === 'exam' && (
        <ExamModeRunner
          moduleId={mod.id}
          questions={examQuestions}
          title={`Module ${mod.number} Exam Mode`}
        />
      )}
    </div>
  );
};

export default ModulePage;
