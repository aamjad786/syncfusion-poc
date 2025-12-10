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
import type { Sheet } from '@/context/ConfigurationContext';


// Register your Syncfusion license key
registerLicense('Ngo9BigBOggjHTQxAR8/V1NBaF5cWWJCe0x3Q3xbf1x0ZFNMyV5bQXVPMyBoS35RdURhW35ednBRR2BeWUJ1');

interface SpreadsheetProps {
    sectionId: string;
    sheets: Sheet[];
}

export default function Spreadsheet({ sectionId, sheets }: SpreadsheetProps) {
  const { cellData, setCellData } = useConfiguration();
  let spreadsheetRef = React.useRef<SpreadsheetComponent | null>(null);

  React.useEffect(() => {
    if (spreadsheetRef.current) {
        spreadsheetRef.current.cellFormat({ fontWeight: 'bold' }, 'A1:Z1');
        spreadsheetRef.current.cellFormat({ textAlign: 'center' }, 'A1:Z1');
    }
  }, [sheets]);

  const onDataBound = (): void => {
    if (spreadsheetRef.current && cellData[sectionId]) {
      sheets.forEach((sheet, index) => {
        const sheetData = cellData[sectionId][sheet.id];
        if (sheetData) {
          Object.entries(sheetData).forEach(([cell, value]) => {
            spreadsheetRef.current!.updateCell({ value }, `${sheet.sheetName}!${cell}`);
          });
        }
      });
    }
  };
  
  const onCellSave = (args: any): void => {
      const activeSheetIndex = spreadsheetRef.current?.activeSheetIndex;
      if (activeSheetIndex === undefined || activeSheetIndex === null) return;
      
      const activeSheet = sheets[activeSheetIndex];
      if (!activeSheet) return;

      const cellAddress = args.address;
      const cellValue = args.value;
      const currentSheetName = spreadsheetRef.current?.sheets[activeSheetIndex].name;

      setCellData(prev => {
        const newCellData = { ...prev };
        if (!newCellData[sectionId]) {
          newCellData[sectionId] = {};
        }
        if (!newCellData[sectionId][activeSheet.id]) {
          newCellData[sectionId][activeSheet.id] = {};
        }
        newCellData[sectionId][activeSheet.id][cellAddress.replace(`${currentSheetName}!`, '')] = cellValue;
        return newCellData;
      });
  };

  const showSheetTabs = sheets.length > 1;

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
          {sheets.map((sheet) => (
            <SheetDirective key={sheet.id} name={sheet.sheetName} rowCount={sheet.rows} colCount={sheet.cols} isProtected={false}>
              <RangesDirective>
                <RangeDirective dataSource={
                  (cellData[sectionId] && cellData[sectionId][sheet.id] && Object.entries(cellData[sectionId][sheet.id]).map(([key, value])=> ({cell: key, value}))) || []
                }></RangeDirective>
              </RangesDirective>
              <ColumnsDirective>
                  {Array.from({ length: sheet.cols }).map((_, index) => (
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
