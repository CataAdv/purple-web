import React, { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

interface SmoothScrollProps {
  intensity: number;
}

const SmoothScroll: React.FC<SmoothScrollProps> = ({ intensity }) => {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    lenis.current = new Lenis({ duration: intensity / 10 });

    const raf = (time: number) => {
      lenis.current!.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      if (lenis.current) {
        lenis.current.destroy();
        lenis.current = null;
      }
    };
  }, [intensity]);

  useEffect(() => {
    const overlayElement = document.getElementById("overlay");

    if (overlayElement) {
      const handleMutation = (mutationsList: MutationRecord[]) => {
        for (const mutation of mutationsList) {
          if (mutation.type === "childList") {
            const hasChildren = overlayElement.children.length > 0;
            if (hasChildren) {
              const htmlElement = document.documentElement;
              const computedStyle = window.getComputedStyle(htmlElement);
              const isOverflowHidden =
                computedStyle.getPropertyValue("overflow") === "hidden";
              if (isOverflowHidden && lenis.current) {
                lenis.current.stop();
              } else if (lenis.current) {
                lenis.current.start();
              }
            } else if (lenis.current) {
              lenis.current.start();
            }
          }
        }
      };

      const observer = new MutationObserver(handleMutation);
      const config = { childList: true };

      observer.observe(overlayElement, config);

      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    if (lenis.current) {
      lenis.current.scrollTo(0, { immediate: true });
    }
  }, [lenis]);

  return (
    <>
      <style>{`
        html.lenis {
          height: auto;
        }

        .lenis.lenis-smooth {
          scroll-behavior: auto !important;
        }

        .lenis.lenis-smooth [data-lenis-prevent] {
          overscroll-behavior: contain;
        }

        .lenis.lenis-stopped {
          overflow: hidden;
        }

        .lenis.lenis-scrolling iframe {
          pointer-events: none;
        }
      `}</style>
    </>
  );
};

SmoothScroll.displayName = "Smooth Scroll";

export default SmoothScroll;
