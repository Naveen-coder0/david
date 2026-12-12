import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { PageLoader } from './components/PageLoader';
import { RouteProgress } from './components/RouteProgress';
import { useParallax } from './hooks/useParallax';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useReveal } from './hooks/useReveal';
import { getPageMeta, normalizeRoutePath } from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { ProjectPage } from './pages/ProjectPage';

function getMainInfo(pathname: string): { type: 'gallery' | 'about' | 'contact' | 'project'; slug: string } {
  const normalized = normalizeRoutePath(pathname);
  if (normalized === '/') return { type: 'gallery', slug: '' };
  if (normalized === '/producer') return { type: 'gallery', slug: 'producer' };
  if (normalized === '/about') return { type: 'about', slug: 'about' };
  if (normalized === '/bio') return { type: 'contact', slug: 'bio' };
  return { type: 'project', slug: normalized.slice(1) };
}

export function App() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [entering, setEntering] = useState(false);
  const [progress, setProgress] = useState<'idle' | 'active' | 'done'>('idle');
  const mainRef = useRef<HTMLElement>(null);
  const firstRenderRef = useRef(true);

  const { type, slug } = getMainInfo(location.pathname);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  useEffect(() => {
    const el = mainRef.current;
    if (el) el.inert = menuOpen;
  }, [menuOpen]);

  // Initial minimalist curtain loader.
  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add('is-ready');
      return;
    }

    const container = mainRef.current;
    const vh = window.innerHeight || 900;
    const eagerImgs = container
      ? [...container.querySelectorAll('img')].filter((img) => {
          const rect = img.getBoundingClientRect();
          return rect.top < vh + 40 && !img.hasAttribute('loading');
        })
      : [];

    const imgsReady = Promise.all(
      eagerImgs.map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
            }),
      ),
    );
    const fontsReady = document.fonts
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    let cancelled = false;
    let settled = false;
    const finish = () => {
      if (cancelled || settled) return;
      settled = true;
      document.documentElement.classList.add('is-ready');
      setReady(true);
    };

    const minSweep = new Promise<void>((resolve) => setTimeout(resolve, 180));
    const maxCap = new Promise<void>((resolve) => setTimeout(resolve, 500));
    void Promise.race([Promise.all([fontsReady, imgsReady, minSweep]), maxCap]).then(finish);

    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  // Route change: update document metadata, scroll, focus, and top progress bar.
  useEffect(() => {
    const meta = getPageMeta(location.pathname);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);

    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });

    if (reducedMotion) return;

    let doneTimer = 0;
    let idleTimer = 0;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      setMenuOpen(false);
      setProgress('active');
      setEntering(false);
      raf2 = requestAnimationFrame(() => {
        setEntering(true);
        doneTimer = window.setTimeout(() => setProgress('done'), 90);
        idleTimer = window.setTimeout(() => setProgress('idle'), 430);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(doneTimer);
      clearTimeout(idleTimer);
    };
  }, [location.pathname, reducedMotion]);

  useReveal(mainRef, location.pathname, ready || reducedMotion, reducedMotion);
  useParallax(mainRef, location.pathname, ready || reducedMotion, reducedMotion);

  const mainClass = entering ? `${type} is-entering` : type;

  return (
    <>
      <PageLoader />
      <RouteProgress state={progress} />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
      />
      <main
        ref={mainRef}
        className={mainClass}
        tabIndex={-1}
        data-page={slug}
        onAnimationEnd={() => setEntering(false)}
      >
        <Routes>
          <Route path="/" element={<GalleryPage mode="director" />} />
          <Route path="/producer/*" element={<GalleryPage mode="producer" />} />
          <Route path="/about/*" element={<AboutPage />} />
          <Route path="/bio/*" element={<ContactPage />} />
          <Route path="/:slug/*" element={<ProjectPage />} />
          <Route path="*" element={<GalleryPage mode="director" />} />
        </Routes>
      </main>
    </>
  );
}
