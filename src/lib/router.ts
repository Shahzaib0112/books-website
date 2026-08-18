import { useState, useEffect, useCallback } from 'react';

type RouteState = string;

let currentRoute: RouteState = window.location.pathname;
const listeners = new Set<() => void>();

function notify() {
  currentRoute = window.location.pathname;
  listeners.forEach((l) => l());
}

export function navigate(path: string) {
  if (path === window.location.pathname) return;
  window.history.pushState({}, '', path);
  notify();
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export function useRoute() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const listener = () => setRoute(window.location.pathname);
    listeners.add(listener);
    window.addEventListener('popstate', listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('popstate', listener);
    };
  }, []);

  return route;
}

export function useScrollReveal() {
  const [observer, setObserver] = useState<IntersectionObserver | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    setObserver(obs);

    return () => obs.disconnect();
  }, []);

  const reveal = useCallback((node: HTMLElement | null) => {
    if (node && observer) {
      observer.observe(node);
    }
  }, [observer]);

  return reveal;
}
