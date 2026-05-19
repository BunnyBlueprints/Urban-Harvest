import React, { useEffect, useRef } from 'react';

/**
 * Lightweight parallax background.
 * Translates blob layers based on either:
 *  - window scroll (default)
 *  - container scroll if attached to a scrollable parent via prop
 *  - mouse movement for a subtle floating effect
 */
const ParallaxBackground = ({ scrollTarget = null, mouseFactor = 12 }) => {
  const layerRef = useRef(null);
  const blob1 = useRef(null);
  const blob2 = useRef(null);
  const blob3 = useRef(null);
  const blob4 = useRef(null);

  useEffect(() => {
    const target = scrollTarget?.current || window;
    let rafId = 0;
    let scrollY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      scrollY = scrollTarget?.current ? scrollTarget.current.scrollTop : window.scrollY;
      schedule();
    };
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };
    const apply = () => {
      if (blob1.current)
        blob1.current.style.transform = `translate3d(${mouseX * mouseFactor}px, ${scrollY * 0.25 + mouseY * mouseFactor}px, 0)`;
      if (blob2.current)
        blob2.current.style.transform = `translate3d(${-mouseX * mouseFactor * 1.2}px, ${-scrollY * 0.18 + -mouseY * mouseFactor}px, 0)`;
      if (blob3.current)
        blob3.current.style.transform = `translate3d(${mouseX * mouseFactor * 0.6}px, ${scrollY * 0.4}px, 0)`;
      if (blob4.current)
        blob4.current.style.transform = `translate3d(${-mouseX * mouseFactor * 0.8}px, ${scrollY * 0.12 + mouseY * mouseFactor * 0.5}px, 0)`;
    };
    const schedule = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => { rafId = 0; apply(); });
    };

    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse);
    apply();
    return () => {
      target.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollTarget, mouseFactor]);

  return (
    <div className="parallax-layer" ref={layerRef} aria-hidden>
      <div className="parallax-blob blob-1" ref={blob1}></div>
      <div className="parallax-blob blob-2" ref={blob2}></div>
      <div className="parallax-blob blob-3" ref={blob3}></div>
      <div className="parallax-blob blob-4" ref={blob4}></div>
    </div>
  );
};

export default ParallaxBackground;
