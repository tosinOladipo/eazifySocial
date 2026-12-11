import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useAddCalendarProjectApiMutation } from "../redux/api-slices/project.apislice";
import type { createCalendarProjectApiType } from "../types/projectType";

export function useProjectHook() {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [addCalendarProjectApi, { isLoading: addCalendarProjectLoading }] =
    useAddCalendarProjectApiMutation();

  // create calendar project
  const createCalendarProject = async (
    project: createCalendarProjectApiType,
  ) => {
    try {
      setLoading(true);
      const res = await addCalendarProjectApi(project).unwrap();
      setLoading(false);
      console.log(res);
      if (res.message) {
        setSuccess(res.message);
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to create project");
      setLoading(false);
    }
  };

  // Return statement
  return {
    createCalendarProject,
    loading,
    success,
    error,
  };
}
