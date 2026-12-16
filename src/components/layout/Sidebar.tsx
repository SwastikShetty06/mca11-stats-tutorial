import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ModuleMeta, TutorialLab } from '../../data/types';
import { useProgress } from '../../store/useProgress';
import {
  BarChartIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  FlaskIcon,
  HomeIcon,
  SigmaIcon,
  TargetIcon,
} from './Icons';
import styles from './Sidebar.module.css';

interface SidebarProps {
  modules: ModuleMeta[];
  tutorials: TutorialLab[];
}

export const Sidebar: React.FC<SidebarProps> = ({ modules, tutorials }) => {
  const completedTopics = useProgress((s) => s.completedTopics);
  const [openModuleId, setOpenModuleId] = useState<string>(modules[0]?.id ?? 'm1');
  const [tutorialsOpen, setTutorialsOpen] = useState(false);

  return (
    <aside className={`${styles.sidebar} no-print`} aria-label="Course navigation">
      <nav className={styles.nav}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
        >
          <HomeIcon size={18} />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/formula-sheet"
          className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
        >
          <SigmaIcon size={18} />
          <span>Formula Sheet</span>
        </NavLink>

        <NavLink
          to="/practice"
          className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
        >
          <TargetIcon size={18} />
          <span>Practice Hub</span>
        </NavLink>

        <NavLink
          to="/progress"
          className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
        >
          <BarChartIcon size={18} />
          <span>Progress</span>
        </NavLink>

        <div className={styles.sectionLabel}>Syllabus Modules</div>

        {modules.map((mod) => {
          const isOpen = openModuleId === mod.id;
          return (
            <div key={mod.id} className={styles.group}>
              <div className={styles.groupHeaderRow}>
                <NavLink
                  to={`/module/${mod.id}`}
                  className={({ isActive }) =>
                    `${styles.groupLink} ${isActive ? styles.active : ''}`
                  }
                >
                  <span className={styles.modNum}>M{mod.number}</span>
                  <span className={styles.modTitle}>{mod.title}</span>
                </NavLink>
                <button
                  type="button"
                  className={styles.expandBtn}
                  aria-expanded={isOpen}
                  aria-label={`Toggle topics for Module ${mod.number}`}
                  onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                >
                  <ChevronDownIcon
                    size={16}
                    className={isOpen ? styles.chevronOpen : styles.chevron}
                  />
                </button>
              </div>
              {isOpen && (
                <div className={styles.topicList}>
                  {mod.topics.map((topic) => {
                    const done = completedTopics.includes(topic.id);
                    return (
                      <NavLink
                        key={topic.id}
                        to={`/module/${mod.id}/topic/${topic.id}`}
                        className={({ isActive }) =>
                          `${styles.topicLink} ${isActive ? styles.active : ''}`
                        }
                      >
                        <span className={styles.topicText}>{topic.title}</span>
                        {done && (
                          <CheckCircleIcon size={14} className={styles.doneIcon} />
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className={styles.group}>
          <button
            type="button"
            className={styles.tutorialsToggle}
            aria-expanded={tutorialsOpen}
            onClick={() => setTutorialsOpen((v) => !v)}
          >
            <span className={styles.tutorialsLabel}>
              <FlaskIcon size={16} />
              <span>Tutorials (T1–T12)</span>
            </span>
            <ChevronDownIcon
              size={16}
              className={tutorialsOpen ? styles.chevronOpen : styles.chevron}
            />
          </button>
          {tutorialsOpen && (
            <div className={styles.topicList}>
              {tutorials.map((t) => (
                <NavLink
                  key={t.id}
                  to={`/tutorial/${t.id}`}
                  className={({ isActive }) =>
                    `${styles.topicLink} ${isActive ? styles.active : ''}`
                  }
                >
                  <span className={styles.topicText}>
                    T{t.number}: {t.title}
                  </span>
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
};
