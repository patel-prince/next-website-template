"use client";

import { useEffect, useRef, useState } from "react";

interface MaskedWordsProps {
  text: string;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Splits text into words with an overflow-hidden upward clip reveal.
 */
export function MaskedWords({
  text,
  className = "",
  delayMs = 0,
  staggerMs = 55,
  immediate = false,
}: MaskedWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
        >
          <span
            style={
              immediate
                ? { animationDelay: `${delayMs + index * staggerMs}ms` }
                : { transitionDelay: `${delayMs + index * staggerMs}ms` }
            }
            className={
              immediate
                ? "animate-word-rise inline-block"
                : `inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`
            }
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  durationMs?: number;
}

/**
 * Counts up a numeric figure smoothly when scrolled into view.
 */
export function AnimatedCounter({
  target,
  prefix = "",
  durationMs = 800,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [durationMs, target]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
    </span>
  );
}
