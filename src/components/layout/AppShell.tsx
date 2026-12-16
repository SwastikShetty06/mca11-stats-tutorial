import React, { useEffect, useState } from 'react';
import { ModuleMeta, TutorialLab } from '../../data/types';
import { useProgress } from '../../store/useProgress';
import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';
import { BottomTabs } from './BottomTabs';
import styles from './AppShell.module.css';

interface AppShellProps {
  modules: ModuleMeta[];
  tutorials: TutorialLab[];
  children: React.ReactNode;
  renderSearchModal?: (open: boolean, onClose: () => void) => React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  modules,
  tutorials,
  children,
  renderSearchModal,
}) => {
  const theme = useProgress((s) => s.theme);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className={styles.shell}>
      <TopBar onOpenSearch={() => setSearchOpen(true)} />
      <div className={styles.body}>
        <Sidebar modules={modules} tutorials={tutorials} />
        <main className={styles.main} id="main-content">
          <div className={styles.container}>{children}</div>
        </main>
      </div>
      <BottomTabs />
      {renderSearchModal ? renderSearchModal(searchOpen, () => setSearchOpen(false)) : null}
    </div>
  );
};
