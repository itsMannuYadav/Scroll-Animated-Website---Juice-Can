'use client';

import { motion } from 'framer-motion';
import { useVariant } from '@/context/VariantContext';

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

  return (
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
    >
      <div style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '0.1em' }}>
        OLIPOP
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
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
    </motion.nav>
  );
};
