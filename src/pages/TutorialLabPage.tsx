import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { TUTORIALS_META } from '../data/courseData';
import { useProgress } from '../store/useProgress';
import { RichMathText } from '../components/learn/Callout';
import { WorkedExample } from '../components/learn/WorkedExample';
import { PracticeProblem } from '../components/practice/PracticeProblem';
import styles from './TutorialLabPage.module.css';

export const TutorialLabPage: React.FC = () => {
  const { tutorialId } = useParams<{ tutorialId: string }>();
  const practiceRecords = useProgress((s) => s.practiceRecords);

  const index = TUTORIALS_META.findIndex((t) => t.id === tutorialId);
  const tutorial = index >= 0 ? TUTORIALS_META[index] : undefined;

  if (!tutorial) {
    return (
      <div className="card">
        <h1>Tutorial Lab Not Found</h1>
        <p>We could not find a tutorial lab matching "{tutorialId}".</p>
        <Link to="/" className={styles.navLink}>
          ← Back to Home
        </Link>
      </div>
    );
  }

  const solvedCount = tutorial.problems.filter((p) => practiceRecords[p.id]?.correct).length;
  const prevTutorial = index > 0 ? TUTORIALS_META[index - 1] : null;
  const nextTutorial = index < TUTORIALS_META.length - 1 ? TUTORIALS_META[index + 1] : null;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.kicker}>Tutorial Lab {tutorial.number}</div>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{tutorial.title}</h1>
          <span className={styles.progressBadge}>
            {solvedCount} / {tutorial.problems.length} problems solved
          </span>
        </div>

        <div className={styles.aimBox}>
          <div className={styles.aimLabel}>Aim</div>
          <RichMathText text={tutorial.aim} />
        </div>

        {tutorial.prerequisites.length > 0 && (
          <div className={styles.prereqRow}>
            <span className={styles.prereqLabel}>Prerequisites:</span>
            {tutorial.prerequisites.map((pre) => (
              <Link
                key={`${pre.moduleId}-${pre.topicId}`}
                to={`/module/${pre.moduleId}/topic/${pre.topicId}`}
                className={styles.prereqChip}
              >
                {pre.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <section aria-labelledby="worked-model-heading">
        <h2 id="worked-model-heading" className={styles.sectionHeading}>
          Worked Model
        </h2>
        <WorkedExample
          id={tutorial.workedModel.id}
          problem={tutorial.workedModel.problem}
          data={tutorial.workedModel.data}
          steps={tutorial.workedModel.steps}
          finalAnswer={tutorial.workedModel.finalAnswer}
          interpretation={tutorial.workedModel.interpretation}
          sourceTag={tutorial.workedModel.sourceTag}
        />
      </section>

      <section aria-labelledby="graded-problems-heading">
        <h2 id="graded-problems-heading" className={styles.sectionHeading}>
          Graded Problems ({tutorial.problems.length})
        </h2>
        <div className={styles.problemsGrid}>
          {tutorial.problems.map((prob, idx) => (
            <div key={prob.id} className={styles.problemWrap}>
              <div className={styles.problemIndex}>
                Problem {idx + 1} of {tutorial.problems.length}
                {practiceRecords[prob.id]?.correct ? ' · ✓ Solved' : ''}
              </div>
              <PracticeProblem problem={prob} />
            </div>
          ))}
        </div>
      </section>

      <nav className={styles.navFooter} aria-label="Tutorial navigation">
        {prevTutorial ? (
          <Link to={`/tutorial/${prevTutorial.id}`} className={styles.navLink}>
            ← Tutorial {prevTutorial.number}: {prevTutorial.title}
          </Link>
        ) : (
          <Link to="/" className={styles.navLink}>
            ← Back to Home
          </Link>
        )}
        {nextTutorial && (
          <Link to={`/tutorial/${nextTutorial.id}`} className={styles.navLink}>
            Tutorial {nextTutorial.number}: {nextTutorial.title} →
          </Link>
        )}
      </nav>
    </div>
  );
};

export default TutorialLabPage;
