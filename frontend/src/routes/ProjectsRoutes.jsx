import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProjectsPage } from '../pages/projects/ProjectsPage';
import { ProjectDetailsPage } from '../pages/projects/ProjectDetailsPage';
import ResearchDirectoryPage from '../pages/research-directory/ResearchDirectoryPage';
import '../features/projects/index.css';

export function App({ mode = 'projects' }) {
  return (
    <BrowserRouter>
      <div className="projects-app">
        <div className="page-shell">

          <Routes>
            <Route path="/projects" element={<ProjectsPage mode="projects" />} />
            <Route path="/our-rnd-fund" element={<Navigate to="/projects/research-plus#rd-grant" replace />} />
            <Route path="/projects/research-directory" element={<ResearchDirectoryPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
            <Route path="/accelerator-incubator" element={<ProjectsPage mode="accelerator" />} />
            <Route path="/accelerators-incubators" element={<ProjectsPage mode="accelerator" />} />
            <Route path="/grant-investment" element={<ProjectsPage mode="grant-investment" />} />
            <Route path="/grants-investments" element={<ProjectsPage mode="grant-investment" />} />
            <Route path="/projects/*" element={<Navigate to="/projects" replace />} />
            <Route
              path="*"
              element={
                <Navigate
                  to={
                    mode === 'accelerator'
                      ? '/accelerator-incubator'
                      : mode === 'grant-investment'
                        ? '/grant-investment'
                        : '/projects'
                  }
                  replace
                />
              }
            />
          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
