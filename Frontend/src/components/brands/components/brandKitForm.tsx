import {
  brandKitSchema,
  type brandKitSchemaFormData,
} from "../../../lib/schemas/brand.schema";
import Button from "../../form/Button";
import InputField from "../../form/InputField";
import LogoUploadForm from "./logoUploadForm";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useBrandHook } from "../../../lib/hooks/brand";

const BrandKitForm = () => {
  const brandState = useSelector((state: any) => state.brand);
  const { updateBrandKit, loading: bLoading } = useBrandHook();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<brandKitSchemaFormData>({
    defaultValues: {
      primaryColor: brandState.brand?.brandKit.primaryColor || "",
      secondaryColor: brandState.brand?.brandKit.secondaryColor || "",
      primaryFont: brandState.brand?.brandKit.primaryFont || "",
      secondaryFont: brandState.brand?.brandKit.secondaryFont || "",
    },
  });

  const submitBrandKit = async (brandKit: brandKitSchemaFormData) => {
    const result = brandKitSchema.safeParse(brandKit);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (
          field === "primaryFont" ||
          field === "secondaryFont" ||
          field === "primaryColor" ||
          field === "secondaryColor"
        ) {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });
      return;
    }
    await updateBrandKit(brandKit);
  };

  return (
    <section className="flex flex-col gap-4">
      <LogoUploadForm />
      <div className="w-full md:w-[50%] p-4 flex flex-col gap-6 mx-auto">
        <header className="text-center flex flex-col items-center gap-1">
          <h1 className="text-lg font-medium">
            Tell us about your brand identity
          </h1>
          <p className="text-xs w-[60%] text-gray-400">
            More information about your brand help&apos;s to create perfect
            content for you
          </p>
        </header>

        <form
          onSubmit={handleSubmit(submitBrandKit)}
          className="flex flex-col gap-4"
        >
          <section className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="col-span-1">
              <InputField
                className="col-span-1"
                label="Primary Font"
                id="primaryfont"
                type="text"
                registration={register("primaryFont")}
                placeholder="Enter your primary font"
                inputClassName="border border-blue-300"
              />
            </div>
            <div className="col-span-1">
              <InputField
                className="col-span-1"
                label="Secondary Font"
                id="secondaryfont"
                type="text"
                registration={register("secondaryFont")}
                placeholder="Enter your secondary font"
                inputClassName="border border-blue-300"
              />
            </div>
          </section>
          {errors.primaryFont && (
            <p className="text-red-500 text-xs">{errors.primaryFont.message}</p>
          )}
          {errors.secondaryFont && (
            <p className="text-red-500 text-xs">
              {errors.secondaryFont.message}
            </p>
          )}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <InputField
              className="col-span-1 p-0"
              label="Primary Color"
              id="primaryColor"
              type="color"
              registration={register("primaryColor")}
              placeholder="e.g #FFFFFF"
              inputClassName="w-full h-20 p-0"
            />

            <InputField
              className="col-span-1 p-0"
              label="Secondary Color"
              id="secondaryColor"
              type="color"
              registration={register("secondaryColor")}
              placeholder="e.g #FFFFFF"
              inputClassName="w-full h-20 p-0"
            />
          </section>
          {errors.primaryColor && (
            <p className="text-red-500 text-xs">
              {errors.primaryColor.message}
            </p>
          )}
          {errors.secondaryColor && (
            <p className="text-red-500 text-xs">
              {errors.secondaryColor.message}
            </p>
          )}
          <Button
            type="submit"
            label={bLoading ? "Saving Brand Kit..." : "Save Brand Kit"}
            className="bg-blue-500 text-white col-span-4 h-8 mt-5"
          />
        </form>
      </div>
    </section>
  );
};

export default BrandKitForm;
