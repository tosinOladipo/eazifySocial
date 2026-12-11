import { useSelector } from "react-redux";
import type { RootState } from "../../../lib/redux/store";
import { useZernioHook } from "../../../lib/hooks/zernio";

const CreateZernioProfile = () => {
  const { createZernioProfile, loading: zLoading } = useZernioHook();

  const { user } = useSelector((state: RootState) => state.auth);

  const createZernioId = async () => {
    await createZernioProfile(user?.email);
  };
  return (
    <div className="col-span-6 flex flex-col justify-center items-center gap-4 w-full text-center">
      <h1 className="">Your brand list is empty</h1>
      <p>Cilick the button to create one</p>
      <button
        onClick={createZernioId}
        className="bg-green-500 text-white py-2 px-2 rounded-md cursor-pointer"
      >
        Create Zernio Profile
      </button>
    </div>
  );
};

export default CreateZernioProfile;
