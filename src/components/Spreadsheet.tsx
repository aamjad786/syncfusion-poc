'use client';

import * as React from 'react';
import {
  SpreadsheetComponent,
  SheetsDirective,
  SheetDirective,
  RangesDirective,
  RangeDirective,
  ColumnsDirective,
  ColumnDirective,
} from '@syncfusion/ej2-react-spreadsheet';
import { registerLicense } from '@syncfusion/ej2-base';
import { useConfiguration } from '@/context/ConfigurationContext';
import type { Section } from '@/context/ConfigurationContext';


// Register your Syncfusion license key
registerLicense('Ngo9BigBOggjHTQxAR8/V1NBaF5cWWJCe0x3Q3xbf1x0ZFNMyV5bQXVPMyBoS35RdURhW35ednBRR2BeWUJ1');

interface SpreadsheetProps {
    sections: Section[];
}

export default function Spreadsheet({ sections: sectionsProp }: SpreadsheetProps) {
  const { cellData, setCellData, sections: allSections } = useConfiguration();
  let spreadsheetRef = React.useRef<SpreadsheetComponent | null>(null);

  React.useEffect(() => {
    if (spreadsheetRef.current) {
        spreadsheetRef.current.cellFormat({ fontWeight: 'bold' }, 'A1:Z1');
        spreadsheetRef.current.cellFormat({ textAlign: 'center' }, 'A1:Z1');
    }
  }, [sectionsProp]);

  const onDataBound = (): void => {
    if (spreadsheetRef.current) {
      sectionsProp.forEach((section, index) => {
        const sheet = spreadsheetRef.current!.sheets[index];
        if (sheet && cellData[section.id]) {
          Object.entries(cellData[section.id]).forEach(([cell, value]) => {
            spreadsheetRef.current!.updateCell({ value }, `${sheet.name}!${cell}`);
          });
        }
      });
    }
  };
  
  const onCellSave = (args: any): void => {
      const activeSheetIndex = spreadsheetRef.current?.activeSheetIndex;
      if (activeSheetIndex === undefined || activeSheetIndex === null) return;
      
      const activeSection = sectionsProp[activeSheetIndex];
      if (!activeSection) return;

      const cellAddress = args.address;
      const cellValue = args.value;

      setCellData(prev => {
        const newCellData = { ...prev };
        if (!newCellData[activeSection.id]) {
          newCellData[activeSection.id] = {};
        }
        newCellData[activeSection.id][cellAddress.replace(new RegExp(`^${sectionsProp[activeSheetIndex].sheetName}!`), '')] = cellValue;
        return newCellData;
      });
  };

  const showSheetTabs = sectionsProp.length > 1;

  return (
    <div className="h-full w-full">
      <style>
        {`
          @import url('https://cdn.syncfusion.com/ej2/material.css');
          .e-spreadsheet .e-sheet-tabs-container {
            display: ${showSheetTabs ? 'block' : 'none'} !important;
          }
        `}
      </style>
      <SpreadsheetComponent
        ref={spreadsheetRef}
        height="100%"
        width="100%"
        dataBound={onDataBound}
        cellSave={onCellSave}
        saveUrl="https://ej2services.syncfusion.com/production/web-services/api/spreadsheet/save"
        openUrl="https://ej2services.syncfusion.com/production/web-services/api/spreadsheet/open"
        showFormulaBar={true}
        allowEditing={true}
      >
        <SheetsDirective>
          {sectionsProp.map((section) => (
            <SheetDirective key={section.id} name={section.sheetName} rowCount={section.rows} colCount={section.cols} isProtected={false}>
              <RangesDirective>
                <RangeDirective dataSource={(cellData[section.id] && Object.entries(cellData[section.id]).map(([key, value])=> ({cell: key, value}))) || []}></RangeDirective>
              </RangesDirective>
              <ColumnsDirective>
                  {Array.from({ length: section.cols }).map((_, index) => (
                      <ColumnDirective key={index} width={100} />
                  ))}
              </ColumnsDirective>
            </SheetDirective>
          ))}
        </SheetsDirective>
      </SpreadsheetComponent>
    </div>
  );
}
