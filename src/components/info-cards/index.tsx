import busSchedule from '@/lib/data/bus-schedule.json';
import events from '@/lib/data/events.json';
import faculty from '@/lib/data/faculty.json';
import timetable from '@/lib/data/timetable.json';
import BusScheduleCard from './bus-schedule-card';
import EventsCard from './events-card';
import FacultyCard from './faculty-card';
import TimetableCard from './timetable-card';

export default function InfoCards() {
  return (
    <div className="hidden h-screen overflow-y-auto border-l bg-card/50 p-4 lg:block">
      <div className="space-y-6">
        <EventsCard data={events} />
        <BusScheduleCard data={busSchedule} />
        <TimetableCard data={timetable} />
        <FacultyCard data={faculty} />
      </div>
    </div>
  );
}
