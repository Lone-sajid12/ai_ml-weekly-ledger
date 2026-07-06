import { format, isToday } from 'date-fns';

interface DateStripProps {
  weekDays: Date[];
  activeDateKey: string;
  setActiveDate: (date: Date) => void;
}

export function DateStrip({ weekDays, activeDateKey, setActiveDate }: DateStripProps) {
  return (
    <div className="grid grid-cols-7 gap-2 md:gap-4 mb-8">
      {weekDays.map(day => {
        const isSelected = activeDateKey === format(day, "yyyy-MM-dd");
        return (
          <button
            key={day.toISOString()}
            onClick={() => setActiveDate(day)}
            className={`flex flex-col items-center p-3 rounded-2xl border transition-all duration-300 relative overflow-hidden group
              ${isSelected ? 'bg-[#e8a33d]/10 border-[#e8a33d] scale-105 shadow-md' : 'bg-[#1b212b] border-[#2c3444] hover:border-[#8b93a6]'}
            `}
          >
            {isToday(day) && <div className="absolute top-0 w-full h-1 bg-[#e8a33d]" />}
            <span className={`font-mono text-xs mb-1 uppercase tracking-wider ${isSelected ? 'text-[#e8a33d]' : 'text-[#8b93a6]'}`}>
              {format(day, "EEE")}
            </span>
            <span className={`text-lg font-semibold ${isSelected ? 'text-white' : 'text-[#8b93a6]'}`}>
              {format(day, "dd")}
            </span>
            <span className="font-mono text-[10px] text-[#8b93a6] mt-1">{format(day, "MMM")}</span>
          </button>
        );
      })}
    </div>
  );
}