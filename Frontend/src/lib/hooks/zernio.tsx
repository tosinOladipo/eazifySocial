import { useState } from "react";
import {
  useCreateZernioProfileApiMutation,
  useGetZernioProfileApiQuery,
} from "../redux/api-slices/zernio.apislice";
import { useDispatch } from "react-redux";
import { setZernioId } from "../redux/slices/zernio.slice";

export function useZernioHook() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // All middleware are defined below
  const dispatch = useDispatch();
  const [createZernioProfileApi] = useCreateZernioProfileApiMutation();

  // create zernio profile
  const createZernioProfile = async (username: string) => {
    try {
      setLoading(true);
      const res = await createZernioProfileApi({ username }).unwrap();
      setLoading(false);
      console.log(res);
      if (res.data._id) {
        dispatch(setZernioId(res.data._id));
      } else {
        setError("Failed to create zernio profile");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to create zernio profile");
      setLoading(false);
    }
  };

  // Return statement
  return {
    createZernioProfile,
    loading,
    error,
  };
}
