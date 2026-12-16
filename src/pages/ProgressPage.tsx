import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MODULES_META } from '../data/courseData';
import { useProgress } from '../store/useProgress';
import { ProgressRing } from '../components/layout/ProgressRing';
import styles from './ProgressPage.module.css';

export const ProgressPage: React.FC = () => {
  const {
    completedTopics,
    bookmarks,
    quizScores,
    practiceRecords,
    streakDays,
    lastActiveDate,
    importState,
    resetProgress,
  } = useProgress();

  const [importText, setImportText] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const practiceStats = useMemo(() => {
    const records = Object.values(practiceRecords);
    const attempted = records.length;
    const correct = records.filter((r) => r.correct).length;
    const hints = records.reduce((sum, r) => sum + r.hintsUsed, 0);
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, hints, accuracy };
  }, [practiceRecords]);

  const chartData = useMemo(
    () =>
      quizScores.map((q, idx) => ({
        name: `#${idx + 1}`,
        date: q.dateISO.slice(0, 10),
        percent: q.total > 0 ? Math.round((q.score / q.total) * 100) : 0,
        mode: q.mode,
      })),
    [quizScores]
  );

  const handleExport = () => {
    const payload = {
      completedTopics,
      bookmarks,
      quizScores,
      practiceRecords,
      streakDays,
      lastActiveDate,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mca11-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = () => {
    const ok = importState(importText);
    setImportMsg(ok ? 'Progress imported successfully.' : 'Invalid JSON format. Please check and try again.');
    if (ok) setImportText('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const ok = importState(content);
      setImportMsg(ok ? `Imported progress from ${file.name}.` : 'Invalid JSON file.');
    };
    reader.readAsText(file);
  };

  return (
    <div className={styles.page}>
      <header className={styles.card}>
        <h1>Learning Progress</h1>
        <p className={styles.emptyText}>
          Track module completion, quiz history, practice accuracy, and back up your study data.
        </p>
      </header>

      <section className={styles.statsGrid} aria-label="Summary statistics">
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Study Streak</div>
          <div className={styles.statValue}>{streakDays} day{streakDays === 1 ? '' : 's'}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Topics Completed</div>
          <div className={styles.statValue}>{completedTopics.length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Practice Accuracy</div>
          <div className={styles.statValue}>{practiceStats.accuracy}%</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total Hints Used</div>
          <div className={styles.statValue}>{practiceStats.hints}</div>
        </div>
      </section>

      <section className={styles.card}>
        <h2>Module Completion</h2>
        <div className={styles.moduleGrid}>
          {MODULES_META.map((mod) => {
            const total = mod.topics.length;
            const done = mod.topics.filter((t) => completedTopics.includes(t.id)).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <Link key={mod.id} to={`/module/${mod.id}`} className={styles.moduleItem}>
                <ProgressRing percent={pct} size={52} label={`Module ${mod.number} ${pct}% complete`} />
                <div className={styles.moduleInfo}>
                  <div className={styles.moduleTitle}>M{mod.number}: {mod.title}</div>
                  <div className={styles.moduleMeta}>{done} / {total} topics</div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.card}>
        <h2>Quiz & Exam Scores Over Time</h2>
        {chartData.length === 0 ? (
          <p className={styles.emptyText}>Complete a module quiz or timed exam to see your score trend.</p>
        ) : (
          <div className={styles.chartWrap} role="img" aria-label="Quiz scores over time line chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} aria-label="Quiz scores over time">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis domain={[0, 100]} unit="%" stroke="var(--text-muted)" />
                <Tooltip />
                <Line type="monotone" dataKey="percent" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <h2>Backup & Reset</h2>
        <div className={styles.actionsRow}>
          <button type="button" className={styles.btnPrimary} onClick={handleExport}>
            Export Progress JSON
          </button>
          <label className={styles.btn}>
            Import JSON File
            <input type="file" accept=".json,application/json" onChange={handleFileChange} hidden />
          </label>
          {!confirmReset ? (
            <button type="button" className={styles.btnDanger} onClick={() => setConfirmReset(true)}>
              Reset Progress
            </button>
          ) : (
            <>
              <button
                type="button"
                className={styles.btnDanger}
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setImportMsg('All progress has been reset.');
                }}
              >
                Confirm Reset
              </button>
              <button type="button" className={styles.btn} onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </>
          )}
        </div>

        <textarea
          className={styles.textarea}
          placeholder="Or paste exported progress JSON here..."
          aria-label="Import progress JSON"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <div className={styles.actionsRow}>
          <button type="button" className={styles.btn} onClick={handleImportSubmit} disabled={!importText.trim()}>
            Import Pasted JSON
          </button>
        </div>
        {importMsg && <div className={styles.feedback}>{importMsg}</div>}
      </section>
    </div>
  );
};

export default ProgressPage;
