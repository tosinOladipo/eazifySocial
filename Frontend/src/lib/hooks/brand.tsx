import { useState } from "react";

import { useDispatch } from "react-redux";
import {
  useCreateBrandApiMutation,
  useEditBrandApiMutation,
  useEditBrandKitApiMutation,
  useUpdateBrandKitLogoApiMutation,
  useUploadLogoApiMutation,
} from "../redux/api-slices/brand.apislice";
import type {
  brandInfoSchemaFormData,
  brandKitSchemaFormData,
} from "../schemas/brand.schema";
import { setBrand, setBrandInfo } from "../redux/slices/brand.slice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export function useBrandHook() {
  const navigate = useNavigate();
  const brandState = useSelector((state: any) => state.brand);

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // All middleware are defined below
  const dispatch = useDispatch();
  const [createBrandApi] = useCreateBrandApiMutation();
  const [editBrandApi] = useEditBrandApiMutation();
  const [uploadLogoApi] = useUploadLogoApiMutation();
  const [updateBrandKitLogoApi] = useUpdateBrandKitLogoApiMutation();
  const [editBrandKitApi] = useEditBrandKitApiMutation();

  // create brand profile
  const createBrand = async (brandInfo: brandInfoSchemaFormData) => {
    try {
      setLoading(true);
      const res = await createBrandApi({ brandInfo }).unwrap();
      setLoading(false);
      console.log(res);
      if (res.data._id) {
        dispatch(setBrandInfo(res));
      } else {
        setError("Failed to create brand");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to create brand");
      setLoading(false);
    }
  };

  // update brand profile
  const updateBrand = async (brandInfo: brandInfoSchemaFormData) => {
    const brandId = brandState.brand?.id;
    if (!brandId) {
      setError("No brand selected to update");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      const res = await editBrandApi({ id: brandId, ...brandInfo }).unwrap();
      setLoading(false);
      if (res?.brand) {
        navigate("/brands");
        dispatch(setBrand(res?.brand));
      } else {
        setError("Failed to update brand");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to update brand");
      setLoading(false);
    }
  };

  // update brand kit
  const updateBrandKit = async (brandKit: brandKitSchemaFormData) => {
    const brandId = brandState.brand?.id;
    if (!brandId) {
      setError("No brand selected to update");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      const res = await editBrandKitApi({ id: brandId, ...brandKit }).unwrap();
      setLoading(false);
      if (res?.brand) {
        navigate("/brands");
        dispatch(setBrand(res?.brand));
      } else {
        setError("Failed to update brand");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to update brand");
      setLoading(false);
    }
  };

  // upload brand logo
  const uploadBrandLogo = async (data: FormData) => {
    const brandId = brandState.brand?.id;
    if (!brandId) {
      setError("No brand selected to update");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      const uploadRes = await uploadLogoApi(data).unwrap();
      if (uploadRes?.imageUrl) {
        console.log("uploaded logo image url", uploadRes.imageUrl);
        const updateRes = await updateBrandKitLogoApi({
          id: brandId,
          logoUrl: uploadRes.imageUrl,
        }).unwrap();
        if (updateRes?.brand) {
          dispatch(setBrand(updateRes.brand));
          setSuccess("Logo updated successfully");
        } else {
          setError("Failed to update brand logo");
        }
      } else {
        setError("Failed to upload logo");
      }
      setLoading(false);
    } catch (err: any) {
      console.log(err);
      setError("Failed to update brand");
      setLoading(false);
    }
  };

  // Return statement
  return {
    createBrand,
    updateBrand,
    uploadBrandLogo,
    updateBrandKit,
    loading,
    success,
    error,
  };
}
