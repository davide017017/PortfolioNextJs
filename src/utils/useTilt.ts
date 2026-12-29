import { useEffect, useRef } from 'react';

const PERSPECTIVE = 'perspective(800px)';
const RESET_TRANSFORM = `${PERSPECTIVE} rotateX(0deg) rotateY(0deg)`;

/**
 * Effetto "card tilt" 3D leggero.
 * Ascolta mousemove sull'elemento, calcola la rotazione relativa al centro e applica
 * `perspective(800px) rotateX/Y`. Si resetta su mouseleave.
 * Disattivato su dispositivi touch e con `prefers-reduced-motion`.
 *
 * Nota: sovrascrive `style.transform` dell'elemento, quindi non combinarlo con classi
 * Tailwind di transform (translate/scale) sullo stesso nodo.
 */
export const useTilt = <T extends HTMLElement>(maxDeg = 8) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const onEnter = () => {
      el.style.transition = 'transform 0.1s ease-out';
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      // -0.5 … 0.5 rispetto al centro
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-py * 2 * maxDeg).toFixed(2);
      const rotateY = (px * 2 * maxDeg).toFixed(2);

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `${PERSPECTIVE} rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.transition = 'transform 0.4s ease-out';
      el.style.transform = RESET_TRANSFORM;
    };

    el.style.willChange = 'transform';
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      el.style.transform = '';
      el.style.transition = '';
      el.style.willChange = '';
    };
  }, [maxDeg]);

  return ref;
};
