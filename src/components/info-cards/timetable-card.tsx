import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { TimetableDay } from '@/lib/types';

type TimetableCardProps = {
  data: TimetableDay[];
};

export default function TimetableCard({ data }: TimetableCardProps) {
  return (
    <div className="w-full">
      <h3 className="font-headline text-lg font-semibold mb-2">My Timetable</h3>
      <Tabs defaultValue={data[0]?.day || 'Monday'} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          {data.map(day => (
            <TabsTrigger key={day.day} value={day.day}>
              {day.day.substring(0, 3)}
            </TabsTrigger>
          ))}
        </TabsList>
        {data.map(day => (
          <TabsContent key={day.day} value={day.day}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Time</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {day.courses.map(course => (
                  <TableRow key={course.course}>
                    <TableCell className="font-medium">{course.time}</TableCell>
                    <TableCell>{course.course}</TableCell>
                    <TableCell>{course.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
