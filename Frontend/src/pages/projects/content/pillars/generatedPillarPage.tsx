import { useSelector } from "react-redux";
import type { RootState } from "../../../../lib/redux/store";
import type { pillarInfoType } from "../../../../lib/types/pillarType";
import AiPillarCard from "../../../../components/pillar/components/aiPillarCard";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const GeneratedPillarPage = () => {
  const pillarState = useSelector(
    (state: RootState) => state.pillar.pillarInfo,
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (!pillarState || pillarState.length === 0) {
      navigate("/projects/content/pillars");
    }
  }, [pillarState, navigate]);

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {pillarState.map((pillar: pillarInfoType, index: number) => {
        return <AiPillarCard key={index} pillar={pillar} />;
      })}
    </section>
  );
};

export default GeneratedPillarPage;
