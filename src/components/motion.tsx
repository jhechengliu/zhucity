"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MotionProps = {
  children: ReactNode;
  className?: string;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useScopedMotion(setup: (root: HTMLDivElement) => void) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      setup(root);
      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [setup]);

  return rootRef;
}

function getTargets(root: HTMLElement, selector: string) {
  return gsap.utils.toArray<HTMLElement>(selector, root);
}

export function HeroMotion({ children, className }: MotionProps) {
  const rootRef = useScopedMotion((root) => {
    const eyebrow = getTargets(root, "[data-motion-eyebrow]");
    const titleRows = getTargets(root, "[data-motion-title-row]");
    const body = getTargets(root, "[data-motion-body]");
    const actions = getTargets(root, "[data-motion-actions]");
    const lines = getTargets(root, "[data-motion-line]");

    gsap.set(titleRows, { opacity: 0, yPercent: 112 });
    gsap.set(eyebrow, { opacity: 0, y: 14 });
    gsap.set(body, { opacity: 0, y: 18 });
    gsap.set(actions, { opacity: 0, y: 16 });
    gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });

    const timeline = gsap.timeline({
      defaults: { duration: 0.82, ease: "expo.out" },
    });

    if (eyebrow.length > 0) {
      timeline.to(eyebrow, { opacity: 1, y: 0, duration: 0.5 });
    }

    if (titleRows.length > 0) {
      timeline.to(
        titleRows,
        { opacity: 1, yPercent: 0, duration: 1, stagger: 0.1 },
        eyebrow.length > 0 ? "-=0.18" : 0,
      );
    }

    if (lines.length > 0) {
      timeline.to(
        lines,
        { scaleX: 1, duration: 0.72, stagger: 0.07 },
        titleRows.length > 0 ? "-=0.62" : "-=0.2",
      );
    }

    if (body.length > 0) {
      timeline.to(body, { opacity: 1, y: 0, duration: 0.58 }, "-=0.34");
    }

    if (actions.length > 0) {
      timeline.to(actions, { opacity: 1, y: 0, duration: 0.54 }, "-=0.28");
    }
  });

  return (
    <div ref={rootRef} className={className} data-motion-root="hero">
      {children}
    </div>
  );
}

export function PageIntroMotion({ children, className }: MotionProps) {
  const rootRef = useScopedMotion((root) => {
    const eyebrow = getTargets(root, "[data-motion-eyebrow]");
    const titleRows = getTargets(root, "[data-motion-title-row]");
    const body = getTargets(root, "[data-motion-body]");
    const actions = getTargets(root, "[data-motion-actions]");

    const timeline = gsap.timeline({
      defaults: { duration: 0.62, ease: "expo.out" },
    });

    if (eyebrow.length > 0) {
      timeline.from(eyebrow, { opacity: 0, y: 12, duration: 0.42 });
    }

    if (titleRows.length > 0) {
      timeline.from(
        titleRows,
        { opacity: 0, y: 24, duration: 0.72, stagger: 0.08 },
        "-=0.2",
      );
    }

    if (body.length > 0) {
      timeline.from(body, { opacity: 0, y: 14, duration: 0.52 }, "-=0.34");
    }

    if (actions.length > 0) {
      timeline.from(
        actions,
        { opacity: 0, y: 12, duration: 0.42, stagger: 0.06 },
        "-=0.26",
      );
    }
  });

  return (
    <div ref={rootRef} className={className} data-motion-root="page-intro">
      {children}
    </div>
  );
}

export function PanelGroupMotion({ children, className }: MotionProps) {
  const rootRef = useScopedMotion((root) => {
    const panels = getTargets(root, "[data-motion-panel]");

    if (panels.length === 0) {
      return;
    }

    gsap.from(panels, {
      opacity: 0,
      y: 24,
      duration: 0.68,
      ease: "expo.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: root,
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <div ref={rootRef} className={className} data-motion-root="panels">
      {children}
    </div>
  );
}

export function RowListMotion({ children, className }: MotionProps) {
  const rootRef = useScopedMotion((root) => {
    const rows = getTargets(root, "[data-motion-row]");

    rows.forEach((row, index) => {
      gsap.from(row, {
        opacity: 0,
        x: index % 2 === 0 ? -12 : 12,
        y: 10,
        duration: 0.52,
        ease: "expo.out",
        scrollTrigger: {
          trigger: row,
          start: "top 86%",
          once: true,
        },
      });
    });
  });

  return (
    <div ref={rootRef} className={className} data-motion-root="rows">
      {children}
    </div>
  );
}

export function MediaMotion({ children, className }: MotionProps) {
  const rootRef = useScopedMotion((root) => {
    const media = getTargets(root, "[data-motion-media]");

    if (media.length === 0) {
      return;
    }

    gsap.from(media, {
      opacity: 0,
      y: 22,
      scale: 0.985,
      duration: 0.78,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: root,
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <div ref={rootRef} className={className} data-motion-root="media">
      {children}
    </div>
  );
}
