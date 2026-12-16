import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MODULES_META, TUTORIALS_META } from '../data/courseData';
import { useProgress } from '../store/useProgress';
import { ProgressRing } from '../components/layout/ProgressRing';
import styles from './Home.module.css';

export const Home: React.FC = () => {
  const completedTopics = useProgress((s) => s.completedTopics);
  const lastVisitedTopic = useProgress((s) => s.lastVisitedTopic);
  const streakDays = useProgress((s) => s.streakDays);
  const quizScores = useProgress((s) => s.quizScores);

  const topicLookup = useMemo(() => {
    const map = new Map<string, { moduleId: string; title: string }>();
    for (const mod of MODULES_META) {
      for (const t of mod.topics) {
        map.set(t.id, { moduleId: mod.id, title: t.title });
      }
    }
    return map;
  }, []);

  const weakTopics = useMemo(() => {
    const ids = new Set<string>();
    for (const attempt of quizScores) {
      for (const id of attempt.weakTopicIds) {
        ids.add(id);
      }
    }
    return Array.from(ids).map((id) => {
      const info = topicLookup.get(id);
      return {
        id,
        moduleId: info?.moduleId ?? id.split('-')[0] ?? 'm1',
        title: info?.title ?? id,
      };
    });
  }, [quizScores, topicLookup]);

  const continueTarget = lastVisitedTopic
    ? `/module/${lastVisitedTopic.moduleId}/topic/${lastVisitedTopic.topicId}`
    : MODULES_META[0]?.topics[0]
      ? `/module/${MODULES_META[0].id}/topic/${MODULES_META[0].topics[0].id}`
      : `/module/${MODULES_META[0]?.id ?? 'm1'}`;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.kicker}>UNIVERSITY OF MUMBAI · MCA SEM I · MCA11</div>
          <h1 className={styles.title}>
            Statistical Methods &amp; Probability for Computer Science
          </h1>
          <p className={styles.subtitle}>
            Understand why every formula works, step through solved examples, and master exam problems with 23 live interactive labs.
          </p>
          <div className={styles.statsStrip}>
            <span><strong className="mono">{completedTopics.length}</strong>/{MODULES_META.reduce((a, m) => a + m.topics.length, 0)} topics done</span>
            <span aria-hidden="true">·</span>
            <span><strong className="mono">40</strong> syllabus hrs</span>
            <span aria-hidden="true">·</span>
            <span><strong className="mono">{TUTORIALS_META.length}</strong> tutorial labs</span>
          </div>
        </div>

        <div className={styles.heroActions}>
          <div className={styles.streakBadge} title="Daily study streak">
            <span className={styles.streakDot} aria-hidden="true" />
            <span className="mono">{streakDays}d streak</span>
          </div>
          <Link to={continueTarget} className={`btn ${styles.continueBtn}`}>
            {lastVisitedTopic
              ? `Continue: ${lastVisitedTopic.title}`
              : 'Start Learning →'}
          </Link>
        </div>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Course Modules</h2>
        <div className={styles.moduleGrid}>
          {MODULES_META.map((mod) => {
            const total = mod.topics.length;
            const done = mod.topics.filter((t) => completedTopics.includes(t.id)).length;
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <Link key={mod.id} to={`/module/${mod.id}`} className={styles.moduleCard}>
                <div className={styles.moduleTop}>
                  <div>
                    <div className={styles.moduleMeta}>
                      <span className={styles.coBadge}>{mod.coCode}</span>
                      <span className={styles.hoursBadge}>{mod.hours} hrs</span>
                    </div>
                    <h3 className={styles.moduleTitle}>
                      Module {mod.number}: {mod.title}
                    </h3>
                    <p className={styles.moduleDesc}>{mod.description}</p>
                  </div>
                  <ProgressRing percent={percent} size={56} />
                </div>
                <div className={styles.moduleFooter}>
                  <span>{total} topics</span>
                  <span>
                    {done}/{total} completed
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.bottomGrid}>
        <div className={styles.panel}>
          <h2 className={styles.sectionTitle}>Weak Topics to Review</h2>
          {weakTopics.length === 0 ? (
            <p className={styles.emptyText}>
              No weak topics flagged yet. Take a module quiz to identify areas to reinforce.
            </p>
          ) : (
            <ul className={styles.weakList}>
              {weakTopics.map((wt) => (
                <li key={wt.id} className={styles.weakItem}>
                  <span>{wt.title}</span>
                  <Link to={`/module/${wt.moduleId}/topic/${wt.id}`}>Review →</Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.panel}>
          <h2 className={styles.sectionTitle}>Quick Tools &amp; Tutorials</h2>
          <div className={styles.quickLinks}>
            <Link to="/practice" className={styles.quickLink}>
              Practice Hub
            </Link>
            <Link to="/formula-sheet" className={styles.quickLink}>
              Printable Formula Sheet
            </Link>
            <Link to="/progress" className={styles.quickLink}>
              Progress &amp; Export
            </Link>
            {TUTORIALS_META[0] && (
              <Link to={`/tutorial/${TUTORIALS_META[0].id}`} className={styles.quickLink}>
                Tutorials ({TUTORIALS_META.length})
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
