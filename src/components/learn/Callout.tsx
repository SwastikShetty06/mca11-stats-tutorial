import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import type { SourceTag } from '../../data/types';
import styles from './Callout.module.css';

export interface SafeMathProps {
  math: string;
}

export const SafeInlineMath: React.FC<SafeMathProps> = ({ math }) => {
  const clean = typeof math === 'string' ? math.trim() : '';
  if (!clean) return null;
  return (
    <InlineMath
      math={clean}
      renderError={() => <code className={styles.mathFallback}>{clean}</code>}
    />
  );
};

export const SafeBlockMath: React.FC<SafeMathProps> = ({ math }) => {
  const clean = typeof math === 'string' ? math.trim() : '';
  if (!clean) return null;
  return (
    <BlockMath
      math={clean}
      renderError={() => <pre className={styles.mathFallback}>{clean}</pre>}
    />
  );
};

/**
 * Renders text with inline $...$, display $$...$$, **bold**, and `code` spans.
 */
export const RichMathText: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;
  const tokens = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*|`[^`]+?`)/g);
  return (
    <>
      {tokens.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          return <SafeBlockMath key={idx} math={part.slice(2, -2)} />;
        }
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <SafeInlineMath key={idx} math={part.slice(1, -1)} />;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx}>
              <RichMathText text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className={styles.inlineCode}>
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

export const SourceBadge: React.FC<{ sourceTag?: SourceTag }> = ({ sourceTag }) => {
  if (!sourceTag) return null;
  const isExtra = sourceTag === 'extra';
  return (
    <span
      className={`${styles.sourceBadge} ${isExtra ? styles.badgeExtra : styles.badgeNotes}`}
    >
      {isExtra ? 'Extra explanation' : 'From Notes'}
    </span>
  );
};

export type CalloutVariant = 'info' | 'tip' | 'warn' | 'analogy' | 'intuition';

export interface CalloutProps {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}

const ICONS: Record<CalloutVariant, string> = {
  info: 'ℹ️',
  tip: '💡',
  warn: '⚠️',
  analogy: '🧭',
  intuition: '🧠',
};

export const Callout: React.FC<CalloutProps> = ({
  variant = 'info',
  title,
  children,
}) => {
  return (
    <aside className={`${styles.callout} ${styles[variant]}`}>
      {title && (
        <div className={styles.header}>
          <span className={styles.icon} aria-hidden="true">
            {ICONS[variant]}
          </span>
          <span>{title}</span>
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </aside>
  );
};

export default Callout;
