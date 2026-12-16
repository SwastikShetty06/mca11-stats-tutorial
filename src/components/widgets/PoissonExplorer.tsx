import React, { useMemo, useState } from 'react';
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  binomialPMF,
  poissonCDF,
  poissonPMF,
  poissonStats,
} from '../../lib/stats/distributions';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

interface Preset {
  label: string;
  lambda: number;
  k: number;
  compareBinomial: boolean;
}

const PRESETS: Preset[] = [
  { label: 'Server Requests (λ=4, k=3)', lambda: 4, k: 3, compareBinomial: false },
  { label: 'Rare Errors (λ=1.5, k=2)', lambda: 1.5, k: 2, compareBinomial: true },
  { label: 'Traffic Bursts (λ=8, k=10)', lambda: 8, k: 10, compareBinomial: false },
];

export const PoissonExplorer: React.FC = () => {
  const [lambda, setLambda] = useState(4);
  const [k, setK] = useState(3);
  const [compareBinomial, setCompareBinomial] = useState(false);
  const [approxN, setApproxN] = useState(100);
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const maxK = Math.max(15, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
  const safeK = Math.min(k, maxK);
  const approxP = Math.min(1, lambda / approxN);

  const data = useMemo(
    () =>
      Array.from({ length: maxK + 1 }, (_, x) => ({
        x,
        poisson: Number(poissonPMF(lambda, x).value.toFixed(5)),
        binomial: compareBinomial
          ? Number(binomialPMF(approxN, approxP, x).value.toFixed(5))
          : undefined,
      })),
    [lambda, maxK, compareBinomial, approxN, approxP]
  );

  const pmfRes = useMemo(() => poissonPMF(lambda, safeK), [lambda, safeK]);
  const cdfRes = useMemo(() => poissonCDF(lambda, safeK), [lambda, safeK]);
  const statsRes = useMemo(() => poissonStats(lambda), [lambda]);
  const pGeK = Math.max(0, 1 - (safeK > 0 ? poissonCDF(lambda, safeK - 1).value : 0));

  const applyPreset = (idxStr: string) => {
    setPresetIdx(idxStr);
    if (!idxStr) return;
    const item = PRESETS[Number(idxStr)];
    if (item) {
      setLambda(item.lambda);
      setK(item.k);
      setCompareBinomial(item.compareBinomial);
    }
  };

  const reset = () => {
    setLambda(4);
    setK(3);
    setCompareBinomial(false);
    setApproxN(100);
    setPresetIdx('');
  };

  const steps = [...pmfRes.steps, ...cdfRes.steps, ...statsRes.steps];

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Poisson Distribution Explorer</h3>
          <p className={styles.subtitle}>PMF, cumulative probabilities, and Binomial limit overlay for X ~ Poisson(λ)</p>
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
            <span>Rate (λ)</span>
            <span className={styles.mono}>{lambda.toFixed(1)}</span>
          </span>
          <input
            className={styles.range}
            type="range"
            min={0.1}
            max={20}
            step={0.1}
            value={lambda}
            onChange={(e) => setLambda(Number(e.target.value))}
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
            max={maxK}
            step={1}
            value={safeK}
            onChange={(e) => setK(Number(e.target.value))}
          />
        </label>

        {compareBinomial && (
          <label className={styles.control}>
            <span className={styles.controlLabel}>
              <span>Binomial n (p = λ/n = {approxP.toFixed(3)})</span>
              <span className={styles.mono}>{approxN}</span>
            </span>
            <input
              className={styles.range}
              type="range"
              min={Math.max(25, Math.ceil(lambda) + 1)}
              max={300}
              step={5}
              value={approxN}
              onChange={(e) => setApproxN(Number(e.target.value))}
            />
          </label>
        )}
      </div>

      <div className={styles.toggleRow}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={compareBinomial}
            onChange={(e) => setCompareBinomial(e.target.checked)}
          />
          <span>Poisson as limit of Binomial (n large, p small, np = λ)</span>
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
          <div className={styles.statLabel}>Mean = Variance (λ)</div>
          <div className={styles.statValue}>{statsRes.value.mean.toFixed(2)}</div>
        </div>
      </div>

      <div
        className={styles.chartBox}
        role="img"
        aria-label={`Poisson PMF chart for lambda=${lambda.toFixed(1)} highlighting k=${safeK}`}
      >
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="x" stroke="var(--text-muted)" fontSize={12} />
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip />
            <Bar dataKey="poisson" name="Poisson P(X=x)" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.x}
                  fill={entry.x === safeK ? 'var(--accent)' : 'var(--primary)'}
                />
              ))}
            </Bar>
            {compareBinomial && (
              <Line
                type="monotone"
                dataKey="binomial"
                name={`Binomial(${approxN}, ${approxP.toFixed(3)})`}
                stroke="var(--warn)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            )}
          </ComposedChart>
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

export default PoissonExplorer;
