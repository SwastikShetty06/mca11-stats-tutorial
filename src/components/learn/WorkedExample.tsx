import React from 'react';
import type { SourceTag, WorkedStep } from '../../data/types';
import { RichMathText, SourceBadge } from './Callout';
import { StepStepper } from './StepStepper';
import styles from './WorkedExample.module.css';

export interface WorkedExampleProps {
  id?: string;
  problem: string;
  data?: Record<string, unknown>;
  steps: WorkedStep[];
  finalAnswer: string;
  interpretation: string;
  sourceTag?: SourceTag;
}

function formatDataValue(val: unknown): string {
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

export const WorkedExample: React.FC<WorkedExampleProps> = ({
  id,
  problem,
  data,
  steps,
  finalAnswer,
  interpretation,
  sourceTag,
}) => {
  const dataEntries = data ? Object.entries(data) : [];

  return (
    <section className={styles.card} id={id}>
      <div className={styles.header}>
        <span className={styles.label}>Worked Example</span>
        <SourceBadge sourceTag={sourceTag} />
      </div>

      <div className={styles.problem}>
        <RichMathText text={problem} />
      </div>

      {dataEntries.length > 0 && (
        <div className={styles.dataGrid}>
          {dataEntries.map(([key, val]) => (
            <div key={key} className={styles.dataChip}>
              <span className={styles.dataKey}>{key}:</span>
              <span>{formatDataValue(val)}</span>
            </div>
          ))}
        </div>
      )}

      <StepStepper steps={steps} />

      <div className={styles.summary}>
        <div className={styles.finalAnswer}>
          Final Answer: <RichMathText text={finalAnswer} />
        </div>
        {interpretation && (
          <div className={styles.interpretation}>
            <RichMathText text={interpretation} />
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkedExample;
