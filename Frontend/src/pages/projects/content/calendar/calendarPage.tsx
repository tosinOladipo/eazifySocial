import { Outlet } from "react-router-dom";
import WorkspaceLayout from "../../../../components/workspace/workspaceLayout";
import WorkspaceLeft from "../../../../components/workspace/workspaceLeft";
import WorkspaceRight from "../../../../components/workspace/workspaceRight";
import CalendarTimeline from "../../../../components/calendar/calendarTimeline";

const CalendarPage = () => {
  return (
    <WorkspaceLayout>
      <WorkspaceLeft className="flex flex-col gap-4 h-[95vh] bg-gray-50">
        <div>
          <h1 className="text-3xl font-medium p-4">
            Let's get your <br />
            content calendar
          </h1>
        </div>
        <CalendarTimeline />
      </WorkspaceLeft>
      <WorkspaceRight className="flex flex-col gap-4">
        <Outlet />
      </WorkspaceRight>
    </WorkspaceLayout>
  );
};

export default CalendarPage;
