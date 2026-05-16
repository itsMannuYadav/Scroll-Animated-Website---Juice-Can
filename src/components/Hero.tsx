'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVariant } from '@/context/VariantContext';
import { useImageSequence } from '@/hooks/useImageSequence';
import { ChevronUp, ChevronDown } from 'lucide-react';

export const Hero = ({ sequence }: { sequence: any }) => {
  const { activeVariant, nextVariant, prevVariant, isChanging } = useVariant();
  const { canvasRef, isLoaded, renderFrame, frameCount, setCanvasSize } = sequence;

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrollY = window.scrollY;
      
      // Calculate how far we've scrolled relative to the hero section's total scrollable area
      // 500vh height means 400vh of actual scrollable space before it un-sticks
      const scrollableDistance = window.innerHeight * 4; 
      const scrollFraction = Math.max(0, Math.min(scrollY / scrollableDistance, 1));
      
      const frameIndex = Math.floor(scrollFraction * (frameCount - 1));
      
      renderFrame(frameIndex);
    };

    setCanvasSize(); // Initialize correct canvas resolution on mount
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [renderFrame, frameCount]);

  return (
    <section ref={sectionRef} style={{ height: '500vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', backgroundColor: 'var(--bg-color)' }}>
        {/* Animated Background */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Content Overlays */}
        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
          
          {/* Left Overlay */}
          <AnimatePresence mode="wait">
            {!isChanging && (
              <motion.div
                key={activeVariant.id}
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="hero-left-content"
                style={{ maxWidth: '450px', zIndex: 10, display: 'flex', flexDirection: 'column' }}
              >
                <motion.span style={{ color: 'var(--theme-color)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.2em' }}>
                  NEW ARRIVAL
                </motion.span>
                <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9, marginTop: '1rem', marginBottom: '0.5rem' }}>
                  {activeVariant.name}
                </h1>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 400, opacity: 0.7, marginBottom: '2rem' }}>
                  {activeVariant.subtitle}
                </h3>
                <p style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: '3rem', maxWidth: '400px' }}>
                  {activeVariant.description}
                </p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button className="btn btn-outline">Learn More</button>
                  <button className="btn btn-solid">Buy Now</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right Navigation */}
          <div className="hero-right-nav" style={{ position: 'absolute', right: '40px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', zIndex: 20 }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, opacity: 0.2, letterSpacing: '0.1em' }}>
              {activeVariant.index}
            </div>
            <div style={{ display: 'flex', flexDirection: 'inherit', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={prevVariant}
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 600, opacity: 0.6 }}
              >
                <ChevronUp size={20} />
                PREV
              </button>
              <div className="hero-right-nav-divider" style={{ width: '1px', height: '60px', background: 'var(--text-color)', opacity: 0.2 }} />
              <button 
                onClick={nextVariant}
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 600, opacity: 0.6 }}
              >
                NEXT
                <ChevronDown size={20} />
              </button>
            </div>
          </div>

          {/* Social Icons (Bottom Center) */}
          <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '24px', opacity: 0.5 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </div>
        </div>

        {/* Variant Loading Indicator */}
        <AnimatePresence>
          {!isLoaded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                padding: '10px 20px',
                borderRadius: '100px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(10px)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                fontWeight: 600,
              }}
            >
              LOADING SEQUENCES...
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
