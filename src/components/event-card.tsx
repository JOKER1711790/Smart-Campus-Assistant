'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon, MapPinIcon } from 'lucide-react';

interface EventCardProps {
  event: {
    name: string;
    date: string;
    location: string;
    image: string;
  };
}

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date);
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).format(eventDate);

  return (
    <Card className="overflow-hidden">
      <img
        src={event.image}
        alt={event.name}
        className="h-48 w-full object-cover"
      />
      <CardHeader>
        <CardTitle>{event.name}</CardTitle>
        <CardDescription>Join us for this exciting event!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {formattedDate}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {event.location}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
