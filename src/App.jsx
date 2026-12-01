import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Loader          from './components/Loader/Loader';
import ScrollToTop     from './components/ScrollToTop/ScrollToTop';
import ScrollToTopOnNav from './components/ScrollToTop/ScrollToTopOnNav';
import PageTransition  from './components/PageTransition/PageTransition';
import './styles/global.css';

// Chaque page est chargée seulement quand on la visite
const Home            = lazy(() => import('./pages/Home'));
const Map             = lazy(() => import('./pages/Map'));
const Parks           = lazy(() => import('./pages/Parks'));
const Wildlife        = lazy(() => import('./pages/Wildlife'));
const City            = lazy(() => import('./pages/City'));
const Education       = lazy(() => import('./pages/Education'));
const Contact         = lazy(() => import('./pages/Contact'));
const Travel          = lazy(() => import('./pages/Travel'));
const NotFound        = lazy(() => import('./pages/NotFound'));
const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));

export default function App() {
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exiting'), 3800);
    const t2 = setTimeout(() => setPhase('done'),    4800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <BrowserRouter>
      {phase !== 'done' && <Loader exiting={phase === 'exiting'} />}
      {phase === 'done' && (
        <>
          <ScrollToTopOnNav/>
          <ScrollToTop/>
          <PageTransition>
            <Suspense fallback={null}>
            <Routes>
              <Route path="/"                 element={<Home            />} />
              <Route path="/map"              element={<Map             />} />
              <Route path="/parks"            element={<Parks           />} />
              <Route path="/wildlife"         element={<Wildlife        />} />
              <Route path="/city/:id"         element={<City            />} />
              <Route path="/education"        element={<Education       />} />
              <Route path="/contact"          element={<Contact         />} />
              <Route path="/travel"           element={<Travel          />} />
              <Route path="/mentions-legales" element={<MentionsLegales />} />
              <Route path="*"                 element={<NotFound        />} />
            </Routes>
            </Suspense>
          </PageTransition>
        </>
      )}
    </BrowserRouter>
  );
}