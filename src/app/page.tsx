import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  Calendar,
  DoorOpen,
  Map,
  CheckCircle,
  XCircle,
  Clock,
} from 'lucide-react';
import { events, faculty, classrooms } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function DashboardPage() {
  const nextEvent = events.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )[0];
  const availableFacultyCount = faculty.filter((f) => f.available).length;
  const freeClassroomsCount = classrooms.filter(
    (c) => c.status === 'Free'
  ).length;

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader
          title="Dashboard"
          description="Welcome to CampusConnect, your smart campus companion."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Available Faculty
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">
                {availableFacultyCount} / {faculty.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Faculty members currently available
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Free Classrooms
              </CardTitle>
              <DoorOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">
                {freeClassroomsCount} / {classrooms.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Classrooms currently unoccupied
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Event
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold font-headline truncate">
                {nextEvent.title}
              </div>
              <p className="text-xs text-muted-foreground">
                {new Date(nextEvent.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Campus Map</CardTitle>
              <Map className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">Explore</div>
              <Link href="/map" className="text-xs text-muted-foreground hover:underline">
                View interactive campus map
              </Link>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle className="font-headline">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
               <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-green-500" />
                  <p className="text-sm">Prof. Alan Turing marked as available.</p>
                  <p className="text-sm text-muted-foreground ml-auto">10 min ago</p>
                </div>
                 <div className="flex items-center">
                  <XCircle className="h-5 w-5 mr-3 text-red-500" />
                  <p className="text-sm">Classroom C101 is now occupied.</p>
                   <p className="text-sm text-muted-foreground ml-auto">30 min ago</p>
                </div>
                 <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-3 text-accent" />
                  <p className="text-sm">New event "Tech Fest 2024" was added.</p>
                   <p className="text-sm text-muted-foreground ml-auto">2 hours ago</p>
                </div>
                 <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-green-500" />
                  <p className="text-sm">Library is marked as available.</p>
                   <p className="text-sm text-muted-foreground ml-auto">5 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
           <Card className="col-span-4 md:col-span-3">
            <CardHeader>
              <CardTitle className="font-headline">Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Link href="/events" className="p-4 bg-secondary rounded-lg hover:bg-muted text-center">
                <Calendar className="mx-auto h-8 w-8 text-accent"/>
                <p className="mt-2 text-sm font-semibold">View Events</p>
              </Link>
               <Link href="/faculty" className="p-4 bg-secondary rounded-lg hover:bg-muted text-center">
                <Users className="mx-auto h-8 w-8 text-accent"/>
                <p className="mt-2 text-sm font-semibold">Find Faculty</p>
              </Link>
               <Link href="/classrooms" className="p-4 bg-secondary rounded-lg hover:bg-muted text-center">
                <DoorOpen className="mx-auto h-8 w-8 text-accent"/>
                <p className="mt-2 text-sm font-semibold">Class Status</p>
              </Link>
               <Link href="/map" className="p-4 bg-secondary rounded-lg hover:bg-muted text-center">
                <Map className="mx-auto h-8 w-8 text-accent"/>
                <p className="mt-2 text-sm font-semibold">Campus Map</p>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
