'use client';

import { GOOGLE_MAPS_API_KEY } from '@/lib/config';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { School, Library, Home, Utensils, AlertTriangle } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const campusCenter = { lat: 37.42206, lng: -122.08427 }; // Approx center of Googleplex

const markers = [
  { id: 'academic', label: 'Academic Blocks', icon: School, position: { lat: 37.423, lng: -122.085 } },
  { id: 'library', label: 'Library', icon: Library, position: { lat: 37.421, lng: -122.084 } },
  { id: 'hostels', label: 'Hostels', icon: Home, position: { lat: 37.4225, lng: -122.082 } },
  { id: 'cafeteria', label: 'Cafeteria', icon: Utensils, position: { lat: 37.420, lng: -122.0855 } },
];

export function CampusMap() {
  if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_API_KEY_HERE') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] bg-muted rounded-md">
        <AlertTriangle className="w-12 h-12 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">Google Maps API Key Missing</h2>
        <p className="mt-2 text-center text-muted-foreground">
          Please provide a valid Google Maps API key in your <code className="p-1 text-sm bg-primary/10 rounded-sm">.env.local</code> file as <br />
          <code className="p-1 text-sm bg-primary/10 rounded-sm">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[60vh] rounded-md overflow-hidden">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
        <Map
          defaultCenter={campusCenter}
          defaultZoom={16}
          mapId="e9d4a36544669e22" // A custom map ID for potential styling
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          <TooltipProvider>
            {markers.map((marker) => (
              <AdvancedMarker key={marker.id} position={marker.position}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="focus:outline-none" aria-label={marker.label}>
                       <div className="relative">
                          <div className="absolute -inset-2 rounded-full bg-accent/30 animate-ping"></div>
                          <div className="relative w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg cursor-pointer">
                            <marker.icon className="w-5 h-5" />
                          </div>
                        </div>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{marker.label}</p>
                  </TooltipContent>
                </Tooltip>
              </AdvancedMarker>
            ))}
          </TooltipProvider>
        </Map>
      </APIProvider>
    </div>
  );
}
