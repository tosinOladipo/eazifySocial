import { Outlet } from "react-router-dom";
import Layout from "./layout";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import Welcome from "../setup/Welcome";

const AppContainer = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return <Layout>{user?.zernioId ? <Outlet /> : <Welcome />}</Layout>;
};

export default AppContainer;
