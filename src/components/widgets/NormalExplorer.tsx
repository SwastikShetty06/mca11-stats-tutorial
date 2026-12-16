import React, { useMemo, useState } from 'react';
import {
  normalCDF,
  normalIntervalProb,
  normalPDF,
  standardiseZ,
} from '../../lib/stats/distributions';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

const PRESETS = [
  { label: 'Standard Normal (μ=0, σ=1, [-1, 1])', mu: 0, sigma: 1, a: -1, b: 1 },
  { label: 'IQ Scores (μ=100, σ=15, [85, 130])', mu: 100, sigma: 15, a: 85, b: 130 },
  { label: 'Exam Scores (μ=70, σ=10, [60, 85])', mu: 70, sigma: 10, a: 60, b: 85 },
];

const Z_LOOKUP = [-2.5, -2, -1.96, -1.645, -1, 0, 1, 1.645, 1.96, 2, 2.5];

export const NormalExplorer: React.FC = () => {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [a, setA] = useState(-1);
  const [b, setB] = useState(1);
  const [showEmpirical, setShowEmpirical] = useState(true);
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const low = Math.min(a, b);
  const high = Math.max(a, b);
  const minX = mu - 4 * sigma;
  const maxX = mu + 4 * sigma;

  const intervalRes = useMemo(
    () => normalIntervalProb(low, high, mu, sigma),
    [low, high, mu, sigma]
  );
  const zLow = useMemo(() => standardiseZ(low, mu, sigma), [low, mu, sigma]);
  const zHigh = useMemo(() => standardiseZ(high, mu, sigma), [high, mu, sigma]);

  const W = 560;
  const H = 200;
  const padX = 24;
  const baseY = 170;
  const plotW = W - 2 * padX;
  const maxPdf = normalPDF(mu, mu, sigma).value;
  const toX = (x: number) => padX + ((x - minX) / (maxX - minX)) * plotW;
  const toY = (y: number) => baseY - (y / maxPdf) * 135;

  const { curvePath, shadePath } = useMemo(() => {
    const pts: string[] = [];
    const shade: string[] = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = minX + (i / steps) * (maxX - minX);
      const px = toX(x);
      const py = toY(normalPDF(x, mu, sigma).value);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      if (x >= low && x <= high) {
        if (shade.length === 0) shade.push(`M ${px.toFixed(1)} ${baseY}`);
        shade.push(`L ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
    }
    if (shade.length > 0) {
      shade.push(`L ${toX(Math.min(high, maxX)).toFixed(1)} ${baseY} Z`);
    }
    return { curvePath: pts.join(' '), shadePath: shade.join(' ') };
  }, [minX, maxX, mu, sigma, low, high]);

  const applyPreset = (idxStr: string) => {
    setPresetIdx(idxStr);
    if (!idxStr) return;
    const p = PRESETS[Number(idxStr)];
    if (p) {
      setMu(p.mu);
      setSigma(p.sigma);
      setA(p.a);
      setB(p.b);
    }
  };

  const reset = () => {
    setMu(0);
    setSigma(1);
    setA(-1);
    setB(1);
    setPresetIdx('');
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Normal Distribution &amp; Z-Explorer</h3>
          <p className={styles.subtitle}>Area under N(μ, σ²), Z-scores, 68-95-99.7 rule &amp; Φ(z) table</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            {PRESETS.map((p, i) => (<option key={p.label} value={i}>{p.label}</option>))}
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>{showSteps ? 'Hide steps' : 'Show steps'}</button>
        </div>
      </div>

      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Mean (μ)</span><span className={styles.mono}>{mu}</span></span>
          <input className={styles.range} type="range" min={-50} max={150} step={1} value={mu} onChange={(e) => { const nextMu = Number(e.target.value); const d = nextMu - mu; setMu(nextMu); setA(Number((a + d).toFixed(2))); setB(Number((b + d).toFixed(2))); }} />
        </label>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Std Dev (σ)</span><span className={styles.mono}>{sigma}</span></span>
          <input className={styles.range} type="range" min={0.5} max={30} step={0.5} value={sigma} onChange={(e) => setSigma(Number(e.target.value))} />
        </label>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Bound a (z₁={zLow.value.toFixed(2)})</span><span className={styles.mono}>{a.toFixed(1)}</span></span>
          <input className={styles.range} type="range" min={minX} max={maxX} step={sigma / 10} value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Bound b (z₂={zHigh.value.toFixed(2)})</span><span className={styles.mono}>{b.toFixed(1)}</span></span>
          <input className={styles.range} type="range" min={minX} max={maxX} step={sigma / 10} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.toggleRow}>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" checked={showEmpirical} onChange={(e) => setShowEmpirical(e.target.checked)} />
          <span>Show 68–95–99.7 Empirical Rule markers</span>
        </label>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}><div className={styles.statLabel}>P({low.toFixed(1)} ≤ X ≤ {high.toFixed(1)})</div><div className={styles.statValue}>{(intervalRes.value * 100).toFixed(2)}%</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>z₁ / z₂</div><div className={styles.statValue}>{zLow.value.toFixed(2)} / {zHigh.value.toFixed(2)}</div></div>
        <div className={styles.statCard}><div className={styles.statLabel}>Standard Normal</div><div className={styles.statValue}>μ=0, σ=1, Mean=Med=Mode</div></div>
      </div>

      <div className={styles.chartBox}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className={styles.svgChart}
          role="img"
          aria-label={`Normal distribution curve with mean ${mu} and standard deviation ${sigma}, shaded between ${low.toFixed(1)} and ${high.toFixed(1)}`}
        >
          {shadePath && <path d={shadePath} fill="var(--primary)" fillOpacity={0.3} />}
          <path d={curvePath} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
          <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="var(--border)" strokeWidth={1.5} />
          {showEmpirical &&
            [-3, -2, -1, 0, 1, 2, 3].map((k) => {
              const xPos = toX(mu + k * sigma);
              return (
                <g key={k}>
                  <line x1={xPos} y1={baseY - 6} x2={xPos} y2={baseY + 6} stroke="var(--text-muted)" />
                  <text x={xPos} y={baseY + 18} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                    {k === 0 ? 'μ' : `${k > 0 ? '+' : ''}${k}σ`}
                  </text>
                </g>
              );
            })}
        </svg>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>z</th>
              {Z_LOOKUP.map((zv) => (
                <th key={zv}>{zv}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Φ(z)</th>
              {Z_LOOKUP.map((zv) => (
                <td key={zv} className={styles.mono}>
                  {normalCDF(zv, 0, 1).value.toFixed(4)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {intervalRes.steps.map((st, i) => (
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

export default NormalExplorer;
