import React, { useState } from 'react';
import type { DerivationStep, SourceTag } from '../../data/types';
import { Callout, RichMathText, SafeBlockMath, SourceBadge } from './Callout';
import styles from './WhyItWorks.module.css';

export interface WhyItWorksProps {
  title: string;
  derivationSteps: DerivationStep[];
  intuition: string;
  sourceTag?: SourceTag;
  defaultOpen?: boolean;
}

export const WhyItWorks: React.FC<WhyItWorksProps> = ({
  title,
  derivationSteps,
  intuition,
  sourceTag,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{title}</h3>
          <SourceBadge sourceTag={sourceTag} />
        </div>
        {derivationSteps.length > 0 && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
          >
            {open ? 'Hide derivation' : `Show derivation (${derivationSteps.length} steps)`}
          </button>
        )}
      </div>

      <Callout variant="intuition" title="Why it works">
        <RichMathText text={intuition} />
      </Callout>

      {open && derivationSteps.length > 0 && (
        <div className={`${styles.steps} step-reveal`}>
          {derivationSteps.map((step, idx) => (
            <div key={idx} className={styles.step}>
              <div className={styles.stepHeader}>
                <span className={styles.stepBadge}>{idx + 1}</span>
                <span className={styles.stepExplanation}>
                  <RichMathText text={step.explanation} />
                </span>
              </div>
              {step.latex && (
                <div className={styles.stepLatex}>
                  <SafeBlockMath math={step.latex} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default WhyItWorks;
