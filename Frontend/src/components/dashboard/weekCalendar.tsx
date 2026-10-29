import { getCurrentWeek } from "../../lib/utils";

const WeekCalendar = () => {
  const week = getCurrentWeek();

  return (
    <div className="flex justify-between gap-1 w-full mt-6">
      {week.map((item) => (
        <div
          key={item.fullDate}
          className={`rounded-lg p-2 text-center ${
            item.isToday
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          <p className="text-xxs">{item.day}</p>
          <p className="text-xs font-bold mt-1">{item.date}</p>
        </div>
      ))}
    </div>
  );
};

export default WeekCalendar;
