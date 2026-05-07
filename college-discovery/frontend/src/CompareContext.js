import React, { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = (college) => {
    if (compareList.length >= 3) return alert('You can compare up to 3 colleges');
    if (compareList.find(c => c.id === college.id)) return;
    setCompareList(prev => [...prev, college]);
  };

  const removeFromCompare = (id) => setCompareList(prev => prev.filter(c => c.id !== id));
  const isInCompare = (id) => compareList.some(c => c.id === id);
  const clearCompare = () => setCompareList([]);

  return (
    <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, isInCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);
