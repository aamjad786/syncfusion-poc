'use client';

import { useConfiguration } from '@/context/ConfigurationContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Spreadsheet from '@/components/Spreadsheet';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Sheet } from '@/context/ConfigurationContext';


export default function PreviewPage() {
  const { sections } = useConfiguration();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(sections.length > 0 ? sections[0].id : '');

  useEffect(() => {
    if (sections.length === 0) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 2000);
      return () => clearTimeout(timer);
    } else if (sections.length > 0 && !sections.find(s => s.id === activeTab)) {
      setActiveTab(sections[0].id);
    }
  }, [sections, router, activeTab]);

  if (sections.length === 0) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <h1 className="text-2xl font-bold text-foreground">No Configuration Found</h1>
        <p className="text-muted-foreground">Redirecting you back to the configuration wizard...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background p-4 sm:p-6 lg:p-8 space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/" passHref>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Configuration
          </Button>
        </Link>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground order-first sm:order-none text-center">
          Spreadsheet Editor Preview
        </h1>
        <div className="hidden sm:block sm:w-[210px]"></div>
      </div>
      <Card className="flex-grow shadow-lg overflow-hidden">
        <CardContent className="h-full p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="m-2">
              {sections.map(section => (
                <TabsTrigger key={section.id} value={section.id}>
                  {section.sectionName}
                </TabsTrigger>
              ))}
            </TabsList>
            {sections.map(section => (
              <TabsContent key={section.id} value={section.id} className="flex-grow h-full m-0 mt-0 data-[state=inactive]:hidden">
                 <Spreadsheet sectionId={section.id} sheets={section.sheets} />
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
