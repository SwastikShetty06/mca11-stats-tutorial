import React, { useMemo, useState } from 'react';
import {
  cvRaw,
  meanRaw,
  medianRaw,
  modeRaw,
  rangeRaw,
  sdRaw,
  varianceRaw,
} from '../../lib/stats/descriptive';
import type { StatStep } from '../../lib/stats/types';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

const PRESETS: Record<string, string> = {
  'Exam Scores': '45, 52, 58, 60, 62, 65, 65, 70, 78, 85',
  'Symmetric Data': '10, 12, 14, 15, 15, 16, 18, 20',
  'Bimodal Sample': '4, 6, 6, 8, 9, 10, 10, 12',
  'Skewed Salaries': '25, 28, 30, 32, 35, 38, 42, 95',
};

const fmt = (n: number) =>
  Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—';

export const DataEntryCalculator: React.FC = () => {
  const [preset, setPreset] = useState<string>('Exam Scores');
  const [rawText, setRawText] = useState<string>(PRESETS['Exam Scores']);
  const [sampleMode, setSampleMode] = useState<boolean>(false);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const parsed = useMemo(() => {
    const tokens = rawText
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (tokens.length === 0) {
      return { error: 'Enter at least one number separated by commas or spaces.' };
    }
    const nums = tokens.map(Number);
    if (nums.some((n) => !Number.isFinite(n))) {
      return { error: 'All entries must be valid numbers.' };
    }
    try {
      const meanRes = meanRaw(nums);
      const medRes = medianRaw(nums);
      const modeRes = modeRaw(nums);
      const rangeRes = rangeRaw(nums);
      const varRes = varianceRaw(nums, sampleMode);
      const sdRes = sdRaw(nums, sampleMode);
      const cvRes = meanRes.value !== 0 ? cvRaw(nums) : null;

      const steps: StatStep[] = [
        ...meanRes.steps,
        ...medRes.steps,
        ...modeRes.steps,
        ...rangeRes.steps,
        ...sdRes.steps,
        ...(cvRes ? cvRes.steps : []),
      ];

      return {
        n: nums.length,
        mean: meanRes.value,
        median: medRes.value,
        mode: modeRes.value,
        range: rangeRes.value,
        variance: varRes.value,
        sd: sdRes.value,
        cv: cvRes?.value ?? null,
        steps,
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Calculation error' };
    }
  }, [rawText, sampleMode]);

  const handlePreset = (key: string) => {
    setPreset(key);
    if (PRESETS[key]) setRawText(PRESETS[key]);
  };

  const handleReset = () => {
    setPreset('Exam Scores');
    setRawText(PRESETS['Exam Scores']);
    setSampleMode(false);
    setShowSteps(false);
  };

  return (
    <section className={styles.widget} aria-label="Descriptive Statistics Calculator">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Descriptive Statistics Calculator</h3>
          <p className={styles.subtitle}>
            Enter comma or space separated numbers to compute central tendency & dispersion.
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
              <option key={k} value={k}>
                Use example: {k}
              </option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      <div>
        <div className={styles.row} style={{ justifyContent: 'space-between', marginBottom: 6 }}>
          <label className={styles.label} htmlFor="data-entry-textarea">
            Observations ({'n' in parsed ? `n = ${parsed.n}` : 'invalid'})
          </label>
          <label className={styles.legendItem}>
            <input
              type="checkbox"
              checked={sampleMode}
              onChange={(e) => setSampleMode(e.target.checked)}
            />
            Sample variance / SD (n − 1)
          </label>
        </div>
        <textarea
          id="data-entry-textarea"
          className={styles.textarea}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="e.g. 12, 15, 18, 20, 22"
        />
      </div>

      {'error' in parsed ? (
        <div className={styles.errorBox}>{parsed.error}</div>
      ) : (
        <>
          <div className={styles.statGrid} aria-label="Summary statistics results">
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Mean (x̄)</div>
              <div className={styles.statValue}>{fmt(parsed.mean)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Median (Md)</div>
              <div className={styles.statValue}>{fmt(parsed.median)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Mode (Mo)</div>
              <div className={styles.statValue}>
                {parsed.mode.modes.length > 0
                  ? parsed.mode.modes.map(fmt).join(', ')
                  : 'No mode'}
              </div>
              <div className={styles.statSub}>{parsed.mode.classification}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Range</div>
              <div className={styles.statValue}>{fmt(parsed.range.range)}</div>
              <div className={styles.statSub}>
                [{fmt(parsed.range.min)}, {fmt(parsed.range.max)}]
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>
                Variance ({sampleMode ? 's²' : 'σ²'})
              </div>
              <div className={styles.statValue}>{fmt(parsed.variance)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>
                Std Dev ({sampleMode ? 's' : 'σ'})
              </div>
              <div className={styles.statValue}>{fmt(parsed.sd)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>CV (%)</div>
              <div className={styles.statValue}>
                {parsed.cv !== null ? `${fmt(parsed.cv)}%` : 'N/A (mean=0)'}
              </div>
            </div>
          </div>

          <div className={styles.stepsWrap}>
            <button
              type="button"
              className={styles.stepsToggle}
              aria-expanded={showSteps}
              onClick={() => setShowSteps((s) => !s)}
            >
              <span>Show steps ({parsed.steps.length})</span>
              <span>{showSteps ? '▲' : '▼'}</span>
            </button>
            {showSteps && (
              <div className={styles.stepsList}>
                {parsed.steps.map((step, i) => (
                  <div key={i} className={styles.stepItem}>
                    <div className={styles.stepLabel}>{step.label}</div>
                    <SafeBlockMath math={step.latex} />
                    <div className={styles.stepNote}>{step.note}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default DataEntryCalculator;
