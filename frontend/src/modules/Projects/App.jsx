import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { Footer } from './components/Footer';
import { TraceNavbar } from '../Home/App';
import './index.css';

export function App() {
  return (
    <BrowserRouter>
      <div className="projects-app">
        <TraceNavbar activeKey="projects" contactHref="#contact" />
        <div className="page-shell">

          <Routes>
            <Route path="/projects" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<Navigate to="/projects" replace />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
