import React from 'react';
import type { FormulaVariable, SourceTag } from '../../data/types';
import { RichMathText, SafeBlockMath, SafeInlineMath, SourceBadge } from './Callout';
import styles from './FormulaCard.module.css';

export interface FormulaCardProps {
  name: string;
  latex: string;
  variables: FormulaVariable[];
  whenToUse: string;
  whenNotToUse?: string;
  sourceTag?: SourceTag;
}

export const FormulaCard: React.FC<FormulaCardProps> = ({
  name,
  latex,
  variables,
  whenToUse,
  whenNotToUse,
  sourceTag,
}) => {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{name}</h3>
        <SourceBadge sourceTag={sourceTag} />
      </div>

      <div className={styles.formulaBox}>
        <SafeBlockMath math={latex} />
      </div>

      {variables.length > 0 && (
        <div>
          <div className={styles.sectionLabel}>Variables</div>
          <ul className={styles.varList}>
            {variables.map((v, idx) => (
              <li key={idx} className={styles.varItem}>
                <span className={styles.varSymbol}>
                  <SafeInlineMath math={v.symbol} />
                </span>
                <span>
                  <RichMathText text={v.meaning} />
                  {v.unit && <span className={styles.varUnit}>({v.unit})</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.usageGrid}>
        <div className={styles.usageBox}>
          <div className={styles.usageTitle}>When to use</div>
          <div>
            <RichMathText text={whenToUse} />
          </div>
        </div>
        {whenNotToUse && (
          <div className={`${styles.usageBox} ${styles.avoidBox}`}>
            <div className={styles.usageTitle}>When not to use</div>
            <div>
              <RichMathText text={whenNotToUse} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FormulaCard;
