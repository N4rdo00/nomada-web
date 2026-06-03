"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Custom cursor with lerp-based damping.
 * Creates a cursor element that smoothly follows the mouse.
 * Returns a ref callback to attach to interactive elements for hover state.
 */
export function useCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    // Don't create cursor on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    cursor.style.opacity = "0";
    document.body.appendChild(cursor);
    cursorRef.current = cursor;
    let hasMouseMoved = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!hasMouseMoved) {
        hasMouseMoved = true;
        pos.current = { x: e.clientX, y: e.clientY };
        cursor.style.opacity = "1";
      }
      target.current = { x: e.clientX, y: e.clientY };
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.15);
      pos.current.y = lerp(pos.current.y, target.current.y, 0.15);

      if (cursor) {
        cursor.style.left = `${pos.current.x - cursor.offsetWidth / 2}px`;
        cursor.style.top = `${pos.current.y - cursor.offsetHeight / 2}px`;
      }

      raf.current = requestAnimationFrame(animate);
    };

    // Set up hover detection for interactive elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], .magnetic, .pill, input, textarea, select")
      ) {
        cursor.classList.add("hovering");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], .magnetic, .pill, input, textarea, select")
      ) {
        cursor.classList.remove("hovering");
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(raf.current);
      cursor.remove();
    };
  }, []);
}

/**
 * Scroll progress bar hook.
 * Creates a fixed bar at the top of the viewport showing scroll progress.
 */
export function useScrollProgress() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      bar.remove();
    };
  }, []);
}
