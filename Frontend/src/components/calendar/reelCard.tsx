import type { calendarContentType } from "../../lib/types/calendarType";

const ReelCard = ({ item }: { item: calendarContentType }) => {
  return (
    <section className="carousel rounded-box col-span-1">
      <div className="carousel-item w-full flex flex-col gap-2">
        <span className="text-xxs text-gray-300">{item.date}</span>
        <span className="text-xxs text-green-400">{item.contentFormat}</span>
        <header className="font-bold">{item.headlineCopy}</header>
        <p className="text-xxs">{item.bodyText}</p>
      </div>
      {item.reelScenes.map((s, index) => (
        <div key={index} className="carousel-item w-full flex flex-col gap-2">
          <span className="text-xxs text-gray-300">{item.date}</span>
          <header className="font-bold">{s.scene.visual}</header>
          <p className="text-xxs">{s.scene.textOnScreen}</p>
        </div>
      ))}
    </section>
  );
};

export default ReelCard;
