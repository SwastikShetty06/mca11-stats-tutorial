import React, { useEffect, useState } from 'react';
import { RichMathText } from './Callout';
import styles from './HintLadder.module.css';

const HINT_LABELS = ['Nudge', 'Method', 'First Step'];

export interface HintLadderProps {
  hints: [string, string, string] | string[];
  onHintReveal?: (count: number) => void;
  disabled?: boolean;
}

export const HintLadder: React.FC<HintLadderProps> = ({
  hints,
  onHintReveal,
  disabled = false,
}) => {
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    setRevealedCount(0);
  }, [hints]);

  if (!hints || hints.length === 0) return null;

  const maxHints = Math.min(3, hints.length);
  const canRevealMore = revealedCount < maxHints && !disabled;

  const handleReveal = () => {
    if (!canRevealMore) return;
    const next = revealedCount + 1;
    setRevealedCount(next);
    onHintReveal?.(next);
  };

  return (
    <div className={styles.ladder}>
      {hints.slice(0, revealedCount).map((hint, idx) => (
        <div key={idx} className={`${styles.hintItem} step-reveal`}>
          <div className={styles.hintLabel}>
            Hint {idx + 1} · {HINT_LABELS[idx] ?? 'Hint'}
          </div>
          <div>
            <RichMathText text={hint} />
          </div>
        </div>
      ))}

      {revealedCount < maxHints && (
        <button
          type="button"
          className={styles.hintBtn}
          onClick={handleReveal}
          disabled={disabled}
        >
          Show Hint {revealedCount + 1} ({HINT_LABELS[revealedCount] ?? 'Hint'})
        </button>
      )}
    </div>
  );
};

export default HintLadder;
