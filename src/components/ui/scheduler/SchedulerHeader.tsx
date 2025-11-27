import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useScheduler } from './Scheduler';
import { parseWeek } from './utils/parseweek';

export default function SchedulerHeader() {
  const { setWeek, week } = useScheduler();

  const handlePreviousWeek = () => {
    const newStart = new Date(week.start);
    newStart.setDate(newStart.getDate() - 7);
    const newEnd = new Date(week.end);
    newEnd.setDate(newEnd.getDate() - 7);
    setWeek({ start: newStart, end: newEnd });
  };

  const handleNextWeek = () => {
    const newStart = new Date(week.start);
    newStart.setDate(newStart.getDate() + 7);
    const newEnd = new Date(week.end);
    newEnd.setDate(newEnd.getDate() + 7);
    setWeek({ start: newStart, end: newEnd });
  };

  return (
    <header className="border-b border-slate-300 p-2">
      <div className="flex items-center gap-2">
        <button className="text-blue-500" onClick={handlePreviousWeek}>
          <LuChevronLeft size={20} />
        </button>
        <button className="text-blue-500" onClick={handleNextWeek}>
          <LuChevronRight size={20} />
        </button>

        <span className="font-semibold text-blue-500">{parseWeek(week)}</span>
      </div>
    </header>
  );
}
