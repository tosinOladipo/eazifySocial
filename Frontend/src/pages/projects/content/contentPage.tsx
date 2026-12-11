import WorkspaceLayout from "../../../components/workspace/workspaceLayout";
import WorkspaceWideLeft from "../../../components/workspace/WorkspaceWideLeft";
import WorkspaceShortRight from "../../../components/workspace/WorkspaceShortRight";
import ContentMenuContainer from "../../../components/projects/content/ContentMenuContainer";
import PageHeader from "../../../components/workspace/PageHeader";
import { LuWandSparkles } from "react-icons/lu";

const ContentPage = () => {
  return (
    <WorkspaceLayout>
      <WorkspaceWideLeft className="flex flex-col gap-4">
        <PageHeader
          icon={<LuWandSparkles />}
          title="Choose a Content Type"
          description="AI-powered content creation tools for your brand."
          bgColor="bg-fuchsia-50"
          textColor="text-fuchsia-500"
        />
        <ContentMenuContainer />
        <h1 className="text-xl font-semibold">Projects</h1>

        <section className="grid grid-cols-3 gap-4"></section>
      </WorkspaceWideLeft>
      <WorkspaceShortRight>
        <p>Right</p>
      </WorkspaceShortRight>
    </WorkspaceLayout>
  );
};

export default ContentPage;
