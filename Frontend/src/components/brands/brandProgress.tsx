import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";

const brandProgress = () => {
  const progress = useSelector(
    (state: RootState) => state.progress.brandProgress,
  );

  return (
    <section>
      {/* progress bar */}
      <div className="w-full md:w-2/3 mb-6 mx-auto">
        <div className="relative w-full h-1 bg-gray-700 rounded-full">
          <div
            className="absolute top-0 h-1 bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${progress * 25}%` }}
          ></div>
        </div>

        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>Get Started</span>
          <span>Brand Information</span>
          <span>Brand Kit</span>
          <span>Brand Logo</span>
        </div>
      </div>
    </section>
  );
};

export default brandProgress;
