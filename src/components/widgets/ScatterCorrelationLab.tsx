import React, { useMemo, useRef, useState } from 'react';
import { pearsonDirect } from '../../lib/stats/correlation';
import { sdRaw } from '../../lib/stats/descriptive';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

interface Pt { x: number; y: number }

const PRESETS: Record<string, Pt[]> = {
  'r ≈ +0.95 (Strong +)': [
    { x: 15, y: 18 }, { x: 25, y: 30 }, { x: 38, y: 36 }, { x: 50, y: 55 },
    { x: 64, y: 60 }, { x: 75, y: 78 }, { x: 88, y: 86 },
  ],
  'r ≈ +0.50 (Moderate +)': [
    { x: 15, y: 35 }, { x: 28, y: 22 }, { x: 42, y: 60 }, { x: 55, y: 38 },
    { x: 68, y: 74 }, { x: 78, y: 52 }, { x: 88, y: 80 },
  ],
  'r ≈ 0 (No Linear)': [
    { x: 15, y: 50 }, { x: 25, y: 80 }, { x: 40, y: 20 }, { x: 50, y: 55 },
    { x: 62, y: 82 }, { x: 75, y: 22 }, { x: 88, y: 50 },
  ],
  'r ≈ -0.70 (Moderate -)': [
    { x: 15, y: 82 }, { x: 28, y: 60 }, { x: 40, y: 72 }, { x: 52, y: 40 },
    { x: 65, y: 48 }, { x: 78, y: 25 }, { x: 88, y: 20 },
  ],
  'r ≈ -0.98 (Strong -)': [
    { x: 14, y: 88 }, { x: 26, y: 75 }, { x: 40, y: 62 }, { x: 52, y: 50 },
    { x: 66, y: 36 }, { x: 78, y: 24 }, { x: 88, y: 14 },
  ],
};

const W = 560;
const H = 380;
const PAD = { l: 48, r: 20, t: 20, b: 38 };
const PLOT_W = W - PAD.l - PAD.r;
const PLOT_H = H - PAD.t - PAD.b;

const toSvgX = (x: number) => PAD.l + (x / 100) * PLOT_W;
const toSvgY = (y: number) => PAD.t + ((100 - y) / 100) * PLOT_H;
const fmt = (n: number) => (Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—');

function strengthLabel(r: number): string {
  const a = Math.abs(r);
  const dir = r > 0.05 ? 'Positive' : r < -0.05 ? 'Negative' : 'No';
  if (a >= 0.85) return `Very Strong ${dir}`;
  if (a >= 0.65) return `Strong ${dir}`;
  if (a >= 0.35) return `Moderate ${dir}`;
  if (a >= 0.1) return `Weak ${dir}`;
  return 'Negligible / Zero';
}

export const ScatterCorrelationLab: React.FC = () => {
  const [preset, setPreset] = useState<string>('r ≈ +0.95 (Strong +)');
  const [points, setPoints] = useState<Pt[]>(PRESETS['r ≈ +0.95 (Strong +)']);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [showSteps, setShowSteps] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const stats = useMemo(() => {
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    try {
      const pRes = pearsonDirect(xs, ys);
      const sdX = sdRaw(xs, false).value;
      const sdY = sdRaw(ys, false).value;
      const cov =
        points.reduce((acc, p) => acc + (p.x - pRes.value.meanX) * (p.y - pRes.value.meanY), 0) /
        points.length;
      return {
        r: pRes.value.r,
        r2: pRes.value.r ** 2,
        cov,
        sdX,
        sdY,
        steps: pRes.steps,
      };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Undefined correlation' };
    }
  }, [points]);

  const clientToData = (clientX: number, clientY: number): Pt => {
    const rect = svgRef.current!.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * W;
    const sy = ((clientY - rect.top) / rect.height) * H;
    const x = Math.max(0, Math.min(100, Math.round(((sx - PAD.l) / PLOT_W) * 100)));
    const y = Math.max(0, Math.min(100, Math.round(100 - ((sy - PAD.t) / PLOT_H) * 100)));
    return { x, y };
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragIdx !== null || (e.target as Element).tagName === 'circle') return;
    if (svgRef.current) setPoints((prev) => [...prev, clientToData(e.clientX, e.clientY)]);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragIdx === null || !svgRef.current) return;
    const pt = clientToData(e.clientX, e.clientY);
    setPoints((prev) => prev.map((p, i) => (i === dragIdx ? pt : p)));
  };

  const handlePreset = (key: string) => {
    setPreset(key);
    if (PRESETS[key]) setPoints(PRESETS[key].map((p) => ({ ...p })));
  };

  const handleReset = () => handlePreset('r ≈ +0.95 (Strong +)');

  return (
    <section className={styles.widget} aria-label="Scatter Correlation Lab">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Scatter Correlation Lab</h3>
          <p className={styles.subtitle}>
            Drag points, click empty space to add, or double-click a point to remove.
          </p>
        </div>
        <div className={styles.controls}>
          <select className={styles.select} aria-label="Use example preset" value={preset} onChange={(e) => handlePreset(e.target.value)}>
            {Object.keys(PRESETS).map((k) => <option key={k} value={k}>Use example: {k}</option>)}
          </select>
          <button type="button" className={styles.btn} onClick={() => setPoints((p) => [...p, { x: 50, y: 50 }])}>+ Add point</button>
          <button type="button" className={styles.btn} disabled={points.length <= 2} onClick={() => setPoints((p) => p.slice(0, -1))}>− Remove last</button>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      <div className={styles.chartWrap} aria-label="Interactive scatter plot for Pearson correlation">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className={styles.svgPlot}
          onPointerDown={handleSvgPointerDown}
          onPointerMove={handleSvgPointerMove}
          onPointerUp={() => setDragIdx(null)}
        >
          {[0, 20, 40, 60, 80, 100].map((t) => (
            <g key={t}>
              <line x1={toSvgX(t)} y1={PAD.t} x2={toSvgX(t)} y2={H - PAD.b} stroke="var(--border)" strokeDasharray="3 3" />
              <line x1={PAD.l} y1={toSvgY(t)} x2={W - PAD.r} y2={toSvgY(t)} stroke="var(--border)" strokeDasharray="3 3" />
              <text x={toSvgX(t)} y={H - 14} textAnchor="middle" fill="var(--text-muted)" fontSize="11">{t}</text>
              <text x={PAD.l - 8} y={toSvgY(t) + 4} textAnchor="end" fill="var(--text-muted)" fontSize="11">{t}</text>
            </g>
          ))}
          <line x1={PAD.l} y1={H - PAD.b} x2={W - PAD.r} y2={H - PAD.b} stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={H - PAD.b} stroke="var(--text-muted)" strokeWidth="1.5" />
          {points.map((pt, i) => (
            <circle
              key={i}
              cx={toSvgX(pt.x)}
              cy={toSvgY(pt.y)}
              r={8}
              fill={dragIdx === i ? '#06B6D4' : '#4F46E5'}
              stroke="#FFFFFF"
              strokeWidth={2}
              style={{ cursor: 'grab' }}
              onPointerDown={(e) => {
                e.stopPropagation();
                (e.target as Element).setPointerCapture(e.pointerId);
                setDragIdx(i);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (points.length > 2) setPoints((prev) => prev.filter((_, idx) => idx !== i));
              }}
            />
          ))}
        </svg>
      </div>

      {'error' in stats ? <div className={styles.errorBox}>{stats.error}</div> : (
        <>
          <div className={styles.statGrid}>
            <div className={styles.statCard}><div className={styles.statLabel}>Pearson r</div><div className={styles.statValue}>{fmt(stats.r)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>r² (Determination)</div><div className={styles.statValue}>{fmt(stats.r2)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Strength</div><div className={styles.statValue}>{strengthLabel(stats.r)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Points (n)</div><div className={styles.statValue}>{points.length}</div></div>
          </div>

          <div className={styles.formulaBox}>
            <SafeBlockMath math={`r = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y} = \\frac{${fmt(stats.cov)}}{${fmt(stats.sdX)} \\times ${fmt(stats.sdY)}} = ${fmt(stats.r)}`} />
          </div>

          <div className={styles.stepsWrap}>
            <button type="button" className={styles.stepsToggle} aria-expanded={showSteps} onClick={() => setShowSteps((s) => !s)}>
              <span>Show steps ({stats.steps.length})</span>
              <span>{showSteps ? '▲' : '▼'}</span>
            </button>
            {showSteps && (
              <div className={styles.stepsList}>
                {stats.steps.map((s, i) => (
                  <div key={i} className={styles.stepItem}>
                    <div className={styles.stepLabel}>{s.label}</div>
                    <SafeBlockMath math={s.latex} />
                    <div className={styles.stepNote}>{s.note}</div>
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

export default ScatterCorrelationLab;
