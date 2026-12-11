import { useForm } from "react-hook-form";
import { useState } from "react";
import type { logoSchemaType } from "../../../lib/schemas/brand.schema";
import { useBrandHook } from "../../../lib/hooks/brand";
import { useSelector } from "react-redux";
import logo from "../../../assets/logos/logo.png";
import { FiLoader } from "react-icons/fi";

const LogoUploadForm = () => {
  const brandState = useSelector((state: any) => state.brand);

  const [preview, setPreview] = useState<string | null>(null);
  const { uploadBrandLogo, loading: uploadLoading } = useBrandHook();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<logoSchemaType>({
    defaultValues: {
      logoImage: null,
    },
  });

  const logoRegistration = register("logoImage", {
    required: "Please select a logo image",
  });

  const onSubmit = async (data: logoSchemaType) => {
    const file = data.logoImage?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("logoImage", file);

    await uploadBrandLogo(formData);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full justify-center items-center py-8 border border-gray-500 border-dashed rounded-lg flex flex-col gap-4"
    >
      <article className="flex flex-col justify-center items-center gap-2">
        {brandState?.brand?.brandKit?.logo ? (
          <img
            src={brandState.brand.brandKit.logo}
            alt="logo"
            className="w-[30%] object-fit"
          />
        ) : (
          (preview && (
            <img src={preview} alt="logo" className="w-[30%] object-fit" />
          )) || <img src={logo} alt="logo" className="w-[30%] object-fit" />
        )}

        <label className="w-full text-center cursor-pointer" htmlFor="logo-img">
          <h1 className="text-lg font-semibold text-blue-400">
            Change brand logo
          </h1>
          <p className="text-gray-600">Click here to upload new logo</p>
          <p className="text-gray-300 text-xxs">Support png, jpg, jpeg</p>
        </label>

        {uploadLoading && <FiLoader className="animate-spin" />}

        <input
          id="logo-img"
          className="mx-auto"
          hidden
          type="file"
          accept="image/*"
          {...logoRegistration}
          onChange={(e) => {
            logoRegistration.onChange(e);
            const file = e.target.files?.[0];
            if (file) {
              setPreview(URL.createObjectURL(file));
            }
          }}
        />

        {preview && (
          <button
            className="border-blue-500 w-[50%] lg:w-[30%] mx-auto px-7 py-3 rounded-lg my-4 text-lg font-bold bg-blue-300"
            type="submit"
          >
            {uploadLoading ? "Uploading..." : "Upload"}
          </button>
        )}

        {errors.logoImage?.message && (
          <p className="text-white">{String(errors.logoImage.message)}</p>
        )}
      </article>
    </form>
  );
};

export default LogoUploadForm;
