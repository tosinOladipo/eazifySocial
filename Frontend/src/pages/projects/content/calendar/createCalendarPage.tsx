import React from "react";
import CalendarProjectForm from "../../../../components/calendar/calendarProjectForm";
import CalendarProjects from "../../../../components/calendar/calendarProjects";

const CreateCalendarPage = () => {
  return (
    <main className="flex flex-col gap-4 py-6">
      <h1 className="text-3xl font-bold w-[50%] text-center mx-auto">
        Create your content Calendar and start scheduling
      </h1>
      <CalendarProjectForm />
      <h1 className="text-md font-bold">Calendar projects</h1>
      <CalendarProjects />
    </main>
  );
};

export default CreateCalendarPage;
