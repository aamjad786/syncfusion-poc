'use client';

import type { UseFormReturn } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';

interface SectionCardProps {
  form: UseFormReturn<any>;
  index: number;
  onRemove: () => void;
  isLast: boolean;
}

export function SectionCard({ form, index, onRemove, isLast }: SectionCardProps) {
  return (
    <div className={cn(!isLast && "border-b")}>
      <div className="flex items-center justify-between bg-primary text-primary-foreground p-4 rounded-t-lg">
        <h2 className="font-semibold text-lg">Section {index + 1}</h2>
        <Button variant="ghost" size="icon" onClick={onRemove} className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground">
          <Trash2 className="h-5 w-5" />
          <span className="sr-only">Delete Section</span>
        </Button>
      </div>
      <div className="p-6 bg-card rounded-b-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name={`sections.${index}.sheetName`}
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
            name={`sections.${index}.rows`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Rows:</FormLabel>
                <FormControl>
                  <Input type="number" min="1" max="500" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name={`sections.${index}.cols`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Columns:</FormLabel>
                <FormControl>
                  <Input type="number" min="1" max="50" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
