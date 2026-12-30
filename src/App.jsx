import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { fetchHealth } from './utils/api.js';

import Home from './pages/Home.jsx';
import Assistant from './pages/Assistant.jsx';
import DrugExplorer from './pages/DrugExplorer.jsx';
import SmartNotes from './pages/SmartNotes.jsx';
import QuizGenerator from './pages/QuizGenerator.jsx';
import Flashcards from './pages/Flashcards.jsx';
import PharmacognosyHub from './pages/PharmacognosyHub.jsx';
import Dictionary from './pages/Dictionary.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Disclaimer from './pages/Disclaimer.jsx';
import Privacy from './pages/Privacy.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [aiConfigured, setAiConfigured] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('pharmaai_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('pharmaai_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const checkHealth = useCallback(async () => {
    try {
      const status = await fetchHealth();
      setAiConfigured(Boolean(status.aiConfigured));
    } catch {
      setAiConfigured(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <ScrollToTop />

      <Navbar
        aiConfigured={aiConfigured}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route
            path="/assistant"
            element={<Assistant aiConfigured={aiConfigured} onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/drug-explorer"
            element={<DrugExplorer onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/notes"
            element={<SmartNotes aiConfigured={aiConfigured} onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/quiz"
            element={<QuizGenerator aiConfigured={aiConfigured} onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/flashcards"
            element={<Flashcards aiConfigured={aiConfigured} onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/pharmacognosy"
            element={<PharmacognosyHub onRecheckHealth={checkHealth} />}
          />
          <Route
            path="/dictionary"
            element={<Dictionary onRecheckHealth={checkHealth} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </div>
      </main>

      <Footer />
    </div>
  );
}
