import { IoCheckmarkDoneCircle } from "react-icons/io5";
import { useZernioHook } from "../../lib/hooks/zernio";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import { useState } from "react";
const InitiateSocial = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    createZernioProfile,
    loading: zLoading,
    success,
    error,
  } = useZernioHook();

  const setupZernioSocialProfile = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    e.preventDefault();
    if (!user) return;
    await createZernioProfile(user.email);
    if (error) {
      setErrorMessage(error);
    }
    return success;
  };

  return (
    <div className="flex flex-col justify-center items-center w-[60%] h-full gap-4 mx-auto">
      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      <section className="flex flex-col items-center">
        <IoCheckmarkDoneCircle className="w-30 h-30 mb-4" color="green" />
        <h1 className="text-3xl font-bold">Welcome to Eazify Social</h1>
        <span className="text-lg text-gray-600">
          Your journey of making meaningful connections begins now.
        </span>
        <p className="text-center text-sm w-[80%] mt-4">
          Before we can fully get you started on your journey, kindly click the
          button below to setup your Eazify social profile.
        </p>
      </section>
      <button
        onClick={setupZernioSocialProfile}
        disabled={zLoading}
        className="bg-blue-500 text-white text-sm px-4 py-3 rounded-lg mt-4 cursor-pointer w-[30%] disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {zLoading ? "Setting up..." : "Initiate Social Profile"}
      </button>
    </div>
  );
};

export default InitiateSocial;
