import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PageTransitionOverlay from '../components/PageTransitionOverlay';

const PageTransitionContext = createContext(null);

export const usePageTransition = () => useContext(PageTransitionContext);

const NAVIGATE_DELAY = 260;
const EXIT_DURATION = 180;

export const PageTransitionProvider = ({ children }) => {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'entering' | 'exiting'
  const navigate = useNavigate();
  const location = useLocation();
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleDelayedNavigate = useCallback(
    (to) => {
      const currentFull = `${location.pathname}${location.hash}`;
      if (currentFull === to) return;

      // Same-page hash navigation shouldn't trigger full overlay
      const [targetPath, targetHash] = to.split('#');
      if (targetPath === location.pathname && targetHash) {
        navigate(to);
        return;
      }

      clearTimers();
      setPhase('entering');

      const navTimer = setTimeout(() => {
        navigate(to);
        if (!targetHash) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        setPhase('exiting');

        const doneTimer = setTimeout(() => {
          setPhase('idle');
        }, EXIT_DURATION);

        timersRef.current.push(doneTimer);
      }, NAVIGATE_DELAY);

      timersRef.current.push(navTimer);
    },
    [navigate, location.pathname, location.hash]
  );

  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const link = e.target.closest('a[href^="/"]');
      if (!link) return;
      // <Link> renders hrefs prefixed with Vite's base path (e.g. /<repo>/about);
      // strip it so react-router receives an app-relative path.
      const base = import.meta.env.BASE_URL.replace(/\/$/, '');
      let href = link.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      if (base) {
        if (href !== base && !href.startsWith(`${base}/`) && !href.startsWith(`${base}#`) && !href.startsWith(`${base}?`)) {
          return;
        }
        href = href.slice(base.length) || '/';
      }
      if (link.getAttribute('target') === '_blank') return;
      if (link.hasAttribute('data-no-transition')) return;

      e.preventDefault();
      handleDelayedNavigate(href);
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [handleDelayedNavigate]);

  return (
    <PageTransitionContext.Provider
      value={{ handleDelayedNavigate, isTransitioning: phase !== 'idle' }}
    >
      {children}
      <PageTransitionOverlay phase={phase} />
    </PageTransitionContext.Provider>
  );
};
