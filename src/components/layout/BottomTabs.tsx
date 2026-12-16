import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChartIcon, BookIcon, HomeIcon, SigmaIcon, TargetIcon } from './Icons';
import styles from './BottomTabs.module.css';

export const BottomTabs: React.FC = () => {
  return (
    <nav className={`${styles.bottomTabs} no-print`} aria-label="Mobile navigation">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
      >
        <HomeIcon size={20} />
        <span>Home</span>
      </NavLink>
      <NavLink
        to="/module/m1"
        className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
      >
        <BookIcon size={20} />
        <span>Modules</span>
      </NavLink>
      <NavLink
        to="/practice"
        className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
      >
        <TargetIcon size={20} />
        <span>Practice</span>
      </NavLink>
      <NavLink
        to="/formula-sheet"
        className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
      >
        <SigmaIcon size={20} />
        <span>Formulas</span>
      </NavLink>
      <NavLink
        to="/progress"
        className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
      >
        <BarChartIcon size={20} />
        <span>Progress</span>
      </NavLink>
    </nav>
  );
};
