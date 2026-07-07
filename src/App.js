import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Loader          from './components/Loader/Loader';
import Home            from './pages/Home';
import Map             from './pages/Map';
import Parks           from './pages/Parks';
import Wildlife        from './pages/Wildlife';
import City            from './pages/City';
import Education       from './pages/Education';
import Contact         from './pages/Contact';
import Travel          from './pages/Travel';
import NotFound        from './pages/NotFound';
import MentionsLegales from './pages/MentionsLegales';
import ScrollToTop     from './components/ScrollToTop/ScrollToTop';
import ScrollToTopOnNav from './components/ScrollToTop/ScrollToTopOnNav';
import PageTransition  from './components/PageTransition/PageTransition';
import './styles/global.css';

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
          </PageTransition>
        </>
      )}
    </BrowserRouter>
  );
}