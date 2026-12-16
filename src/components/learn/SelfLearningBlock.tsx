import React from 'react';
import type { COCode } from '../../data/types';
import styles from './SelfLearningBlock.module.css';

export interface SelfLearningBlockProps {
  topicTitle?: string;
  coCode?: COCode;
  refBooks?: string[];
  note?: string;
}

export const SelfLearningBlock: React.FC<SelfLearningBlockProps> = ({
  topicTitle,
  coCode,
  refBooks = [],
  note,
}) => {
  return (
    <aside className={styles.banner}>
      <div className={styles.topRow}>
        <span className={styles.badge}>📚 Self-Learning Topic</span>
        {coCode && <span className={styles.coTag}>{coCode}</span>}
      </div>
      <p className={styles.description}>
        {note ??
          `${topicTitle ? `"${topicTitle}"` : 'This topic'} is designated for guided self-study in the MCA11 syllabus. Review the concepts and worked examples below, then test yourself with the practice problems.`}
      </p>
      {refBooks.length > 0 && (
        <div>
          <div className={styles.refsTitle}>Recommended References</div>
          <ul className={styles.refList}>
            {refBooks.map((book, idx) => (
              <li key={idx}>{book}</li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};

export default SelfLearningBlock;
