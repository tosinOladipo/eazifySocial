import IconButton from "../form/IconButton";
import Divider from "./Divider";
import { FcGoogle } from "react-icons/fc";

const AuthHeaderSocial = () => {
  const signWithGoogle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full">
      <header className="space-y-1">
        <h1 className="text-lg font-bold text-center">Join EazifySocial</h1>
        <p className="text-center text-xs text-gray-400">
          Fill the form below to get started
        </p>
      </header>

      <IconButton
        icon={<FcGoogle size={15} />}
        label="Continue with Google"
        onClick={signWithGoogle}
        className="p-1.5 border-gray-300"
      />

      <Divider />
    </div>
  );
};

export default AuthHeaderSocial;
