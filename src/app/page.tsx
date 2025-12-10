'use client';

import * as React from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useConfiguration } from '@/context/ConfigurationContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SectionCard } from '@/components/SectionCard';
import { Form } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const sheetSchema = z.object({
  id: z.string(),
  sheetName: z.string().min(1, 'Sheet Name is required.'),
  rows: z.coerce.number().int().min(1, 'Min 1').max(500, 'Max 500'),
  cols: z.coerce.number().int().min(1, 'Min 1').max(50, 'Max 50'),
});

const sectionSchema = z.object({
  id: z.string(),
  sectionName: z.string().min(1, 'Section Name is required.'),
  sheets: z.array(sheetSchema).min(1, 'At least one sheet is required per section.'),
});

const formSchema = z.object({
  sections: z.array(sectionSchema).min(1, 'At least one section is required.'),
});

export default function ConfigurationWizard() {
  const router = useRouter();
  const { toast } = useToast();
  const { sections: contextSections, setSections } = useConfiguration();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sections: contextSections,
    },
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'sections',
    keyName: 'formId',
  });

  React.useEffect(() => {
    form.reset({ sections: contextSections });
  }, [contextSections, form]);

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    setSections(data.sections);
    router.push('/preview');
  };

  const handleFormError = () => {
    // Check for root errors on sections array
    let error = form.formState.errors.sections?.root?.message || form.formState.errors.sections?.message;
    
    // If no root error, check for errors within sections or sheets
    if (!error) {
        form.formState.errors.sections?.forEach((sectionError, sectionIndex) => {
            if (sectionError?.sectionName) {
                error = `Section ${sectionIndex + 1}: ${sectionError.sectionName.message}`;
            } else if (sectionError?.sheets?.root) {
                error = `Section ${sectionIndex + 1}: ${sectionError.sheets.root.message}`;
            } else if (Array.isArray(sectionError?.sheets)) {
                sectionError.sheets.forEach((sheetError, sheetIndex) => {
                    if (sheetError?.sheetName) {
                        error = `Section ${sectionIndex + 1}, Sheet ${sheetIndex + 1}: ${sheetError.sheetName.message}`;
                    } else if (sheetError?.rows) {
                         error = `Section ${sectionIndex + 1}, Sheet ${sheetIndex + 1}: ${sheetError.rows.message}`;
                    } else if (sheetError?.cols) {
                         error = `Section ${sectionIndex + 1}, Sheet ${sheetIndex + 1}: ${sheetError.cols.message}`;
                    }
                });
            }
        });
    }

     if (error) {
       toast({
         variant: 'destructive',
         title: 'Validation Error',
         description: error,
       });
     }
  }

  const addNewSection = () => {
    const newSectionNumber = fields.length + 1;
    append({
      id: `${Date.now()}`,
      sectionName: `Section ${newSectionNumber}`,
      sheets: [
        {
          id: `${Date.now()}-1`,
          sheetName: `Sheet_1`,
          rows: 10,
          cols: 5,
        },
      ],
    });
  };

  return (
    <main className="container mx-auto py-8 px-4 sm:py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-8">
          Multi-Section Excel Configuration Wizard
        </h1>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="text-center">
              <Button type="button" size="lg" onClick={addNewSection}>
                + Add New Section
              </Button>
            </div>

            {fields.map((field, index) => (
                <SectionCard
                    key={field.formId}
                    form={form}
                    sectionIndex={index}
                    onRemoveSection={() => remove(index)}
                    isLastSection={index === fields.length - 1}
                />
            ))}

            {fields.length > 0 && (
              <div className="flex justify-center pt-4">
                <Button type="submit" size="lg" className="w-full max-w-sm" onClick={handleFormError}>
                  Save Configuration & Preview
                </Button>
              </div>
            )}
          </form>
        </Form>
      </div>
    </main>
  );
}
