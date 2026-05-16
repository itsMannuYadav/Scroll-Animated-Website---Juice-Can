'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  progress: number;
  isLoaded: boolean;
}

export const Loader = ({ progress, isLoaded }: LoaderProps) => {
  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'var(--bg-color)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
          }}
        >
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            style={{
              fontSize: '3rem',
              letterSpacing: '0.2em',
              fontWeight: 800,
            }}
          >
            OLIPOP
          </motion.h1>

          <div style={{ width: '300px', height: '2px', backgroundColor: 'rgba(255,255,255,0.1)', position: 'relative' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              style={{
                height: '100%',
                backgroundColor: 'var(--theme-color)',
                position: 'absolute',
                top: 0,
                left: 0,
              }}
            />
          </div>

          <motion.span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              opacity: 0.5,
            }}
          >
            LOADING {progress}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
