'use client';

import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/hooks/use-auth';
import { classrooms as initialClassrooms } from '@/lib/data';
import type { Classroom } from '@/lib/types';
import { DoorClosed, DoorOpen } from 'lucide-react';
import { useState } from 'react';

export default function ClassroomsPage() {
  const { user } = useAuth();
  const [classrooms, setClassrooms] =
    useState<Classroom[]>(initialClassrooms);

  const toggleStatus = (id: string) => {
    setClassrooms(
      classrooms.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'Free' ? 'Occupied' : 'Free' }
          : c
      )
    );
  };

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader
          title="Classroom Status"
          description="Check the current status of classrooms."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {classrooms.map((room) => (
            <Card
              key={room.id}
              className={`${
                room.status === 'Occupied' ? 'bg-muted/60' : ''
              }`}
            >
              <CardHeader>
                <CardTitle className="font-headline text-lg flex items-center justify-between">
                  {room.name}
                  {room.status === 'Free' ? (
                    <DoorOpen className="h-6 w-6 text-green-500" />
                  ) : (
                    <DoorClosed className="h-6 w-6 text-red-500" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      room.status === 'Free' ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  ></span>
                  <span className="text-sm font-medium">{room.status}</span>
                </div>
                {user?.role === 'admin' && (
                  <div className="flex items-center space-x-2">
                    <Switch
                      id={`status-${room.id}`}
                      checked={room.status === 'Occupied'}
                      onCheckedChange={() => toggleStatus(room.id)}
                      aria-label="Toggle status"
                    />
                     <span className="text-sm font-medium text-muted-foreground">
                      {room.status === 'Free' ? 'Set Occupied' : 'Set Free'}
                    </span>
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
