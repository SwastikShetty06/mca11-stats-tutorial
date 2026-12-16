import React, { useState } from 'react';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

type Method = 'simple' | 'systematic' | 'stratified' | 'cluster';

const STRATA_COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'];

function drawIndices(method: Method, sampleSize: number): { selected: Set<number>; note: string; latex: string } {
  const sel = new Set<number>();
  if (method === 'simple') {
    const pool = Array.from({ length: 100 }, (_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pool.slice(0, sampleSize).forEach((idx) => sel.add(idx));
    return {
      selected: sel,
      note: `Uniformly drew ${sampleSize} distinct units out of N = 100 without replacement.`,
      latex: `P(\\text{unit } i \\text{ selected}) = \\frac{${sampleSize}}{100} = ${(sampleSize / 100).toFixed(2)}`,
    };
  }
  if (method === 'systematic') {
    const k = Math.max(2, Math.floor(100 / sampleSize));
    const start = Math.floor(Math.random() * k);
    for (let i = start; i < 100 && sel.size < sampleSize; i += k) sel.add(i);
    return {
      selected: sel,
      note: `Interval k = ⌊100/${sampleSize}⌋ = ${k}, random start r = ${start + 1}.`,
      latex: `\\text{Selected} = \\{${start + 1}, ${start + 1 + k}, ${start + 1 + 2 * k}, \\dots\\}`,
    };
  }
  if (method === 'stratified') {
    const perStratum = Math.max(1, Math.floor(sampleSize / 4));
    for (let s = 0; s < 4; s++) {
      const base = s * 25;
      const pool = Array.from({ length: 25 }, (_, i) => base + i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pool.slice(0, perStratum).forEach((idx) => sel.add(idx));
    }
    return {
      selected: sel,
      note: `Population divided into 4 strata of 25; drew ${perStratum} units from each stratum.`,
      latex: `n_h = \\left\\lfloor\\frac{${sampleSize}}{4}\\right\\rfloor = ${perStratum} \\text{ per stratum}`,
    };
  }
  // Cluster: 10 rows of 10 units each
  const numClusters = Math.max(1, Math.min(4, Math.round(sampleSize / 10)));
  const clusters = Array.from({ length: 10 }, (_, i) => i);
  for (let i = clusters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [clusters[i], clusters[j]] = [clusters[j], clusters[i]];
  }
  const chosen = clusters.slice(0, numClusters);
  chosen.forEach((row) => {
    for (let c = 0; c < 10; c++) sel.add(row * 10 + c);
  });
  return {
    selected: sel,
    note: `Selected ${numClusters} complete row cluster(s): Row(s) ${chosen.map((c) => c + 1).join(', ')}.`,
    latex: `\\text{Clusters chosen} = ${numClusters} \\implies n = ${numClusters} \\times 10 = ${sel.size}`,
  };
}

export const SamplingMethods: React.FC = () => {
  const [method, setMethod] = useState<Method>('simple');
  const [sampleSize, setSampleSize] = useState(16);
  const [draw, setDraw] = useState(() => drawIndices('simple', 16));
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const handleDraw = (m = method, n = sampleSize) => {
    setDraw(drawIndices(m, n));
  };

  const applyPreset = (val: string) => {
    setPresetIdx(val);
    if (!val) return;
    const m = val as Method;
    setMethod(m);
    const n = m === 'cluster' ? 20 : 16;
    setSampleSize(n);
    handleDraw(m, n);
  };

  const reset = () => {
    setPresetIdx('');
    setMethod('simple');
    setSampleSize(16);
    handleDraw('simple', 16);
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Sampling Methods Simulator (N = 100)</h3>
          <p className={styles.subtitle}>Compare Simple Random, Systematic, Stratified, and Cluster sampling</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            <option value="simple">Simple Random (n=16)</option>
            <option value="systematic">Systematic (k=6)</option>
            <option value="stratified">Stratified (4 strata)</option>
            <option value="cluster">Cluster (2 rows)</option>
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.tabs}>
        {(['simple', 'systematic', 'stratified', 'cluster'] as Method[]).map((m) => (
          <button
            key={m}
            type="button"
            className={`${styles.tab} ${method === m ? styles.tabActive : ''}`}
            onClick={() => {
              setMethod(m);
              handleDraw(m, sampleSize);
            }}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
        <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => handleDraw()}>
          Draw sample
        </button>
      </div>

      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span className={styles.controlLabel}>
            <span>Target Sample Size (n)</span>
            <span className={styles.mono}>{sampleSize}</span>
          </span>
          <input
            className={styles.range}
            type="range"
            min={8}
            max={32}
            step={4}
            value={sampleSize}
            onChange={(e) => {
              const nextN = Number(e.target.value);
              setSampleSize(nextN);
              handleDraw(method, nextN);
            }}
          />
        </label>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Selected Units</div>
          <div className={styles.statValue}>{draw.selected.size} / 100</div>
        </div>
      </div>

      <div className={styles.chartBox}>
        <div
          className={styles.dotGrid}
          role="img"
          aria-label={`100-dot population grid showing ${draw.selected.size} units selected via ${method} sampling`}
        >
          {Array.from({ length: 100 }, (_, idx) => {
            const isSel = draw.selected.has(idx);
            const stratum = Math.floor(idx / 25);
            const bg = method === 'stratified' ? STRATA_COLORS[stratum] : isSel ? 'var(--primary)' : 'var(--surface-2)';
            return (
              <div
                key={idx}
                className={`${styles.dot} ${isSel ? styles.dotSelected : ''}`}
                style={{
                  background: bg,
                  opacity: isSel ? 1 : method === 'stratified' ? 0.35 : 0.7,
                  color: isSel ? '#ffffff' : 'var(--text-muted)',
                }}
                title={`Unit ${idx + 1}${isSel ? ' (Selected)' : ''}`}
              >
                {idx + 1}
              </div>
            );
          })}
        </div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          <div className={styles.stepItem}>
            <div className={styles.stepLabel}>Sampling Mechanism ({method})</div>
            <SafeBlockMath math={draw.latex} />
            <div className={styles.stepNote}>{draw.note}</div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SamplingMethods;
