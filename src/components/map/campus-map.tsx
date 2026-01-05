'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const Map = dynamic(
  () => import('@/components/map/campus-map-internal'),
  { 
    loading: () => <Skeleton className="h-[60vh] w-full rounded-md" />,
    ssr: false
  }
);

export function CampusMap() {
  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-md">
      <Map />
    </div>
  );
}
