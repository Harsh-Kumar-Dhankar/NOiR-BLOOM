import React, { useEffect, useState } from 'react';

/**
 * Hydration-safe orchestration hook patterned after akaieuan/trickle-UI-kit's text-root.tsx.
 * Handles 'mount' / 'view' triggers and respects prefers-reduced-motion.
 */
export function useTextRoot(options: { trigger?: 'mount' | 'view'; delay?: number; threshold?: number } = {}) {
  const { trigger = 'mount', delay = 0, threshold = 0.2 } = options;
  const [ready, setReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [node, setNode] = useState<Element | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setReady(true);
      return;
    }
    if (trigger !== 'mount') return;
    const t = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(t);
  }, [trigger, delay, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || trigger !== 'view' || !node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.setTimeout(() => setReady(true), delay);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger, delay, threshold, node, prefersReducedMotion]);

  return { ready, prefersReducedMotion, setRef: setNode };
}

export function TextReveal({
  children,
  delay = 0,
  trigger = 'mount',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  trigger?: 'mount' | 'view';
  className?: string;
}) {
  const { ready, setRef } = useTextRoot({ trigger, delay });
  return (
    <span ref={setRef} className={`trickle-mask ${className}`}>
      <span className={`trickle-reveal-inner ${ready ? 'is-ready' : ''}`}>{children}</span>
    </span>
  );
}

export function WordCascade({
  text,
  delay = 40,
  step = 65,
  trigger = 'mount',
  className = '',
}: {
  text: string;
  delay?: number;
  step?: number;
  trigger?: 'mount' | 'view';
  className?: string;
}) {
  const { ready, setRef } = useTextRoot({ trigger, delay });
  const words = text.split(' ');
  return (
    <span ref={setRef} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className={`trickle-word ${ready ? 'is-ready' : ''}`}>
          <span style={{ transitionDelay: `${idx * step}ms` }}>{word}</span>
        </span>
      ))}
    </span>
  );
}

export function WordRotate({ words, interval = 2800 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span key={words[index]} className="trickle-rotate">
      {words[index]}
    </span>
  );
}

export function MarqueeRibbon({ items }: { items: string[] }) {
  return (
    <div className="trickle-marquee" aria-label="Store announcements">
      {[0, 1].map((dup) => (
        <div key={dup} className="trickle-marquee-track" aria-hidden={dup === 1}>
          {items.map((item, i) => (
            <span key={`${dup}-${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '3rem' }}>
              <span>{item}</span>
              <span style={{ opacity: 0.45 }}>◆</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
