'use client';

import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
} from 'react-leaflet';
import { School, Library, Home, Utensils, AlertTriangle } from 'lucide-react';
import type { LatLngExpression, DivIcon } from 'leaflet';
import { divIcon } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const campusCenter: LatLngExpression = [37.42206, -122.08427]; // Approx center of Googleplex

const markers = [
  { id: 'academic', label: 'Academic Blocks', icon: School, position: [37.423, -122.085] as LatLngExpression },
  { id: 'library', label: 'Library', icon: Library, position: [37.421, -122.084] as LatLngExpression },
  { id: 'hostels', label: 'Hostels', icon: Home, position: [37.4225, -122.082] as LatLngExpression },
  { id: 'cafeteria', label: 'Cafeteria', icon: Utensils, position: [37.42, -122.0855] as LatLngExpression },
];

const createCustomIcon = (IconComponent: React.ElementType): DivIcon => {
  const iconMarkup = renderToStaticMarkup(
    <div className="relative flex items-center justify-center">
      <div className="absolute -inset-2 rounded-full bg-accent/30 animate-ping"></div>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
        <IconComponent className="h-5 w-5" />
      </div>
    </div>
  );

  return divIcon({
    html: iconMarkup,
    className: 'border-none bg-transparent',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Dynamically import the map to avoid SSR issues with Leaflet
const DynamicMap = dynamic(() => Promise.resolve(CampusMapInternal), {
  ssr: false,
  loading: () => <div className="h-[60vh] w-full animate-pulse rounded-md bg-muted"></div>
});

function CampusMapInternal() {
    return (
        <MapContainer
            center={campusCenter}
            zoom={16}
            scrollWheelZoom={false}
            className="h-full w-full"
        >
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {markers.map((marker) => (
            <Marker
                key={marker.id}
                position={marker.position}
                icon={createCustomIcon(marker.icon)}
            >
                <Tooltip>{marker.label}</Tooltip>
            </Marker>
            ))}
        </MapContainer>
    )
}

export function CampusMap() {
  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-md">
      <DynamicMap />
    </div>
  );
}
