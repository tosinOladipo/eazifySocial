import { useState } from "react";
import { useCreatePillarApiMutation } from "../redux/api-slices/pillar.apislice";
import { useDispatch, useSelector } from "react-redux";
import { setPillar } from "../redux/slices/pillarSlice";
import type { pillarInfoType } from "../types/pillarType";

export function usePillarHook() {
  const dispatch = useDispatch();
  const brandState = useSelector((state: any) => state.brand);

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [createPillarApi, { isLoading: createPillarLoading }] =
    useCreatePillarApiMutation();

  // create pillar
  const createPillar = async (pillarInfo: pillarInfoType[]) => {
    const brandId = brandState.brand?.id;
    if (!brandId) {
      setError("No brand selected to update");
      return;
    }
    try {
      setLoading(true);
      const res = await createPillarApi({ brandId, pillarInfo }).unwrap();
      setLoading(false);
      console.log(res);
      if (res.pillar) {
        dispatch(setPillar(res.pillar));
      } else {
        setError("Failed to create pillar");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to create pillar");
      setLoading(false);
    }
  };

  // Return statement
  return {
    createPillar,
    createPillarLoading,
    loading,
    success,
    error,
  };
}
