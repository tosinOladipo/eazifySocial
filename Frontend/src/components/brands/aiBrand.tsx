import Divider from "../global/Divider";
import AiWebsiteForm from "./aiWebsiteForm";
import BrandFormLayout from "./brandFormLayout";
import { useDispatch } from "react-redux";
import { setBrandProgress } from "../../lib/redux/slices/progress.slice";

const AiBrand = () => {
  const dispatch = useDispatch();
  return (
    <BrandFormLayout className="w-[50%] gap-2">
      <header>
        <h2 className="text-lg font-bold text-center">
          AI Generated Brand Identity
        </h2>
        <p className="text-gray-500 mb-5 text-xs text-center">
          Let’s get your brand complete
        </p>
      </header>
      <AiWebsiteForm />
      <Divider className="my-4" />
      <button
        onClick={() => {
          dispatch(setBrandProgress());
        }}
        className="w-full py-3 text-xs bg-red-500 font-medium text-white rounded-md hover:bg-red-400 cursor-pointer transition-all"
      >
        Create Brand Manually
      </button>
    </BrandFormLayout>
  );
};

export default AiBrand;
