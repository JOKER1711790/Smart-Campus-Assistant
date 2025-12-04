import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Bus } from '@/lib/types';
import { Bus, Clock, MapPin } from 'lucide-react';

type BusScheduleCardProps = {
  data: Bus[];
};

export default function BusScheduleCard({ data }: BusScheduleCardProps) {
  return (
    <div className="w-full space-y-2">
      <h3 className="font-headline text-lg font-semibold">Bus Schedule</h3>
      <Accordion type="single" collapsible className="w-full">
        {data.map(route => (
          <AccordionItem value={route.route} key={route.route}>
            <AccordionTrigger className="font-medium">
              <div className="flex items-center gap-3">
                <Bus className="h-5 w-5 text-primary" />
                <span>{route.route}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pl-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{route.hours} ({route.frequency})</span>
              </div>
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-1 h-4 w-4 shrink-0" />
                <p>
                  <strong>Stops:</strong> {route.stops.join(' → ')}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
