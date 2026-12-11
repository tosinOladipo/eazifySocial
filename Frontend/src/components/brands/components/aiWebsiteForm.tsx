import { useForm } from "react-hook-form";
import IconInput from "../../form/IconInputField";
import {
  aiWebsiteSchema,
  type aiWebsiteSchemaFormData,
} from "../../../lib/schemas/brand.schema";
import { PiGlobeHemisphereEastBold } from "react-icons/pi";
import Button from "../../form/Button";
import { useGenerateBrandApiMutation } from "../../../lib/redux/api-slices/brand.apislice";
import { setBrandInfo } from "../../../lib/redux/slices/brand.slice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const aiWebsiteForm = () => {
  const navigate = useNavigate();
  const [generateBrandApi, { isLoading }] = useGenerateBrandApiMutation();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<aiWebsiteSchemaFormData>({
    defaultValues: {
      website: "",
    },
  });

  const generateBrand = async (website: aiWebsiteSchemaFormData) => {
    const result = aiWebsiteSchema.safeParse(website);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "website") {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });

      return;
    }
    try {
      console.log(result.data);
      const res = await generateBrandApi(result.data).unwrap();
      console.log(res.brandInfo);
      if (res) {
        dispatch(setBrandInfo(res.brandInfo.brand));
        navigate("/brands/create-brand-manually");
      }
    } catch (error) {
      setError("root", {
        type: "server",
        message: "Internal server error",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(generateBrand)}
      className="flex flex-col gap-2"
    >
      {errors.website && (
        <p className="text-red-500 text-xs w-full">{errors.website.message}</p>
      )}
      <section className="grid grid-cols-12 gap-2">
        <IconInput
          className="col-span-8"
          icon={<PiGlobeHemisphereEastBold />}
          label="Website"
          id="website"
          type="text"
          registration={register("website")}
          placeholder="Enter your website"
        />

        <Button
          type="submit"
          label={isLoading ? "Generating..." : "Generate Brand"}
          className="bg-blue-500 text-white col-span-4 h-8 mt-5"
        />
      </section>
    </form>
  );
};

export default aiWebsiteForm;
