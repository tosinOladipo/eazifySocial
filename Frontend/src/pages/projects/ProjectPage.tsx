import WorkspaceLayout from "../../components/workspace/workspaceLayout";
import WorkspaceWideLeft from "../../components/workspace/WorkspaceWideLeft";
import WorkspaceShortRight from "../../components/workspace/WorkspaceShortRight";
import PageHeader from "../../components/workspace/PageHeader";
import { LuWandSparkles } from "react-icons/lu";
import FollowersChart from "../../components/dashboard/followersChart";
import ProjectOverview from "../../components/projects/ProjectOverview";

const ProjectPage = () => {
  return (
    <WorkspaceLayout>
      <WorkspaceWideLeft className="flex flex-col gap-4">
        <PageHeader
          icon={<LuWandSparkles />}
          title="Let's create magic"
          description="Start brand new creative journey with EazifySocial. Make your first project and let AI handle the rest"
          bgColor="bg-blue-50"
          textColor="text-blue-500"
        />
        <div className="grid grid-cols-12 gap-4 mt-4 h-50">
          <section className="col-span-9 flex flex-col justify-between">
            <h1 className="font-semibold text-lg">Projects Overview</h1>
            <ProjectOverview />
          </section>
          {/* Followerd Chart */}
          <section className="col-span-3 bg-gray-100 rounded-xl flex flex-col py-3">
            <div className="w-full h-10 flex flex-col">
              <h1 className="font-semibold text-lg text-center">Followers</h1>
              <FollowersChart />
            </div>
          </section>
        </div>
      </WorkspaceWideLeft>
      <WorkspaceShortRight className="bg-gray-100">
        <h1>ProjectPagr - right</h1>
      </WorkspaceShortRight>
    </WorkspaceLayout>
  );
};

export default ProjectPage;
