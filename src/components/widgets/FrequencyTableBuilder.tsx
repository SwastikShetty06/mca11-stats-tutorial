import React, { useMemo, useState } from 'react';
import {
  groupedMeanAssumed,
  groupedMeanDirect,
  groupedMeanStepDev,
  groupedMedian,
  groupedMode,
  groupedQuartile,
  groupedVarianceSD,
  meanDiscrete,
  medianDiscrete,
  modeDiscrete,
} from '../../lib/stats/descriptive';
import type { GroupedClass, StatStep } from '../../lib/stats/types';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

type TableMode = 'discrete' | 'grouped';
interface DiscreteRow { x: number; f: number }

const DISCRETE_PRESETS: Record<string, DiscreteRow[]> = {
  'Quiz Marks (0-5)': [{ x: 1, f: 3 }, { x: 2, f: 7 }, { x: 3, f: 12 }, { x: 4, f: 6 }, { x: 5, f: 2 }],
  'Defects per Batch': [{ x: 0, f: 10 }, { x: 1, f: 18 }, { x: 2, f: 12 }, { x: 3, f: 7 }, { x: 4, f: 3 }],
};
const GROUPED_PRESETS: Record<string, GroupedClass[]> = {
  'Exam Marks (10-60)': [
    { lower: 10, upper: 20, frequency: 5 }, { lower: 20, upper: 30, frequency: 12 },
    { lower: 30, upper: 40, frequency: 18 }, { lower: 40, upper: 50, frequency: 10 }, { lower: 50, upper: 60, frequency: 5 },
  ],
  'Inclusive Classes (1-50)': [
    { lower: 1, upper: 10, frequency: 4 }, { lower: 11, upper: 20, frequency: 9 },
    { lower: 21, upper: 30, frequency: 16 }, { lower: 31, upper: 40, frequency: 11 }, { lower: 41, upper: 50, frequency: 5 },
  ],
};

const fmt = (n: number) =>
  Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—';

function discreteQuartile(rows: DiscreteRow[], k: 1 | 3): number {
  const sorted = [...rows].sort((a, b) => a.x - b.x);
  const N = sorted.reduce((s, r) => s + r.f, 0);
  const target = (k * (N + 1)) / 4;
  let cf = 0;
  for (const r of sorted) {
    cf += r.f;
    if (cf >= target) return r.x;
  }
  return sorted[sorted.length - 1].x;
}

export const FrequencyTableBuilder: React.FC = () => {
  const [mode, setMode] = useState<TableMode>('grouped');
  const [presetKey, setPresetKey] = useState<string>('Exam Marks (10-60)');
  const [dRows, setDRows] = useState<DiscreteRow[]>(DISCRETE_PRESETS['Quiz Marks (0-5)']);
  const [gRows, setGRows] = useState<GroupedClass[]>(GROUPED_PRESETS['Exam Marks (10-60)']);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const presets = mode === 'discrete' ? DISCRETE_PRESETS : GROUPED_PRESETS;

  const handleModeChange = (next: TableMode) => {
    setMode(next);
    const firstKey = Object.keys(next === 'discrete' ? DISCRETE_PRESETS : GROUPED_PRESETS)[0];
    setPresetKey(firstKey);
  };

  const handlePreset = (key: string) => {
    setPresetKey(key);
    if (mode === 'discrete' && DISCRETE_PRESETS[key]) {
      setDRows(DISCRETE_PRESETS[key].map((r) => ({ ...r })));
    } else if (mode === 'grouped' && GROUPED_PRESETS[key]) {
      setGRows(GROUPED_PRESETS[key].map((r) => ({ ...r })));
    }
  };

  const handleReset = () => {
    setMode('grouped');
    setPresetKey('Exam Marks (10-60)');
    setDRows(DISCRETE_PRESETS['Quiz Marks (0-5)'].map((r) => ({ ...r })));
    setGRows(GROUPED_PRESETS['Exam Marks (10-60)'].map((r) => ({ ...r })));
    setShowSteps(false);
  };

  const result = useMemo(() => {
    try {
      if (mode === 'discrete') {
        const xs = dRows.map((r) => r.x);
        const fs = dRows.map((r) => r.f);
        const meanR = meanDiscrete(xs, fs);
        const medR = medianDiscrete(xs, fs);
        const modeR = modeDiscrete(xs, fs);
        const N = fs.reduce((a, b) => a + b, 0);
        const variance = fs.reduce((a, f, i) => a + f * (xs[i] - meanR.value) ** 2, 0) / N;
        const sd = Math.sqrt(Math.max(0, variance));
        const cv = meanR.value === 0 ? 0 : (sd / meanR.value) * 100;
        const q1 = discreteQuartile(dRows, 1);
        const q3 = discreteQuartile(dRows, 3);
        const steps: StatStep[] = [...meanR.steps, ...medR.steps, ...modeR.steps];
        return { kind: 'discrete' as const, N, mean: meanR.value, median: medR.value, modes: modeR.value.modes, q1, q3, sd, cv, steps };
      }
      const direct = groupedMeanDirect(gRows);
      const assumed = groupedMeanAssumed(gRows);
      const stepDev = groupedMeanStepDev(gRows);
      const medR = groupedMedian(gRows);
      const modeR = groupedMode(gRows);
      const q1R = groupedQuartile(gRows, 1);
      const q3R = groupedQuartile(gRows, 3);
      const varR = groupedVarianceSD(gRows);

      const sortedIdx = gRows.map((c, i) => ({ ...c, i })).sort((a, b) => a.lower - b.lower);
      const N = sortedIdx.reduce((s, c) => s + c.frequency, 0);
      let cf = 0;
      let medianOrigIdx = -1;
      for (const c of sortedIdx) {
        cf += c.frequency;
        if (medianOrigIdx === -1 && cf >= N / 2) medianOrigIdx = c.i;
      }
      let modalOrigIdx = 0;
      gRows.forEach((c, i) => { if (c.frequency > gRows[modalOrigIdx].frequency) modalOrigIdx = i; });
      const modeFormula = modeR.steps[modeR.steps.length - 1]?.latex ?? '';
      const steps: StatStep[] = [
        ...direct.steps, ...assumed.steps, ...stepDev.steps,
        ...medR.steps, ...modeR.steps, ...q1R.steps, ...q3R.steps, ...varR.steps,
      ];
      return {
        kind: 'grouped' as const,
        N, meanDirect: direct.value, meanAssumed: assumed.value, meanStepDev: stepDev.value,
        median: medR.value, mode: modeR.value, q1: q1R.value, q3: q3R.value,
        sd: varR.value.sd, cv: varR.value.cv, medianOrigIdx, modalOrigIdx, modeFormula, steps,
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Invalid frequency table' };
    }
  }, [mode, dRows, gRows]);

  return (
    <section className={styles.widget} aria-label="Frequency Table Builder">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Frequency Table Builder</h3>
          <p className={styles.subtitle}>Edit discrete or grouped frequency distributions.</p>
        </div>
        <div className={styles.controls}>
          <div className={styles.btnGroup} role="group" aria-label="Table mode">
            <button type="button" className={`${styles.tabBtn} ${mode === 'discrete' ? styles.tabActive : ''}`} onClick={() => handleModeChange('discrete')}>Discrete</button>
            <button type="button" className={`${styles.tabBtn} ${mode === 'grouped' ? styles.tabActive : ''}`} onClick={() => handleModeChange('grouped')}>Grouped</button>
          </div>
          <select className={styles.select} aria-label="Use example preset" value={presetKey} onChange={(e) => handlePreset(e.target.value)}>
            {Object.keys(presets).map((k) => <option key={k} value={k}>Use example: {k}</option>)}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            {mode === 'discrete' ? (
              <tr><th>xᵢ</th><th>fᵢ</th><th>cf</th><th>fᵢxᵢ</th><th /></tr>
            ) : (
              <tr><th>Lower</th><th>Upper</th><th>fᵢ</th><th>Midpoint xᵢ</th><th>cf</th><th /></tr>
            )}
          </thead>
          <tbody>
            {mode === 'discrete' ? dRows.map((row, i) => {
              const cf = dRows.slice(0, i + 1).reduce((s, r) => s + r.f, 0);
              return (
                <tr key={i}>
                  <td><input type="number" className={styles.cellInput} aria-label={`x row ${i + 1}`} value={row.x} onChange={(e) => setDRows(dRows.map((r, idx) => idx === i ? { ...r, x: Number(e.target.value) } : r))} /></td>
                  <td><input type="number" min={0} className={styles.cellInput} aria-label={`f row ${i + 1}`} value={row.f} onChange={(e) => setDRows(dRows.map((r, idx) => idx === i ? { ...r, f: Number(e.target.value) } : r))} /></td>
                  <td>{cf}</td>
                  <td>{fmt(row.x * row.f)}</td>
                  <td><button type="button" className={styles.btn} disabled={dRows.length <= 1} onClick={() => setDRows(dRows.filter((_, idx) => idx !== i))}>×</button></td>
                </tr>
              );
            }) : gRows.map((row, i) => {
              const cf = gRows.slice(0, i + 1).reduce((s, r) => s + r.frequency, 0);
              const isMed = 'kind' in result && result.kind === 'grouped' && result.medianOrigIdx === i;
              const isMod = 'kind' in result && result.kind === 'grouped' && result.modalOrigIdx === i;
              const cls = isMed && isMod ? styles.rowHighlightBoth : isMed ? styles.rowHighlightMedian : isMod ? styles.rowHighlightMode : '';
              return (
                <tr key={i} className={cls}>
                  <td><input type="number" className={styles.cellInput} aria-label={`Lower row ${i + 1}`} value={row.lower} onChange={(e) => setGRows(gRows.map((r, idx) => idx === i ? { ...r, lower: Number(e.target.value) } : r))} /></td>
                  <td><input type="number" className={styles.cellInput} aria-label={`Upper row ${i + 1}`} value={row.upper} onChange={(e) => setGRows(gRows.map((r, idx) => idx === i ? { ...r, upper: Number(e.target.value) } : r))} /></td>
                  <td><input type="number" min={0} className={styles.cellInput} aria-label={`Frequency row ${i + 1}`} value={row.frequency} onChange={(e) => setGRows(gRows.map((r, idx) => idx === i ? { ...r, frequency: Number(e.target.value) } : r))} /></td>
                  <td>{fmt((row.lower + row.upper) / 2)}</td>
                  <td>{cf} {isMed && <span className={styles.badge}>Median</span>} {isMod && <span className={styles.badge}>Modal</span>}</td>
                  <td><button type="button" className={styles.btn} disabled={gRows.length <= 1} onClick={() => setGRows(gRows.filter((_, idx) => idx !== i))}>×</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.row}>
        <button type="button" className={styles.btn} onClick={() => {
          if (mode === 'discrete') {
            const last = dRows[dRows.length - 1];
            setDRows([...dRows, { x: (last?.x ?? 0) + 1, f: 1 }]);
          } else {
            const last = gRows[gRows.length - 1];
            const w = last ? Math.max(1, last.upper - last.lower) : 10;
            setGRows([...gRows, { lower: last ? last.upper : 0, upper: (last ? last.upper : 0) + w, frequency: 1 }]);
          }
        }}>+ Add row</button>
      </div>

      {'error' in result ? <div className={styles.errorBox}>{result.error}</div> : (
        <>
          {result.kind === 'grouped' && (
            <div className={styles.statGrid}>
              <div className={styles.statCard}><div className={styles.statLabel}>Mean (Direct)</div><div className={styles.statValue}>{fmt(result.meanDirect)}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Mean (Assumed)</div><div className={styles.statValue}>{fmt(result.meanAssumed)}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Mean (Step-Dev)</div><div className={styles.statValue}>{fmt(result.meanStepDev)}</div></div>
            </div>
          )}
          <div className={styles.statGrid}>
            {result.kind === 'discrete' && <div className={styles.statCard}><div className={styles.statLabel}>Mean (x̄)</div><div className={styles.statValue}>{fmt(result.mean)}</div></div>}
            <div className={styles.statCard}><div className={styles.statLabel}>Median (Md)</div><div className={styles.statValue}>{fmt(result.median)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Mode (Mo)</div><div className={styles.statValue}>{result.kind === 'discrete' ? result.modes.map(fmt).join(', ') : fmt(result.mode)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Q₁ / Q₃</div><div className={styles.statValue}>{fmt(result.q1)} / {fmt(result.q3)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Std Dev (σ)</div><div className={styles.statValue}>{fmt(result.sd)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>CV (%)</div><div className={styles.statValue}>{fmt(result.cv)}%</div></div>
          </div>

          {result.kind === 'grouped' && result.modeFormula && (
            <div className={styles.formulaBox}><div className={styles.statLabel}>Modal Class Formula</div><SafeBlockMath math={result.modeFormula} /></div>
          )}
          <div className={styles.stepsWrap}>
            <button type="button" className={styles.stepsToggle} aria-expanded={showSteps} onClick={() => setShowSteps((s) => !s)}>
              <span>Show steps ({result.steps.length})</span><span>{showSteps ? '▲' : '▼'}</span>
            </button>
            {showSteps && (
              <div className={styles.stepsList}>
                {result.steps.map((s, idx) => (
                  <div key={idx} className={styles.stepItem}><div className={styles.stepLabel}>{s.label}</div><SafeBlockMath math={s.latex} /><div className={styles.stepNote}>{s.note}</div></div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default FrequencyTableBuilder;
