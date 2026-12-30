import { useEffect, useState, type MouseEvent } from 'react';
import { SITE } from './config';
import { Experience } from './pages/Experience';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';

type Route = '/' | '/experience' | '/projects';

function normalizePath(pathname: string): Route {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/experience') return '/experience';
  if (cleaned === '/projects' && SITE.SHOW_PROJECTS) return '/projects';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<Route>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route === '/experience') {
      document.title = `Experience — ${SITE.name}`;
    } else if (route === '/projects') {
      document.title = `Projects — ${SITE.name}`;
    } else {
      document.title = `${SITE.name} — ${SITE.role}`;
    }
  }, [route]);

  const navigate = (to: Route) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (to === route) return;
    window.history.pushState({}, '', to);
    setRoute(to);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="shell">
      <header className="site-header">
        <a href="/" className="brand" onClick={navigate('/')}>
          {SITE.name}
        </a>

        <nav className="nav" aria-label="Primary">
          <a
            href="/experience"
            className={`nav-link${route === '/experience' ? ' active' : ''}`}
            onClick={navigate('/experience')}
          >
            Experience
          </a>

          {SITE.SHOW_PROJECTS && (
            <a
              href="/projects"
              className={`nav-link${route === '/projects' ? ' active' : ''}`}
              onClick={navigate('/projects')}
            >
              Projects
            </a>
          )}

          <a
            href={`mailto:${SITE.email}`}
            className="nav-cta"
            title={SITE.email}
            aria-label={`Contact ${SITE.name} via email`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 7L2 7" />
            </svg>
            <span>Contact</span>
          </a>
        </nav>
      </header>

      <main className="main">
        {route === '/' && <Home />}
        {route === '/experience' && <Experience />}
        {route === '/projects' && SITE.SHOW_PROJECTS && <Projects />}
      </main>
    </div>
  );
}
