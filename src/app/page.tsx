'use client';

import { useState, useEffect } from 'react';
import { useVariant } from '@/context/VariantContext';
import { useImageSequence } from '@/hooks/useImageSequence';
import { Loader } from '@/components/Loader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BelowTheFold } from '@/components/BelowTheFold';
import { Footer } from '@/components/Footer';

export default function Home() {
  const { activeVariant } = useVariant();
  const [initialLoadDone, setInitialLoadDone] = useState(false);
  
  const sequence = useImageSequence({
    basePath: activeVariant.sequencePath,
    frameCount: activeVariant.frameCount,
    framePattern: activeVariant.framePattern,
  });

  useEffect(() => {
    if (sequence.isLoaded && !initialLoadDone) {
      setInitialLoadDone(true);
    }
  }, [sequence.isLoaded, initialLoadDone]);

  return (
    <main>
      {!initialLoadDone && <Loader progress={sequence.loadingProgress} isLoaded={sequence.isLoaded} />}
      
      <div style={{ opacity: initialLoadDone ? 1 : 0, pointerEvents: initialLoadDone ? 'auto' : 'none', transition: 'opacity 0.8s ease' }}>
        <Navbar />
        <Hero sequence={sequence} />
        <BelowTheFold />
        <Footer />
      </div>
    </main>
  );
}
