import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewMigration from './pages/NewMigration';
import Mappings from './pages/Mappings';
import Jobs from './pages/Jobs';
import Errors from './pages/Errors';
import Reconciliation from './pages/Reconciliation';
import SourcesHelp from './pages/SourcesHelp';
import Settings from './pages/Settings';
import { MigrationProvider } from './context/MigrationContext';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route 
            path="new-migration" 
            element={
              <MigrationProvider>
                <NewMigration />
              </MigrationProvider>
            } 
          />
          <Route path="mappings" element={<Mappings />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="errors" element={<Errors />} />
          <Route path="reconciliation" element={<Reconciliation />} />
          <Route path="sources-help" element={<SourcesHelp />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
