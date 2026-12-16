import React from 'react';
import type { MistakeItem } from '../../data/types';
import { RichMathText } from './Callout';
import styles from './CommonMistakes.module.css';

export interface CommonMistakesProps {
  items: MistakeItem[];
  title?: string;
}

export const CommonMistakes: React.FC<CommonMistakesProps> = ({
  items,
  title = 'Common Mistakes to Avoid',
}) => {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.list}>
        {items.map((item, idx) => (
          <div key={idx} className={styles.item}>
            <div className={styles.row}>
              <div className={styles.wrongBox}>
                <div className={styles.badgeWrong}>Avoid</div>
                <div>
                  <RichMathText text={item.wrong} />
                </div>
              </div>
              <div className={styles.rightBox}>
                <div className={styles.badgeRight}>Do this instead</div>
                <div>
                  <RichMathText text={item.right} />
                </div>
              </div>
            </div>
            <div className={styles.why}>
              <strong>Why:</strong> <RichMathText text={item.why} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommonMistakes;
