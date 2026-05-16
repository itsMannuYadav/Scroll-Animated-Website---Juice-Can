'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Minus, Droplet, Heart, Leaf, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useVariant } from '@/context/VariantContext';

const INGREDIENTS = [
  { title: 'Plant-Based', desc: 'Sourced from natural plant botanicals.', icon: Leaf },
  { title: 'Prebiotics', desc: 'Fuel for your gut health.', icon: Heart },
  { title: 'Low Sugar', desc: 'Only 2-5g of sugar per can.', icon: Droplet },
  { title: 'Classic Taste', desc: 'The nostalgic flavors you love.', icon: Sparkles },
];

const FAQ_ITEMS = [
  { q: 'What is Olipop?', a: 'OLIPOP is a new kind of soda that combines prebiotics, plant fiber, and botanicals to support your digestive health.' },
  { q: 'Is it sugar-free?', a: 'No, but it is low-sugar. Most of our sodas have only 2-5 grams of sugar per can.' },
  { q: 'Where can I buy it?', a: 'You can find us in over 20,000 stores nationwide including Whole Foods, Target, and Kroger.' },
];

export const BelowTheFold = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { activeVariant } = useVariant();

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', position: 'relative', zIndex: 10 }}>
      
      {/* Product Section */}
      <section id="product" className="section-padding container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '80px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '2rem', letterSpacing: '-0.03em' }}>
              A Better Way <br/>
              <span style={{ color: activeVariant.themeColor, transition: 'color 0.8s ease' }}>To Soda.</span>
            </h2>
            <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '3rem', lineHeight: 1.6, maxWidth: '500px' }}>
              We spent years working with leading scientists to create a soda that actually does something for your body. No high fructose corn syrup, no artificial sweeteners, just delicious functional ingredients.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              {['9g Fiber', '30 Calories', 'Non-GMO', 'Vegan'].map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ 
                    padding: '12px 24px', 
                    borderRadius: '100px', 
                    backgroundColor: 'rgba(255,255,255,0.03)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <div style={{ 
                    width: '24px', height: '24px', borderRadius: '50%', 
                    backgroundColor: `${activeVariant.themeColor}22`, 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}>
                    <Check size={14} color={activeVariant.themeColor} style={{ transition: 'color 0.8s ease' }} />
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            <div style={{ 
              position: 'absolute', inset: '-10%', 
              background: `radial-gradient(circle, ${activeVariant.themeColor}44 0%, transparent 60%)`, 
              filter: 'blur(40px)', zIndex: -1,
              transition: 'background 0.8s ease'
            }} />
            <img 
              src="/grape_soda_promo.png" 
              alt="Promo" 
              style={{ 
                width: '100%', height: 'auto', display: 'block', 
                borderRadius: '32px', border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.5)'
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section id="ingredients" style={{ position: 'relative', overflow: 'hidden' }} className="section-padding">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              Naturally Functional.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              style={{ opacity: 0.6, fontSize: '1.25rem', marginTop: '1rem' }}
            >
              Better ingredients for a better you.
            </motion.p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
            {INGREDIENTS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                style={{ 
                  padding: '40px', 
                  borderRadius: '24px',
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }}
              >
                <div style={{ 
                  width: '64px', height: '64px', borderRadius: '20px', 
                  backgroundColor: `${activeVariant.themeColor}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background-color 0.8s ease'
                }}>
                  <item.icon size={28} color={activeVariant.themeColor} style={{ transition: 'color 0.8s ease' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{item.title}</h3>
                <p style={{ opacity: 0.6, lineHeight: 1.6 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nutrition Facts Section */}
      <section id="nutrition" className="section-padding container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '80px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '2rem' }}>
              No Secrets.<br/>
              <span style={{ color: activeVariant.themeColor, transition: 'color 0.8s ease' }}>Just Goodness.</span>
            </h2>
            <p style={{ fontSize: '1.25rem', opacity: 0.7, lineHeight: 1.6 }}>
              We believe in full transparency. Our sodas are made with real ingredients that actually benefit your digestive health, without the excessive sugars and artificial additives found in traditional sodas.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
            viewport={{ once: true }}
            whileHover={{ rotate: 0, scale: 1.02, transition: { duration: 0.3 } }}
            style={{ 
              background: '#fff', 
              color: '#000', 
              borderRadius: '24px', 
              padding: '40px',
              boxShadow: `0 30px 60px ${activeVariant.themeColor}33`,
              transition: 'box-shadow 0.8s ease'
            }}
          >
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, borderBottom: '12px solid #000', paddingBottom: '10px', marginBottom: '10px' }}>Nutrition Facts</h2>
            <p style={{ fontWeight: 800, borderBottom: '2px solid #000', paddingBottom: '5px' }}>Amount Per Serving</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '8px solid #000', padding: '10px 0' }}>
              <span style={{ fontSize: '2rem', fontWeight: 900 }}>Calories</span>
              <span style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>35</span>
            </div>
            
            {[
              { label: 'Total Fat', amt: '0g', pct: '0%', bold: true },
              { label: 'Sodium', amt: '35mg', pct: '2%', bold: true },
              { label: 'Total Carbohydrate', amt: '16g', pct: '6%', bold: true },
              { label: 'Dietary Fiber', amt: '9g', pct: '32%', indent: true },
              { label: 'Total Sugars', amt: '2g', pct: '', indent: true, noBorder: true },
            ].map((row, i) => (
              <div key={i} style={{ 
                borderBottom: row.noBorder ? '4px solid #000' : '1px solid #000', 
                padding: '12px 0', 
                display: 'flex', 
                justifyContent: 'space-between',
                paddingLeft: row.indent ? '20px' : '0'
              }}>
                <span style={{ fontWeight: row.bold ? 800 : 500 }}>{row.label} {row.amt}</span>
                <span style={{ fontWeight: 800 }}>{row.pct}</span>
              </div>
            ))}
            
            <p style={{ fontSize: '0.85rem', marginTop: '20px', fontWeight: 500, opacity: 0.8 }}>*The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet.</p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 800 }}>Questions?</h2>
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {FAQ_ITEMS.map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ 
                  width: '100%', padding: '30px 20px', background: openFaq === i ? 'rgba(255,255,255,0.02)' : 'none', 
                  border: 'none', color: 'inherit', display: 'flex', justifyContent: 'space-between', 
                  alignItems: 'center', cursor: 'pointer', textAlign: 'left', fontSize: '1.25rem', fontWeight: 600,
                  transition: 'background 0.3s ease'
                }}
              >
                {item.q}
                <motion.div 
                  animate={{ rotate: openFaq === i ? 180 : 0, color: openFaq === i ? activeVariant.themeColor : '#ffffff' }}
                  transition={{ duration: 0.3 }}
                >
                  {openFaq === i ? <Minus /> : <Plus />}
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ padding: '0 20px 30px', opacity: 0.7, lineHeight: 1.8, fontSize: '1.1rem' }}>
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

