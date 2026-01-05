'use client';

import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/hooks/use-auth';
import { faculty as initialFaculty } from '@/lib/data';
import type { Faculty } from '@/lib/types';
import { useState } from 'react';

export default function FacultyPage() {
  const { user } = useAuth();
  const [faculty, setFaculty] = useState<Faculty[]>(initialFaculty);

  const toggleAvailability = (id: string) => {
    setFaculty(
      faculty.map((f) =>
        f.id === id ? { ...f, available: !f.available } : f
      )
    );
  };

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader
          title="Faculty Availability"
          description="Find out which faculty members are available on campus."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {faculty.map((prof) => (
            <Card key={prof.id}>
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={prof.avatarUrl} alt={prof.name} />
                  <AvatarFallback>{prof.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="font-headline text-lg">{prof.name}</CardTitle>
                  <CardDescription>{prof.department}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      prof.available ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  ></span>
                  <span className="text-sm font-medium">
                    {prof.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
                {user?.role === 'admin' && (
                  <div className="flex items-center space-x-2">
                    <Switch
                      id={`availability-${prof.id}`}
                      checked={prof.available}
                      onCheckedChange={() => toggleAvailability(prof.id)}
                      aria-label="Toggle availability"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
