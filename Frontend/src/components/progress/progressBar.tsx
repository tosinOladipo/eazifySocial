import type { ProgressBarType } from "../../lib/types/progressType";

const ProgressBar = ({
  percentage,
  goalName,
  progressNumber,
  bgColor,
  textColor,
  borderColor,
  id,
  length,
}: ProgressBarType) => {
  return (
    <div className="col-span-1 flex flex-col gap-1">
      <section className="flex items-center w-full h-8">
        <div
          className={`w-8 h-8 ${percentage > 0 ? borderColor : "border-gray-300"} bg-amber-300 rounded-full flex items-center justify-center border-2`}
        >
          <div className={`${percentage > 0 ? textColor : "gray-300"}`}>
            {progressNumber}
          </div>
        </div>
        {length - 1 !== id && (
          <div
            className={`w-[85%] h-0.5 ${percentage > 0 ? bgColor : "bg-gray-300"}`}
          ></div>
        )}
      </section>
      <div className={`${percentage > 0 ? textColor : "gray-300"}`}>
        {goalName}
      </div>
    </div>
  );
};

export default ProgressBar;
