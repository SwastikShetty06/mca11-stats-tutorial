import React, { useMemo, useState } from 'react';
import { BlockMath } from 'react-katex';
import { additionTheorem } from '../../lib/stats/probability';
import styles from './M34Widget.module.css';

type SetOp = 'union' | 'inter' | 'compA' | 'diffAB';

interface VennPreset {
  id: string;
  label: string;
  sets: 2 | 3;
  pA: number;
  pB: number;
  pAB: number;
  pC: number;
  op: SetOp;
}

const PRESETS: VennPreset[] = [
  { id: 'overlap', label: 'Overlapping Events (2-Set)', sets: 2, pA: 0.5, pB: 0.4, pAB: 0.15, pC: 0.3, op: 'union' },
  { id: 'disjoint', label: 'Mutually Exclusive (2-Set)', sets: 2, pA: 0.35, pB: 0.45, pAB: 0, pC: 0.2, op: 'inter' },
  { id: 'three', label: 'Three Events (A, B, C)', sets: 3, pA: 0.45, pB: 0.4, pAB: 0.12, pC: 0.35, op: 'diffAB' },
];

const OP_LABELS: Record<SetOp, string> = {
  union: 'A ∪ B',
  inter: 'A ∩ B',
  compA: "A'",
  diffAB: 'A − B',
};

const fmt = (n: number) => Number(n.toFixed(4)).toString();
const clamp01 = (v: number) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));

export const VennDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState('overlap');
  const [sets, setSets] = useState<2 | 3>(2);
  const [op, setOp] = useState<SetOp>('union');
  const [pA, setPA] = useState(0.5);
  const [pB, setPB] = useState(0.4);
  const [pAB, setPAB] = useState(0.15);
  const [pC, setPC] = useState(0.3);
  const [showSteps, setShowSteps] = useState(true);

  const safePAB = Math.min(pAB, pA, pB, Math.max(0, pA + pB - 0));
  const maxUnionSafePAB = Math.max(safePAB, pA + pB - 1);
  const effectivePAB = Math.min(Math.min(pA, pB), Math.max(0, maxUnionSafePAB));

  const addRes = useMemo(
    () => additionTheorem(pA, pB, effectivePAB),
    [pA, pB, effectivePAB],
  );

  const pUnion = addRes.value;
  const pCompA = 1 - pA;
  const pDiffAB = Math.max(0, pA - effectivePAB);
  const pDiffBA = Math.max(0, pB - effectivePAB);
  const pOutside = Math.max(0, 1 - pUnion);

  const applyPreset = (id: string) => {
    setPresetId(id);
    const f = PRESETS.find((p) => p.id === id);
    if (!f) return;
    setSets(f.sets);
    setPA(f.pA);
    setPB(f.pB);
    setPAB(f.pAB);
    setPC(f.pC);
    setOp(f.op);
  };

  const reset = () => applyPreset('overlap');

  const hiFill = 'rgba(79, 70, 229, 0.36)';
  const baseFill = 'rgba(148, 163, 184, 0.14)';
  const strokeCol = 'var(--primary)';

  const cy = sets === 2 ? 120 : 102;
  const cA = { cx: 145, cy, r: 66 };
  const cB = { cx: 235, cy, r: 66 };
  const cC = { cx: 190, cy: 162, r: 62 };

  const activeVal =
    op === 'union' ? pUnion : op === 'inter' ? effectivePAB : op === 'compA' ? pCompA : pDiffAB;

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h3 className={styles.title}>Venn Diagram &amp; Event Algebra</h3>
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
        <div className={styles.toolbar}>
          <button
            type="button"
            className={`${styles.btn} ${sets === 2 ? styles.btnPrimary : ''}`}
            onClick={() => setSets(2)}
          >
            2 Sets
          </button>
          <button
            type="button"
            className={`${styles.btn} ${sets === 3 ? styles.btnPrimary : ''}`}
            onClick={() => setSets(3)}
          >
            3 Sets
          </button>
        </div>
        <div className={styles.toolbar}>
          {(Object.keys(OP_LABELS) as SetOp[]).map((k) => (
            <button
              key={k}
              type="button"
              className={`${styles.btn} ${op === k ? styles.btnActive : ''}`}
              onClick={() => setOp(k)}
            >
              {OP_LABELS[k]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <label className={styles.fieldRow}>
          P(A):
          <input aria-label="P(A)" type="number" min={0} max={1} step={0.05} className={styles.numInput} value={pA} onChange={(e) => setPA(clamp01(parseFloat(e.target.value)))} />
        </label>
        <label className={styles.fieldRow}>
          P(B):
          <input aria-label="P(B)" type="number" min={0} max={1} step={0.05} className={styles.numInput} value={pB} onChange={(e) => setPB(clamp01(parseFloat(e.target.value)))} />
        </label>
        <label className={styles.fieldRow}>
          P(A∩B):
          <input aria-label="P(A and B)" type="number" min={0} max={Math.min(pA, pB)} step={0.05} className={styles.numInput} value={effectivePAB} onChange={(e) => setPAB(clamp01(parseFloat(e.target.value)))} />
        </label>
        {sets === 3 && (
          <label className={styles.fieldRow}>
            P(C):
            <input aria-label="P(C)" type="number" min={0} max={1} step={0.05} className={styles.numInput} value={pC} onChange={(e) => setPC(clamp01(parseFloat(e.target.value)))} />
          </label>
        )}
      </div>

      <div className={styles.svgWrap}>
        <svg viewBox="0 0 380 245" width="100%" style={{ maxWidth: 440, display: 'block', margin: '0 auto' }} aria-label={`${sets}-set Venn diagram highlighting ${OP_LABELS[op]}`}>
          <defs>
            <clipPath id="venn-clip-a"><circle cx={cA.cx} cy={cA.cy} r={cA.r} /></clipPath>
            <clipPath id="venn-clip-b"><circle cx={cB.cx} cy={cB.cy} r={cB.r} /></clipPath>
            <mask id="venn-mask-not-a"><rect x="0" y="0" width="380" height="245" fill="white" /><circle cx={cA.cx} cy={cA.cy} r={cA.r} fill="black" /></mask>
            <mask id="venn-mask-not-b"><rect x="0" y="0" width="380" height="245" fill="white" /><circle cx={cB.cx} cy={cB.cy} r={cB.r} fill="black" /></mask>
          </defs>
          <rect x="8" y="8" width="364" height="228" rx="12" fill={op === 'compA' ? hiFill : baseFill} mask={op === 'compA' ? 'url(#venn-mask-not-a)' : undefined} stroke="var(--border)" />
          <text x="20" y="28" fontSize="13" fontWeight="700" fill="var(--text-muted)">S</text>
          <circle cx={cA.cx} cy={cA.cy} r={cA.r} fill={op === 'union' ? hiFill : baseFill} stroke={strokeCol} strokeWidth="2" />
          <circle cx={cB.cx} cy={cB.cy} r={cB.r} fill={op === 'union' ? hiFill : baseFill} stroke="var(--accent)" strokeWidth="2" />
          {op === 'inter' && <circle cx={cB.cx} cy={cB.cy} r={cB.r} fill={hiFill} clipPath="url(#venn-clip-a)" />}
          {op === 'diffAB' && <circle cx={cA.cx} cy={cA.cy} r={cA.r} fill={hiFill} mask="url(#venn-mask-not-b)" />}
          {sets === 3 && (
            <>
              <circle cx={cC.cx} cy={cC.cy} r={cC.r} fill="rgba(22, 163, 74, 0.12)" stroke="var(--success)" strokeWidth="2" />
              <text x={cC.cx} y={cC.cy + 46} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--success)">C ({fmt(pC)})</text>
            </>
          )}

          <text x={cA.cx - 32} y={cA.cy - 22} fontSize="13" fontWeight="700" fill="var(--primary)">A</text>
          <text x={cB.cx + 24} y={cB.cy - 22} fontSize="13" fontWeight="700" fill="var(--accent)">B</text>
          <text x={cA.cx - 26} y={cA.cy + 5} textAnchor="middle" fontSize="12" fill="var(--text)">{fmt(pDiffAB)}</text>
          <text x={(cA.cx + cB.cx) / 2} y={cA.cy + 5} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">{fmt(effectivePAB)}</text>
          <text x={cB.cx + 26} y={cB.cy + 5} textAnchor="middle" fontSize="12" fill="var(--text)">{fmt(pDiffBA)}</text>
          <text x="342" y="224" textAnchor="end" fontSize="11" fill="var(--text-muted)">Outside: {fmt(pOutside)}</text>
        </svg>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Selected: {OP_LABELS[op]}</div>
          <div className={styles.statValue}>{fmt(activeVal)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A ∪ B)</div>
          <div className={styles.statValue}>{fmt(pUnion)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A')</div>
          <div className={styles.statValue}>{fmt(pCompA)}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>P(A − B)</div>
          <div className={styles.statValue}>{fmt(pDiffAB)}</div>
        </div>
      </div>

      {showSteps && (
        <div className={styles.stepsPanel}>
          {addRes.steps.map((s, i) => (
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
