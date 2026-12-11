import Divider from "../../global/Divider";
import AiWebsiteForm from "./aiWebsiteForm";
import BrandFormLayout from "./brandFormLayout";
import { useNavigate } from "react-router-dom";

const AiBrand = () => {
  const navigate = useNavigate();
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
          navigate("/brands/create-brand-manually");
        }}
        className="w-full py-3 text-xs bg-red-500 font-medium text-white rounded-md hover:bg-red-400 cursor-pointer transition-all"
      >
        Create Brand Manually
      </button>
    </BrandFormLayout>
  );
};

export default AiBrand;
