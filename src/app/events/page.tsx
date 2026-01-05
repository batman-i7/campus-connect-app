'use client';

import { MainLayout } from '@/components/main-layout';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { events as initialEvents } from '@/lib/data';
import type { CampusEvent } from '@/lib/types';
import { Calendar, MapPin, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState<CampusEvent[]>(initialEvents);
  const [isFormOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);

  const { toast } = useToast();

  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  const handleDelete = (id: string) => {
    setEvents(events.filter(event => event.id !== id));
    toast({
      title: 'Event Deleted',
      description: 'The event has been successfully removed.',
    });
  };

  const handleSave = (eventData: Omit<CampusEvent, 'id'> & { id?: string }) => {
    if(editingEvent && eventData.id) {
        // Edit
        setEvents(events.map(e => e.id === eventData.id ? {...e, ...eventData} : e));
        toast({ title: "Success", description: "Event updated successfully." });
    } else {
        // Add
        const newEvent: CampusEvent = { ...eventData, id: new Date().toISOString() };
        setEvents([newEvent, ...events]);
        toast({ title: "Success", description: "Event added successfully." });
    }
    setEditingEvent(null);
    setFormOpen(false);
  }

  const EventForm = ({ event }: { event: CampusEvent | null}) => {
    const [title, setTitle] = useState(event?.title || '');
    const [date, setDate] = useState(event ? new Date(event.date).toISOString().substring(0, 10) : '');
    const [location, setLocation] = useState(event?.location || '');
    const [description, setDescription] = useState(event?.description || '');

    const onSave = () => {
        if (!title || !date || !location || !description) {
            toast({ variant: 'destructive', title: "Error", description: "Please fill all fields." });
            return;
        }
        const eventData = { title, date: new Date(date).toISOString(), location, description };
        handleSave(event ? {...eventData, id: event.id} : eventData);
    };

    return (
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">{event ? 'Edit Event' : 'Add New Event'}</DialogTitle>
            <DialogDescription>
              {event ? 'Update the details for this event.' : 'Fill in the details for the new event.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">Title</Label>
              <Input id="title" value={title} onChange={e => setTitle(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">Date</Label>
              <Input id="date" type="date" value={date} onChange={e => setDate(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">Location</Label>
              <Input id="location" value={location} onChange={e => setLocation(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={onSave}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
    );
  };

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <PageHeader
            title="Campus Events"
            description="Stay updated with the latest happenings on campus."
          />
          {user?.role === 'admin' && (
             <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditingEvent(null)}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Event
                </Button>
              </DialogTrigger>
              <EventForm event={editingEvent} />
            </Dialog>
          )}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedEvents.map((event) => (
            <Card key={event.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-primary">{event.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(event.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardDescription>
                <CardDescription className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {event.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </CardContent>
              {user?.role === 'admin' && (
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon" onClick={() => { setEditingEvent(event); setFormOpen(true);}}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete the event "{event.title}".
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(event.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
