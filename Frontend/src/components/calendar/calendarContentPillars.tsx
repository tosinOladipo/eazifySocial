import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetBrandPillarsApiQuery } from "../../lib/redux/api-slices/pillar.apislice";
import CalendarPillarCard from "./calendarPillarCard";
import type { RootState } from "../../lib/redux/store";
import { toggleSelectPillar } from "../../lib/redux/slices/pillarSlice";
import type { pillarInfoType } from "../../lib/types/pillarType";

const CalendarContentPillars = () => {
  const brandState = useSelector((state: any) => state.brand);
  const { data, isLoading } = useGetBrandPillarsApiQuery(brandState.brand?.id);

  const dispatch = useDispatch();

  const selectedPillars = useSelector(
    (state: RootState) => state.pillar.selectedPillars || [],
  );

  const handleSelectPillar = (pillar: pillarInfoType) => {
    dispatch(toggleSelectPillar(pillar));
  };

  return (
    <section>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data?.pillars?.pillarInfo?.map((pillar, index) => {
            const isSelected = selectedPillars.some(
              (p) => p.pillarTitle === pillar.pillarTitle,
            );
            return (
              <CalendarPillarCard
                key={index}
                pillar={pillar}
                isSelected={isSelected}
                onSelect={handleSelectPillar}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

export default CalendarContentPillars;
