'use client';

import { ProtectedPage } from '@/components/layout/protected-page';
import { Card } from '@/components/ui/card';

export function SectionPage({ page, title, description }: { page: string; title: string; description: string }) {
  return (
    <ProtectedPage page={page}>
      <Card>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{description}</p>
      </Card>
    </ProtectedPage>
  );
}
