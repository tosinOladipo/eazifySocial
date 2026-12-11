import Divider from "../global/Divider";
import AiPillarForm from "./components/aiPillarForm";
import BrandFormLayout from "../brands/components/brandFormLayout";
import AiPillaraCard from "./aiPillaraCard";

const AiPillar = () => {
  return (
    <BrandFormLayout className="w-[50%] gap-2 justify-center items-center">
      <section className="w-[70%] flex flex-col gap-4">
        <AiPillarForm />
        <Divider />
        <AiPillaraCard />
      </section>
    </BrandFormLayout>
  );
};

export default AiPillar;
