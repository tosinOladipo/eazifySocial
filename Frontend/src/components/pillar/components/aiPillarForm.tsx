import Button from "../../form/Button";
import { useDispatch } from "react-redux";
import { useGeneratePillarApiMutation } from "../../../lib/redux/api-slices/pillar.apislice";
import { useSelector } from "react-redux";
import type { RootState } from "../../../lib/redux/store";
import { useState } from "react";
import type { BrandInfoType } from "../../../lib/types/brandTtype";
import { setPillarInfo } from "../../../lib/redux/slices/pillarSlice";
import { useNavigate } from "react-router-dom";

const AiPillarForm = () => {
  const brandState = useSelector((state: RootState) => state.brand.brand);
  const navigate = useNavigate();

  const [brand] = useState<BrandInfoType>(brandState?.brandInfo);

  const [generatePillarApi, { isLoading }] = useGeneratePillarApiMutation();
  const dispatch = useDispatch();

  const generateBrand = async () => {
    try {
      console.log(brand);
      const pillar = await generatePillarApi(brand);
      dispatch(setPillarInfo(pillar?.data?.result));
      navigate("/projects/content/pillars/generated");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col gap-2 p-3 py-4 border rounded-lg border-blue-100">
      <h2 className="font-bold text-sm">Generate pillar with AI</h2>
      <section className="grid grid-cols-12 gap-2 pb-1">
        <div className="col-span-8 border border-gray-100 rounded-md p-1 px-2">
          {brand?.brandName}
        </div>
        <button
          onClick={generateBrand}
          className="col-span-4 bg-blue-500 text-white font-medium rounded-sm hover:bg-blue-400 cursor-pointer transition-all"
        >
          {isLoading ? "Generating..." : "Generate pillars"}
        </button>
      </section>
    </div>
  );
};

export default AiPillarForm;
