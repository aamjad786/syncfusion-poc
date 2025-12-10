'use client';

import { useFieldArray, type UseFormReturn } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';
import { Card, CardContent } from './ui/card';

interface SectionCardProps {
  form: UseFormReturn<any>;
  sectionIndex: number;
  onRemoveSection: () => void;
  isLastSection: boolean;
}

export function SectionCard({ form, sectionIndex, onRemoveSection }: SectionCardProps) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `sections.${sectionIndex}.sheets`,
    keyName: 'sheetFormId',
  });

  const addNewSheet = () => {
    append({
      id: `${Date.now()}-${Math.random()}`,
      sheetName: `Sheet_${fields.length + 1}`,
      rows: 10,
      cols: 5,
    });
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-0">
        <div className="flex items-center justify-between bg-primary text-primary-foreground p-4 rounded-t-lg">
          <div className="flex items-center gap-4">
            <FormField
              control={form.control}
              name={`sections.${sectionIndex}.sectionName`}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      className="text-lg font-semibold bg-transparent border-0 h-8 p-0 text-primary-foreground focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-primary-foreground/80"
                      placeholder="Section Name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-destructive-foreground/80" />
                </FormItem>
              )}
            />
          </div>
          <Button variant="ghost" size="icon" onClick={onRemoveSection} className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground">
            <Trash2 className="h-5 w-5" />
            <span className="sr-only">Delete Section</span>
          </Button>
        </div>
        <div className="p-6 bg-card rounded-b-lg space-y-6">
          {fields.map((sheet, sheetIndex) => (
            <div key={sheet.sheetFormId}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-11 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name={`sections.${sectionIndex}.sheets.${sheetIndex}.sheetName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sheet Name:</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. DataSheet_A" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`sections.${sectionIndex}.sheets.${sheetIndex}.rows`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rows:</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" max="500" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`sections.${sectionIndex}.sheets.${sheetIndex}.cols`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Columns:</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" max="50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="md:col-span-1">
                  <Button variant="outline" size="icon" onClick={() => remove(sheetIndex)} aria-label="Delete Sheet">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {sheetIndex < fields.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
          <div className="mt-4">
            <Button type="button" variant="secondary" onClick={addNewSheet}>
              <Plus className="mr-2 h-4 w-4" /> Add Sheet
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
