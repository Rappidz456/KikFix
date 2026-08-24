// src/contexts/BottomSheetContext.tsx
import React, { createContext, useContext, useRef } from 'react';
import BottomSheetComponent, { BottomSheetRef } from '@/components/BottomSheet';

interface BottomSheetContextProps {
  openBottomSheet: (
    content: React.ReactNode,
    snapPoints?: (string | number)[],
  ) => void;
  closeBottomSheet: () => void;
}

const BottomSheetContext = createContext<BottomSheetContextProps | undefined>(
  undefined,
);

export const BottomSheetProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const sheetRef = useRef<BottomSheetRef>(null);

  const openBottomSheet = (
    content: React.ReactNode,
    snapPoints?: (string | number)[],
  ) => {
    sheetRef.current?.open(content, snapPoints);
  };

  const closeBottomSheet = () => {
    sheetRef.current?.close();
  };

  return (
    <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
      {children}
      <BottomSheetComponent ref={sheetRef} />
    </BottomSheetContext.Provider>
  );
};

export const useBottomSheet = () => {
  const context = useContext(BottomSheetContext);
  if (!context)
    throw new Error('useBottomSheet must be used within a BottomSheetProvider');
  return context;
};
