import React, { useMemo, useState } from 'react';
import jStat from 'jstat';
import {
  tTestOneSample,
  tTestPaired,
  tTestTwoSample,
  type TailType,
} from '../../lib/stats/hypothesis';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

type TMode = 'one' | 'two' | 'paired';

const PRESETS: Record<TMode, { label: string }> = {
  one: { label: 'Example 6.1: Sample Mean (x̄=53, μ₀=50, s=5, n=16)' },
  two: { label: 'Two Groups (x̄₁=78, x̄₂=72, n₁=12, n₂=12)' },
  paired: { label: 'Before/After Training (n=8 pairs)' },
};

export const TTestCalculator: React.FC = () => {
  const [mode, setMode] = useState<TMode>('one');
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState<TailType>('two');
  const [vals, setVals] = useState({ xbar: 53, mu0: 50, s: 5, n: 16, m1: 78, m2: 72, s1: 6, s2: 5.5, n1: 12, n2: 12 });
  const [beforeStr, setBeforeStr] = useState('45, 52, 48, 60, 55, 49, 51, 58');
  const [afterStr, setAfterStr] = useState('42, 49, 46, 54, 51, 47, 50, 53');
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const setNum = (k: keyof typeof vals, v: number) => setVals((p) => ({ ...p, [k]: v }));

  const res = useMemo(() => {
    try {
      if (mode === 'one') {
        return tTestOneSample({ sampleMean: vals.xbar, popMean: vals.mu0, sampleSd: vals.s, n: vals.n, alpha, tail });
      }
      if (mode === 'two') {
        return tTestTwoSample({ mean1: vals.m1, mean2: vals.m2, sd1: vals.s1, sd2: vals.s2, n1: vals.n1, n2: vals.n2, alpha, tail });
      }
      const before = beforeStr.split(',').map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));
      const after = afterStr.split(',').map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));
      return tTestPaired({ before, after, alpha, tail });
    } catch (e) {
      return e instanceof Error ? e.message : 'Invalid input';
    }
  }, [mode, vals, beforeStr, afterStr, alpha, tail]);

  const df = typeof res === 'string' ? 10 : res.value.df ?? 10;
  const W = 540;
  const H = 175;
  const padX = 24;
  const baseY = 148;
  const toX = (t: number) => padX + ((t + 4.5) / 9) * (W - 2 * padX);
  const maxY = jStat.studentt.pdf(0, df) as number;
  const toY = (y: number) => baseY - (y / maxY) * 120;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = -4.5 + (i / 100) * 9;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(jStat.studentt.pdf(t, df) as number).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [df]);

  const shadeRegion = (tStart: number, tEnd: number) => {
    const pts: string[] = [`M ${toX(tStart).toFixed(1)} ${baseY}`];
    for (let i = 0; i <= 40; i++) {
      const t = tStart + (i / 40) * (tEnd - tStart);
      pts.push(`L ${toX(t).toFixed(1)} ${toY(jStat.studentt.pdf(t, df) as number).toFixed(1)}`);
    }
    pts.push(`L ${toX(tEnd).toFixed(1)} ${baseY} Z`);
    return pts.join(' ');
  };

  const reset = () => {
    setPresetIdx('');
    setAlpha(0.05);
    setTail('two');
    setVals({ xbar: 53, mu0: 50, s: 5, n: 16, m1: 78, m2: 72, s1: 6, s2: 5.5, n1: 12, n2: 12 });
    setBeforeStr('45, 52, 48, 60, 55, 49, 51, 58');
    setAfterStr('42, 49, 46, 54, 51, 47, 50, 53');
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Student&apos;s t-Test Calculator</h3>
          <p className={styles.subtitle}>One-sample, two-sample pooled, and paired t-tests for small samples</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => { setPresetIdx(e.target.value); if (e.target.value) reset(); }}>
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
        <button type="button" className={`${styles.tab} ${mode === 'one' ? styles.tabActive : ''}`} onClick={() => setMode('one')}>One-Sample</button>
        <button type="button" className={`${styles.tab} ${mode === 'two' ? styles.tabActive : ''}`} onClick={() => setMode('two')}>Two-Sample</button>
        <button type="button" className={`${styles.tab} ${mode === 'paired' ? styles.tabActive : ''}`} onClick={() => setMode('paired')}>Paired</button>
      </div>

      <div className={styles.controlsGrid}>
        {mode === 'one' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Mean x̄</span><input className={styles.input} type="number" step="any" value={vals.xbar} onChange={(e) => setNum('xbar', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Null Mean μ₀</span><input className={styles.input} type="number" step="any" value={vals.mu0} onChange={(e) => setNum('mu0', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Sample SD s</span><input className={styles.input} type="number" step="any" value={vals.s} onChange={(e) => setNum('s', Number(e.target.value))} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>Sample Size n</span><input className={styles.input} type="number" min={2} value={vals.n} onChange={(e) => setNum('n', Number(e.target.value))} /></label>
          </>
        )}
        {mode === 'two' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>x̄₁ / x̄₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.m1} onChange={(e) => setNum('m1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.m2} onChange={(e) => setNum('m2', Number(e.target.value))} /></div></label>
            <label className={styles.control}><span className={styles.controlLabel}>s₁ / s₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.s1} onChange={(e) => setNum('s1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" step="any" value={vals.s2} onChange={(e) => setNum('s2', Number(e.target.value))} /></div></label>
            <label className={styles.control}><span className={styles.controlLabel}>n₁ / n₂</span><div style={{ display: 'flex', gap: 6 }}><input className={styles.input} style={{ width: '50%' }} type="number" min={2} value={vals.n1} onChange={(e) => setNum('n1', Number(e.target.value))} /><input className={styles.input} style={{ width: '50%' }} type="number" min={2} value={vals.n2} onChange={(e) => setNum('n2', Number(e.target.value))} /></div></label>
          </>
        )}
        {mode === 'paired' && (
          <>
            <label className={styles.control}><span className={styles.controlLabel}>Before (comma-separated)</span><input className={styles.input} type="text" value={beforeStr} onChange={(e) => setBeforeStr(e.target.value)} /></label>
            <label className={styles.control}><span className={styles.controlLabel}>After (comma-separated)</span><input className={styles.input} type="text" value={afterStr} onChange={(e) => setAfterStr(e.target.value)} /></label>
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
            <div className={styles.statCard}><div className={styles.statLabel}>t-Statistic (df={df})</div><div className={styles.statValue}>{res.value.statistic.toFixed(4)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Critical Value</div><div className={styles.statValue}>{tail === 'two' ? `±${res.value.criticalValue.toFixed(3)}` : res.value.criticalValue.toFixed(3)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>p-value</div><div className={styles.statValue}>{res.value.pValue.toFixed(5)}</div></div>
          </div>

          <div className={`${styles.verdict} ${res.value.rejectH0 ? styles.verdictReject : styles.verdictFail}`}>{res.value.decisionText}</div>

          <div className={styles.chartBox}>
            <svg viewBox={`0 0 ${W} ${H}`} className={styles.svgChart} role="img" aria-label={`Student t-distribution with df=${df}, t=${res.value.statistic.toFixed(2)}`}>
              {(tail === 'right' || tail === 'two') && <path d={shadeRegion(Math.min(4.4, Math.abs(res.value.criticalValue)), 4.5)} fill="var(--danger)" fillOpacity={0.35} />}
              {(tail === 'left' || tail === 'two') && <path d={shadeRegion(-4.5, Math.max(-4.4, tail === 'two' ? -Math.abs(res.value.criticalValue) : res.value.criticalValue))} fill="var(--danger)" fillOpacity={0.35} />}
              <path d={curvePath} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
              <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="var(--border)" />
              <line x1={toX(Math.max(-4.4, Math.min(4.4, res.value.statistic)))} y1={18} x2={toX(Math.max(-4.4, Math.min(4.4, res.value.statistic)))} y2={baseY} stroke="var(--accent)" strokeWidth={2.5} />
              <text x={toX(Math.max(-4.1, Math.min(4.1, res.value.statistic)))} y={14} textAnchor="middle" fontSize="11" fontWeight="bold" fill="var(--accent)">t={res.value.statistic.toFixed(2)}</text>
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

export default TTestCalculator;
