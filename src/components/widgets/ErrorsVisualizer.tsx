import React, { useMemo, useState } from 'react';
import { normalCDF, normalPDF } from '../../lib/stats/distributions';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

const PRESETS = [
  { label: 'Balanced (μ₀=0, μ₁=2, SE=1, c=1.645)', mu0: 0, mu1: 2, se: 1, crit: 1.645 },
  { label: 'High Power (μ₀=0, μ₁=3.2, SE=1, c=1.645)', mu0: 0, mu1: 3.2, se: 1, crit: 1.645 },
  { label: 'Strict α=0.01 (μ₀=0, μ₁=2.5, SE=1, c=2.326)', mu0: 0, mu1: 2.5, se: 1, crit: 2.326 },
];

export const ErrorsVisualizer: React.FC = () => {
  const [mu0, setMu0] = useState(0);
  const [mu1, setMu1] = useState(2);
  const [se, setSe] = useState(1);
  const [crit, setCrit] = useState(1.645);
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const alpha = 1 - normalCDF(crit, mu0, se).value;
  const beta = normalCDF(crit, mu1, se).value;
  const power = 1 - beta;

  const minX = Math.min(mu0, mu1) - 3.5 * se;
  const maxX = Math.max(mu0, mu1) + 3.5 * se;
  const W = 560;
  const H = 210;
  const padX = 24;
  const baseY = 180;
  const maxY = normalPDF(mu0, mu0, se).value;
  const toX = (x: number) => padX + ((x - minX) / (maxX - minX)) * (W - 2 * padX);
  const toY = (y: number) => baseY - (y / maxY) * 140;

  const paths = useMemo(() => {
    const c0: string[] = [];
    const c1: string[] = [];
    const alphaShade: string[] = [];
    const betaShade: string[] = [];
    const steps = 130;
    for (let i = 0; i <= steps; i++) {
      const x = minX + (i / steps) * (maxX - minX);
      const px = toX(x);
      const py0 = toY(normalPDF(x, mu0, se).value);
      const py1 = toY(normalPDF(x, mu1, se).value);
      c0.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py0.toFixed(1)}`);
      c1.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py1.toFixed(1)}`);
      if (x >= crit) {
        if (alphaShade.length === 0) alphaShade.push(`M ${px.toFixed(1)} ${baseY}`);
        alphaShade.push(`L ${px.toFixed(1)} ${py0.toFixed(1)}`);
      }
      if (x <= crit) {
        if (betaShade.length === 0) betaShade.push(`M ${px.toFixed(1)} ${baseY}`);
        betaShade.push(`L ${px.toFixed(1)} ${py1.toFixed(1)}`);
      }
    }
    if (alphaShade.length > 0) alphaShade.push(`L ${toX(maxX).toFixed(1)} ${baseY} Z`);
    if (betaShade.length > 0) betaShade.push(`L ${toX(Math.min(crit, maxX)).toFixed(1)} ${baseY} Z`);
    return {
      c0: c0.join(' '),
      c1: c1.join(' '),
      alphaShade: alphaShade.join(' '),
      betaShade: betaShade.join(' '),
    };
  }, [minX, maxX, mu0, mu1, se, crit]);

  const applyPreset = (idxStr: string) => {
    setPresetIdx(idxStr);
    if (!idxStr) return;
    const p = PRESETS[Number(idxStr)];
    if (p) {
      setMu0(p.mu0);
      setMu1(p.mu1);
      setSe(p.se);
      setCrit(p.crit);
    }
  };

  const reset = () => {
    setMu0(0);
    setMu1(2);
    setSe(1);
    setCrit(1.645);
    setPresetIdx('');
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Type I (α), Type II (β) &amp; Power Visualizer</h3>
          <p className={styles.subtitle}>Adjust the critical threshold to see the trade-off between α, β, and Power (1 − β)</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            {PRESETS.map((p, i) => (
              <option key={p.label} value={i}>{p.label}</option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Critical Threshold (c)</span><span className={styles.mono}>{crit.toFixed(2)}</span></span>
          <input className={styles.range} type="range" min={mu0 - 1} max={mu1 + 2} step={0.05} value={crit} onChange={(e) => setCrit(Number(e.target.value))} />
        </label>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>H₁ Mean (μ₁)</span><span className={styles.mono}>{mu1.toFixed(1)}</span></span>
          <input className={styles.range} type="range" min={0.5} max={5} step={0.1} value={mu1} onChange={(e) => setMu1(Number(e.target.value))} />
        </label>
        <label className={styles.control}>
          <span className={styles.controlLabel}><span>Std Error (σ/√n)</span><span className={styles.mono}>{se.toFixed(2)}</span></span>
          <input className={styles.range} type="range" min={0.4} max={2} step={0.05} value={se} onChange={(e) => setSe(Number(e.target.value))} />
        </label>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Type I Error (α)</div>
          <div className={styles.statValue} style={{ color: 'var(--danger)' }}>{(alpha * 100).toFixed(2)}%</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Type II Error (β)</div>
          <div className={styles.statValue} style={{ color: 'var(--warn)' }}>{(beta * 100).toFixed(2)}%</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Power (1 − β)</div>
          <div className={styles.statValue} style={{ color: 'var(--success)' }}>{(power * 100).toFixed(2)}%</div>
        </div>
      </div>

      <div className={styles.chartBox}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className={styles.svgChart}
          role="img"
          aria-label={`Overlapping H0 and H1 normal distributions with critical value ${crit.toFixed(2)}, alpha ${(alpha * 100).toFixed(1)}%, beta ${(beta * 100).toFixed(1)}%`}
        >
          {paths.alphaShade && <path d={paths.alphaShade} fill="var(--danger)" fillOpacity={0.35} />}
          {paths.betaShade && <path d={paths.betaShade} fill="var(--warn)" fillOpacity={0.32} />}
          <path d={paths.c0} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
          <path d={paths.c1} fill="none" stroke="var(--success)" strokeWidth={2.5} strokeDasharray="5 3" />
          <line x1={toX(crit)} y1={20} x2={toX(crit)} y2={baseY} stroke="var(--text)" strokeWidth={2} />
          <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="var(--border)" strokeWidth={1.5} />
          <text x={toX(mu0)} y={baseY + 18} textAnchor="middle" fontSize="11" fill="var(--primary)">H₀ (μ₀={mu0})</text>
          <text x={toX(mu1)} y={baseY + 18} textAnchor="middle" fontSize="11" fill="var(--success)">H₁ (μ₁={mu1})</text>
          <text x={toX(crit)} y={15} textAnchor="middle" fontSize="11" fontWeight="bold" fill="var(--text)">c={crit.toFixed(2)}</text>
        </svg>
        <div className={styles.legendRow}>
          <span className={styles.legendItem}><span className={styles.legendSwatch} style={{ background: 'var(--danger)' }} /> α (Reject true H₀)</span>
          <span className={styles.legendItem}><span className={styles.legendSwatch} style={{ background: 'var(--warn)' }} /> β (Fail to reject false H₀)</span>
        </div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          <div className={styles.stepItem}>
            <div className={styles.stepLabel}>Type I Error (α)</div>
            <SafeBlockMath math={`\\alpha = P(X \\ge ${crit.toFixed(2)} \\mid H_0) = 1 - \\Phi\\left(\\frac{${crit.toFixed(2)} - ${mu0}}{${se.toFixed(2)}}\\right) = ${alpha.toFixed(4)}`} />
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepLabel}>Type II Error (β) &amp; Power</div>
            <SafeBlockMath math={`\\beta = P(X \\le ${crit.toFixed(2)} \\mid H_1) = \\Phi\\left(\\frac{${crit.toFixed(2)} - ${mu1}}{${se.toFixed(2)}}\\right) = ${beta.toFixed(4)}, \\quad \\text{Power} = 1 - \\beta = ${power.toFixed(4)}`} />
          </div>
        </div>
      )}
    </section>
  );
};

export default ErrorsVisualizer;
