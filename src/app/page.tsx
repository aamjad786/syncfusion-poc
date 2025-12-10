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

const sectionSchema = z.object({
  id: z.string(),
  sheetName: z.string().min(1, 'Sheet Name is required.'),
  rows: z.coerce.number().int().min(1, 'Min 1').max(500, 'Max 500'),
  cols: z.coerce.number().int().min(1, 'Min 1').max(50, 'Max 50'),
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
    const error = form.formState.errors.sections?.root?.message || form.formState.errors.sections?.message;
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
    let defaultSheetName = `Sheet_${newSectionNumber}`;
    if (newSectionNumber === 1) {
      defaultSheetName = 'DataSheet_A';
    } else if (newSectionNumber === 2) {
      defaultSheetName = 'Summary_B';
    }

    append({
      id: `${Date.now()}-${Math.random()}`,
      sheetName: defaultSheetName,
      rows: 10,
      cols: 5,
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

            {fields.length > 0 && (
                <Card className="shadow-lg">
                    <CardContent className="p-0">
                         {fields.map((field, index) => (
                            <SectionCard
                                key={field.formId}
                                form={form}
                                index={index}
                                onRemove={() => remove(index)}
                                isLast={index === fields.length - 1}
                            />
                        ))}
                    </CardContent>
                </Card>
            )}

            <div className="flex justify-center pt-4">
              <Button type="submit" size="lg" className="w-full max-w-sm" onClick={handleFormError}>
                Save Configuration
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </main>
  );
}
