'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function CampusMap() {
  const Map = useMemo(
    () =>
      dynamic(() => import('@/components/map/campus-map-internal'), {
        loading: () => <Skeleton className="h-[60vh] w-full rounded-md" />,
        ssr: false,
      }),
    []
  );

  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-md">
      <Map />
    </div>
  );
}
