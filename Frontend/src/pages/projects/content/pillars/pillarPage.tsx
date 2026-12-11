import { Outlet } from "react-router-dom";
import WorkspaceLayout from "../../../../components/workspace/workspaceLayout";
import WorkspaceLeft from "../../../../components/workspace/workspaceLeft";
import WorkspaceRight from "../../../../components/workspace/workspaceRight";
import PillarList from "../../../../components/pillar/components/pillarList";

const PillarPage = () => {
  return (
    <WorkspaceLayout>
      <WorkspaceLeft className="flex flex-col  bg-gray-100 h-[95vh] w-full p-6">
        <h1 className="text-xl font-medium text-gray-600">
          Let's Get <br />
          Your Pillars Created
        </h1>
        <PillarList />
      </WorkspaceLeft>
      <WorkspaceRight className="w-full h-[95vh] flex flex-col justify-center items-center">
        <main className="flex flex-col gap-6 w-full">
          <header className="flex flex-col gap-1 text-center">
            <h1 className="text-4xl font-bold">
              Structure your content
              <br /> with creative{" "}
              <span className="text-blue-300">pillars</span>
            </h1>
            <p>Enhance your brand narrative with powerful AI content pillars</p>
          </header>
          <Outlet />
        </main>
      </WorkspaceRight>
    </WorkspaceLayout>
  );
};

export default PillarPage;
