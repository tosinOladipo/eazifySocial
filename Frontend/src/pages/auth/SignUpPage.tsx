import InputField from "../../components/form/InputField";
import IconInput from "../../components/form/IconInputField";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/form/Button";
import { useForm } from "react-hook-form";
import {
  registerSchema,
  type RegisterFormData,
} from "../../lib/schemas/auth.schema";
import { useRegisterApiMutation } from "../../lib/redux/api-slices/auth.apislice";
import AuthHeaderSocial from "../../components/global/AuthHeaderSocial";

const SignUpPage = () => {
  const navigate = useNavigate();
  const [registerApi, { isLoading }] = useRegisterApiMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const signup = async (userData: RegisterFormData) => {
    // Validate the form data with Zod
    const result = registerSchema.safeParse(userData);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (
          field === "email" ||
          field === "password" ||
          field === "confirmPassword" ||
          field === "firstname" ||
          field === "lastname"
        ) {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });

      return;
    }

    try {
      const res = await registerApi(result.data).unwrap();
      if (res) {
        navigate("/auth/verify-email-request");
      }
    } catch {
      setError("root", {
        type: "server",
        message: "Invalid email or password.",
      });
    }
  };

  return (
    <section className="flex flex-col w-full">
      <AuthHeaderSocial />
      <form
        onSubmit={handleSubmit(signup)}
        className="w-full gap-2 grid grid-cols-1 md:grid-cols-2"
      >
        <InputField
          className="col-span-1"
          label="Firstname"
          id="firstname"
          type="text"
          registration={register("firstname")}
          placeholder="Enter your firstname"
          inputClassName="border border-gray-300"
        />

        <InputField
          className="col-span-1"
          label="Lastname"
          id="lastname"
          type="text"
          registration={register("lastname")}
          placeholder="Enter your lastname"
          inputClassName="border border-gray-300"
        />
        {errors.lastname && (
          <p className="text-red-500 col-span-2 text-xs">
            {errors.lastname.message}
          </p>
        )}

        {errors.firstname && (
          <p className="text-red-500 col-span-2 text-xs">
            {errors.firstname.message}
          </p>
        )}

        <IconInput
          className="col-span-1 md:col-span-2"
          icon={<MdEmail />}
          label="Email"
          id="email"
          type="email"
          registration={register("email")}
          placeholder="Enter your email"
        />
        {errors.email && (
          <p className="text-red-500 col-span-2 text-xs">
            {errors.email.message}
          </p>
        )}

        <IconInput
          className="col-span-1 md:col-span-2"
          icon={<RiLockPasswordFill />}
          label="Password"
          id="password"
          type="password"
          registration={register("password")}
          placeholder="Enter your password"
        />
        {errors.password && (
          <p className="text-red-500 col-span-2 text-xs">
            {errors.password.message}
          </p>
        )}

        <InputField
          className="col-span-1 md:col-span-2 mb-3"
          label="Confirm Password"
          id="{confirmPassword}"
          type="password"
          registration={register("confirmPassword")}
          placeholder="Re-type your password"
          inputClassName="border border-gray-300"
        />

        {errors.confirmPassword && (
          <p className="text-red-500 col-span-2 text-xs">
            {errors.confirmPassword.message}
          </p>
        )}

        <Button
          type="submit"
          label={isLoading ? "Submitting..." : "Sign Up"}
          className="col-span-1 md:col-span-2 bg-blue-500 text-white"
        />

        <p className="text-xs text-center col-span-1 md:col-span-2">
          Already have an account? <Link to="/auth/sign-in">Login</Link>
        </p>
      </form>
    </section>
  );
};

export default SignUpPage;
