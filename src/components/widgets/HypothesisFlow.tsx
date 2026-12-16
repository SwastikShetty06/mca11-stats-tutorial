import React, { useMemo, useState } from 'react';
import {
  tTestOneSample,
  zTestMean,
  zTestProportion,
  type TailType,
} from '../../lib/stats/hypothesis';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

const STEPS = [
  '1. State H₀ & H₁',
  '2. Choose α & Tail',
  '3. Choose Test',
  '4. Compute Statistic',
  '5. Decision',
];

const PRESETS = [
  { label: 'Server Latency (z-test, n=36)', test: 'z-mean', mu0: 120, xbar: 126, sd: 15, n: 36, alpha: 0.05, tail: 'right' as TailType },
  { label: 'Small Batch Weight (t-test, n=12)', test: 't-one', mu0: 50, xbar: 47.5, sd: 4.2, n: 12, alpha: 0.05, tail: 'two' as TailType },
  { label: 'Click Rate (z-prop, n=200)', test: 'z-prop', mu0: 0.25, xbar: 0.31, sd: 0, n: 200, alpha: 0.05, tail: 'right' as TailType },
];

export const HypothesisFlow: React.FC = () => {
  const [step, setStep] = useState(0);
  const [showTree, setShowTree] = useState(false);
  const [dataKind, setDataKind] = useState<'mean' | 'prop' | 'cat'>('mean');
  const [knownSigmaOrLarge, setKnownSigmaOrLarge] = useState(true);
  const [testType, setTestType] = useState<'z-mean' | 't-one' | 'z-prop'>('z-mean');
  const [mu0, setMu0] = useState(120);
  const [xbar, setXbar] = useState(126);
  const [sd, setSd] = useState(15);
  const [n, setN] = useState(36);
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState<TailType>('right');
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const result = useMemo(() => {
    try {
      if (testType === 'z-prop') {
        return zTestProportion({ pHat: xbar, p0: mu0, n, alpha, tail });
      }
      if (testType === 't-one') {
        return tTestOneSample({ sampleMean: xbar, popMean: mu0, sampleSd: sd, n, alpha, tail });
      }
      return zTestMean({ sampleMean: xbar, popMean: mu0, popSd: sd, n, alpha, tail });
    } catch (e) {
      return e instanceof Error ? e.message : 'Invalid inputs';
    }
  }, [testType, mu0, xbar, sd, n, alpha, tail]);

  const applyPreset = (idxStr: string) => {
    setPresetIdx(idxStr);
    if (!idxStr) return;
    const p = PRESETS[Number(idxStr)];
    if (p) {
      setTestType(p.test as 'z-mean' | 't-one' | 'z-prop');
      setMu0(p.mu0);
      setXbar(p.xbar);
      setSd(p.sd);
      setN(p.n);
      setAlpha(p.alpha);
      setTail(p.tail);
    }
  };

  const reset = () => {
    setStep(0);
    setTestType('z-mean');
    setMu0(120);
    setXbar(126);
    setSd(15);
    setN(36);
    setAlpha(0.05);
    setTail('right');
    setPresetIdx('');
  };

  const recommended =
    dataKind === 'cat'
      ? 'Chi-Square Test (Goodness of Fit or Independence)'
      : dataKind === 'prop'
        ? 'z-Test for Proportion'
        : knownSigmaOrLarge
          ? 'z-Test for Mean (σ known or n ≥ 30)'
          : 'Student t-Test (σ unknown and n < 30)';

  const tailSym = tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<';
  const paramSym = testType === 'z-prop' ? 'P' : '\\mu';

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>5-Step Hypothesis Testing Wizard</h3>
          <p className={styles.subtitle}>Walk through H₀/H₁, α, test selection, statistic, and decision</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            {PRESETS.map((p, i) => (<option key={p.label} value={i}>{p.label}</option>))}
          </select>
          <button type="button" className={styles.btn} onClick={() => setShowTree((t) => !t)}>Which test do I use?</button>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>{showSteps ? 'Hide steps' : 'Show steps'}</button>
        </div>
      </div>

      {showTree && (
        <div className={styles.chartBox} aria-label="Decision tree helper for selecting statistical test">
          <div className={styles.tabs}>
            <button type="button" className={`${styles.tab} ${dataKind === 'mean' ? styles.tabActive : ''}`} onClick={() => setDataKind('mean')}>Numerical Mean</button>
            <button type="button" className={`${styles.tab} ${dataKind === 'prop' ? styles.tabActive : ''}`} onClick={() => setDataKind('prop')}>Proportion</button>
            <button type="button" className={`${styles.tab} ${dataKind === 'cat' ? styles.tabActive : ''}`} onClick={() => setDataKind('cat')}>Categorical Counts</button>
          </div>
          {dataKind === 'mean' && (
            <label className={styles.checkboxLabel}>
              <input type="checkbox" checked={knownSigmaOrLarge} onChange={(e) => setKnownSigmaOrLarge(e.target.checked)} />
              <span>Population σ known OR sample size n ≥ 30</span>
            </label>
          )}
          <div className={styles.stepNote} style={{ marginTop: 8 }}>
            Recommended: <strong>{recommended}</strong>
          </div>
        </div>
      )}

      <div className={styles.tabs} role="tablist" aria-label="Hypothesis testing 5-step wizard">
        {STEPS.map((label, idx) => (
          <button key={label} type="button" className={`${styles.tab} ${step === idx ? styles.tabActive : ''}`} onClick={() => setStep(idx)}>
            {label}
          </button>
        ))}
      </div>

      {step === 0 && (
        <div className={styles.chartBox}>
          <SafeBlockMath math={`H_0: ${paramSym} = ${mu0} \\quad \\text{vs.} \\quad H_1: ${paramSym} ${tailSym} ${mu0}`} />
          <div className={styles.controlsGrid}>
            <label className={styles.control}>
              <span className={styles.controlLabel}>Null Value ({testType === 'z-prop' ? 'P₀' : 'μ₀'})</span>
              <input className={styles.input} type="number" step="any" value={mu0} onChange={(e) => setMu0(Number(e.target.value))} />
            </label>
            <label className={styles.control}>
              <span className={styles.controlLabel}>Observed ({testType === 'z-prop' ? 'p̂' : 'x̄'})</span>
              <input className={styles.input} type="number" step="any" value={xbar} onChange={(e) => setXbar(Number(e.target.value))} />
            </label>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className={styles.controlsGrid}>
          <label className={styles.control}>
            <span className={styles.controlLabel}>Significance α</span>
            <select className={styles.select} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))}>
              <option value={0.1}>0.10</option>
              <option value={0.05}>0.05</option>
              <option value={0.01}>0.01</option>
            </select>
          </label>
          <label className={styles.control}>
            <span className={styles.controlLabel}>Tail Type</span>
            <select className={styles.select} value={tail} onChange={(e) => setTail(e.target.value as TailType)}>
              <option value="two">Two-tailed (≠)</option>
              <option value="right">Right-tailed (&gt;)</option>
              <option value="left">Left-tailed (&lt;)</option>
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className={styles.controlsGrid}>
          <label className={styles.control}>
            <span className={styles.controlLabel}>Test Type</span>
            <select className={styles.select} value={testType} onChange={(e) => setTestType(e.target.value as 'z-mean' | 't-one' | 'z-prop')}>
              <option value="z-mean">One-Sample z-Test (Mean)</option>
              <option value="t-one">One-Sample t-Test (Mean)</option>
              <option value="z-prop">One-Sample z-Test (Proportion)</option>
            </select>
          </label>
          <label className={styles.control}>
            <span className={styles.controlLabel}>Sample Size (n)</span>
            <input className={styles.input} type="number" min={2} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
          {testType !== 'z-prop' && (
            <label className={styles.control}>
              <span className={styles.controlLabel}>Std Dev ({testType === 'z-mean' ? 'σ' : 's'})</span>
              <input className={styles.input} type="number" step="any" min={0.01} value={sd} onChange={(e) => setSd(Number(e.target.value))} />
            </label>
          )}
        </div>
      )}

      {typeof result === 'string' ? (
        <div className={styles.errorBox}>{result}</div>
      ) : (
        <>
          {(step === 3 || step === 4) && (
            <>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Test Statistic</div>
                  <div className={styles.statValue}>{result.value.statistic.toFixed(4)}</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Critical Value</div>
                  <div className={styles.statValue}>{result.value.criticalValue.toFixed(4)}</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>p-value</div>
                  <div className={styles.statValue}>{result.value.pValue.toFixed(5)}</div>
                </div>
              </div>
              <div className={`${styles.verdict} ${result.value.rejectH0 ? styles.verdictReject : styles.verdictFail}`}>
                {result.value.decisionText}
              </div>
            </>
          )}

          {showSteps && (
            <div className={styles.stepsPanel}>
              {result.steps.map((st, i) => (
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

export default HypothesisFlow;
