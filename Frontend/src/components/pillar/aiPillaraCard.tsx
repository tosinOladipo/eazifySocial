import Button from "../form/Button";
import BasicInputField from "../form/BasicInputField";
import BasicTextAreaField from "../form/BasicTextAreaField";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPillarContent } from "../../lib/redux/slices/pillarSlice";
import { setPillarProgress } from "../../lib/redux/slices/progress.slice";

const AiPillaraCard = () => {
  const [pillarTitle, setPillarTitle] = useState<string>("");
  const [pillarObjective, setPillarObjective] = useState<string>("");
  const [error, setError] = useState<string>("");

  const dispatch = useDispatch();

  const addPillar = () => {
    if (!pillarTitle || !pillarObjective) {
      setError("Pillar title and Pillar objective fields are required");
      return;
    }
    dispatch(addPillarContent({ pillarTitle, pillarObjective }));
    dispatch(setPillarProgress());
  };

  return (
    <div className="w-full flex flex-col gap-4 border rounded-lg border-green-100 p-3">
      <h2 className="font-bold text-sm">Add Pillar Manually</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form className="w-full flex flex-col gap-3">
        <BasicInputField
          label="Pillar Title"
          name={pillarTitle}
          type="text"
          value={pillarTitle}
          placeholder="Enter your pillar title"
          onChange={(e) => setPillarTitle(e.target.value)}
          inputClassName="border border-gray-100"
        />
        <BasicTextAreaField
          label="Pillar Objective"
          name={pillarObjective}
          value={pillarObjective}
          onChange={(e) => setPillarObjective(e.target.value)}
          className="col-span-2"
          rows={2}
          cols={4}
          inputClassName="border border-gray-100"
        />
        <Button
          onClick={addPillar}
          label="Add Pillar"
          className="w-full bg-green-500 text-white"
          type="button"
        />
      </form>
    </div>
  );
};

export default AiPillaraCard;
