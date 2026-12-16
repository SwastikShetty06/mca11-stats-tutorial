import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MODULES_META } from '../data/courseData';
import { extractFormulas, FormulaEntry } from '../data/formulaSheet';
import { RichMathText, SafeBlockMath, SafeInlineMath } from '../components/learn/Callout';
import styles from './FormulaSheetPage.module.css';

export const FormulaSheetPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allFormulas = useMemo(() => extractFormulas(MODULES_META), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFormulas.filter((f) => {
      if (moduleFilter !== 'all' && f.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.topicTitle.toLowerCase().includes(q) ||
        f.moduleTitle.toLowerCase().includes(q) ||
        f.whenToUse.toLowerCase().includes(q) ||
        f.latex.toLowerCase().includes(q) ||
        f.variables.some(
          (v) => v.symbol.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [allFormulas, query, moduleFilter]);

  const handleCopy = async (entry: FormulaEntry) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(entry.latex);
      }
      setCopiedId(entry.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === entry.id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className={styles.page}>
      <header className={`${styles.header} no-print`}>
        <div className={styles.topRow}>
          <div>
            <h1>Formula Sheet</h1>
            <p className={styles.subtitle}>
              Quick reference of {allFormulas.length} formulas across Modules 1–6.
            </p>
          </div>
          <button
            type="button"
            className={styles.printBtn}
            onClick={() => window.print()}
          >
            Print / Save as PDF
          </button>
        </div>

        <div className={styles.controls}>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search formulas, symbols, or topics..."
            aria-label="Search formulas"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className={styles.filterRow} role="group" aria-label="Filter by module">
            <button
              type="button"
              className={`${styles.filterPill} ${moduleFilter === 'all' ? styles.filterActive : ''}`}
              onClick={() => setModuleFilter('all')}
            >
              All ({allFormulas.length})
            </button>
            {MODULES_META.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`${styles.filterPill} ${moduleFilter === m.id ? styles.filterActive : ''}`}
                onClick={() => setModuleFilter(m.id)}
              >
                M{m.number}
              </button>
            ))}
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          No formulas match your current search or module filter.
        </div>
      ) : (
        <div className={`${styles.grid} print-two-col`}>
          {filtered.map((entry) => (
            <article key={entry.id} className={`${styles.formulaCard} print-card`}>
              <div className={styles.cardMeta}>
                <span>
                  Module {entry.moduleNumber} · {entry.topicTitle}
                </span>
              </div>
              <h2 className={styles.cardTitle}>{entry.name}</h2>

              <div className={styles.mathBox}>
                <SafeBlockMath math={entry.latex} />
              </div>

              {entry.variables.length > 0 && (
                <ul className={styles.varList}>
                  {entry.variables.map((v, idx) => (
                    <li key={idx} className={styles.varItem}>
                      <span className={styles.varSymbol}>
                        <SafeInlineMath math={v.symbol} />
                      </span>
                      <span>
                        <RichMathText text={v.meaning} />
                        {v.unit ? ` (${v.unit})` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className={styles.whenBox}>
                <strong>When to use: </strong>
                <RichMathText text={entry.whenToUse} />
              </div>

              <div className={`${styles.cardActions} no-print`}>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() => handleCopy(entry)}
                >
                  {copiedId === entry.id ? 'Copied!' : 'Copy LaTeX'}
                </button>
                <Link
                  to={`/module/${entry.moduleId}/topic/${entry.topicId}`}
                  className={styles.topicLink}
                >
                  Jump to topic →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormulaSheetPage;
