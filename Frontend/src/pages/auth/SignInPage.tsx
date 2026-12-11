import IconInput from "../../components/form/IconInputField";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import Button from "../../components/form/Button";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormData } from "../../lib/schemas/auth.schema";
import { useLoginMutation } from "../../lib/redux/api-slices/auth.apislice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../lib/redux/slices/auth.slice";
import AuthHeaderSocial from "../../components/global/AuthHeaderSocial";

const SignInPage = () => {
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signin = async (userData: LoginFormData) => {
    // Validate the form data with Zod
    const result = loginSchema.safeParse(userData);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "email" || field === "password") {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });

      return;
    }

    try {
      const res = await login(result.data).unwrap();

      dispatch(setCredentials(res.user));
      navigate("/");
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
        onSubmit={handleSubmit(signin)}
        className="w-full gap-2 grid grid-cols-1"
      >
        <IconInput
          className="col-span-1"
          icon={<MdEmail />}
          label="Email"
          id="email"
          type="email"
          registration={register("email")}
          placeholder="Enter your email"
        />
        {errors.email && (
          <p className="text-red-500 text-xs">{errors.email.message}</p>
        )}
        <IconInput
          className="col-span-1"
          icon={<RiLockPasswordFill />}
          label="Password"
          id="password"
          registration={register("password")}
          type="password"
          placeholder="Enter your password"
        />
        {errors.password && (
          <p className="text-red-500 text-xs">{errors.password.message}</p>
        )}
        <Link
          to="/forget-password"
          className="col-span-1 text-xs text-blue-500 text-end mb-3"
        >
          Forgot Password?
        </Link>

        <Button
          type="submit"
          label={isLoading ? "Submitting..." : "Login"}
          className="bg-blue-500 text-white col-span-1"
        />

        <p className="text-xs text-center col-span-1">
          Don't have an account? <Link to="/auth/sign-up">Sign Up</Link>
        </p>
      </form>
    </section>
  );
};

export default SignInPage;
