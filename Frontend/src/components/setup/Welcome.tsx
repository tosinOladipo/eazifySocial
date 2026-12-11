import InitiateSocial from "./InitiateSocial";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";

const Welcome = () => {
  const { profileId } = useSelector((state: RootState) => state.zernio);

  if (!profileId) {
    return <InitiateSocial />;
  }

  return <h1>Welcome to Eazify Social</h1>;
};

export default Welcome;
