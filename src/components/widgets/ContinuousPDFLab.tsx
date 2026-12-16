import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import {
  continuousCDF,
  continuousVariance,
  simpsonIntegrate,
} from '../../lib/stats/randomVariables';
import styles from './M34Widget.module.css';

interface PDFPreset {
  id: string;
  label: string;
  latex: string;
  min: number;
  max: number;
  defA: number;
  defB: number;
  fn: (x: number) => number;
}

const PRESETS: PDFPreset[] = [
  { id: 'linear', label: 'f(x) = 0.5x on [0, 2]', latex: 'f(x) = 0.5x,\\; x \\in [0, 2]', min: 0, max: 2, defA: 0.5, defB: 1.5, fn: (x) => (x >= 0 && x <= 2 ? 0.5 * x : 0) },
  { id: 'cubic', label: 'f(x) = 3x² on [0, 1]', latex: 'f(x) = 3x^2,\\; x \\in [0, 1]', min: 0, max: 1, defA: 0.2, defB: 0.8, fn: (x) => (x >= 0 && x <= 1 ? 3 * x * x : 0) },
  { id: 'beta', label: 'f(x) = 6x(1-x) on [0, 1]', latex: 'f(x) = 6x(1-x),\\; x \\in [0, 1]', min: 0, max: 1, defA: 0.25, defB: 0.75, fn: (x) => (x >= 0 && x <= 1 ? 6 * x * (1 - x) : 0) },
  { id: 'exp', label: 'Exponential (λ=1) on [0, 5]', latex: 'f(x) = e^{-x},\\; x \\ge 0', min: 0, max: 5, defA: 0.5, defB: 2.0, fn: (x) => (x >= 0 ? Math.exp(-x) : 0) },
];

const fmt = (n: number) => Number(n.toFixed(4)).toString();

export const ContinuousPDFLab: React.FC = () => {
  const [presetId, setPresetId] = useState('beta');
  const [a, setA] = useState(0.25);
  const [b, setB] = useState(0.75);
  const [showSteps, setShowSteps] = useState(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[2];
  const low = Math.max(preset.min, Math.min(a, b));
  const high = Math.min(preset.max, Math.max(a, b));

  const probAB = useMemo(() => simpsonIntegrate(preset.fn, low, high, 120), [preset, low, high]);
  const varRes = useMemo(() => continuousVariance(preset.fn, preset.min, preset.max, 120), [preset]);
  const cdfB = useMemo(() => continuousCDF(preset.fn, preset.min, high, 120), [preset, high]);

  const applyPreset = (id: string) => {
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setPresetId(id);
    setA(f.defA);
    setB(f.defB);
  };

  const reset = () => applyPreset('beta');

  const W = 320;
  const H = 175;
  const pad = 28;
  const N = 80;
  const xs = Array.from({ length: N + 1 }, (_, i) => preset.min + (i / N) * (preset.max - preset.min));
  const ys = xs.map((x) => preset.fn(x));
  const maxY = Math.max(1, ...ys) * 1.12;
  const toX = (x: number) => pad + ((x - preset.min) / (preset.max - preset.min)) * (W - 2 * pad);
  const toY = (y: number) => H - pad - (y / maxY) * (H - 2 * pad);

  const pdfPath = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(ys[i]).toFixed(1)}`).join(' ');
  const shadeXs = xs.filter((x) => x >= low && x <= high);
  const shadePoints = [low, ...shadeXs, high];
  const shadePath =
    `M${toX(low).toFixed(1)},${toY(0).toFixed(1)} ` +
    shadePoints.map((x) => `L${toX(x).toFixed(1)},${toY(preset.fn(x)).toFixed(1)}`).join(' ') +
    ` L${toX(high).toFixed(1)},${toY(0).toFixed(1)} Z`;

  const cdfPath = xs
    .map((x, i) => {
      const val = i === 0 ? 0 : simpsonIntegrate(preset.fn, preset.min, x, 40);
      return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${(H - pad - Math.min(1, val) * (H - 2 * pad)).toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Continuous PDF &amp; CDF Lab</h3>
        <div className={styles.toolbar}>
          <select
            aria-label="Use example"
            className={styles.select}
            value={presetId}
            onChange={(e) => applyPreset(e.target.value)}
          >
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

      <div className={styles.controls}>
        <label className={styles.field}>
          <span>Lower bound a: {fmt(low)}</span>
          <input aria-label="Lower bound a" type="range" min={preset.min} max={preset.max} step={0.05} value={a} onChange={(e) => setA(parseFloat(e.target.value))} />
        </label>
        <label className={styles.field}>
          <span>Upper bound b: {fmt(high)}</span>
          <input aria-label="Upper bound b" type="range" min={preset.min} max={preset.max} step={0.05} value={b} onChange={(e) => setB(parseFloat(e.target.value))} />
        </label>
      </div>

      <div className={styles.split}>
        <div className={styles.svgWrap}>
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" aria-label={`PDF curve for ${preset.label} with shaded area from ${fmt(low)} to ${fmt(high)}`}>
            <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--border)" strokeWidth="1.5" />
            <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--border)" strokeWidth="1.5" />
            <path d={shadePath} fill="rgba(79, 70, 229, 0.32)" />
            <path d={pdfPath} fill="none" stroke="var(--primary)" strokeWidth="2.5" />
            <text x={W / 2} y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">PDF f(x)</text>
          </svg>
        </div>
        <div className={styles.svgWrap}>
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" aria-label={`CDF curve F(x) for ${preset.label}`}>
            <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--border)" strokeWidth="1.5" />
            <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--border)" strokeWidth="1.5" />
            <path d={cdfPath} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            <text x={W / 2} y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">CDF F(x)</text>
          </svg>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}><div className={styles.statLabel}>P({fmt(low)} &lt; X &lt; {fmt(high)})</div><div className={styles.statValue}>{fmt(probAB)}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>E(X)</div><div className={styles.statValue}>{fmt(varRes.value.mean)}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>Var(X)</div><div className={styles.statValue}>{fmt(varRes.value.variance)}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>F({fmt(high)})</div><div className={styles.statValue}>{fmt(cdfB.value)}</div></div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          <div className={styles.stepItem}>
            <div className={styles.stepLabel}>Shaded Probability Integral</div>
            <BlockMath math={`P(${fmt(low)} < X < ${fmt(high)}) = \\int_{${fmt(low)}}^{${fmt(high)}} f(x)\\,dx \\approx ${fmt(probAB)}`} />
            <div className={styles.stepNote}>{preset.latex}</div>
          </div>
          {[...varRes.steps, ...cdfB.steps].map((s, i) => (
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
