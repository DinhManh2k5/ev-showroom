import { createContext, useContext, useMemo, useState, useCallback } from 'react';

const TestDriveContext = createContext(null);

export const TestDriveProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [presetCar, setPresetCar] = useState(null);

  const openTestDrive = useCallback((car = null) => {
    setPresetCar(car);
    setIsOpen(true);
  }, []);

  const closeTestDrive = useCallback(() => {
    setIsOpen(false);
    setPresetCar(null);
  }, []);

  const value = useMemo(
    () => ({ isOpen, presetCar, openTestDrive, closeTestDrive }),
    [isOpen, presetCar, openTestDrive, closeTestDrive]
  );

  return <TestDriveContext.Provider value={value}>{children}</TestDriveContext.Provider>;
};

export const useTestDrive = () => {
  const ctx = useContext(TestDriveContext);
  if (!ctx) throw new Error('useTestDrive phải được dùng trong TestDriveProvider');
  return ctx;
};
