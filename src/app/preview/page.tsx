'use client';

import { useConfiguration } from '@/context/ConfigurationContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import Spreadsheet from '@/components/Spreadsheet';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function PreviewPage() {
  const { sections } = useConfiguration();
  const router = useRouter();

  useEffect(() => {
    if (sections.length === 0) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [sections, router]);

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
        <CardContent className="h-full p-2 sm:p-4">
          <Spreadsheet />
        </CardContent>
      </Card>
    </div>
  );
}
