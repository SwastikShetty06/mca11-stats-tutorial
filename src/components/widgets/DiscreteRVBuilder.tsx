import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  discreteExpectation,
  linearTransformEV,
  validateDiscretePMF,
} from '../../lib/stats/randomVariables';
import styles from './M34Widget.module.css';

interface RVPreset {
  id: string;
  label: string;
  rows: { x: number; p: number }[];
  a: number;
  b: number;
}

const PRESETS: RVPreset[] = [
  { id: 'die', label: 'Fair 6-Sided Die', rows: [1, 2, 3, 4, 5, 6].map((x) => ({ x, p: Number((1 / 6).toFixed(4)) })), a: 2, b: 3 },
  { id: 'coins', label: 'Heads in 3 Coin Tosses', rows: [{ x: 0, p: 0.125 }, { x: 1, p: 0.375 }, { x: 2, p: 0.375 }, { x: 3, p: 0.125 }], a: 10, b: -5 },
  { id: 'skewed', label: 'Skewed Discrete PMF', rows: [{ x: 1, p: 0.1 }, { x: 2, p: 0.2 }, { x: 4, p: 0.4 }, { x: 8, p: 0.3 }], a: 3, b: 1 },
];

const fmt = (n: number) => Number(n.toFixed(4)).toString();

export const DiscreteRVBuilder: React.FC = () => {
  const [presetId, setPresetId] = useState('coins');
  const [rows, setRows] = useState(PRESETS[1].rows);
  const [a, setA] = useState(10);
  const [b, setB] = useState(-5);
  const [showSteps, setShowSteps] = useState(true);

  const values = rows.map((r) => r.x);
  const probs = rows.map((r) => r.p);
  const valRes = useMemo(() => validateDiscretePMF(values, probs, 1e-3), [values, probs]);
  const expRes = useMemo(
    () => (valRes.value.valid ? discreteExpectation(values, probs, false) : null),
    [valRes.value.valid, values, probs],
  );
  const linRes = useMemo(
    () => (expRes ? linearTransformEV(expRes.value.mean, expRes.value.variance, a, b) : null),
    [expRes, a, b],
  );

  const applyPreset = (id: string) => {
    setPresetId(id);
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setRows(f.rows.map((r) => ({ ...r })));
    setA(f.a);
    setB(f.b);
  };

  const reset = () => applyPreset('coins');

  const updateRow = (idx: number, field: 'x' | 'p', val: number) => {
    const safe = Number.isFinite(val) ? val : 0;
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: safe } : r)));
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Discrete Random Variable Builder</h3>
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

      <div className={styles.split}>
        <div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>x</th>
                <th>P(X = x)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>
                    <input
                      aria-label={`x value row ${i + 1}`}
                      type="number"
                      step={1}
                      className={styles.numInput}
                      value={r.x}
                      onChange={(e) => updateRow(i, 'x', parseFloat(e.target.value))}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`P(x) row ${i + 1}`}
                      type="number"
                      min={0}
                      max={1}
                      step={0.05}
                      className={styles.numInput}
                      value={r.p}
                      onChange={(e) => updateRow(i, 'p', parseFloat(e.target.value))}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className={styles.btn}
                      disabled={rows.length <= 1}
                      onClick={() => setRows((prev) => prev.filter((_, idx) => idx !== i))}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.toolbar} style={{ marginTop: 8 }}>
            <button
              type="button"
              className={styles.btn}
              onClick={() => setRows((prev) => [...prev, { x: (prev[prev.length - 1]?.x ?? 0) + 1, p: 0 }])}
            >
              + Add Row
            </button>
            <span className={valRes.value.valid ? styles.badgeOk : styles.badgeWarn}>
              Sum P = {fmt(valRes.value.sum)} {valRes.value.valid ? '(Valid PMF)' : '(Must = 1, P >= 0)'}
            </span>
          </div>
        </div>

        <div className={styles.svgWrap} role="region" aria-label="Discrete probability mass function bar chart">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="x" stroke="var(--text-muted)" />
              <YAxis domain={[0, 1]} stroke="var(--text-muted)" />
              <Tooltip />
              <Bar dataKey="p" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.controls}>
        <label className={styles.fieldRow}>
          a:
          <input aria-label="Linear scale a" type="number" step={1} className={styles.numInput} value={a} onChange={(e) => setA(parseFloat(e.target.value) || 0)} />
        </label>
        <label className={styles.fieldRow}>
          b:
          <input aria-label="Linear shift b" type="number" step={1} className={styles.numInput} value={b} onChange={(e) => setB(parseFloat(e.target.value) || 0)} />
        </label>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}><div className={styles.statLabel}>E(X)</div><div className={styles.statValue}>{expRes ? fmt(expRes.value.mean) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>E(X²)</div><div className={styles.statValue}>{expRes ? fmt(expRes.value.ex2) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>Var(X)</div><div className={styles.statValue}>{expRes ? fmt(expRes.value.variance) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>SD(X)</div><div className={styles.statValue}>{expRes ? fmt(expRes.value.sd) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>E({a}X + {b})</div><div className={styles.statValue}>{linRes ? fmt(linRes.value.mean) : '—'}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>Var({a}X + {b})</div><div className={styles.statValue}>{linRes ? fmt(linRes.value.variance) : '—'}</div></div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {[...valRes.steps, ...(expRes ? expRes.steps : []), ...(linRes ? linRes.steps : [])].map((s, i) => (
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
