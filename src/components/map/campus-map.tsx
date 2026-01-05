'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

// Dynamically import the map to avoid SSR issues with Leaflet
const DynamicMap = dynamic(() => import('@/components/map/campus-map-internal'), {
  ssr: false,
  loading: () => <div className="h-[60vh] w-full animate-pulse rounded-md bg-muted"></div>
});

export function CampusMap() {
  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-md">
      <DynamicMap />
    </div>
  );
}
