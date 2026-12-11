import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  setCalendarProject,
  type calendarProjectType,
} from "../../lib/redux/slices/calendar.slice";
import { useNavigate } from "react-router-dom";

const CalendarProjectForm = () => {
  const navigate = useNavigate();

  const [project, setProject] = useState<calendarProjectType | null>();

  const dispatch = useDispatch();

  const handleAddProject = (
    e: React.MouseEvent,
    project: calendarProjectType,
  ) => {
    e.preventDefault();
    dispatch(
      setCalendarProject({
        projectName: project?.projectName,
        projectType: "calendar",
      }),
    );
    navigate("/projects/content/calendar/create");
  };

  return (
    <section className="grid grid-cols-4 gap-4 mx-auto w-[50%]">
      <input
        className="col-span-3 p-2 border border-gray-200 rounded-sm"
        type="text"
        name="projectName"
        value={project?.projectName || ""}
        onChange={(e) =>
          setProject({
            ...project,
            projectName: e.target.value,
          })
        }
        placeholder="Calendar title"
      />

      <button
        className="bg-blue-500 text-white rounded-sm"
        onClick={(e) => handleAddProject(e, project)}
      >
        Create project
      </button>
    </section>
  );
};

export default CalendarProjectForm;
