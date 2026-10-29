import AiBrand from "../../components/brands/aiBrand";
import WorkspaceLayout from "../../components/workspace/workspaceLayout";
import WorkspaceLeft from "../../components/workspace/workspaceLeft";
import WorkspaceRight from "../../components/workspace/workspaceRight";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import BrandInfo from "../../components/brands/brandInfo";
import BrandProgress from "../../components/brands/brandProgress";

const BrandPage = () => {
  const progress = useSelector(
    (state: RootState) => state.progress.brandProgress,
  );

  return (
    <WorkspaceLayout>
      <WorkspaceLeft className="bg-gray-200 h-[calc(100vh-50px)] rounded-2xl">
        <h1>Banner</h1>
      </WorkspaceLeft>
      <WorkspaceRight className="flex flex-col gap-4">
        <h1 className="text-center text-2xl">Let's Get Your Brand Complete</h1>
        <p className="text-center text-gray-500 mb-5">
          Follow these simple steps to complete your brand
        </p>
        <BrandProgress />
        {progress === 0 && <AiBrand />}
        {progress === 1 && <BrandInfo />}
      </WorkspaceRight>
    </WorkspaceLayout>
  );
};

export default BrandPage;
