import React, { createContext, useState } from 'react';

export const DvdContext = createContext();

export const DvdProvider = ({ children }) => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const triggerRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <DvdContext.Provider value={{ refreshTrigger, triggerRefresh }}>
      {children}
    </DvdContext.Provider>
  );
};