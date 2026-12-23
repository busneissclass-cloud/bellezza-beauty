"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper. Content renders visible on the server;
 * only after JS mounts do we add `.js-reveal` to <html>, which
 * arms the hidden state in globals.css. If JS never runs, nothing
 * is ever hidden. Elements already in view reveal immediately.
 */
export type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "scale-in" | "blur-in";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "fade-up",
  as: Tag = "div",
}: {
  children: ReactNode;
  /** stagger delay in ms */
  delay?: number;
  className?: string;
  /** entrance style; all collapse to visible under reduced-motion */
  variant?: RevealVariant;
  as?: "div" | "section" | "article" | "li" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    document.documentElement.classList.add("js-reveal");
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined =
    delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} data-variant={variant} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
