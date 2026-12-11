import React from "react";
import type { calendarContentType } from "../../lib/types/calendarType";

const StaticCard = ({ item }: { item: calendarContentType }) => {
  return (
    <section className="flex flex-col gap-2 col-span-1">
      <span className="text-xxs text-gray-300">{item.date}</span>
      <span className="text-xxs text-green-400">{item.contentFormat}</span>
      <header className="font-bold">{item.headlineCopy}</header>
      <p className="text-xxs">{item.bodyText}</p>
    </section>
  );
};

export default StaticCard;
