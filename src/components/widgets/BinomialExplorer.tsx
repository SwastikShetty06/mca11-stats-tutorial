import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { binomialCDF, binomialPMF, binomialStats } from '../../lib/stats/distributions';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

interface Preset {
  label: string;
  n: number;
  p: number;
  k: number;
}

const PRESETS: Preset[] = [
  { label: 'Fair Coin (n=10, p=0.5, k=6)', n: 10, p: 0.5, k: 6 },
  { label: 'Packet Loss (n=20, p=0.1, k=2)', n: 20, p: 0.1, k: 2 },
  { label: 'Server Pass Rate (n=15, p=0.8, k=12)', n: 15, p: 0.8, k: 12 },
  { label: 'Defective Chips (n=8, p=0.25, k=3)', n: 8, p: 0.25, k: 3 },
];

export const BinomialExplorer: React.FC = () => {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [k, setK] = useState(5);
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const safeK = Math.min(k, n);
  const q = Number((1 - p).toFixed(4));

  const data = useMemo(
    () =>
      Array.from({ length: n + 1 }, (_, x) => ({
        x,
        prob: Number(binomialPMF(n, p, x).value.toFixed(5)),
      })),
    [n, p]
  );

  const pmfRes = useMemo(() => binomialPMF(n, p, safeK), [n, p, safeK]);
  const cdfRes = useMemo(() => binomialCDF(n, p, safeK), [n, p, safeK]);
  const statsRes = useMemo(() => binomialStats(n, p), [n, p]);
  const pGeK = Math.max(0, 1 - (safeK > 0 ? binomialCDF(n, p, safeK - 1).value : 0));

  const applyPreset = (idxStr: string) => {
    setPresetIdx(idxStr);
    if (!idxStr) return;
    const item = PRESETS[Number(idxStr)];
    if (item) {
      setN(item.n);
      setP(item.p);
      setK(item.k);
    }
  };

  const reset = () => {
    setN(10);
    setP(0.5);
    setK(5);
    setPresetIdx('');
  };

  const steps = [...pmfRes.steps, ...cdfRes.steps, ...statsRes.steps];

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Binomial Distribution Explorer</h3>
          <p className={styles.subtitle}>PMF, cumulative probabilities, and moments for X ~ B(n, p)</p>
        </div>
        <div className={styles.toolbar}>
          <select
            className={styles.select}
            aria-label="Use example preset"
            value={presetIdx}
            onChange={(e) => applyPreset(e.target.value)}
          >
            <option value="">Use example...</option>
            {PRESETS.map((pr, i) => (
              <option key={pr.label} value={i}>
                {pr.label}
              </option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={reset}>
            Reset
          </button>
          <button
            type="button"
            className={styles.btn}
            onClick={() => setShowSteps((s) => !s)}
          >
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span className={styles.controlLabel}>
            <span>Trials (n)</span>
            <span className={styles.mono}>{n}</span>
          </span>
          <input
            className={styles.range}
            type="range"
            min={1}
            max={50}
            step={1}
            value={n}
            onChange={(e) => {
              const nextN = Number(e.target.value);
              setN(nextN);
              if (k > nextN) setK(nextN);
            }}
          />
        </label>

        <label className={styles.control}>
          <span className={styles.controlLabel}>
            <span>Success Prob (p)</span>
            <span className={styles.mono}>{p.toFixed(2)}</span>
          </span>
          <input
            className={styles.range}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
          />
        </label>

        <label className={styles.control}>
          <span className={styles.controlLabel}>
            <span>Target k</span>
            <span className={styles.mono}>{safeK}</span>
          </span>
          <input
            className={styles.range}
            type="range"
            min={0}
            max={n}
            step={1}
            value={safeK}
            onChange={(e) => setK(Number(e.target.value))}
          />
        </label>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(X = {safeK})</div>
          <div className={styles.statValue}>{pmfRes.value.toFixed(4)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(X ≤ {safeK})</div>
          <div className={styles.statValue}>{cdfRes.value.toFixed(4)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(X ≥ {safeK})</div>
          <div className={styles.statValue}>{pGeK.toFixed(4)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Mean (np)</div>
          <div className={styles.statValue}>{statsRes.value.mean.toFixed(3)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Variance (npq)</div>
          <div className={styles.statValue}>{statsRes.value.variance.toFixed(3)}</div>
        </div>
      </div>

      <div className={styles.chartBox}>
        <SafeBlockMath
          math={`P(X = ${safeK}) = \\binom{${n}}{${safeK}} (${p.toFixed(2)})^{${safeK}} (${q.toFixed(2)})^{${n - safeK}} = ${pmfRes.value.toFixed(5)}`}
        />
      </div>

      <div
        className={styles.chartBox}
        role="img"
        aria-label={`Binomial PMF bar chart for n=${n}, p=${p.toFixed(2)}, highlighting k=${safeK}`}
      >
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="x" stroke="var(--text-muted)" fontSize={12} />
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip />
            <Bar dataKey="prob" name="P(X = x)" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.x}
                  fill={entry.x === safeK ? 'var(--accent)' : 'var(--primary)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {steps.map((st, i) => (
            <div key={i} className={styles.stepItem}>
              <div className={styles.stepLabel}>{st.label}</div>
              <SafeBlockMath math={st.latex} />
              <div className={styles.stepNote}>{st.note}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default BinomialExplorer;
