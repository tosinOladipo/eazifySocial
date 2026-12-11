import { Outlet } from "react-router-dom";
import Layout from "./layout";

const AppContainer = () => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default AppContainer;
