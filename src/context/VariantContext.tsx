'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DrinkVariant, DRINK_VARIANTS } from '@/constants/variants';

interface VariantContextType {
  activeVariant: DrinkVariant;
  setActiveVariant: (variant: DrinkVariant) => void;
  nextVariant: () => void;
  prevVariant: () => void;
  isChanging: boolean;
}

const VariantContext = createContext<VariantContextType | undefined>(undefined);

export const VariantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const activeVariant = DRINK_VARIANTS[currentIndex];

  const nextVariant = () => {
    if (isChanging) return;
    setIsChanging(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % DRINK_VARIANTS.length);
      setTimeout(() => setIsChanging(false), 500);
    }, 500);
  };

  const prevVariant = () => {
    if (isChanging) return;
    setIsChanging(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + DRINK_VARIANTS.length) % DRINK_VARIANTS.length);
      setTimeout(() => setIsChanging(false), 500);
    }, 500);
  };

  const setActiveVariant = (variant: DrinkVariant) => {
    const index = DRINK_VARIANTS.findIndex((v) => v.id === variant.id);
    if (index !== -1) {
      setIsChanging(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setTimeout(() => setIsChanging(false), 500);
      }, 500);
    }
  };

  // Update CSS variables when active variant changes
  useEffect(() => {
    document.documentElement.style.setProperty('--theme-color', activeVariant.themeColor);
    document.documentElement.setAttribute('data-theme', activeVariant.mode);
  }, [activeVariant]);

  return (
    <VariantContext.Provider value={{ activeVariant, setActiveVariant, nextVariant, prevVariant, isChanging }}>
      {children}
    </VariantContext.Provider>
  );
};

export const useVariant = () => {
  const context = useContext(VariantContext);
  if (!context) {
    throw new Error('useVariant must be used within a VariantProvider');
  }
  return context;
};
