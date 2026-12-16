import React, { useMemo, useState } from 'react';
import { normalPDF } from '../../lib/stats/distributions';
import {
  zTestMean,
  zTestProportion,
  zTestTwoMeans,
  type TailType,
} from '../../lib/stats/hypothesis';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

type ZMode = 'mean' | 'twoMeans' | 'prop';

const PRESETS: Record<ZMode, { label: string; vals: Record<string, number>; tail: TailType; alpha: number }> = {
  mean: { label: 'Single Mean (x̄=52, μ₀=50, σ=6, n=36)', vals: { xbar: 52, mu0: 50, sd: 6, n: 36 }, tail: 'two', alpha: 0.05 },
  twoMeans: { label: 'Two Means (x̄₁=82, x̄₂=78, n=40)', vals: { m1: 82, m2: 78, s1: 8, s2: 9, n1: 40, n2: 40 }, tail: 'right', alpha: 0.05 },
  prop: { label: 'Proportion (p̂=0.58, P₀=0.5, n=100)', vals: { pHat: 0.58, p0: 0.5, n: 100 }, tail: 'two', alpha: 0.05 },
};

export const ZTestCalculator: React.FC = () => {
  const [mode, setMode] = useState<ZMode>('mean');
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState<TailType>('two');
  const [vals, setVals] = useState<Record<string, number>>({
    xbar: 52, mu0: 50, sd: 6, n: 36,
    m1: 82, m2: 78, s1: 8, s2: 9, n1: 40, n2: 40,
    pHat: 0.58, p0: 0.5,
  });
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const setNum = (key: string, v: number) => setVals((prev) => ({ ...prev, [key]: v }));

  const res = useMemo(() => {
    try {
      if (mode === 'mean') {
        return zTestMean({ sampleMean: vals.xbar, popMean: vals.mu0, popSd: vals.sd, n: vals.n, alpha, tail });
      }
      if (mode === 'twoMeans') {
        return zTestTwoMeans({ mean1: vals.m1, mean2: vals.m2, sd1: vals.s1, sd2: vals.s2, n1: vals.n1, n2: vals.n2, alpha, tail });
      }
      return zTestProportion({ pHat: vals.pHat, p0: vals.p0, n: vals.n, alpha, tail });
    } catch (e) {
      return e instanceof Error ? e.message : 'Invalid input';
    }
  }, [mode, vals, alpha, tail]);

  const W = 540;
  const H = 175;
  const padX = 24;
  const baseY = 148;
  const toX = (z: number) => padX + ((z + 4) / 8) * (W - 2 * padX);
  const maxY = normalPDF(0, 0, 1).value;
  const toY = (y: number) => baseY - (y / maxY) * 120;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const z = -4 + (i / 100) * 8;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(z).toFixed(1)} ${toY(normalPDF(z, 0, 1).value).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const shadeRegion = (zStart: number, zEnd: number) => {
    const pts: string[] = [`M ${toX(zStart).toFixed(1)} ${baseY}`];
    for (let i = 0; i <= 40; i++) {
      const z = zStart + (i / 40) * (zEnd - zStart);
      pts.push(`L ${toX(z).toFixed(1)} ${toY(normalPDF(z, 0, 1).value).toFixed(1)}`);
    }
    pts.push(`L ${toX(zEnd).toFixed(1)} ${baseY} Z`);
    return pts.join(' ');
  };

  const applyPreset = (val: string) => {
    setPresetIdx(val);
    if (!val) return;
    const p = PRESETS[mode];
    setVals((prev) => ({ ...prev, ...p.vals }));
    setAlpha(p.alpha);
    setTail(p.tail);
  };

  const reset = () => {
    setPresetIdx('');
    setAlpha(0.05);
    setTail('two');
    setVals({ xbar: 52, mu0: 50, sd: 6, n: 36, m1: 82, m2: 78, s1: 8, s2: 9, n1: 40, n2: 40, pHat: 0.58, p0: 0.5 });
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Large-Sample z-Test Calculator</h3>
          <p className={styles.subtitle}>Single mean, two means, and proportion z-tests with rejection region</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            <option value="0">{PRESETS[mode].label}</option>
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.tabs}>
        <button type="button" className={`${styles.tab} ${mode === 'mean' ? styles.tabActive : ''}`} onClick={() => setMode('mean')}>Single Mean</button>
        <button type="button" className={`${styles.tab} ${mode === 'twoMeans' ? styles.tabActive : ''}`} onClick={() => setMode('twoMeans')}>Two Means</button>
        <button type="button" className={`${styles.tab} ${mode === 'prop' ? styles.tabActive : ''}`} onClick={() => setMode('prop')}>Proportion</button>
      </div>

      <div className={styles.controlsGrid}>
        {mode === 'mean' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Mean x̄</span><input className={styles.input} type="number" step="any" value={vals.xbar} onChange={(e) => setNum('xbar', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Null Mean μ₀</span><input className={styles.input} type="number" step="any" value={vals.mu0} onChange={(e) => setNum('mu0', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Pop SD σ</span><input className={styles.input} type="number" step="any" value={vals.sd} onChange={(e) => setNum('sd', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Size n</span><input className={styles.input} type="number" value={vals.n} onChange={(e) => setNum('n', Number(e.target.value))} /></label>
          </>
        )}
        {mode === 'twoMeans' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>x̄₁ / x̄₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.m1} onChange={(e) => setNum('m1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.m2} onChange={(e) => setNum('m2', Number(e.target.value))} /></div></label>
            <label className={styles.control}><span className={styles.controlLabel}>σ₁ / σ₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.s1} onChange={(e) => setNum('s1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.s2} onChange={(e) => setNum('s2', Number(e.target.value))} /></div></label>
            <label className={styles.control}><span className={styles.controlLabel}>n₁ / n₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" value={vals.n1} onChange={(e) => setNum('n1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" value={vals.n2} onChange={(e) => setNum('n2', Number(e.target.value))} /></div></label>
          </>
        )}
        {mode === 'prop' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Prop p̂</span><input className={styles.input} type="number" step="0.01" value={vals.pHat} onChange={(e) => setNum('pHat', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Null Prop P₀</span><input className={styles.input} type="number" step="0.01" value={vals.p0} onChange={(e) => setNum('p0', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Size n</span><input className={styles.input} type="number" value={vals.n} onChange={(e) => setNum('n', Number(e.target.value))} /></label>
          </>
        )}
        <label className={styles.control}>
          <span className={styles.controlLabel}>α &amp; Tail</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <select className={styles.select} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))}><option value={0.1}>0.10</option><option value={0.05}>0.05</option><option value={0.01}>0.01</option></select>
            <select className={styles.select} value={tail} onChange={(e) => setTail(e.target.value as TailType)}><option value="two">Two</option><option value="right">Right</option><option value="left">Left</option></select>
          </div>
        </label>
      </div>

      {typeof res === 'string' ? (
        <div className={styles.errorBox}>{res}</div>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}><div className={styles.statLabel}>z-Statistic</div><div className={styles.statValue}>{res.value.statistic.toFixed(4)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Critical Value</div><div className={styles.statValue}>{tail === 'two' ? `±${res.value.criticalValue.toFixed(3)}` : res.value.criticalValue.toFixed(3)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>p-value</div><div className={styles.statValue}>{res.value.pValue.toFixed(5)}</div></div>
          </div>

          <div className={`${styles.verdict} ${res.value.rejectH0 ? styles.verdictReject : styles.verdictFail}`}>{res.value.decisionText}</div>

          <div className={styles.chartBox}>
            <svg viewBox={`0 0 ${W} ${H}`} className={styles.svgChart} role="img" aria-label={`Standard normal rejection region for z=${res.value.statistic.toFixed(2)}`}>
              {(tail === 'right' || tail === 'two') && <path d={shadeRegion(Math.abs(res.value.criticalValue), 4)} fill="var(--danger)" fillOpacity={0.35} />}
              {(tail === 'left' || tail === 'two') && <path d={shadeRegion(-4, tail === 'two' ? -Math.abs(res.value.criticalValue) : res.value.criticalValue)} fill="var(--danger)" fillOpacity={0.35} />}
              <path d={curvePath} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
              <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="var(--border)" />
              <line x1={toX(Math.max(-3.9, Math.min(3.9, res.value.statistic)))} y1={18} x2={toX(Math.max(-3.9, Math.min(3.9, res.value.statistic)))} y2={baseY} stroke="var(--accent)" strokeWidth={2.5} />
              <text x={toX(Math.max(-3.6, Math.min(3.6, res.value.statistic)))} y={14} textAnchor="middle" fontSize="11" fontWeight="bold" fill="var(--accent)">z={res.value.statistic.toFixed(2)}</text>
            </svg>
          </div>

          {showSteps && (
            <div className={styles.stepsPanel}>
              {res.steps.map((st, i) => (
                <div key={i} className={styles.stepItem}>
                  <div className={styles.stepLabel}>{st.label}</div>
                  <SafeBlockMath math={st.latex} />
                  <div className={styles.stepNote}>{st.note}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ZTestCalculator;
