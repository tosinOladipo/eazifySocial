import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";

const PillarProgress = () => {
  const progress = useSelector(
    (state: RootState) => state.progress.pillarProgress,
  );

  return (
    <section>
      {/* progress bar */}
      <div className="w-[50%] mb-6 mt-6 mx-auto px-4">
        <div className="relative w-full h-1 bg-gray-200 rounded-full">
          <div
            className="absolute top-0 h-1 bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${progress * 50}%` }}
          ></div>
        </div>

        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span className={`${progress >= 1 ? "text-blue-500" : ""}`}>
            Get Started
          </span>
          <span className={`${progress >= 2 ? "text-blue-500" : ""}`}>
            Brand Content Pillars
          </span>
        </div>
      </div>
    </section>
  );
};

export default PillarProgress;
