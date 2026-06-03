"use client";

import { useEffect, useRef } from "react";

export function ClientShell({ children }: { children: React.ReactNode }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const rafId = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(hover: none)").matches;

    /* ── Progress bar ─────────────────────────────────── */
    const progress = progressRef.current;
    const onScroll = () => {
      if (!progress) return;
      const scrollTop = window.scrollY;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? (scrollTop / docH) * 100 : 0;
      progress.style.setProperty("--p", `${p}%`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ── Nav scroll state ─────────────────────────────── */
    const nav = document.querySelector<HTMLElement>(".nav");
    const onScrollNav = () => {
      if (!nav) return;
      if (window.scrollY > 24) {
        nav.classList.add("is-scrolled");
      } else {
        nav.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScrollNav, { passive: true });
    onScrollNav();

    /* ── Reveal observer ──────────────────────────────── */
    let revealObserver: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;
    if (!prefersReducedMotion) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObserver!.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      // Observe all existing [data-reveal] elements
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (!el.classList.contains("is-in")) {
          revealObserver!.observe(el);
        }
      });

      // Watch for new [data-reveal] elements added by client-side navigation
      mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (!(node instanceof HTMLElement)) continue;
            // Check the node itself
            if (node.hasAttribute("data-reveal") && !node.classList.contains("is-in")) {
              revealObserver!.observe(node);
            }
            // Check descendants
            node.querySelectorAll?.("[data-reveal]").forEach((el) => {
              if (!el.classList.contains("is-in")) {
                revealObserver!.observe(el);
              }
            });
          }
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    /* ── Custom cursor ────────────────────────────────── */
    const cursor = cursorRef.current;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let cursorVisible = false;

    if (!isTouch && !prefersReducedMotion && cursor) {
      const onMouseMove = (e: MouseEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!cursorVisible) {
          cx = tx;
          cy = ty;
          cursorVisible = true;
          cursor.style.opacity = "1";
        }
      };

      const onMouseOver = (e: MouseEvent) => {
        const t = e.target as HTMLElement;
        if (
          t.closest(
            "a, button, [role='button'], input, textarea, select, .btn, .nav-cta"
          )
        ) {
          cursor.classList.add("is-hover");
        }
      };

      const onMouseOut = (e: MouseEvent) => {
        const t = e.target as HTMLElement;
        if (
          t.closest(
            "a, button, [role='button'], input, textarea, select, .btn, .nav-cta"
          )
        ) {
          cursor.classList.remove("is-hover");
        }
      };

      const tick = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        rafId.current = requestAnimationFrame(tick);
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseover", onMouseOver, { passive: true });
      document.addEventListener("mouseout", onMouseOut, { passive: true });
      rafId.current = requestAnimationFrame(tick);

      /* ── Nav CTA halo ─────────────────────────────── */
      const navCta = document.querySelector<HTMLElement>(".nav-cta");
      const onCtaMove = (e: MouseEvent) => {
        if (!navCta) return;
        const rect = navCta.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * 100;
        const my = ((e.clientY - rect.top) / rect.height) * 100;
        navCta.style.setProperty("--mx", `${mx}%`);
        navCta.style.setProperty("--my", `${my}%`);
      };
      navCta?.addEventListener("mousemove", onCtaMove, { passive: true });

      /* ── Magnetic buttons ─────────────────────────── */
      const btns = document.querySelectorAll<HTMLElement>(".btn");
      const btnHandlers: Array<{
        el: HTMLElement;
        move: (e: MouseEvent) => void;
        leave: () => void;
      }> = [];
      btns.forEach((btn) => {
        const move = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          btn.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`;
        };
        const leave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", move, { passive: true });
        btn.addEventListener("mouseleave", leave);
        btnHandlers.push({ el: btn, move, leave });
      });

      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("scroll", onScrollNav);
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseover", onMouseOver);
        document.removeEventListener("mouseout", onMouseOut);
        cancelAnimationFrame(rafId.current);
        navCta?.removeEventListener("mousemove", onCtaMove);
        btnHandlers.forEach(({ el, move, leave }) => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
        revealObserver?.disconnect();
        mutationObserver?.disconnect();
      };
    }

    /* cleanup for touch / reduced-motion path */
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollNav);
      revealObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="progress" ref={progressRef} />
      {children}
      <div className="grain" />
      <div className="cursor" ref={cursorRef} style={{ opacity: 0 }} />
    </>
  );
}
