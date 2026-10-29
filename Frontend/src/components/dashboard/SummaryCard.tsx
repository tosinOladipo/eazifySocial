import { getPercentageDifference } from "../../lib/utils";
import { FaArrowUp } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";

interface SummaryCardProps {
  title: string;
  value: number;
  lastmonthvalue?: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const SummaryCard = ({
  title,
  value,
  lastmonthvalue,
  icon,
  color,
  bgColor,
}: SummaryCardProps) => {
  const change = getPercentageDifference(value, lastmonthvalue);

  return (
    <div
      className={`cols-span-1 ${bgColor} rounded-2xl flex flex-col gap-3 justify-between p-3`}
    >
      <h3 className="text-xs font-semibold">{title}</h3>
      <div className="flex justify-between">
        <div className="flex gap-1.5 items-center">
          <h1 className="font-bold text-xl">{value}</h1>
          <section className="flex flex-col">
            <h2
              className={`${
                change > 0 ? "text-green-500" : "text-red-500"
              } flex items-center gap-1`}
            >
              {Math.ceil(change)}%{change > 0 ? <FaArrowUp /> : <FaArrowDown />}
            </h2>
          </section>
        </div>
        <div
          className={`flex items-center bg-white ${color} w-8 h-8 rounded-full justify-center`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
