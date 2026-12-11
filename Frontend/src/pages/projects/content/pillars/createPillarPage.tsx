import Divider from "../../../../components/global/Divider";
import AiPillarForm from "../../../../components/pillar/components/aiPillarForm";
import { useNavigate } from "react-router-dom";
import { useGetBrandPillarsApiQuery } from "../../../../lib/redux/api-slices/pillar.apislice";
import { useSelector } from "react-redux";
import { usePillarHook } from "../../../../lib/hooks/pillar";

const CreatePillarPage = () => {
  const navigate = useNavigate();
  const brandState = useSelector((state: any) => state.brand);

  const { createPillar, createPillarLoading } = usePillarHook();

  const { data, isLoading } = useGetBrandPillarsApiQuery(brandState.brand?.id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data?.pillars) {
    return (
      <button
        onClick={async () => {
          await createPillar([]);
        }}
        className="p-3 bg-blue-500 text-white"
      >
        {createPillarLoading
          ? "Creating brand pillar..."
          : "Create brand pillar"}
      </button>
    );
  }

  return (
    <section className="flex flex-col gap-6 w-full md:w-[50%] mx-auto">
      <AiPillarForm />
      <Divider />
      <button
        onClick={() => {
          navigate("/projects/content/pillars/manually");
        }}
        className="w-full py-3 text-xs bg-red-500 font-medium text-white rounded-md hover:bg-red-400 cursor-pointer transition-all"
      >
        Add Pillar Manually
      </button>
    </section>
  );
};

export default CreatePillarPage;
