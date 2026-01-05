import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { CampusMap } from '@/components/map/campus-map';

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
            <CampusMap />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
