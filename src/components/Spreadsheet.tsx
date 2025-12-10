'use client';

import { useConfiguration } from '@/context/ConfigurationContext';
import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const colToHeader = (index: number): string => {
  let header = '';
  let temp = index;
  while (temp >= 0) {
    header = String.fromCharCode((temp % 26) + 65) + header;
    temp = Math.floor(temp / 26) - 1;
  }
  return header;
};

export default function Spreadsheet() {
  const { sections, cellData, setCellData } = useConfiguration();
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id);

  const activeSection = useMemo(() => sections.find(s => s.id === activeSectionId), [sections, activeSectionId]);

  const maxRows = useMemo(() => Math.max(1, ...sections.map(s => s.rows)), [sections]);
  const maxCols = useMemo(() => Math.max(1, ...sections.map(s => s.cols)), [sections]);

  const handleCellChange = (cellKey: string, value: string) => {
    if (!activeSectionId) return;

    setCellData(prev => ({
      ...prev,
      [activeSectionId]: {
        ...prev[activeSectionId],
        [cellKey]: value,
      },
    }));
  };

  if (!activeSection) return null;

  return (
    <Tabs value={activeSectionId} onValueChange={setActiveSectionId} className="h-full flex flex-col">
      <TabsList className="flex-shrink-0 self-start">
        {sections.map(section => (
          <TabsTrigger key={section.id} value={section.id}>{section.sheetName}</TabsTrigger>
        ))}
      </TabsList>
      
      <div className="relative flex-grow overflow-auto border rounded-md mt-4 bg-card">
        <table className="min-w-full h-full border-collapse table-fixed">
          <thead className="bg-muted/80 backdrop-blur-sm">
            <tr>
              <th className="sticky top-0 left-0 z-20 bg-muted border w-16 min-w-[4rem] text-sm font-semibold"></th>
              {Array.from({ length: maxCols }).map((_, colIndex) => (
                <th key={colIndex} className="sticky top-0 z-10 bg-muted border p-2 text-sm font-semibold min-w-[8rem] w-32">
                  {colToHeader(colIndex)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: maxRows }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                <th className="sticky left-0 z-10 bg-muted border p-2 w-16 min-w-[4rem] text-sm font-semibold">{rowIndex + 1}</th>
                {Array.from({ length: maxCols }).map((_, colIndex) => {
                  const isEditable = activeSection && (rowIndex < activeSection.rows) && (colIndex < activeSection.cols);
                  const cellKey = `${colToHeader(colIndex)}${rowIndex + 1}`;
                  const value = cellData[activeSectionId]?.[cellKey] ?? '';

                  return (
                    <td key={colIndex} className={cn("border p-0 group", !isEditable && "bg-muted/50")}>
                      {isEditable ? (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleCellChange(cellKey, e.target.value)}
                          className="w-full h-full p-2 bg-transparent outline-none focus:ring-2 focus:ring-inset focus:ring-primary text-sm"
                          aria-label={`Cell ${cellKey}`}
                        />
                      ) : (
                        <div className="w-full h-[37px] p-2 cursor-not-allowed text-muted-foreground truncate text-sm">{value}</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tabs>
  );
}
