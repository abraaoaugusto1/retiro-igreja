import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RegistrationData, FormData } from '../types/registration';

interface RegistrationContextType {
  registrations: RegistrationData[];
  currentFormData: Partial<FormData>;
  updateFormData: (data: Partial<FormData>) => void;
  submitRegistration: () => string;
  getRegistration: (id: string) => RegistrationData | undefined;
  clearFormData: () => void;
}

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within RegistrationProvider');
  }
  return context;
};

interface RegistrationProviderProps {
  children: ReactNode;
}

export const RegistrationProvider: React.FC<RegistrationProviderProps> = ({ children }) => {
  const [registrations, setRegistrations] = useState<RegistrationData[]>([]);
  const [currentFormData, setCurrentFormData] = useState<Partial<FormData>>({});

  const updateFormData = (data: Partial<FormData>) => {
    setCurrentFormData(prev => ({ ...prev, ...data }));
  };

  const submitRegistration = (): string => {
    const id = Date.now().toString();
    const newRegistration: RegistrationData = {
      id,
      ...(currentFormData as FormData),
      registrationDate: new Date().toISOString(),
      paymentStatus: 'pending',
    };
    
    setRegistrations(prev => [...prev, newRegistration]);
    return id;
  };

  const getRegistration = (id: string): RegistrationData | undefined => {
    return registrations.find(reg => reg.id === id);
  };

  const clearFormData = () => {
    setCurrentFormData({});
  };

  return (
    <RegistrationContext.Provider
      value={{
        registrations,
        currentFormData,
        updateFormData,
        submitRegistration,
        getRegistration,
        clearFormData,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};