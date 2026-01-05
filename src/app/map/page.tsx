'use client';

import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const CampusMap = dynamic(() => import('@/components/map/campus-map'), {
  loading: () => <Skeleton className="h-[60vh] w-full rounded-md" />,
  ssr: false,
});

export default function MapPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader
          title="Campus Map"
          description="Navigate the campus with ease. Hover over markers for details."
        />
        <Card>
          <CardContent className="p-2">
             <div className="h-[60vh] w-full overflow-hidden rounded-md">
                <CampusMap />
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
