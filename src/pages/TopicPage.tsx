import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MODULES_META } from '../data/courseData';
import type { CheckpointQuestion } from '../data/types';
import { useProgress } from '../store/useProgress';
import { generateSimilarProblem } from '../lib/generators';
import { StarIcon } from '../components/layout/Icons';
import { ConceptCard } from '../components/learn/ConceptCard';
import { FormulaCard } from '../components/learn/FormulaCard';
import { WhyItWorks } from '../components/learn/WhyItWorks';
import { WorkedExample } from '../components/learn/WorkedExample';
import { CommonMistakes } from '../components/learn/CommonMistakes';
import { SelfLearningBlock } from '../components/learn/SelfLearningBlock';
import { RichMathText } from '../components/learn/Callout';
import { PracticeProblem } from '../components/practice/PracticeProblem';
import { NumericAnswerInput } from '../components/practice/NumericAnswerInput';
import { WidgetRegistry } from '../components/widgets/WidgetRegistry';
import styles from './TopicPage.module.css';

const CheckpointSection: React.FC<{ questions: CheckpointQuestion[] }> = ({ questions }) => {
  const [mcqPicked, setMcqPicked] = useState<Record<string, number>>({});
  const [numDone, setNumDone] = useState<Record<string, boolean>>({});
  if (questions.length === 0) return null;

  return (
    <section className={styles.checkpointCard}>
      <h3>Checkpoint ({questions.length} Questions)</h3>
      {questions.map((q, idx) => (
        <div key={q.id} className={styles.cpItem}>
          <div><strong>Q{idx + 1}.</strong> <RichMathText text={q.question} /></div>
          {q.type === 'mcq' ? (
            <>
              <div className={styles.cpOptions}>
                {q.options.map((opt, oi) => {
                  const picked = mcqPicked[q.id];
                  const cls = picked === undefined ? ''
                    : oi === q.correctIndex ? styles.cpOptRight
                    : picked === oi ? styles.cpOptWrong : '';
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={`${styles.cpOptBtn} ${cls}`}
                      onClick={() => setMcqPicked((p) => ({ ...p, [q.id]: oi }))}
                    >
                      <strong>{String.fromCharCode(65 + oi)}.</strong>
                      <span><RichMathText text={opt} /></span>
                    </button>
                  );
                })}
              </div>
              {mcqPicked[q.id] !== undefined && (
                <div className={styles.cpExplain}><RichMathText text={q.explanation} /></div>
              )}
            </>
          ) : (
            <>
              <NumericAnswerInput
                answer={q.answer}
                onSubmit={() => setNumDone((p) => ({ ...p, [q.id]: true }))}
              />
              {numDone[q.id] && (
                <div className={styles.cpExplain}><RichMathText text={q.explanation} /></div>
              )}
            </>
          )}
        </div>
      ))}
    </section>
  );
};

export const TopicPage: React.FC = () => {
  const { moduleId, topicId } = useParams();
  const completedTopics = useProgress((s) => s.completedTopics);
  const bookmarks = useProgress((s) => s.bookmarks);
  const toggleCompleteTopic = useProgress((s) => s.toggleCompleteTopic);
  const toggleBookmark = useProgress((s) => s.toggleBookmark);
  const setLastVisitedTopic = useProgress((s) => s.setLastVisitedTopic);

  const mod = useMemo(() => MODULES_META.find((m) => m.id === moduleId), [moduleId]);
  const topicIdx = useMemo(() => mod?.topics.findIndex((t) => t.id === topicId) ?? -1, [mod, topicId]);
  const topic = topicIdx >= 0 && mod ? mod.topics[topicIdx] : undefined;

  useEffect(() => {
    if (mod && topic) setLastVisitedTopic(mod.id, topic.id, topic.title);
  }, [mod, topic, setLastVisitedTopic]);

  if (!mod || !topic) {
    return (
      <div className="card">
        <h1>Topic not found</h1>
        <p>Could not locate topic "{topicId}" in module "{moduleId}".</p>
        <Link to={mod ? `/module/${mod.id}` : '/'}>← Back</Link>
      </div>
    );
  }

  const isDone = completedTopics.includes(topic.id);
  const isBookmarked = bookmarks.includes(topic.id);
  const concepts = topic.blocks.filter((b) => b.type === 'concept');
  const formulas = topic.blocks.filter((b) => b.type === 'formula');
  const whys = topic.blocks.filter((b) => b.type === 'whyItWorks');
  const examples = topic.blocks.filter((b) => b.type === 'workedExample');
  const widgets = topic.blocks.filter((b) => b.type === 'widget');
  const practices = topic.blocks.filter((b) => b.type === 'practice');
  const mistakes = topic.blocks.filter((b) => b.type === 'mistakes').flatMap((b) => b.items);
  const checkpoints = topic.blocks.filter((b) => b.type === 'checkpoint').flatMap((b) => b.questions);
  const prevTopic = topicIdx > 0 ? mod.topics[topicIdx - 1] : null;
  const nextTopic = topicIdx < mod.topics.length - 1 ? mod.topics[topicIdx + 1] : null;

  return (
    <div className={styles.page}>
      <header className={styles.stickyHeader}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            <Link to={`/module/${mod.id}`}>Module {mod.number}</Link><span>/</span>
            <span>{topic.title}</span>
          </nav>
          <div className={styles.titleRow}>
            <h1 className={styles.topicTitle}>{topic.title}</h1>
            {topic.selfLearning && <span className={styles.selfRibbon}>📚 Self-learning topic</span>}
          </div>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.starBtn} ${isBookmarked ? styles.starActive : ''}`}
            onClick={() => toggleBookmark(topic.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark topic'}
          >
            <StarIcon filled={isBookmarked} />
          </button>
          <button
            type="button"
            className={`${styles.completeBtn} ${isDone ? styles.completeDone : ''}`}
            onClick={() => toggleCompleteTopic(topic.id)}
          >
            {isDone ? '✓ Completed' : 'Mark complete'}
          </button>
        </div>
      </header>

      {topic.selfLearning && (
        <SelfLearningBlock topicTitle={topic.title} coCode={topic.coCode} refBooks={topic.refBooks} />
      )}

      {concepts.length > 0 && (
        <section className={styles.pathStep}>
          <div className={styles.stepBanner}><span className={styles.stepNum}>1</span><h2 className={styles.stepLabel}>Idea</h2></div>
          {concepts.map((b, i) => <ConceptCard key={i} title={b.title} bodyMarkdown={b.bodyMarkdown} analogy={b.analogy} sourceTag={b.sourceTag} />)}
        </section>
      )}

      {formulas.length > 0 && (
        <section className={styles.pathStep}>
          <div className={styles.stepBanner}><span className={styles.stepNum}>2</span><h2 className={styles.stepLabel}>The Formula</h2></div>
          {formulas.map((b, i) => <FormulaCard key={i} name={b.name} latex={b.latex} variables={b.variables} whenToUse={b.whenToUse} whenNotToUse={b.whenNotToUse} sourceTag={b.sourceTag} />)}
        </section>
      )}

      {whys.length > 0 && (
        <section className={styles.pathStep}>
          <div className={styles.stepBanner}><span className={styles.stepNum}>3</span><h2 className={styles.stepLabel}>Why it works</h2></div>
          {whys.map((b, i) => <WhyItWorks key={i} title={b.title} derivationSteps={b.derivationSteps} intuition={b.intuition} sourceTag={b.sourceTag} />)}
        </section>
      )}

      {examples.length > 0 && (
        <section className={styles.pathStep}>
          <div className={styles.stepBanner}><span className={styles.stepNum}>4</span><h2 className={styles.stepLabel}>See it work</h2></div>
          {examples.map((b) => <WorkedExample key={b.id} {...b} />)}
        </section>
      )}

      {(widgets.length > 0 || practices.length > 0) && (
        <section className={styles.pathStep}>
          <div className={styles.stepBanner}><span className={styles.stepNum}>5</span><h2 className={styles.stepLabel}>Try it</h2></div>
          {widgets.map((w, i) => <WidgetRegistry key={i} name={w.component} props={w.props} />)}
          {practices.flatMap((p) => p.problems).map((prob) => (
            <PracticeProblem key={prob.id} problem={prob} onGenerateSimilar={() => generateSimilarProblem(prob)} />
          ))}
        </section>
      )}

      {mistakes.length > 0 && <CommonMistakes items={mistakes} />}
      <CheckpointSection questions={checkpoints} />

      <footer className={styles.footerNav}>
        {prevTopic ? <Link to={`/module/${mod.id}/topic/${prevTopic.id}`} className={styles.navLink}>← {prevTopic.title}</Link> : <span />}
        {nextTopic && <Link to={`/module/${mod.id}/topic/${nextTopic.id}`} className={styles.navLink}>{nextTopic.title} →</Link>}
      </footer>
    </div>
  );
};

export default TopicPage;
