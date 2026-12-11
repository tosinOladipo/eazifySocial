import { useDispatch, useSelector } from "react-redux";
import {
  useAddPillarApiMutation,
  useGetBrandPillarsApiQuery,
} from "../../../lib/redux/api-slices/pillar.apislice";
import {
  deletePillarContent,
  setPillar,
} from "../../../lib/redux/slices/pillarSlice";
import { useEffect } from "react";
import type { pillarInfoType } from "../../../lib/types/pillarType";
import type { RootState } from "../../../lib/redux/store";

const PillarList = () => {
  const dispatch = useDispatch();
  const brandState = useSelector((state: any) => state.brand);
  const { data, isLoading } = useGetBrandPillarsApiQuery(brandState.brand?.id);
  const pillarState = useSelector((state: RootState) => state.pillar);

  const [addPillarApi] = useAddPillarApiMutation();

  useEffect(() => {
    if (data) {
      dispatch(setPillar(data?.pillars));
    }
  }, [data, dispatch]);

  const deletePillar = async (pillar: pillarInfoType) => {
    const brandId = brandState.brand?.id;
    if (!brandId || !pillar) return;

    const updatedPillarInfo = pillarState.pillar.pillarInfo.filter(
      (p: pillarInfoType) => p.pillarTitle !== pillar.pillarTitle,
    );
    console.log(updatedPillarInfo);

    dispatch(deletePillarContent(pillar));

    await addPillarApi({
      brandId,
      pillarInfo: updatedPillarInfo,
    });
  };

  return (
    <section>
      {data?.pillars?.pillarInfo?.map((pillar: any, index: number) => (
        <main key={index} className="py-4 space-y-3 border-b border-gray-300">
          <h2 className="font-semibold">{pillar.pillarTitle}</h2>
          <p className="text-xxs">{pillar.pillarObjective}</p>
          <button
            className="rounded-sm min-w-15 bg-blue-500 p-1 text-white text-center"
            onClick={() => deletePillar(pillar)}
          >
            Remove
          </button>
        </main>
      ))}
    </section>
  );
};

export default PillarList;
