'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useVariant } from '@/context/VariantContext';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Product', href: '#product' },
  { name: 'Ingredients', href: '#ingredients' },
  { name: 'Nutrition', href: '#nutrition' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#footer' },
];

export const Navbar = () => {
  const { activeVariant } = useVariant();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: 'var(--nav-height)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          justifyContent: 'space-between',
        }}
        className="container"
      >
        <div style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '0.1em' }}>
          OLIPOP
        </div>

        {/* Desktop Links */}
        <div className="desktop-only" style={{ display: 'flex', gap: '32px' }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                opacity: 0.7,
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger Icon */}
        <button 
          className="mobile-only"
          onClick={() => setIsOpen(true)}
          style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
        >
          <Menu size={28} />
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 200, 
              backgroundColor: 'var(--bg-color)', 
              display: 'flex', flexDirection: 'column', 
              padding: '40px 20px', alignItems: 'center'
            }}
          >
            <button 
              onClick={() => setIsOpen(false)}
              style={{ alignSelf: 'flex-end', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', marginBottom: '60px' }}
            >
              <X size={32} />
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center' }}>
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                  }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
