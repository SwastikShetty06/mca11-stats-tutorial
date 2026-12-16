import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  bowleySkewness,
  karlPearsonSkewness,
  meanRaw,
  medianRaw,
  modeRaw,
  sdRaw,
} from '../../lib/stats/descriptive';
import type { StatStep } from '../../lib/stats/types';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

const PRESETS: Record<string, { data: string; sliderVal: number }> = {
  'Positively Skewed': { data: '10, 12, 12, 14, 14, 14, 16, 18, 22', sliderVal: 36 },
  'Negatively Skewed': { data: '18, 22, 24, 26, 26, 26, 28, 28, 30', sliderVal: 6 },
  'Symmetric Bell': { data: '10, 12, 14, 14, 16, 16, 16, 18, 18, 20, 22', sliderVal: 16 },
};

const fmt = (n: number) =>
  Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—';

function rawQuartile(sorted: number[], p: number): number {
  const pos = p * (sorted.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

export const SkewnessLab: React.FC = () => {
  const [preset, setPreset] = useState<string>('Positively Skewed');
  const [baseText, setBaseText] = useState<string>(PRESETS['Positively Skewed'].data);
  const [movableVal, setMovableVal] = useState<number>(PRESETS['Positively Skewed'].sliderVal);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const computed = useMemo(() => {
    const baseNums = baseText
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);

    if (baseNums.length < 3 || baseNums.some((n) => !Number.isFinite(n))) {
      return { error: 'Enter at least 3 valid base numbers.' };
    }
    const allNums = [...baseNums, movableVal];
    const sorted = [...allNums].sort((a, b) => a - b);

    try {
      const meanR = meanRaw(allNums);
      const medR = medianRaw(allNums);
      const modeR = modeRaw(allNums);
      const sdR = sdRaw(allNums, false);

      const primaryMode = modeR.value.modes.length === 1 ? modeR.value.modes[0] : undefined;
      const kpR = karlPearsonSkewness({
        mean: meanR.value,
        sd: sdR.value,
        mode: primaryMode,
        median: medR.value,
      });

      const q1 = rawQuartile(sorted, 0.25);
      const q2 = medR.value;
      const q3 = rawQuartile(sorted, 0.75);
      const bowleyR = q3 > q1 ? bowleySkewness(q1, q2, q3) : null;

      // Build histogram bins or discrete frequency bars
      const minV = Math.floor(sorted[0]);
      const maxV = Math.ceil(sorted[sorted.length - 1]);
      const span = Math.max(1, maxV - minV);
      const binSize = Math.max(1, Math.ceil(span / 8));
      const bins: { center: number; count: number; label: string }[] = [];
      for (let start = minV; start <= maxV; start += binSize) {
        const end = start + binSize;
        const count = allNums.filter((v) =>
          start + binSize > maxV ? v >= start && v <= end : v >= start && v < end,
        ).length;
        bins.push({
          center: Number(((start + end) / 2).toFixed(2)),
          count,
          label: `${start}–${end}`,
        });
      }

      const steps: StatStep[] = [...kpR.steps, ...(bowleyR ? bowleyR.steps : [])];
      return {
        n: allNums.length, minV, maxV, mean: meanR.value, median: medR.value,
        mode: primaryMode ?? medR.value, hasUniqueMode: primaryMode !== undefined,
        sd: sdR.value, kp: kpR.value, bowley: bowleyR?.value ?? null, bins, steps,
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Calculation error' };
    }
  }, [baseText, movableVal]);

  const handlePreset = (key: string) => {
    setPreset(key);
    const p = PRESETS[key];
    if (p) {
      setBaseText(p.data);
      setMovableVal(p.sliderVal);
    }
  };

  const handleReset = () => handlePreset('Positively Skewed');

  return (
    <section className={styles.widget} aria-label="Skewness Lab">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Skewness Lab</h3>
          <p className={styles.subtitle}>
            Drag the outlier point to see how Mean, Median, Mode, and skewness coefficients shift.
          </p>
        </div>
        <div className={styles.controls}>
          <select
            className={styles.select}
            aria-label="Use example preset"
            value={preset}
            onChange={(e) => handlePreset(e.target.value)}
          >
            {Object.keys(PRESETS).map((k) => (
              <option key={k} value={k}>Use example: {k}</option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      <div>
        <label className={styles.label} htmlFor="skew-base-input">Base Observations</label>
        <input
          id="skew-base-input"
          className={styles.input}
          value={baseText}
          onChange={(e) => setBaseText(e.target.value)}
        />
      </div>

      <div className={styles.sliderRow}>
        <label className={styles.label} htmlFor="skew-drag-slider" style={{ margin: 0 }}>
          Draggable Observation: <strong>{movableVal}</strong>
        </label>
        <input
          id="skew-drag-slider"
          type="range"
          min={0}
          max={50}
          step={1}
          value={movableVal}
          onChange={(e) => setMovableVal(Number(e.target.value))}
          className={styles.slider}
        />
      </div>

      {'error' in computed ? (
        <div className={styles.errorBox}>{computed.error}</div>
      ) : (
        <>
          <div
            className={styles.chartWrap}
            aria-label="Histogram showing distribution with Mean, Median, and Mode markers"
          >
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={computed.bins} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="center"
                  type="number"
                  domain={[computed.minV - 2, computed.maxV + 2]}
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                />
                <YAxis allowDecimals={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--primary-soft)" stroke="var(--primary)" radius={[4, 4, 0, 0]} />
                <ReferenceLine x={computed.mean} stroke="#4F46E5" strokeWidth={2.5} label={{ value: 'Mean', fill: '#4F46E5', fontSize: 11, position: 'top' }} />
                <ReferenceLine x={computed.median} stroke="#16A34A" strokeWidth={2.5} strokeDasharray="4 2" label={{ value: 'Median', fill: '#16A34A', fontSize: 11, position: 'insideTopRight' }} />
                {computed.hasUniqueMode && (
                  <ReferenceLine x={computed.mode} stroke="#DC2626" strokeWidth={2.5} strokeDasharray="2 2" label={{ value: 'Mode', fill: '#DC2626', fontSize: 11, position: 'insideTopLeft' }} />
                )}
              </BarChart>
            </ResponsiveContainer>
            <div className={styles.legend} style={{ marginTop: 8 }}>
              <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#4F46E5' }} /> Mean ({fmt(computed.mean)})</span>
              <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#16A34A' }} /> Median ({fmt(computed.median)})</span>
              <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#DC2626' }} /> Mode ({computed.hasUniqueMode ? fmt(computed.mode) : 'Multimodal/None'})</span>
            </div>
          </div>

          <div className={styles.statGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Karl Pearson Sk</div>
              <div className={styles.statValue}>{fmt(computed.kp.sk)}</div>
              <div className={styles.statSub}>{computed.kp.interpretation} ({computed.kp.method})</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Bowley SB</div>
              <div className={styles.statValue}>{computed.bowley ? fmt(computed.bowley.sb) : 'N/A'}</div>
              <div className={styles.statSub}>{computed.bowley ? computed.bowley.interpretation : 'Q₃ = Q₁'}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Verdict</div>
              <div className={styles.statValue}>{computed.kp.interpretation}</div>
              <div className={styles.statSub}>n = {computed.n}, σ = {fmt(computed.sd)}</div>
            </div>
          </div>

          <div className={styles.stepsWrap}>
            <button type="button" className={styles.stepsToggle} aria-expanded={showSteps} onClick={() => setShowSteps((s) => !s)}>
              <span>Show steps ({computed.steps.length})</span><span>{showSteps ? '▲' : '▼'}</span>
            </button>
            {showSteps && (
              <div className={styles.stepsList}>
                {computed.steps.map((s, i) => (
                  <div key={i} className={styles.stepItem}><div className={styles.stepLabel}>{s.label}</div><SafeBlockMath math={s.latex} /><div className={styles.stepNote}>{s.note}</div></div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default SkewnessLab;
