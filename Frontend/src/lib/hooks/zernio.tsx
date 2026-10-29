import { useState } from "react";
import { useCreateZernioProfileApiMutation } from "../redux/api-slices/zernio.apislice";

export function useZernioHook() {
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [zernioId, setZernioId] = useState<string | null>(null);

  const [createZernioProfileApi] = useCreateZernioProfileApiMutation();

  const createZernioProfile = async (username: string) => {
    try {
      setLoading(true);
      const res = await createZernioProfileApi(username).unwrap();
      setLoading(false);
      setSuccess(res.message);
      setZernioId(res.data.profile._id);
    } catch (err: any) {
      console.log(err);
      setError("Failed to create zernio profile");
      setLoading(false);
    }
  };

  return {
    createZernioProfile,
    loading,
    success,
    error,
    zernioId,
  };
}
