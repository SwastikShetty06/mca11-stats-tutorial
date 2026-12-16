import React, { useEffect, useState } from 'react';
import type { WorkedStep } from '../../data/types';
import { RichMathText, SafeBlockMath } from './Callout';
import styles from './StepStepper.module.css';

export interface StepStepperProps {
  steps: WorkedStep[];
  initialVisible?: number;
}

export const StepStepper: React.FC<StepStepperProps> = ({
  steps,
  initialVisible = 1,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(
    Math.min(Math.max(1, initialVisible), Math.max(1, steps.length))
  );

  useEffect(() => {
    setVisibleCount(
      Math.min(Math.max(1, initialVisible), Math.max(1, steps.length))
    );
  }, [steps, initialVisible]);

  if (steps.length === 0) {
    return null;
  }

  const shownCount = Math.min(visibleCount, steps.length);
  const allShown = shownCount >= steps.length;
  const visibleSteps = steps.slice(0, shownCount);

  return (
    <div className={styles.stepper}>
      {visibleSteps.map((step, idx) => {
        const isCurrent = idx === shownCount - 1;
        const cardClasses = [
          styles.stepCard,
          'step-reveal',
          isCurrent ? styles.currentStep : '',
          step.highlight ? styles.highlightStep : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={idx} className={cardClasses}>
            <div className={styles.stepHeader}>
              <span className={styles.stepNum}>{idx + 1}</span>
              <span className={styles.stepTitle}>
                <RichMathText text={step.title} />
              </span>
            </div>
            {step.latex && (
              <div className={styles.stepLatex}>
                <SafeBlockMath math={step.latex} />
              </div>
            )}
            {step.explanation && (
              <div className={styles.stepExplanation}>
                <RichMathText text={step.explanation} />
              </div>
            )}
          </div>
        );
      })}

      <div className={styles.controls}>
        <span className={styles.progressText}>
          Step {shownCount} of {steps.length}
        </span>
        <div className={styles.btnGroup}>
          {!allShown ? (
            <>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() =>
                  setVisibleCount((c) => Math.min(steps.length, c + 1))
                }
              >
                Next step
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setVisibleCount(steps.length)}
              >
                Show all
              </button>
            </>
          ) : (
            steps.length > 1 && (
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setVisibleCount(1)}
              >
                Collapse to Step 1
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default StepStepper;
