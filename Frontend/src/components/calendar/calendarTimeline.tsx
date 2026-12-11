import React from "react";
import { calendarNavLinks } from "../../lib/data/calendarNav";

const CalendarTimeline = () => {
  return (
    <div className="p-4 flex flex-col gap-4">
      {calendarNavLinks.map((nav) => (
        <div key={nav.title}>
          <p>{nav.title}</p>
        </div>
      ))}
    </div>
  );
};

export default CalendarTimeline;
