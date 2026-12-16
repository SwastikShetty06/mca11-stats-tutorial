import React, { useMemo, useState } from 'react';
import { regressionCoefficients } from '../../lib/stats/correlation';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

interface Pt { x: number; y: number }

const PRESETS: Record<string, Pt[]> = {
  'Study Hours vs Score': [
    { x: 2, y: 50 }, { x: 3, y: 58 }, { x: 4, y: 62 }, { x: 5, y: 70 },
    { x: 6, y: 74 }, { x: 7, y: 84 }, { x: 8, y: 88 },
  ],
  'Price vs Demand': [
    { x: 10, y: 85 }, { x: 20, y: 72 }, { x: 30, y: 64 }, { x: 40, y: 48 },
    { x: 50, y: 38 }, { x: 60, y: 24 },
  ],
  'Moderate Scatter': [
    { x: 1, y: 3 }, { x: 2, y: 6 }, { x: 3, y: 4 }, { x: 4, y: 8 },
    { x: 5, y: 7 }, { x: 6, y: 11 }, { x: 7, y: 10 },
  ],
};

const W = 560;
const H = 360;
const PAD = { l: 48, r: 24, t: 20, b: 36 };
const fmt = (n: number) => (Number.isFinite(n) ? Number(n.toFixed(4)).toString() : '—');

export const RegressionLab: React.FC = () => {
  const [preset, setPreset] = useState<string>('Study Hours vs Score');
  const [points, setPoints] = useState<Pt[]>(PRESETS['Study Hours vs Score']);
  const [showResiduals, setShowResiduals] = useState<boolean>(true);
  const [predictXInput, setPredictXInput] = useState<string>('5.5');
  const [slopeOffset, setSlopeOffset] = useState<number>(0);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const analysis = useMemo(() => {
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    try {
      const regRes = regressionCoefficients(xs, ys);
      const reg = regRes.value;
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const padX = Math.max(1, (maxX - minX) * 0.18);
      const padY = Math.max(1, (maxY - minY) * 0.18);
      const domX: [number, number] = [minX - padX, maxX + padX];
      const domY: [number, number] = [minY - padY, maxY + padY];

      const adjSlope = reg.byx + slopeOffset;
      const adjIntercept = reg.meanY - adjSlope * reg.meanX;
      const adjSSE = points.reduce((s, p) => {
        const yHat = adjIntercept + adjSlope * p.x;
        return s + (p.y - yHat) ** 2;
      }, 0);

      const xVal = Number(predictXInput);
      const predictedY = Number.isFinite(xVal) ? reg.predictY(xVal) : null;

      return { reg, domX, domY, adjSlope, adjIntercept, adjSSE, predictedY, steps: regRes.steps };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Regression undefined' };
    }
  }, [points, slopeOffset, predictXInput]);

  const handlePreset = (key: string) => {
    setPreset(key);
    if (PRESETS[key]) {
      setPoints(PRESETS[key].map((p) => ({ ...p })));
      setPredictXInput(String(PRESETS[key][Math.floor(PRESETS[key].length / 2)].x));
      setSlopeOffset(0);
    }
  };

  const handleReset = () => {
    handlePreset('Study Hours vs Score');
    setShowResiduals(true);
    setShowSteps(false);
  };

  return (
    <section className={styles.widget} aria-label="Regression Lab">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Regression Lines & Least-Squares Lab</h3>
          <p className={styles.subtitle}>
            Compare Y on X (#4F46E5) and X on Y (#DC2626), toggle residuals, and test SSE minimization.
          </p>
        </div>
        <div className={styles.controls}>
          <select className={styles.select} aria-label="Use example preset" value={preset} onChange={(e) => handlePreset(e.target.value)}>
            {Object.keys(PRESETS).map((k) => <option key={k} value={k}>Use example: {k}</option>)}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      {'error' in analysis ? <div className={styles.errorBox}>{analysis.error}</div> : (() => {
        const { reg, domX, domY, adjSlope, adjIntercept, adjSSE, predictedY, steps } = analysis;
        const sx = (x: number) => PAD.l + ((x - domX[0]) / (domX[1] - domX[0])) * (W - PAD.l - PAD.r);
        const sy = (y: number) => PAD.t + ((domY[1] - y) / (domY[1] - domY[0])) * (H - PAD.t - PAD.b);
        const yOnX_y1 = reg.predictY(domX[0]);
        const yOnX_y2 = reg.predictY(domX[1]);
        const xOnY_x1 = reg.predictX(domY[0]);
        const xOnY_x2 = reg.predictX(domY[1]);

        return (
          <>
            <div className={styles.row} style={{ justifyContent: 'space-between' }}>
              <label className={styles.legendItem}>
                <input type="checkbox" checked={showResiduals} onChange={(e) => setShowResiduals(e.target.checked)} />
                Show vertical residual lines
              </label>
              <div className={styles.legend}>
                <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#4F46E5' }} /> Y on X</span>
                <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#DC2626' }} /> X on Y</span>
                <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#16A34A' }} /> Mean (x̄, ȳ)</span>
              </div>
            </div>

            <div className={styles.chartWrap} aria-label="Scatter plot with regression lines Y on X and X on Y">
              <svg viewBox={`0 0 ${W} ${H}`} className={styles.svgPlot}>
                <line x1={PAD.l} y1={H - PAD.b} x2={W - PAD.r} y2={H - PAD.b} stroke="var(--text-muted)" />
                <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={H - PAD.b} stroke="var(--text-muted)" />

                {showResiduals && points.map((p, i) => (
                  <line key={`res-${i}`} x1={sx(p.x)} y1={sy(p.y)} x2={sx(p.x)} y2={sy(reg.predictY(p.x))} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="3 2" />
                ))}

                {slopeOffset !== 0 && (
                  <line
                    x1={sx(domX[0])}
                    y1={sy(adjIntercept + adjSlope * domX[0])}
                    x2={sx(domX[1])}
                    y2={sy(adjIntercept + adjSlope * domX[1])}
                    stroke="#F59E0B"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                )}

                <line x1={sx(domX[0])} y1={sy(yOnX_y1)} x2={sx(domX[1])} y2={sy(yOnX_y2)} stroke="#4F46E5" strokeWidth={2.5} />
                <line x1={sx(xOnY_x1)} y1={sy(domY[0])} x2={sx(xOnY_x2)} y2={sy(domY[1])} stroke="#DC2626" strokeWidth={2.5} />

                {points.map((p, i) => (
                  <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={5.5} fill="var(--text)" stroke="#FFFFFF" strokeWidth={1.5} />
                ))}

                <circle cx={sx(reg.meanX)} cy={sy(reg.meanY)} r={7} fill="#16A34A" stroke="#FFFFFF" strokeWidth={2} />
                <text x={sx(reg.meanX) + 8} y={sy(reg.meanY) - 8} fill="#16A34A" fontSize="11" fontWeight="700">
                  ({fmt(reg.meanX)}, {fmt(reg.meanY)})
                </text>
              </svg>
            </div>

            <div className={styles.statGrid}>
              <div className={styles.statCard}><div className={styles.statLabel}>bᵧₓ (Y on X)</div><div className={styles.statValue}>{fmt(reg.byx)}</div><div className={styles.statSub}>{reg.lineYonX}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>bₓᵧ (X on Y)</div><div className={styles.statValue}>{fmt(reg.bxy)}</div><div className={styles.statSub}>{reg.lineXonY}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Check r = ±√(bᵧₓ·bₓᵧ)</div><div className={styles.statValue}>{fmt(reg.r)}</div><div className={styles.statSub}>bᵧₓ·bₓᵧ = {fmt(reg.rSquared)} ≤ 1</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Min SSE (OLS)</div><div className={styles.statValue}>{fmt(reg.sse)}</div><div className={styles.statSub}>Trial SSE: {fmt(adjSSE)}</div></div>
            </div>

            <div className={styles.grid2}>
              <div className={styles.sliderRow}>
                <label className={styles.label} htmlFor="reg-predict-x" style={{ margin: 0 }}>Predict y for x =</label>
                <input id="reg-predict-x" type="number" className={styles.cellInput} value={predictXInput} onChange={(e) => setPredictXInput(e.target.value)} />
                <span>ŷ = <strong>{predictedY !== null ? fmt(predictedY) : '—'}</strong></span>
              </div>
              <div className={styles.sliderRow}>
                <label className={styles.label} htmlFor="reg-sse-slider" style={{ margin: 0 }}>
                  Slope offset Δb: <strong>{slopeOffset >= 0 ? `+${slopeOffset.toFixed(2)}` : slopeOffset.toFixed(2)}</strong>
                </label>
                <input id="reg-sse-slider" type="range" min={-1} max={1} step={0.05} value={slopeOffset} onChange={(e) => setSlopeOffset(Number(e.target.value))} className={styles.slider} />
              </div>
            </div>

            <div className={styles.stepsWrap}>
              <button type="button" className={styles.stepsToggle} aria-expanded={showSteps} onClick={() => setShowSteps((s) => !s)}>
                <span>Show steps ({steps.length})</span>
                <span>{showSteps ? '▲' : '▼'}</span>
              </button>
              {showSteps && (
                <div className={styles.stepsList}>
                  {steps.map((s, i) => (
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
        );
      })()}
    </section>
  );
};

export default RegressionLab;
