import { useState } from "react";
import type { generateCalendarType } from "../types/calendarType";
import { useGenerateCalendarApiMutation } from "../redux/api-slices/calendar.apislice";
import { useDispatch, useSelector } from "react-redux";
import { setGeneratedCalendarContent } from "../redux/slices/calendar.slice";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import { useProjectHook } from "./project";

export function useCalendarHook() {
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  //All states imports
  const { brand } = useSelector((state: RootState) => state.brand);
  const calendarState = useSelector((state: RootState) => state.calendar);

  // All middleware are defined below
  const dispatch = useDispatch();
  const [generateCalendarApi] = useGenerateCalendarApiMutation();
  const { createCalendarProject } = useProjectHook();

  // generate calendar
  const generateCalendar = async (request: generateCalendarType) => {
    const brandId = brand?.id;
    if (!brandId) {
      setError("No brand selected to update");
      return;
    }
    const projectDetails = calendarState?.calendarProject;
    if (!projectDetails) {
      setError("No project selected to update");
      return;
    }

    try {
      setLoading(true);
      const res = await generateCalendarApi(request).unwrap();
      setLoading(false);
      console.log(res);
      if (res.calendar) {
        await createCalendarProject({
          brandId,
          projectDetails,
          generatedCalendar: res.calendar?.result?.posts ?? res.calendar,
        });
        dispatch(
          setGeneratedCalendarContent(
            res.calendar?.result?.posts ?? res.calendar,
          ),
        );
        navigate("/projects/content/calendar");
      } else {
        setError("Failed to generate calendar");
      }
    } catch (err: any) {
      console.log(err);
      setError("Failed to generate calendar");
      setLoading(false);
    }
  };

  // Return statement
  return {
    generateCalendar,
    loading,
    success,
    error,
  };
}
