import { useSelector } from "react-redux";
import type { RootState } from "../../../../lib/redux/store";
import StaticCard from "../../../../components/calendar/staticCard";
import CarouselCard from "../../../../components/calendar/carouselCard";
import ReelCard from "../../../../components/calendar/reelCard";

const CalendarGeneratedPage = () => {
  //All states imports
  const calendarState = useSelector((state: RootState) => state.calendar);

  if (calendarState.generatedCalendarContent.length === 0) {
    return <div>...loading</div>;
  }

  return (
    <main>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {calendarState?.generatedCalendarContent?.map((item, index) => {
          if (item.contentFormat === "Static") {
            return <StaticCard key={index} item={item} />;
          }
          if (item.contentFormat === "Carousel") {
            return <CarouselCard key={index} item={item} />;
          }
          return <ReelCard key={index} item={item} />;
        })}
      </section>
    </main>
  );
};

export default CalendarGeneratedPage;
