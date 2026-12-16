import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import { bayesPosterior, totalProbability } from '../../lib/stats/probability';
import styles from './M34Widget.module.css';

interface TreePreset {
  id: string;
  label: string;
  b1Label: string;
  b2Label: string;
  aLabel: string;
  pB1: number;
  pAB1: number;
  pAB2: number;
}

const PRESETS: TreePreset[] = [
  { id: 'medical', label: 'Medical Test (Rare Disease)', b1Label: 'Disease', b2Label: 'Healthy', aLabel: 'Pos', pB1: 0.02, pAB1: 0.95, pAB2: 0.05 },
  { id: 'factory', label: 'Two Machines Defective', b1Label: 'Machine 1', b2Label: 'Machine 2', aLabel: 'Defect', pB1: 0.6, pAB1: 0.03, pAB2: 0.07 },
  { id: 'weather', label: 'Rain & Traffic Delay', b1Label: 'Rain', b2Label: 'Clear', aLabel: 'Delay', pB1: 0.3, pAB1: 0.5, pAB2: 0.1 },
];

const fmt = (n: number) => Number(n.toFixed(4)).toString();
const clamp01 = (v: number) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));

export const ProbabilityTree: React.FC = () => {
  const [presetId, setPresetId] = useState('factory');
  const [pB1, setPB1] = useState(0.6);
  const [pAB1, setPAB1] = useState(0.03);
  const [pAB2, setPAB2] = useState(0.07);
  const [b1Label, setB1Label] = useState('Machine 1');
  const [b2Label, setB2Label] = useState('Machine 2');
  const [aLabel, setALabel] = useState('Defect');
  const [reverseView, setReverseView] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  const pB2 = 1 - pB1;
  const priors = [pB1, pB2];
  const likesA = [pAB1, pAB2];
  const likesNotA = [1 - pAB1, 1 - pAB2];

  const totRes = useMemo(() => totalProbability(priors, likesA), [pB1, pAB1, pAB2]);
  const pA = totRes.value;
  const pNotA = 1 - pA;

  const bayesA = useMemo(
    () => (pA > 0 ? bayesPosterior(priors, likesA, [b1Label, b2Label]) : null),
    [pB1, pAB1, pAB2, pA, b1Label, b2Label],
  );
  const bayesNotA = useMemo(
    () => (pNotA > 0 ? bayesPosterior(priors, likesNotA, [b1Label, b2Label]) : null),
    [pB1, pAB1, pAB2, pNotA, b1Label, b2Label],
  );

  const applyPreset = (id: string) => {
    setPresetId(id);
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setPB1(f.pB1);
    setPAB1(f.pAB1);
    setPAB2(f.pAB2);
    setB1Label(f.b1Label);
    setB2Label(f.b2Label);
    setALabel(f.aLabel);
  };

  const reset = () => applyPreset('factory');

  const j11 = pB1 * pAB1;
  const j10 = pB1 * (1 - pAB1);
  const j21 = pB2 * pAB2;
  const j20 = pB2 * (1 - pAB2);

  const rB1A = bayesA ? bayesA.value.posteriors[0] : 0;
  const rB2A = bayesA ? bayesA.value.posteriors[1] : 0;
  const rB1NA = bayesNotA ? bayesNotA.value.posteriors[0] : 0;
  const rB2NA = bayesNotA ? bayesNotA.value.posteriors[1] : 0;

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>2-Stage Probability Tree &amp; Reverse Bayes</h3>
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
            className={`${styles.btn} ${reverseView ? styles.btnPrimary : ''}`}
            onClick={() => setReverseView((v) => !v)}
          >
            {reverseView ? 'Show Forward Tree' : 'Show Reverse Bayes Tree'}
          </button>
          <button
            type="button"
            className={`${styles.btn} ${showSteps ? styles.btnActive : ''}`}
            onClick={() => setShowSteps((s) => !s)}
          >
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.controls}>
        <label className={styles.fieldRow}>
          P({b1Label}):
          <input
            aria-label={`P(${b1Label})`}
            type="number"
            min={0}
            max={1}
            step={0.05}
            className={styles.numInput}
            value={pB1}
            onChange={(e) => setPB1(clamp01(parseFloat(e.target.value)))}
          />
        </label>
        <label className={styles.fieldRow}>
          P({aLabel} | {b1Label}):
          <input
            aria-label={`P(${aLabel} | ${b1Label})`}
            type="number"
            min={0}
            max={1}
            step={0.01}
            className={styles.numInput}
            value={pAB1}
            onChange={(e) => setPAB1(clamp01(parseFloat(e.target.value)))}
          />
        </label>
        <label className={styles.fieldRow}>
          P({aLabel} | {b2Label}):
          <input
            aria-label={`P(${aLabel} | ${b2Label})`}
            type="number"
            min={0}
            max={1}
            step={0.01}
            className={styles.numInput}
            value={pAB2}
            onChange={(e) => setPAB2(clamp01(parseFloat(e.target.value)))}
          />
        </label>
      </div>

      <div className={styles.svgWrap}>
        <svg
          viewBox="0 0 540 240"
          width="100%"
          style={{ maxWidth: 620, display: 'block', margin: '0 auto' }}
          aria-label={reverseView ? 'Reverse Bayes probability tree' : 'Forward 2-stage probability tree'}
        >
          {!reverseView ? (
            <>
              <line x1="40" y1="120" x2="180" y2="65" stroke="var(--primary)" strokeWidth="2.5" />
              <line x1="40" y1="120" x2="180" y2="175" stroke="var(--accent)" strokeWidth="2.5" />
              <line x1="180" y1="65" x2="360" y2="35" stroke="var(--primary)" strokeWidth="2" />
              <line x1="180" y1="65" x2="360" y2="95" stroke="var(--border)" strokeWidth="2" />
              <line x1="180" y1="175" x2="360" y2="145" stroke="var(--accent)" strokeWidth="2" />
              <line x1="180" y1="175" x2="360" y2="205" stroke="var(--border)" strokeWidth="2" />
              <circle cx="40" cy="120" r="5" fill="var(--text)" />
              <circle cx="180" cy="65" r="5" fill="var(--primary)" />
              <circle cx="180" cy="175" r="5" fill="var(--accent)" />
              <text x="105" y="78" fontSize="11" fill="var(--text)">{b1Label} ({fmt(pB1)})</text>
              <text x="105" y="168" fontSize="11" fill="var(--text)">{b2Label} ({fmt(pB2)})</text>
              <text x="265" y="42" fontSize="11" fill="var(--text)">{aLabel} ({fmt(pAB1)})</text>
              <text x="265" y="92" fontSize="11" fill="var(--text-muted)">Not {aLabel} ({fmt(1 - pAB1)})</text>
              <text x="265" y="152" fontSize="11" fill="var(--text)">{aLabel} ({fmt(pAB2)})</text>
              <text x="265" y="202" fontSize="11" fill="var(--text-muted)">Not {aLabel} ({fmt(1 - pAB2)})</text>
              <text x="372" y="39" fontSize="11" fontWeight="700" fill="var(--primary)">P = {fmt(j11)}</text>
              <text x="372" y="99" fontSize="11" fill="var(--text-muted)">P = {fmt(j10)}</text>
              <text x="372" y="149" fontSize="11" fontWeight="700" fill="var(--accent)">P = {fmt(j21)}</text>
              <text x="372" y="209" fontSize="11" fill="var(--text-muted)">P = {fmt(j20)}</text>
            </>
          ) : (
            <>
              <line x1="40" y1="120" x2="180" y2="65" stroke="var(--primary)" strokeWidth="2.5" />
              <line x1="40" y1="120" x2="180" y2="175" stroke="var(--text-muted)" strokeWidth="2" />
              <line x1="180" y1="65" x2="360" y2="35" stroke="var(--primary)" strokeWidth="2" />
              <line x1="180" y1="65" x2="360" y2="95" stroke="var(--accent)" strokeWidth="2" />
              <line x1="180" y1="175" x2="360" y2="145" stroke="var(--primary)" strokeWidth="2" />
              <line x1="180" y1="175" x2="360" y2="205" stroke="var(--accent)" strokeWidth="2" />
              <circle cx="40" cy="120" r="5" fill="var(--text)" />
              <circle cx="180" cy="65" r="5" fill="var(--primary)" />
              <circle cx="180" cy="175" r="5" fill="var(--text-muted)" />
              <text x="100" y="78" fontSize="11" fill="var(--text)">{aLabel} ({fmt(pA)})</text>
              <text x="100" y="168" fontSize="11" fill="var(--text-muted)">Not {aLabel} ({fmt(pNotA)})</text>
              <text x="255" y="42" fontSize="11" fill="var(--text)">{b1Label} ({fmt(rB1A)})</text>
              <text x="255" y="92" fontSize="11" fill="var(--text)">{b2Label} ({fmt(rB2A)})</text>
              <text x="255" y="152" fontSize="11" fill="var(--text)">{b1Label} ({fmt(rB1NA)})</text>
              <text x="255" y="202" fontSize="11" fill="var(--text)">{b2Label} ({fmt(rB2NA)})</text>
              <text x="372" y="39" fontSize="11" fontWeight="700" fill="var(--primary)">P = {fmt(j11)}</text>
              <text x="372" y="99" fontSize="11" fontWeight="700" fill="var(--accent)">P = {fmt(j21)}</text>
              <text x="372" y="149" fontSize="11" fill="var(--text-muted)">P = {fmt(j10)}</text>
              <text x="372" y="209" fontSize="11" fill="var(--text-muted)">P = {fmt(j20)}</text>
            </>
          )}
        </svg>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total P({aLabel})</div>
          <div className={styles.statValue}>{fmt(pA)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P({b1Label} | {aLabel})</div>
          <div className={styles.statValue}>{bayesA ? fmt(rB1A) : 'N/A'}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P({b2Label} | {aLabel})</div>
          <div className={styles.statValue}>{bayesA ? fmt(rB2A) : 'N/A'}</div>
        </div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {[...totRes.steps, ...(bayesA ? bayesA.steps : [])].map((s, i) => (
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
