import { addPillarContent } from "../../../lib/redux/slices/pillarSlice";
import type { pillarInfoType } from "../../../lib/types/pillarType";
import { useDispatch, useSelector } from "react-redux";
import { useAddPillarApiMutation } from "../../../lib/redux/api-slices/pillar.apislice";
import type { RootState } from "../../../lib/redux/store";

const AiPillarCard = ({ pillar }: { pillar: pillarInfoType }) => {
  const [addPillarApi] = useAddPillarApiMutation();
  const brandState = useSelector((state: RootState) => state.brand);
  const pillarState = useSelector((state: RootState) => state.pillar);

  const dispatch = useDispatch();

  const addPillar = async () => {
    const brandId = brandState.brand?.id;
    if (!brandId || !pillarState.pillar) return;

    const updatedPillarInfo = [
      ...(pillarState.pillar.pillarInfo ?? []),
      pillar,
    ];

    dispatch(addPillarContent(pillar));

    await addPillarApi({
      brandId,
      pillarInfo: updatedPillarInfo,
    });
  };

  if (
    pillarState.pillar?.pillarInfo?.find(
      (p) => p.pillarTitle === pillar.pillarTitle,
    )
  )
    return null;

  return (
    <section>
      <div className="col-span-1 flex flex-col gap-2 p-4 border border-gray-200 rounded-lg">
        <h1 className="font-bold">{pillar.pillarTitle}</h1>
        <p className="text-gray-400 text-xxs">{pillar.pillarObjective}</p>
        <button
          className="p-1 bg-red-500 text-white w-10 rounded-sm"
          onClick={addPillar}
        >
          Add
        </button>
      </div>
    </section>
  );
};

export default AiPillarCard;
