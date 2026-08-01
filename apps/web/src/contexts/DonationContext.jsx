import React, { createContext, useState, useContext } from 'react';

const DonationContext = createContext(null);

export const DonationProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [trackId, setTrackId] = useState('general');
  const [step, setStep] = useState(1);
  const [selectedCrypto, setSelectedCrypto] = useState(null);

  const openDonation = (id = 'general') => {
    setTrackId(id);
    setStep(1);
    setSelectedCrypto(null);
    setIsOpen(true);
  };

  const closeDonation = () => {
    setIsOpen(false);
  };

  return (
    <DonationContext.Provider value={{ 
      isOpen, 
      openDonation, 
      closeDonation, 
      trackId,
      step, 
      setStep, 
      selectedCrypto, 
      setSelectedCrypto 
    }}>
      {children}
    </DonationContext.Provider>
  );
};

export const useDonation = () => {
  const context = useContext(DonationContext);
  if (!context) {
    throw new Error('useDonation must be used within a DonationProvider');
  }
  return context;
};