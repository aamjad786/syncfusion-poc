'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Sheet = {
  id: string;
  sheetName: string;
  rows: number;
  cols: number;
};

export type Section = {
  id: string;
  sectionName: string;
  sheets: Sheet[];
};

export type CellData = Record<string, Record<string, Record<string, string>>>;

interface ConfigurationContextType {
  sections: Section[];
  setSections: React.Dispatch<React.SetStateAction<Section[]>>;
  cellData: CellData;
  setCellData: React.Dispatch<React.SetStateAction<CellData>>;
}

const ConfigurationContext = createContext<ConfigurationContextType | undefined>(undefined);

export const ConfigurationProvider = ({ children }: { children: ReactNode }) => {
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      sectionName: 'Section 1',
      sheets: [{ id: '1-1', sheetName: 'DataSheet_A', rows: 10, cols: 5 }],
    },
  ]);
  const [cellData, setCellData] = useState<CellData>({});

  return (
    <ConfigurationContext.Provider value={{ sections, setSections, cellData, setCellData }}>
      {children}
    </ConfigurationContext.Provider>
  );
};

export const useConfiguration = () => {
  const context = useContext(ConfigurationContext);
  if (context === undefined) {
    throw new Error('useConfiguration must be used within a ConfigurationProvider');
  }
  return context;
};
