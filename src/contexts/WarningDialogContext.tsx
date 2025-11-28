import React, { createContext, useState, useContext, ReactNode } from 'react';

interface WarningState {
  isOpen: boolean;
  title: string;
  description: string;
}

interface WarningContextType {
  warning: WarningState;
  showWarning: (title: string, description: string) => void;
  hideWarning: () => void;
}

const WarningDialogContext = createContext<WarningContextType | undefined>(undefined);

export const WarningDialogProvider = ({ children }: { children: ReactNode }) => {
  const [warning, setWarning] = useState<WarningState>({
    isOpen: false,
    title: '',
    description: '',
  });

  const showWarning = (title: string, description: string) => {
    setWarning({ isOpen: true, title, description });
  };

  const hideWarning = () => {
    setWarning({ isOpen: false, title: '', description: '' });
  };

  return (
    <WarningDialogContext.Provider value={{ warning, showWarning, hideWarning }}>
      {children}
    </WarningDialogContext.Provider>
  );
};

export const useWarningDialog = () => {
  const context = useContext(WarningDialogContext);
  if (context === undefined) {
    throw new Error('useWarningDialog must be used within a WarningDialogProvider');
  }
  return context;
};
