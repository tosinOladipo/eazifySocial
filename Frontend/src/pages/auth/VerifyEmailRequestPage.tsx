import { MdMarkEmailRead } from "react-icons/md";
import Button from "../../components/form/Button";
import { useNavigate } from "react-router-dom";

const VerifyEmailRequestPage = () => {
  const navigate = useNavigate();

  const backToLogin = () => {
    navigate("/auth/sign-in");
  };

  return (
    <section className="flex flex-col w-full justify-center items-center gap-4">
      <MdMarkEmailRead className="w-25 h-25" />
      <div className="flex flex-col w-full gap-2">
        <h1 className="font-semibold text-lg text-center">
          Check your mail for verification link
        </h1>
        <p className="text-xs text-gray-500 text-center">
          We sent an email to the email address you provided, please check and
          confirm your email to proceed
        </p>
      </div>
      <Button
        onClick={backToLogin}
        label="Back to Login"
        type="button"
        className="border-1 border-slate-600 rounded-full w-full"
      ></Button>
    </section>
  );
};

export default VerifyEmailRequestPage;
