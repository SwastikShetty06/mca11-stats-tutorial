import React, { useMemo, useState } from 'react';
import jStat from 'jstat';
import { chiSquareGoodnessOfFit, chiSquareIndependence } from '../../lib/stats/hypothesis';
import { SafeBlockMath } from '../learn/Callout';
import styles from './M56Widget.module.css';

type ChiMode = 'gof' | 'indep';

export const ChiSquareCalculator: React.FC = () => {
  const [mode, setMode] = useState<ChiMode>('indep');
  const [alpha, setAlpha] = useState(0.05);
  const [cols, setCols] = useState<2 | 3>(2);
  const [table, setTable] = useState<number[][]>([[30, 20, 10], [15, 25, 20]]);
  const [obsStr, setObsStr] = useState('18, 22, 16, 24, 20');
  const [expStr, setExpStr] = useState('20, 20, 20, 20, 20');
  const [showSteps, setShowSteps] = useState(true);
  const [presetIdx, setPresetIdx] = useState('');

  const activeTable = useMemo(() => table.map((r) => r.slice(0, cols)), [table, cols]);

  const res = useMemo(() => {
    try {
      if (mode === 'indep') return chiSquareIndependence({ observedTable: activeTable, alpha });
      const observed = obsStr.split(',').map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));
      const expected = expStr.split(',').map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));
      return chiSquareGoodnessOfFit({ observed, expected, alpha });
    } catch (e) {
      return e instanceof Error ? e.message : 'Invalid input';
    }
  }, [mode, activeTable, obsStr, expStr, alpha]);

  const df = typeof res === 'string' ? 2 : res.value.df ?? 2;
  const maxX = Math.max(12, df + 4 * Math.sqrt(2 * df));
  const W = 540;
  const H = 165;
  const padX = 24;
  const baseY = 140;
  const toX = (x: number) => padX + (x / maxX) * (W - 2 * padX);
  const peakX = Math.max(0.2, df > 2 ? df - 2 : 0.3);
  const maxY = Math.max(0.1, jStat.chisquare.pdf(peakX, df) as number);
  const toY = (y: number) => Math.max(16, baseY - (y / maxY) * 115);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 1; i <= 90; i++) {
      const x = (i / 90) * maxX;
      pts.push(`${i === 1 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(jStat.chisquare.pdf(x, df) as number).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [df, maxX]);

  const applyPreset = (val: string) => {
    setPresetIdx(val);
    if (val === 'gof') {
      setMode('gof');
      setObsStr('26, 18, 22, 14, 20');
      setExpStr('20, 20, 20, 20, 20');
    } else if (val === '2x2') {
      setMode('indep');
      setCols(2);
      setTable([[36, 14, 10], [20, 30, 20]]);
    } else if (val === '2x3') {
      setMode('indep');
      setCols(3);
      setTable([[30, 20, 10], [15, 25, 20]]);
    }
  };

  const reset = () => {
    setPresetIdx('');
    setAlpha(0.05);
    setCols(2);
    setTable([[30, 20, 10], [15, 25, 20]]);
    setObsStr('18, 22, 16, 24, 20');
    setExpStr('20, 20, 20, 20, 20');
  };

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Chi-Square (χ²) Test Calculator</h3>
          <p className={styles.subtitle}>Goodness-of-fit and 2×2 / 2×3 contingency table independence test</p>
        </div>
        <div className={styles.toolbar}>
          <select className={styles.select} aria-label="Use example preset" value={presetIdx} onChange={(e) => applyPreset(e.target.value)}>
            <option value="">Use example...</option>
            <option value="2x2">2×2 Survey Independence</option>
            <option value="2x3">2×3 Preference Table</option>
            <option value="gof">Uniform Die Goodness-of-Fit</option>
          </select>
          <button type="button" className={styles.btn} onClick={reset}>Reset</button>
          <button type="button" className={styles.btn} onClick={() => setShowSteps((s) => !s)}>
            {showSteps ? 'Hide steps' : 'Show steps'}
          </button>
        </div>
      </div>

      <div className={styles.tabs}>
        <button type="button" className={`${styles.tab} ${mode === 'indep' ? styles.tabActive : ''}`} onClick={() => setMode('indep')}>Independence (Table)</button>
        <button type="button" className={`${styles.tab} ${mode === 'gof' ? styles.tabActive : ''}`} onClick={() => setMode('gof')}>Goodness of Fit</button>
        {mode === 'indep' && (
          <button type="button" className={styles.btn} onClick={() => setCols(cols === 2 ? 3 : 2)}>
            Size: 2×{cols} (switch)
          </button>
        )}
        <select className={styles.select} aria-label="Significance level alpha" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))}>
          <option value={0.1}>α = 0.10</option>
          <option value={0.05}>α = 0.05</option>
          <option value={0.01}>α = 0.01</option>
        </select>
      </div>

      {mode === 'indep' ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Observed (Expected)</th>{Array.from({ length: cols }, (_, j) => <th key={j}>Col {j + 1}</th>)}</tr>
            </thead>
            <tbody>
              {activeTable.map((row, i) => (
                <tr key={i}>
                  <th>Row {i + 1}</th>
                  {row.map((val, j) => (
                    <td key={j}>
                      <input
                        className={`${styles.input} ${styles.inputNarrow}`}
                        type="number"
                        min={0}
                        value={val}
                        onChange={(e) => {
                          const next = table.map((r) => [...r]);
                          next[i][j] = Number(e.target.value);
                          setTable(next);
                        }}
                      />
                      {typeof res !== 'string' && res.value.expectedTable && (
                        <div className={styles.stepNote}>E = {res.value.expectedTable[i][j].toFixed(2)}</div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.controlsGrid}>
          <label className={styles.control}><span className={styles.controlLabel}>Observed Oᵢ</span><input className={styles.input} type="text" value={obsStr} onChange={(e) => setObsStr(e.target.value)} /></label>
          <label className={styles.control}><span className={styles.controlLabel}>Expected Eᵢ</span><input className={styles.input} type="text" value={expStr} onChange={(e) => setExpStr(e.target.value)} /></label>
        </div>
      )}

      {typeof res === 'string' ? (
        <div className={styles.errorBox}>{res}</div>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}><div className={styles.statLabel}>χ² Statistic (df={df})</div><div className={styles.statValue}>{res.value.statistic.toFixed(4)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>Critical Value</div><div className={styles.statValue}>{res.value.criticalValue.toFixed(3)}</div></div>
            <div className={styles.statCard}><div className={styles.statLabel}>p-value</div><div className={styles.statValue}>{res.value.pValue.toFixed(5)}</div></div>
          </div>

          <div className={`${styles.verdict} ${res.value.rejectH0 ? styles.verdictReject : styles.verdictFail}`}>{res.value.decisionText}</div>

          <div className={styles.chartBox}>
            <svg viewBox={`0 0 ${W} ${H}`} className={styles.svgChart} role="img" aria-label={`Chi-square distribution with df=${df}, statistic=${res.value.statistic.toFixed(2)}`}>
              <path d={curvePath} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
              <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="var(--border)" />
              <line x1={toX(Math.min(maxX, res.value.criticalValue))} y1={24} x2={toX(Math.min(maxX, res.value.criticalValue))} y2={baseY} stroke="var(--danger)" strokeWidth={2} strokeDasharray="4 3" />
              <line x1={toX(Math.min(maxX, res.value.statistic))} y1={18} x2={toX(Math.min(maxX, res.value.statistic))} y2={baseY} stroke="var(--accent)" strokeWidth={2.5} />
              <text x={toX(Math.min(maxX - 1, res.value.statistic))} y={14} textAnchor="middle" fontSize="11" fontWeight="bold" fill="var(--accent)">χ²={res.value.statistic.toFixed(2)}</text>
            </svg>
          </div>

          {showSteps && (
            <div className={styles.stepsPanel}>
              {res.steps.map((st, i) => (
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

export default ChiSquareCalculator;
