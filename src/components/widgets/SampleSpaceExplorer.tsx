import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import {
  additionTheorem,
  buildSampleSpace,
  conditionalProbability,
  eventAlgebra,
  SampleSpaceExperiment,
} from '../../lib/stats/probability';
import styles from './M34Widget.module.css';

interface Preset {
  id: string;
  label: string;
  exp: SampleSpaceExperiment;
  a: string[];
  b: string[];
}

const PRESETS: Preset[] = [
  { id: 'coins2', label: '2 Coins: >=1 Head & Same', exp: 'coin2', a: ['HH', 'HT', 'TH'], b: ['HH', 'TT'] },
  { id: 'dice2', label: '2 Dice: Sum=7 & D1 Even', exp: 'die2', a: ['(1,6)', '(2,5)', '(3,4)', '(4,3)', '(5,2)', '(6,1)'], b: ['(2,1)', '(2,2)', '(2,3)', '(2,4)', '(2,5)', '(2,6)', '(4,1)', '(4,2)', '(4,3)', '(4,4)', '(4,5)', '(4,6)', '(6,1)', '(6,2)', '(6,3)', '(6,4)', '(6,5)', '(6,6)'] },
  { id: 'die1', label: '1 Die: Even & >3', exp: 'die1', a: ['2', '4', '6'], b: ['4', '5', '6'] },
  { id: 'cards', label: 'Cards: Aces & Hearts', exp: 'cards', a: ['AS', 'AH', 'AD', 'AC'], b: ['AH', '2H', '3H', '4H', '5H', '6H', '7H', '8H', '9H', '10H', 'JH', 'QH', 'KH'] },
];

const EXP_LABELS: Record<SampleSpaceExperiment, string> = {
  coin1: '1 Coin',
  coin2: '2 Coins',
  die1: '1 Die',
  die2: '2 Dice',
  cards: '52-Card Deck',
};

const fmt = (n: number) => Number(n.toFixed(4)).toString();

export const SampleSpaceExplorer: React.FC = () => {
  const [presetId, setPresetId] = useState('dice2');
  const [exp, setExp] = useState<SampleSpaceExperiment>('die2');
  const [eventA, setEventA] = useState<string[]>(PRESETS[1].a);
  const [eventB, setEventB] = useState<string[]>(PRESETS[1].b);
  const [target, setTarget] = useState<'A' | 'B'>('A');
  const [showSteps, setShowSteps] = useState(true);

  const spaceRes = useMemo(() => buildSampleSpace(exp), [exp]);
  const space = spaceRes.value;
  const algRes = useMemo(() => eventAlgebra(space, eventA, eventB), [space, eventA, eventB]);
  const alg = algRes.value;

  const nS = space.length;
  const pA = eventA.length / nS;
  const pB = eventB.length / nS;
  const pAB = alg.intersection.length / nS;

  const addRes = useMemo(() => additionTheorem(pA, pB, pAB), [pA, pB, pAB]);
  const condRes = useMemo(
    () => (pB > 0 ? conditionalProbability(pAB, pB) : null),
    [pAB, pB],
  );

  const applyPreset = (id: string) => {
    setPresetId(id);
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setExp(found.exp);
    setEventA(found.a);
    setEventB(found.b);
  };

  const reset = () => {
    setEventA([]);
    setEventB([]);
    setPresetId('');
  };

  const changeExp = (next: SampleSpaceExperiment) => {
    setExp(next);
    setEventA([]);
    setEventB([]);
    setPresetId('');
  };

  const toggleOutcome = (o: string) => {
    const setter = target === 'A' ? setEventA : setEventB;
    setter((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]));
  };

  const setA = new Set(eventA);
  const setB = new Set(eventB);

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Sample Space Explorer</h3>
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

      <div className={styles.controls}>
        <label className={styles.fieldRow}>
          Experiment:
          <select
            aria-label="Sample space experiment"
            className={styles.select}
            value={exp}
            onChange={(e) => changeExp(e.target.value as SampleSpaceExperiment)}
          >
            {(Object.keys(EXP_LABELS) as SampleSpaceExperiment[]).map((k) => (
              <option key={k} value={k}>{EXP_LABELS[k]}</option>
            ))}
          </select>
        </label>
        <div className={styles.toolbar}>
          <span>Click outcomes to toggle:</span>
          <button
            type="button"
            className={`${styles.btn} ${target === 'A' ? styles.btnPrimary : ''}`}
            onClick={() => setTarget('A')}
          >
            Event A ({eventA.length})
          </button>
          <button
            type="button"
            className={`${styles.btn} ${target === 'B' ? styles.btnPrimary : ''}`}
            onClick={() => setTarget('B')}
          >
            Event B ({eventB.length})
          </button>
        </div>
      </div>

      <div
        className={styles.svgWrap}
        role="region"
        aria-label={`Sample space outcomes for ${EXP_LABELS[exp]} with ${nS} outcomes`}
      >
        <div className={styles.chipGrid}>
          {space.map((o) => {
            const inA = setA.has(o);
            const inB = setB.has(o);
            const cls = inA && inB ? styles.chipAB : inA ? styles.chipA : inB ? styles.chipB : '';
            return (
              <button
                key={o}
                type="button"
                className={`${styles.chip} ${cls}`}
                onClick={() => toggleOutcome(o)}
                aria-pressed={target === 'A' ? inA : inB}
              >
                {o}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A) = {eventA.length}/{nS}</div>
          <div className={styles.statValue}>{fmt(pA)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(B) = {eventB.length}/{nS}</div>
          <div className={styles.statValue}>{fmt(pB)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A ∪ B) = {alg.union.length}/{nS}</div>
          <div className={styles.statValue}>{fmt(addRes.value)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A ∩ B) = {alg.intersection.length}/{nS}</div>
          <div className={styles.statValue}>{fmt(pAB)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A | B)</div>
          <div className={styles.statValue}>{condRes ? fmt(condRes.value) : 'Undefined'}</div>
        </div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {[...spaceRes.steps, ...algRes.steps, ...addRes.steps, ...(condRes ? condRes.steps : [])].map((s, i) => (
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
