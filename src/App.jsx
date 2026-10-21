import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { ScrollProgress } from './components/ScrollProgress';

// Pages
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { ProjectDetail } from './pages/ProjectDetail';
import { Solutions } from './pages/Solutions';
import { About } from './pages/About';
import { StartProject } from './pages/StartProject';
import { NotFound } from './pages/NotFound';

export const App = () => {
  return (
    <BrowserRouter>
      {/* Utility hooks & listeners */}
      <ScrollToTop />
      <CustomCursor />
      <ScrollProgress />
      <Intro />

      {/* Global Shared Header */}
      <Navbar />

      {/* Routed Views */}
      <div className="app-content-fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/about" element={<About />} />
          <Route path="/start-a-project" element={<StartProject />} />
          
          {/* Alias /contact directly to discovery page for user convenience */}
          <Route path="/contact" element={<Navigate to="/start-a-project" replace />} />
          
          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Global Shared Footer */}
      <Footer />
    </BrowserRouter>
  );
};

export default App;
