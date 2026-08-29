import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Landing from './pages/Landing';
import History from './pages/History';
import About from './pages/About';
import PrivacyPolicy from './pages/LegalPrivacy';
import TermsOfService from './pages/TermsOfService';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Workspace from './pages/Workspace';
import Dashboard from './pages/Dashboard';
import { useTheme } from './context/ThemeContext';

const SceneWrapper = lazy(() => import('./components/three/SceneWrapper'));
const Starfield = lazy(() => import('./components/three/Starfield'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  const [konamiActive, setKonamiActive] = useState(false);
  const { theme } = useTheme();

  // Check if dark mode is active
  const isDarkActive = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase() || e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiActive(true);
          setTimeout(() => setKonamiActive(false), 3000);
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app">
      {/* Subtle Starfield background in dark mode */}
      {isDarkActive && (
        <div 
          className="starfield-bg-layer" 
          style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.7 }}
        >
          <Suspense fallback={null}>
            <SceneWrapper style={{ pointerEvents: 'none' }}>
              <Starfield count={180} />
            </SceneWrapper>
          </Suspense>
        </div>
      )}

      {konamiActive && (
        <div className="hyperspace-overlay" aria-hidden="true" style={{ zIndex: 9999, opacity: 0.8 }}>
          <div className="streak streak-1"></div>
          <div className="streak streak-2"></div>
          <div className="streak streak-3"></div>
          <div className="streak streak-4"></div>
          <div className="streak streak-5"></div>
        </div>
      )}
      <ScrollToTop />
      <Navbar />
      <Toast />
      <main className="main-content" style={{ position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/generator" element={<Workspace />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

