import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import { bayesPosterior } from '../../lib/stats/probability';
import styles from './M34Widget.module.css';

interface BayesPreset {
  id: string;
  label: string;
  mode: 'binary' | 'machines';
  prior: number;
  sensitivity: number;
  fpr: number;
  hLabel: string;
  eLabel: string;
}

const PRESETS: BayesPreset[] = [
  { id: 'disease', label: 'Disease Screening Test', mode: 'binary', prior: 0.01, sensitivity: 0.99, fpr: 0.05, hLabel: 'Disease', eLabel: 'Positive' },
  { id: 'spam', label: 'Email Spam Filter', mode: 'binary', prior: 0.3, sensitivity: 0.95, fpr: 0.02, hLabel: 'Spam', eLabel: 'Flagged' },
  { id: 'machines', label: 'Ex 3.2: 3 Machines / Servers', mode: 'machines', prior: 0.5, sensitivity: 0.03, fpr: 0.02, hLabel: 'M1', eLabel: 'Defective' },
];

const fmt = (n: number, d = 4) => Number(n.toFixed(d)).toString();

export const BayesLab: React.FC = () => {
  const [presetId, setPresetId] = useState('disease');
  const [mode, setMode] = useState<'binary' | 'machines'>('binary');
  const [prior, setPrior] = useState(0.01);
  const [sensitivity, setSensitivity] = useState(0.99);
  const [fpr, setFpr] = useState(0.05);
  const [hLabel, setHLabel] = useState('Disease');
  const [eLabel, setELabel] = useState('Positive');
  const [history, setHistory] = useState<string[]>([]);
  const [showSteps, setShowSteps] = useState(true);

  const [mPriors] = useState([0.5, 0.3, 0.2]);
  const [mLikes] = useState([0.03, 0.02, 0.04]);

  const currentPrior = useMemo(() => {
    let p = prior;
    for (const ev of history) {
      const likes = ev === '+' ? [sensitivity, fpr] : [1 - sensitivity, 1 - fpr];
      const res = bayesPosterior([p, 1 - p], likes, [hLabel, `No ${hLabel}`]);
      p = res.value.posteriors[0];
    }
    return p;
  }, [prior, sensitivity, fpr, history, hLabel]);

  const binaryRes = useMemo(
    () => bayesPosterior([currentPrior, 1 - currentPrior], [sensitivity, fpr], [hLabel, `No ${hLabel}`]),
    [currentPrior, sensitivity, fpr, hLabel],
  );

  const machineRes = useMemo(
    () => bayesPosterior(mPriors, mLikes, ['Server A', 'Server B', 'Server C']),
    [mPriors, mLikes],
  );

  const applyPreset = (id: string) => {
    setPresetId(id);
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setMode(f.mode);
    setPrior(f.prior);
    setSensitivity(f.sensitivity);
    setFpr(f.fpr);
    setHLabel(f.hLabel);
    setELabel(f.eLabel);
    setHistory([]);
  };

  const reset = () => applyPreset('disease');

  const nTotal = 10000;
  const nH = Math.round(nTotal * currentPrior);
  const nNotH = nTotal - nH;
  const nTP = Math.round(nH * sensitivity);
  const nFP = Math.round(nNotH * fpr);
  const nPos = nTP + nFP;

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Bayes&apos; Theorem Lab</h3>
        <div className={styles.toolbar}>
          <select
            aria-label="Use example"
            className={styles.select}
            value={presetId}
            onChange={(e) => applyPreset(e.target.value)}
          >
            <option value="">Use example...</option>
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

      {mode === 'binary' ? (
        <>
          <div className={styles.controls}>
            <label className={styles.field}>
              <span>Prior P({hLabel}): {fmt(prior, 3)}</span>
              <input
                aria-label="Prior probability"
                type="range"
                min={0.005}
                max={0.95}
                step={0.005}
                value={prior}
                onChange={(e) => { setPrior(parseFloat(e.target.value)); setHistory([]); }}
              />
            </label>
            <label className={styles.field}>
              <span>Sensitivity P({eLabel}|{hLabel}): {fmt(sensitivity, 2)}</span>
              <input
                aria-label="Sensitivity"
                type="range"
                min={0.05}
                max={0.999}
                step={0.01}
                value={sensitivity}
                onChange={(e) => setSensitivity(parseFloat(e.target.value))}
              />
            </label>
            <label className={styles.field}>
              <span>False-Positive P({eLabel}|No {hLabel}): {fmt(fpr, 2)}</span>
              <input
                aria-label="False positive rate"
                type="range"
                min={0.005}
                max={0.5}
                step={0.005}
                value={fpr}
                onChange={(e) => setFpr(parseFloat(e.target.value))}
              />
            </label>
          </div>

          <div className={styles.split}>
            <div className={styles.statCard} aria-label="Natural frequency view out of 10000">
              <div className={styles.statLabel}>Natural Frequency (out of 10,000)</div>
              <p style={{ margin: '6px 0', fontSize: '0.88rem' }}>
                <strong>{nH}</strong> have {hLabel} ({nTP} test {eLabel});{' '}
                <strong>{nNotH}</strong> do not ({nFP} false {eLabel}).
              </p>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>
                Out of <strong>{nPos}</strong> total {eLabel} results,{' '}
                <strong>{nTP}</strong> are true {hLabel} ({nPos > 0 ? fmt((nTP / nPos) * 100, 1) : 0}%).
              </p>
            </div>
            <div className={styles.statCard} aria-label="Bayes posterior and sequential updating">
              <div className={styles.statLabel}>Posterior P({hLabel} | {eLabel})</div>
              <div className={styles.statValue}>{fmt(binaryRes.value.posteriors[0])}</div>
              <div className={styles.toolbar} style={{ marginTop: 8 }}>
                <button type="button" className={styles.btn} onClick={() => setHistory((h) => [...h, '+'])}>
                  + {eLabel} Round
                </button>
                <button type="button" className={styles.btn} onClick={() => setHistory((h) => [...h, '-'])}>
                  + Negative Round
                </button>
                {history.length > 0 && (
                  <button type="button" className={styles.btn} onClick={() => setHistory([])}>
                    Clear ({history.join('')})
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.statsGrid} aria-label="Three server Bayes posterior results">
          {machineRes.value.labels.map((lbl, idx) => (
            <div key={lbl} className={styles.statCard}>
              <div className={styles.statLabel}>
                {lbl} (Prior {mPriors[idx]}, Defect {mLikes[idx]})
              </div>
              <div className={styles.statValue}>
                P({lbl} | Defect) = {fmt(machineRes.value.posteriors[idx])}
              </div>
            </div>
          ))}
        </div>
      )}

      {showSteps && (
        <div className={styles.stepsPanel}>
          {(mode === 'binary' ? binaryRes.steps : machineRes.steps).map((s, i) => (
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
