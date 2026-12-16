import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { ModulePage } from './pages/ModulePage';
import { TopicPage } from './pages/TopicPage';
import { TutorialLabPage } from './pages/TutorialLabPage';
import { FormulaSheetPage } from './pages/FormulaSheetPage';
import { PracticeHub } from './pages/PracticeHub';
import { ProgressPage } from './pages/ProgressPage';
import { NotFound } from './pages/NotFound';

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/module/:moduleId" element={<ModulePage />} />
    <Route path="/module/:moduleId/topic/:topicId" element={<TopicPage />} />
    <Route path="/tutorial/:tutorialId" element={<TutorialLabPage />} />
    <Route path="/formula-sheet" element={<FormulaSheetPage />} />
    <Route path="/practice" element={<PracticeHub />} />
    <Route path="/progress" element={<ProgressPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);
