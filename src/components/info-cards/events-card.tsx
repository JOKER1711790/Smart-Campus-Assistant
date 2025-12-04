import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Event } from '@/lib/types';
import { Calendar, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';

type EventsCardProps = {
  data: Event[];
};

export default function EventsCard({ data }: EventsCardProps) {
  const getImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id);
  };

  return (
    <div className="w-full space-y-4">
      <h3 className="font-headline text-lg font-semibold">Upcoming Events</h3>
      <div className="space-y-4">
        {data.map(event => {
          const img = getImage(event.image);
          return (
            <Card key={event.id} className="overflow-hidden">
              {img && (
                <div className="relative h-40 w-full">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    data-ai-hint={img.imageHint}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardFooter className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(event.date).toLocaleDateString(undefined, {dateStyle: 'medium'})}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
