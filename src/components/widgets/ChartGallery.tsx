import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { groupedMedian } from '../../lib/stats/descriptive';
import type { GroupedClass } from '../../lib/stats/types';
import { SafeBlockMath } from '../learn/Callout';
import styles from './WidgetShared.module.css';

type ChartKind = 'histogram' | 'polygon' | 'ogive' | 'bar' | 'pie';

const PRESETS: Record<string, GroupedClass[]> = {
  'Exam Marks (0-50)': [
    { lower: 0, upper: 10, frequency: 4 },
    { lower: 10, upper: 20, frequency: 9 },
    { lower: 20, upper: 30, frequency: 16 },
    { lower: 30, upper: 40, frequency: 12 },
    { lower: 40, upper: 50, frequency: 9 },
  ],
  'Daily Wages (100-600)': [
    { lower: 100, upper: 200, frequency: 8 },
    { lower: 200, upper: 300, frequency: 15 },
    { lower: 300, upper: 400, frequency: 22 },
    { lower: 400, upper: 500, frequency: 10 },
    { lower: 500, upper: 600, frequency: 5 },
  ],
  'Age Groups (10-60)': [
    { lower: 10, upper: 20, frequency: 6 },
    { lower: 20, upper: 30, frequency: 14 },
    { lower: 30, upper: 40, frequency: 18 },
    { lower: 40, upper: 50, frequency: 8 },
    { lower: 50, upper: 60, frequency: 4 },
  ],
};

const PIE_COLORS = ['#4F46E5', '#06B6D4', '#16A34A', '#F59E0B', '#DC2626', '#8B5CF6'];
const fmt = (n: number) => Number(n.toFixed(2)).toString();

export const ChartGallery: React.FC = () => {
  const [preset, setPreset] = useState<string>('Exam Marks (0-50)');
  const [chartKind, setChartKind] = useState<ChartKind>('histogram');
  const [classes, setClasses] = useState<GroupedClass[]>(PRESETS['Exam Marks (0-50)']);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  const derived = useMemo(() => {
    const N = classes.reduce((s, c) => s + c.frequency, 0);
    let cumLess = 0;
    let cumMore = N;
    const rows = classes.map((c) => {
      cumLess += c.frequency;
      const moreVal = cumMore;
      cumMore -= c.frequency;
      return {
        label: `${c.lower}–${c.upper}`,
        midpoint: (c.lower + c.upper) / 2,
        frequency: c.frequency,
        upper: c.upper,
        lower: c.lower,
        lessThan: cumLess,
        moreThan: moreVal,
      };
    });

    const ogivePoints = [
      { boundary: classes[0].lower, lessThan: 0, moreThan: N },
      ...classes.map((c, idx) => ({
        boundary: c.upper,
        lessThan: rows[idx].lessThan,
        moreThan: idx + 1 < rows.length ? rows[idx + 1].moreThan : 0,
      })),
    ];

    const medRes = groupedMedian(classes);
    return { N, rows, ogivePoints, median: medRes.value, medSteps: medRes.steps };
  }, [classes]);

  const handlePreset = (key: string) => {
    setPreset(key);
    if (PRESETS[key]) setClasses(PRESETS[key].map((c) => ({ ...c })));
  };

  const handleReset = () => {
    setPreset('Exam Marks (0-50)');
    setChartKind('histogram');
    setClasses(PRESETS['Exam Marks (0-50)'].map((c) => ({ ...c })));
    setShowSteps(false);
  };

  return (
    <section className={styles.widget} aria-label="Statistical Chart Gallery">
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Statistical Chart Gallery</h3>
          <p className={styles.subtitle}>
            Explore Histogram, Frequency Polygon, Ogives, Bar, and Pie charts on the same dataset.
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
              <option key={k} value={k}>Use example: {k}</option>
            ))}
          </select>
          <button type="button" className={styles.btn} onClick={handleReset}>Reset</button>
        </div>
      </div>

      <div className={styles.btnGroup} role="tablist" aria-label="Chart type">
        {(['histogram', 'polygon', 'ogive', 'bar', 'pie'] as ChartKind[]).map((kind) => (
          <button
            key={kind}
            type="button"
            role="tab"
            aria-selected={chartKind === kind}
            className={`${styles.tabBtn} ${chartKind === kind ? styles.tabActive : ''}`}
            onClick={() => setChartKind(kind)}
          >
            {kind === 'polygon' ? 'Freq Polygon' : kind.charAt(0).toUpperCase() + kind.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.chartWrap} aria-label={`${chartKind} chart of ${preset}`}>
        <ResponsiveContainer width="100%" height={270}>
          {chartKind === 'histogram' ? (
            <BarChart data={derived.rows} barCategoryGap={0}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="frequency" name="Frequency" fill="#4F46E5" stroke="#FFFFFF" />
            </BarChart>
          ) : chartKind === 'bar' ? (
            <BarChart data={derived.rows} barCategoryGap="24%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="frequency" name="Frequency" fill="#06B6D4" radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : chartKind === 'polygon' ? (
            <LineChart data={derived.rows}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="midpoint" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="linear" dataKey="frequency" name="Frequency Polygon" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 5 }} />
            </LineChart>
          ) : chartKind === 'ogive' ? (
            <LineChart data={derived.ogivePoints}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="boundary" type="number" domain={['dataMin', 'dataMax']} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <ReferenceLine y={derived.N / 2} stroke="#16A34A" strokeDasharray="4 4" label={{ value: `N/2 = ${derived.N / 2}`, fill: '#16A34A', fontSize: 11 }} />
              <ReferenceLine x={derived.median} stroke="#16A34A" strokeDasharray="4 4" label={{ value: `Md ≈ ${fmt(derived.median)}`, fill: '#16A34A', fontSize: 11, position: 'top' }} />
              <Line type="monotone" dataKey="lessThan" name="Less-than Ogive" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="moreThan" name="More-than Ogive" stroke="#DC2626" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie data={derived.rows} dataKey="frequency" nameKey="label" cx="50%" cy="50%" outerRadius={95} label>
                {derived.rows.map((_, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>

      {chartKind === 'ogive' && (
        <div className={styles.formulaBox}>
          <strong>Ogive Median Intersection:</strong> The Less-than and More-than ogives intersect at{' '}
          <code>y = N/2 = {derived.N / 2}</code>, giving median{' '}
          <strong>Md ≈ {fmt(derived.median)}</strong>.
        </div>
      )}

      <div className={styles.stepsWrap}>
        <button type="button" className={styles.stepsToggle} aria-expanded={showSteps} onClick={() => setShowSteps((s) => !s)}>
          <span>Show steps ({derived.medSteps.length + 1})</span>
          <span>{showSteps ? '▲' : '▼'}</span>
        </button>
        {showSteps && (
          <div className={styles.stepsList}>
            <div className={styles.stepItem}>
              <div className={styles.stepLabel}>Total Frequency & Cumulative Series</div>
              <div className={styles.stepNote}>
                N = {derived.N}. Less-than ogive plots upper class boundaries vs. cumulative frequency; More-than ogive plots lower boundaries vs. descending cumulative frequency.
              </div>
            </div>
            {derived.medSteps.map((s, idx) => (
              <div key={idx} className={styles.stepItem}>
                <div className={styles.stepLabel}>{s.label}</div>
                <SafeBlockMath math={s.latex} />
                <div className={styles.stepNote}>{s.note}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ChartGallery;
