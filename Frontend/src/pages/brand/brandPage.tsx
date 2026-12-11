import WorkspaceLayout from "../../components/workspace/workspaceLayout";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import WorkspaceLeft from "../../components/workspace/workspaceLeft";
import WorkspaceRight from "../../components/workspace/workspaceRight";
import BrandMenu from "../../components/brands/components/brandMenu";
import { useGetUserBrandsApiQuery } from "../../lib/redux/api-slices/brand.apislice";

const BrandPage = () => {
  const { user } = useSelector((state: any) => state.auth);

  const { data: brands, isLoading } = useGetUserBrandsApiQuery(user?.id);

  console.log(brands);

  return (
    <WorkspaceLayout>
      <WorkspaceLeft className="flex flex-col gap-3 p-6 bg-gray-100 h-[96vh] rounded-2xl">
        <h1 className="mt-6 text-xl font-medium text-gray-600">
          Setup your <br />
          Business Workspace
        </h1>
        <BrandMenu />
      </WorkspaceLeft>
      <WorkspaceRight>
        <Outlet />
      </WorkspaceRight>
    </WorkspaceLayout>
  );
};

export default BrandPage;
