import createGlobe from "cobe";
import { useEffect, useRef } from "react";

export const InteractiveGlobe = ({ className, theme }) => {
  const canvasRef = useRef();
  const pointerInteracting = useRef(null);
  const currentPhi = useRef(0);
  const globeRef = useRef(null);

  useEffect(() => {
    let width = 0;
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth);
    window.addEventListener('resize', onResize);
    onResize();

    const isDark = theme === "dark" || document.documentElement.getAttribute('data-theme') === 'dark';

    globeRef.current = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: currentPhi.current,
      theta: 0.25,
      dark: isDark ? 1 : 0, 
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: isDark ? [0.08, 0.08, 0.08] : [1, 1, 1],
      markerColor: [0.925, 0.282, 0.6], 
      glowColor: [0.658, 0.333, 0.968], 
      markers: [
        { location: [37.7595, -122.4367], size: 0.06 },
        { location: [40.7128, -74.0060], size: 0.08 },
        { location: [51.5074, -0.1278], size: 0.07 },
        { location: [1.3521, 103.8198], size: 0.06 },
        { location: [35.6895, 139.6917], size: 0.08 }
      ],
      onRender: (state) => {
        // Auto-rotate when not interacting
        if (pointerInteracting.current === null) {
          currentPhi.current += 0.003;
        }
        state.phi = currentPhi.current;
        state.width = width * 2;
        state.height = width * 2;
      }
    });

    return () => {
      if (globeRef.current) globeRef.current.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [theme]);

  return (
    <div className={`globe-wrapper ${className}`} style={{ width: '400px', height: '400px', maxWidth: '100%', margin: '40px auto 0', position: 'relative', zIndex: 10 }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', cursor: 'grab', contain: 'layout paint size', opacity: 1, transition: 'opacity 1s ease' }}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX;
          canvasRef.current.style.cursor = 'grabbing';
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          canvasRef.current.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          canvasRef.current.style.cursor = 'grab';
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            currentPhi.current += delta * 0.004;
            pointerInteracting.current = e.clientX;
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            currentPhi.current += delta * 0.004;
            pointerInteracting.current = e.touches[0].clientX;
          }
        }}
        onTouchStart={(e) => {
          if(e.touches[0]) {
            pointerInteracting.current = e.touches[0].clientX;
          }
        }}
        onTouchEnd={() => {
          pointerInteracting.current = null;
        }}
      />
    </div>
  );
};
