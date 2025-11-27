import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useScheduler } from './SchedulerAdmin';
import { format } from 'date-fns';

export default function SchedulerHeader() {
  const { onChangeDate, defaultDate } = useScheduler();

  const handlePreviousDay = () => {
    const newDate = new Date(defaultDate.setDate(defaultDate.getDate() - 1));
    onChangeDate?.(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(defaultDate.setDate(defaultDate.getDate() + 1));
    onChangeDate?.(newDate);
  };

  return (
    <header className="border-b border-slate-300 p-2">
      <div className="flex items-center gap-2">
        <button className="text-blue-500" onClick={handlePreviousDay}>
          <LuChevronLeft size={20} />
        </button>
        <button className="text-blue-500" onClick={handleNextDay}>
          <LuChevronRight size={20} />
        </button>

        <span className="font-semibold text-blue-500">{format(defaultDate, 'PP')}</span>
      </div>
    </header>
  );
}
