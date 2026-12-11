import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetProjectApiQuery } from "../../lib/redux/api-slices/project.apislice";
import type { projectResponseType } from "../../lib/types/projectType";

const CalendarProjects = () => {
  const dispatch = useDispatch();
  const brandState = useSelector((state: any) => state.brand);
  const { data, isLoading } = useGetProjectApiQuery(brandState.brand?.id);

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {data?.project
        ?.filter(
          (p: projectResponseType) =>
            p.projectDetails.projectType === "calendar",
        )
        .map((p: projectResponseType) => (
          <div
            key={p.id}
            className="p-4 col-span-1 flex- flex-col gap-2 border border-gray-300 rounded-md"
          >
            <h1 className="font-bold">{p?.projectDetails.projectName}</h1>
            <p className="text-xxs text-gray-300">
              {p?.generatedCalendar.length} posts
            </p>
          </div>
        ))}
    </section>
  );
};

export default CalendarProjects;
