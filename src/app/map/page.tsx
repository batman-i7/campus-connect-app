'use client';

import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';

export default function MapPage() {
  const mapImage = placeholderData.placeholderImages.find(
    (img) => img.id === 'campus-map'
  );

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader
          title="Campus Map"
          description="An overview of the campus layout."
        />
        <Card>
          <CardContent className="p-2">
            <div className="h-[60vh] w-full overflow-hidden rounded-md relative">
              {mapImage ? (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={mapImage.imageHint}
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-muted">
                  <p className="text-muted-foreground">Map image not available.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
