import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS, studio } from '../data/films';

export interface HeaderProps {
  readonly menuOpen: boolean;
  readonly onToggleMenu: () => void;
  readonly onCloseMenu: () => void;
}

export function Header({ menuOpen, onToggleMenu, onCloseMenu }: HeaderProps) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)');
    const onChange = () => onCloseMenu();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [onCloseMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
        toggleRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== 'Tab') return;
      const first = wordmarkRef.current;
      const last = navRef.current?.lastElementChild as HTMLElement | null;
      if (!first || !last) return;

      if (document.activeElement === first && event.shiftKey) {
        event.preventDefault();
        last.focus();
      } else if (document.activeElement === last && !event.shiftKey) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onCloseMenu]);

  return (
    <header className="masthead">
      <Link
        ref={wordmarkRef}
        className="wordmark"
        to="/"
        onClick={onCloseMenu}
      >
        {studio.name}
      </Link>
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-controls="navigation"
        aria-expanded={menuOpen}
        onClick={onToggleMenu}
      >
        <svg viewBox="0 0 24 18" fill="none" aria-hidden="true">
          <path className="open-mark" d="M0 2h24 M0 9h24 M0 16h24" />
          <path
            className="close-mark"
            d="M4.5 1.5l15 15 M19.5 1.5l-15 15"
            strokeWidth="2"
          />
        </svg>
      </button>
      <nav
        ref={navRef}
        className="site-links"
        id="navigation"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onCloseMenu}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
