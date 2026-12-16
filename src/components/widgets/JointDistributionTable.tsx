import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import { jointDiscreteAnalysis } from '../../lib/stats/randomVariables';
import styles from './M34Widget.module.css';

interface JointPreset {
  id: string;
  label: string;
  xs: number[];
  ys: number[];
  table: number[][];
}

const PRESETS: JointPreset[] = [
  { id: 'indep2', label: '2×2 Independent', xs: [0, 1], ys: [0, 1], table: [[0.12, 0.28], [0.18, 0.42]] },
  { id: 'dep3', label: '3×3 Dependent', xs: [0, 1, 2], ys: [0, 1, 2], table: [[0.1, 0.1, 0.05], [0.1, 0.2, 0.1], [0.05, 0.1, 0.2]] },
  { id: 'indep3', label: '3×3 Independent', xs: [1, 2, 3], ys: [1, 2, 3], table: [[0.04, 0.1, 0.06], [0.1, 0.25, 0.15], [0.06, 0.15, 0.09]] },
];

const fmt = (n: number) => Number(n.toFixed(4)).toString();

export const JointDistributionTable: React.FC = () => {
  const [presetId, setPresetId] = useState('dep3');
  const [xs, setXs] = useState(PRESETS[1].xs);
  const [ys, setYs] = useState(PRESETS[1].ys);
  const [table, setTable] = useState(PRESETS[1].table);
  const [condRow, setCondRow] = useState(0);
  const [showSteps, setShowSteps] = useState(true);

  const total = table.flat().reduce((acc, v) => acc + v, 0);
  const validSum = Math.abs(total - 1) <= 1e-3 && table.flat().every((v) => v >= 0);

  const analysis = useMemo(
    () => (validSum ? jointDiscreteAnalysis(xs, ys, table, 1e-3) : null),
    [validSum, xs, ys, table],
  );

  const applyPreset = (id: string) => {
    setPresetId(id);
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setXs([...f.xs]);
    setYs([...f.ys]);
    setTable(f.table.map((r) => [...r]));
    setCondRow(0);
  };

  const reset = () => applyPreset('dep3');

  const updateCell = (i: number, j: number, val: number) => {
    const safe = Math.max(0, Number.isFinite(val) ? val : 0);
    setTable((prev) => prev.map((r, ri) => (ri === i ? r.map((c, ci) => (ci === j ? safe : c)) : r)));
  };

  const rowMarginals = table.map((r) => r.reduce((a, b) => a + b, 0));
  const colMarginals = ys.map((_, j) => table.reduce((a, r) => a + r[j], 0));
  const condDenom = rowMarginals[condRow] ?? 0;

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Joint Distribution &amp; Independence Table</h3>
        <div className={styles.toolbar}>
          <select
            aria-label="Use example"
            className={styles.select}
            value={presetId}
            onChange={(e) => applyPreset(e.target.value)}
          >
            <option value="">Use example...</option>
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button
            type="button"
            className={`${styles.btn} ${showSteps ? styles.btnActive : ''}`}
            onClick={() => setShowSteps((s) => !s)}
          >
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.svgWrap} role="region" aria-label="Editable joint probability distribution table">
        <table className={styles.table}>
          <thead>
            <tr>
              <th>X \ Y</th>
              {ys.map((y) => <th key={y}>y = {y}</th>)}
              <th>p_X(x)</th>
            </tr>
          </thead>
          <tbody>
            {xs.map((x, i) => (
              <tr key={x}>
                <th>x = {x}</th>
                {ys.map((y, j) => {
                  const check = analysis?.value.cellChecks[i * ys.length + j];
                  const mismatch = check && !check.independent;
                  return (
                    <td key={y} className={mismatch ? styles.cellHighlight : ''}>
                      <input
                        aria-label={`P(X=${x}, Y=${y})`}
                        type="number"
                        min={0}
                        max={1}
                        step={0.01}
                        className={styles.numInput}
                        value={table[i][j]}
                        onChange={(e) => updateCell(i, j, parseFloat(e.target.value))}
                      />
                      {check && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          pX·pY={fmt(check.marginalProduct)}
                        </div>
                      )}
                    </td>
                  );
                })}
                <td><strong>{fmt(rowMarginals[i])}</strong></td>
              </tr>
            ))}
            <tr>
              <th>p_Y(y)</th>
              {colMarginals.map((m, j) => <td key={j}><strong>{fmt(m)}</strong></td>)}
              <td>
                <span className={validSum ? styles.badgeOk : styles.badgeWarn}>
                  Σ={fmt(total)}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.controls}>
        <label className={styles.fieldRow}>
          Conditional P(Y | X = x):
          <select aria-label="Condition on X" className={styles.select} value={condRow} onChange={(e) => setCondRow(Number(e.target.value))}>
            {xs.map((x, i) => <option key={x} value={i}>X = {x}</option>)}
          </select>
        </label>
        <div className={styles.toolbar}>
          {ys.map((y, j) => (
            <span key={y} className={styles.statCard} style={{ padding: '4px 10px' }}>
              P(Y={y}|X={xs[condRow]}) = {condDenom > 0 ? fmt(table[condRow][j] / condDenom) : '—'}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}><div className={styles.statLabel}>E(XY)</div><div className={styles.statValue}>{analysis ? fmt(analysis.value.exy) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>Cov(X, Y)</div><div className={styles.statValue}>{analysis ? fmt(analysis.value.cov) : '—'}</div></div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Independence</div>
          <div className={styles.statValue}>
            {analysis ? (analysis.value.isIndependent ? 'Independent' : 'Dependent (highlighted)') : 'Invalid sum'}
          </div>
        </div>
      </div>

      {showSteps && analysis && (
        <div className={styles.stepsPanel}>
          {analysis.steps.map((s, i) => (
            <div key={i} className={styles.stepItem}>
              <div className={styles.stepLabel}>{s.label}</div>
              <BlockMath math={s.latex} />
              <div className={styles.stepNote}>{s.note}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
