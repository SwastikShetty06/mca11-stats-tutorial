import React, { useMemo, useState } from 'react';
import { spearmanRank } from '../../lib/stats/correlation';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

interface PairRow { x: number; y: number }

const PRESETS: Record<string, PairRow[]> = {
  'With Ties (Exam Ranks)': [
    { x: 68, y: 72 }, { x: 75, y: 80 }, { x: 75, y: 76 }, { x: 82, y: 80 },
    { x: 90, y: 92 }, { x: 60, y: 65 },
  ],
  'Perfect Positive': [
    { x: 10, y: 20 }, { x: 20, y: 35 }, { x: 30, y: 50 }, { x: 40, y: 65 }, { x: 50, y: 80 },
  ],
  'Negative Correlation': [
    { x: 12, y: 90 }, { x: 24, y: 75 }, { x: 36, y: 60 }, { x: 48, y: 40 }, { x: 60, y: 25 },
  ],
};

const fmt = (n: number) =>
  Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—';

export const SpearmanRankTable: React.FC = () => {
  const [preset, setPreset] = useState<string>('With Ties (Exam Ranks)');
  const [rows, setRows] = useState<PairRow[]>(PRESETS['With Ties (Exam Ranks)']);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const result = useMemo(() => {
    const xs = rows.map((r) => r.x);
    const ys = rows.map((r) => r.y);
    if (xs.some((v) => !Number.isFinite(v)) || ys.some((v) => !Number.isFinite(v))) {
      return { error: 'All X and Y entries must be valid numbers.' };
    }
    try {
      const res = spearmanRank(xs, ys);
      const tableRows = rows.map((r, i) => {
        const rx = res.value.ranksX[i];
        const ry = res.value.ranksY[i];
        const d = rx - ry;
        return { ...r, rx, ry, d, d2: d * d };
      });
      return { ...res.value, tableRows, steps: res.steps };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Calculation error' };
    }
  }, [rows]);

  const handlePreset = (key: string) => {
    setPreset(key);
    if (PRESETS[key]) setRows(PRESETS[key].map((r) => ({ ...r })));
  };

  const handleReset = () => {
    handlePreset('With Ties (Exam Ranks)');
    setShowSteps(false);
  };

  return (
    <section className={styles.widget} aria-label="Spearman Rank Correlation Table">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Spearman Rank Correlation Table</h3>
          <p className={styles.subtitle}>
            Enter X and Y columns to auto-assign average ranks, tie corrections, and ρ.
          </p>
        </div>
        <div className={styles.controls}>
          <select
            className={styles.select}
            aria-label="Use example preset"
            value={preset}
            onChange={(e) => handlePreset(e.target.value)}
          >
            {Object.keys(PRESETS).map((k) => (
              <option key={k} value={k}>Use example: {k}</option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      <div className={styles.tableWrap} aria-label="Spearman rank calculation table">
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>X</th>
              <th>Y</th>
              <th>Rₓ</th>
              <th>Rᵧ</th>
              <th>d = Rₓ − Rᵧ</th>
              <th>d²</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const comp = !('error' in result) ? result.tableRows[i] : null;
              return (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>
                    <input
                      type="number"
                      className={styles.cellInput}
                      aria-label={`X row ${i + 1}`}
                      value={row.x}
                      onChange={(e) =>
                        setRows(rows.map((r, idx) => (idx === i ? { ...r, x: Number(e.target.value) } : r)))
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className={styles.cellInput}
                      aria-label={`Y row ${i + 1}`}
                      value={row.y}
                      onChange={(e) =>
                        setRows(rows.map((r, idx) => (idx === i ? { ...r, y: Number(e.target.value) } : r)))
                      }
                    />
                  </td>
                  <td>{comp ? fmt(comp.rx) : '—'}</td>
                  <td>{comp ? fmt(comp.ry) : '—'}</td>
                  <td>{comp ? fmt(comp.d) : '—'}</td>
                  <td>{comp ? fmt(comp.d2) : '—'}</td>
                  <td>
                    <button
                      type="button"
                      className={styles.btn}
                      disabled={rows.length <= 2}
                      onClick={() => setRows(rows.filter((_, idx) => idx !== i))}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.row}>
        <button
          type="button"
          className={styles.btn}
          onClick={() => setRows([...rows, { x: 50, y: 50 }])}
        >
          + Add pair
        </button>
      </div>

      {'error' in result ? (
        <div className={styles.errorBox}>{result.error}</div>
      ) : (
        <>
          <div className={styles.statGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Spearman ρ</div>
              <div className={styles.statValue}>{fmt(result.rho)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Σd²</div>
              <div className={styles.statValue}>{fmt(result.dSquaredSum)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Tie Correction CF</div>
              <div className={styles.statValue}>{fmt(result.correctionFactor)}</div>
              <div className={styles.statSub}>
                {result.hasTies ? 'Σ m(m²−1)/12 applied' : 'No ties'}
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Pairs (n)</div>
              <div className={styles.statValue}>{rows.length}</div>
            </div>
          </div>

          <div className={styles.stepsWrap}>
            <button
              type="button"
              className={styles.stepsToggle}
              aria-expanded={showSteps}
              onClick={() => setShowSteps((s) => !s)}
            >
              <span>Show steps ({result.steps.length})</span>
              <span>{showSteps ? '▲' : '▼'}</span>
            </button>
            {showSteps && (
              <div className={styles.stepsList}>
                {result.steps.map((s, idx) => (
                  <div key={idx} className={styles.stepItem}>
                    <div className={styles.stepLabel}>{s.label}</div>
                    <SafeBlockMath math={s.latex} />
                    <div className={styles.stepNote}>{s.note}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default SpearmanRankTable;
