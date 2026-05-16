'use client';

export const Footer = () => {
  return (
    <footer id="footer" style={{ backgroundColor: '#000', color: '#fff', padding: '100px 0 40px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '60px', marginBottom: '80px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', letterSpacing: '0.1em' }}>OLIPOP</h2>
            <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>
              A modern functional soda brand inspired by classic flavors, made with better ingredients.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Shop</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.6, fontSize: '0.9rem' }}>
              <li>Variety Pack</li>
              <li>Classic Soda</li>
              <li>Fruit Soda</li>
              <li>Gift Cards</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>About</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.6, fontSize: '0.9rem' }}>
              <li>Our Story</li>
              <li>Ingredients</li>
              <li>Wholesale</li>
              <li>Careers</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.6, fontSize: '0.9rem' }}>
              <li>Support</li>
              <li>Press</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <p style={{ fontSize: '0.8rem', opacity: 0.4 }}>
            © 2026 OLIPOP. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px', opacity: 0.4 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </div>
        </div>
      </div>
    </footer>
  );
};
