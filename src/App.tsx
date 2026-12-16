import React from 'react';
import { HashRouter } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { SearchModal } from './components/layout/SearchModal';
import { AppRoutes } from './routes';
import { MODULES_META, TUTORIALS_META } from './data/courseData';

export const App: React.FC = () => {
  return (
    <HashRouter>
      <AppShell
        modules={MODULES_META}
        tutorials={TUTORIALS_META}
        renderSearchModal={(open, onClose) => (
          <SearchModal open={open} onClose={onClose} />
        )}
      >
        <AppRoutes />
      </AppShell>
    </HashRouter>
  );
};

export default App;
