import { useForm } from "react-hook-form";

import { useSelector } from "react-redux";

import type { RootState } from "../../../lib/redux/store";
import { useBrandHook } from "../../../lib/hooks/brand";
import {
  brandInfoSchema,
  type brandInfoSchemaFormData,
} from "../../../lib/schemas/brand.schema";
import InputFieldHidden from "../../form/InputFieldHidden";
import InputField from "../../form/InputField";
import TextAreaField from "../../form/textAreaField";
import Button from "../../form/Button";

const BrandInformationForm = () => {
  const brandInfo = useSelector(
    (state: RootState) => state.brand.brand.brandInfo,
  );

  const { updateBrand, loading: bLoading } = useBrandHook();
  const { zernioId } = useSelector((state: RootState) => state.zernio);

  const { user } = useSelector((state: RootState) => state.auth);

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
      zernioId: zernioId?.zernioId || "",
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
    // Update brand from Hook
    await updateBrand(result.data);
  };

  return (
    <form onSubmit={handleSubmit(submitBrand)} className="flex flex-col gap-2">
      {bLoading && <p>...creating brand</p>}
      <section className="grid grid-cols-2 gap-3">
        <InputFieldHidden
          className="col-span-1"
          label="UserId"
          id="userId"
          type="text"
          registration={register("userId")}
          inputClassName="border border-blue-300"
        />

        <InputFieldHidden
          className="col-span-1"
          label="ZernioId"
          id="zernioId"
          type="text"
          registration={register("zernioId")}
          inputClassName="border border-blue-300"
        />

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
        label={bLoading ? "Updating..." : "Update Brand"}
        className="bg-blue-500 text-white col-span-4 h-8 mt-5"
      />
    </form>
  );
};

export default BrandInformationForm;
