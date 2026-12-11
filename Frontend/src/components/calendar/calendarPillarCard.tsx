import type { pillarInfoType } from "../../lib/types/pillarType";

interface calendarPillarCardProps {
  pillar: pillarInfoType;
  isSelected?: boolean;
  onSelect: (pillar: pillarInfoType) => void;
}

const CalendarPillarCard = ({
  pillar,
  isSelected,
  onSelect,
}: calendarPillarCardProps) => {
  return (
    <div
      onClick={() => onSelect?.(pillar)}
      className={`flex flex-col gap-2 rounded-md p-4 border border-gray-300 ${isSelected ? "bg-blue-100" : ""}`}
    >
      <h2 className="font-bold">{pillar.pillarTitle}</h2>
      <p className="text-xxs text-gray-300">{pillar.pillarObjective}</p>
    </div>
  );
};

export default CalendarPillarCard;
