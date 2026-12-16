import React from 'react';
import { useProgress } from '../../store/useProgress';
import { MoonIcon, SearchIcon, SunIcon } from './Icons';
import styles from './TopBar.module.css';

interface TopBarProps {
  onOpenSearch: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenSearch }) => {
  const theme = useProgress((s) => s.theme);
  const toggleTheme = useProgress((s) => s.toggleTheme);
  const streakDays = useProgress((s) => s.streakDays);

  return (
    <header className={`${styles.topbar} no-print`}>
      <div className={styles.brand}>
        <span className={styles.badge}>MCA11</span>
        <span className={styles.courseTitle}>Statistical Methods &amp; Probability for CS</span>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.searchBtn}
          onClick={onOpenSearch}
          aria-label="Search topics, formulas, and problems (Ctrl+K)"
        >
          <SearchIcon size={16} />
          <span className={styles.searchText}>Search</span>
          <kbd className={styles.kbd}>Ctrl+K</kbd>
        </button>
        <div className={styles.streak} title="Current study streak">
          <span className={styles.streakDot} aria-hidden="true" />
          <span className="mono">{streakDays}d streak</span>
        </div>
        <button
          type="button"
          className={styles.themeBtn}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
        </button>
      </div>
    </header>
  );
};
