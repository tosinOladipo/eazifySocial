import { useForm } from "react-hook-form";
import Button from "../../form/Button";
import {
  pillarInfoSchema,
  type pillarInfoSchemaFormData,
} from "../../../lib/schemas/pillar.schema";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../../form/InputField";
import { addPillarContent } from "../../../lib/redux/slices/pillarSlice";
import { useAddPillarApiMutation } from "../../../lib/redux/api-slices/pillar.apislice";
import type { RootState } from "../../../lib/redux/store";
import TextAreaField from "../../form/textAreaField";

const PillarForm = () => {
  const [addPillarApi] = useAddPillarApiMutation();
  const brandState = useSelector((state: RootState) => state.brand);
  const pillarState = useSelector((state: RootState) => state.pillar);

  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<pillarInfoSchemaFormData>({
    defaultValues: {
      pillarTitle: "",
      pillarObjective: "",
    },
  });

  const submitBrand = async (pillarInfo: pillarInfoSchemaFormData) => {
    const result = pillarInfoSchema.safeParse(pillarInfo);
    const brandId = brandState.brand?.id;
    if (!brandId || !pillarState.pillar) return;

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "pillarTitle" || field === "pillarObjective") {
          setError(field, {
            type: "validation",
            message: issue.message,
          });
        }
      });
      return;
    }

    const updatedPillarInfo = [
      ...(pillarState.pillar.pillarInfo ?? []),
      result.data,
    ];

    dispatch(addPillarContent(result.data));

    await addPillarApi({
      brandId,
      pillarInfo: updatedPillarInfo,
    });
  };

  return (
    <form onSubmit={handleSubmit(submitBrand)} className="flex flex-col gap-2">
      <section className="grid grid-cols-1 gap-3">
        <InputField
          className="col-span-1"
          label="Pillar Title"
          id="pillarTitle"
          type="text"
          registration={register("pillarTitle")}
          placeholder="Enter your pillar title"
          inputClassName="border border-blue-300"
        />

        {errors.pillarTitle && (
          <p className="text-red-500 text-xs w-full">
            {errors.pillarTitle.message}
          </p>
        )}

        <TextAreaField
          label="Pillar Objective"
          id="pillarObjective"
          registration={register("pillarObjective")}
          placeholder="Enter your pillar objective"
          className="col-span-2"
          inputClassName="border border-blue-300"
        />

        {errors.pillarObjective && (
          <p className="text-red-500 text-xs w-full">
            {errors.pillarObjective.message}
          </p>
        )}
      </section>

      <Button
        type="submit"
        label="Add Pillar"
        className="bg-blue-500 text-white col-span-4 h-8 mt-5"
      />
    </form>
  );
};

export default PillarForm;
