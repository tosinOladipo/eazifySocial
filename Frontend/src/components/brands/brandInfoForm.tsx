import { useForm } from "react-hook-form";
import {
  brandInfoSchema,
  type brandInfoSchemaFormData,
} from "../../lib/schemas/brand.schema";
import TextAreaField from "../form/textAreaField";
import InputField from "../form/InputField";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import { useDispatch } from "react-redux";
import { setBrandProgress } from "../../lib/redux/slices/progress.slice";
import { setBrandInfo } from "../../lib/redux/slices/brand.slice";
import Button from "../form/Button";
import { useZernioHook } from "../../lib/hooks/zernio";

const brandInfoForm = () => {
  const brandInfo = useSelector((state: RootState) => state.brand.brandInfo);
  const dispatch = useDispatch();

  const { user } = useSelector((state: RootState) => state.auth);

  const {
    createZernioProfile,
    loading: zLoading,
    success,
    error,
  } = useZernioHook();

  console.log(user?.id, user?.email, user?.zernioId);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<brandInfoSchemaFormData>({
    defaultValues: {
      brandName: brandInfo?.brandName || "",
      userId: user?.id || "",
      website: brandInfo?.website || "",
      description: brandInfo?.description || "",
      targetAudience: brandInfo?.targetAudience || "",
      productServices: brandInfo?.productServices || "",
      industry: brandInfo?.industry || "",
      country: brandInfo?.country || "",
      zernioId: user?.zernioId || "",
    },
  });

  const submitBrand = async (brandInfo: brandInfoSchemaFormData) => {
    const result = brandInfoSchema.safeParse(brandInfo);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (
          field === "website" ||
          field === "brandName" ||
          field === "description" ||
          field === "targetAudience" ||
          field === "productServices" ||
          field === "industry" ||
          field === "country"
        ) {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });
      return;
    }

    if (!user?.zernioId) {
      console.log(user.email, user.id);
      const res = await createZernioProfile(user.email, user.id);
      console.log(user.email, user.id);
    }
  };

  return (
    <form onSubmit={handleSubmit(submitBrand)} className="flex flex-col gap-2">
      {zLoading && <p>...creating Zernio profile</p>}
      <section className="grid grid-cols-2 gap-3">
        <InputField
          className="col-span-1"
          label="Brand Name"
          id="brandName"
          type="text"
          registration={register("brandName")}
          placeholder="Enter your brand name"
          inputClassName="border border-blue-300"
        />
        <InputField
          className="col-span-1"
          label="Website"
          id="website"
          type="text"
          registration={register("website")}
          placeholder="Enter your website"
          inputClassName="border border-blue-300"
        />

        {errors.brandName && (
          <p className="text-red-500 text-xs w-full">
            {errors.brandName.message}
          </p>
        )}
        {errors.website && (
          <p className="text-red-500 text-xs w-full">
            {errors.website.message}
          </p>
        )}

        <TextAreaField
          label="About Brand"
          id="description"
          registration={register("description")}
          className="col-span-2"
          rows={2}
          cols={4}
          inputClassName="border border-blue-300"
        />
        {errors.description && (
          <p className="text-red-500 text-xs w-full">
            {errors.description.message}
          </p>
        )}

        <TextAreaField
          label="Target Audience"
          id="targetAudience"
          registration={register("targetAudience")}
          placeholder="Enter your brand info"
          className="col-span-2"
          inputClassName="border border-blue-300"
        />
        {errors.targetAudience && (
          <p className="text-red-500 text-xs w-full">
            {errors.targetAudience.message}
          </p>
        )}

        <TextAreaField
          label="Product/Services"
          id="productServices"
          registration={register("productServices")}
          placeholder="Enter your brand info"
          className="col-span-2"
          inputClassName="border border-blue-300"
        />
        {errors.productServices && (
          <p className="text-red-500 text-xs w-full">
            {errors.productServices.message}
          </p>
        )}

        <InputField
          label="Industry"
          id="industry"
          type="text"
          registration={register("industry")}
          placeholder="Enter your brand info"
          className="col-span-1"
          inputClassName="border border-blue-300"
        />
        {errors.industry && (
          <p className="text-red-500 text-xs w-full">
            {errors.industry.message}
          </p>
        )}

        <InputField
          label="Country"
          id="country"
          type="text"
          registration={register("country")}
          placeholder="Enter your brand info"
          className="col-span-1"
          inputClassName="border border-blue-300"
        />
        {errors.country && (
          <p className="text-red-500 text-xs w-full">
            {errors.country.message}
          </p>
        )}
      </section>

      <Button
        type="submit"
        label={zLoading ? "Creating Brand..." : "Create Brand"}
        className="bg-blue-500 text-white col-span-4 h-8 mt-5"
      />
    </form>
  );
};

export default brandInfoForm;
