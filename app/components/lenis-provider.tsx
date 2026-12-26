'use client';

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import Lenis from 'lenis';

function isScrollableElement(node: HTMLElement): boolean {
  if (node === document.body || node === document.documentElement) return false;

  if (
    node.hasAttribute('data-lenis-prevent') ||
    node.hasAttribute('data-scroll-locked') ||
    node.getAttribute('role') === 'dialog' ||
    node.getAttribute('aria-modal') === 'true' ||
    node.tagName === 'TEXTAREA' ||
    node.tagName === 'SELECT'
  ) {
    return true;
  }

  const style = window.getComputedStyle(node);
  const overflowY = style.overflowY;
  const canScrollY =
    (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
    node.scrollHeight > node.clientHeight + 1;

  if (canScrollY) return true;

  return false;
}

export function LenisProvider() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let bodyObserver: MutationObserver | null = null;

    const syncScrollLock = () => {
      if (!lenis) return;
      if (document.body.hasAttribute('data-scroll-locked')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const mount = () => {
      if (reducedMotion.matches || lenis) return;

      lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.12,
        wheelMultiplier: 1,
        anchors: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        prevent: (node) => {
          if (document.body.hasAttribute('data-scroll-locked')) return true;
          return isScrollableElement(node);
        },
      });
      lenisRef.current = lenis;

      bodyObserver = new MutationObserver(syncScrollLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['data-scroll-locked'],
      });
      syncScrollLock();
    };

    const unmount = () => {
      bodyObserver?.disconnect();
      bodyObserver = null;
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const onReducedMotionChange = () => {
      if (reducedMotion.matches) {
        unmount();
      } else {
        mount();
      }
    };

    mount();
    reducedMotion.addEventListener('change', onReducedMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', onReducedMotionChange);
      unmount();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const lenis = lenisRef.current;
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!lenis) return;

    const scrollToHash = (immediate: boolean) => {
      if (!hash) return false;
      const rawId = hash.slice(1);
      let decodedId = rawId;
      try {
        decodedId = decodeURIComponent(rawId);
      } catch {
        // Ignore malformed URI encoding in hash
      }
      const target = document.getElementById(decodedId);
      if (!target) return false;
      lenis.scrollTo(target, { immediate, force: true });
      return true;
    };

    if (pathnameChanged) {
      lenis.resize();
      if (hash) {
        lenis.reset();
        const rafId = window.requestAnimationFrame(() => {
          scrollToHash(true);
        });
        return () => window.cancelAnimationFrame(rafId);
      }
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }

    if (hash) {
      scrollToHash(false);
    }
  }, [pathname, hash]);

  return null;
}
