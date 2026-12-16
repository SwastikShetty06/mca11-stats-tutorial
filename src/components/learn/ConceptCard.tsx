import React from 'react';
import type { SourceTag } from '../../data/types';
import { Callout, RichMathText, SourceBadge } from './Callout';
import styles from './ConceptCard.module.css';

export interface ConceptCardProps {
  title: string;
  bodyMarkdown: string;
  analogy?: string;
  sourceTag?: SourceTag;
}

function renderMarkdownBlocks(markdown: string): React.ReactNode {
  const chunks = markdown.split(/\n\n+/);
  return chunks.map((chunk, idx) => {
    const lines = chunk.split('\n').filter((l) => l.trim().length > 0);
    const isList = lines.length > 0 && lines.every((l) => /^[-*]\s+/.test(l.trim()));
    if (isList) {
      return (
        <ul key={idx} className={styles.list}>
          {lines.map((line, li) => (
            <li key={li}>
              <RichMathText text={line.trim().replace(/^[-*]\s+/, '')} />
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className={styles.paragraph}>
        <RichMathText text={chunk} />
      </p>
    );
  });
}

export const ConceptCard: React.FC<ConceptCardProps> = ({
  title,
  bodyMarkdown,
  analogy,
  sourceTag,
}) => {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <SourceBadge sourceTag={sourceTag} />
      </div>
      <div className={styles.body}>{renderMarkdownBlocks(bodyMarkdown)}</div>
      {analogy && (
        <Callout variant="analogy" title="Intuitive Analogy">
          <RichMathText text={analogy} />
        </Callout>
      )}
    </section>
  );
};

export default ConceptCard;
