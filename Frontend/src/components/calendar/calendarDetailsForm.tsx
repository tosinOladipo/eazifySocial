import { useEffect, useState } from "react";
import type {
  calendarDetailType,
  CopySettingsType,
} from "../../lib/types/calendarType";
import { postFreq } from "../../lib/data/calendarNav";
import { useDispatch } from "react-redux";
import {
  setCalendarCopySettings,
  setCalendarDetails,
} from "../../lib/redux/slices/calendar.slice";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import { useNavigate } from "react-router-dom";

const CalendarDetailsForm = () => {
  const navigate = useNavigate();
  const { calendarProject } = useSelector((state: RootState) => state.calendar);

  useEffect(() => {
    if (!calendarProject?.projectName) {
      navigate("/projects/content/calendar");
    }
  }, [calendarProject?.projectName, navigate]);

  const dispatch = useDispatch();
  const [details, setDetails] = useState<calendarDetailType>({
    year: new Date().getFullYear(),
    month: new Date().toLocaleString("default", { month: "long" }),
    frequency: 0,
    static: 0,
    carousels: 0,
    reels: 0,
    tone: "professional",
  });

  const [settings, setSettings] = useState<CopySettingsType>({
    headlineWordCount: 20,
    bodyWordCount: 30,
    captionWordCount: 50,
  });
  const [sumError, setSumError] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log(details);
    const sum = details.static + details.carousels + details.reels;
    if (sum !== details.frequency) {
      setSumError(true);
      return;
    }
    setSumError(false);
    console.log(details);
    dispatch(setCalendarDetails(details));
    dispatch(setCalendarCopySettings(settings));
    navigate("/projects/content/calendar/pillars");
  };

  return (
    <section className="flex flex-col gap-4 w-[50%]">
      <select
        className="border border-gray-300 rounded-md p-2"
        name="frequency"
        id="frequency"
        onChange={(e) =>
          setDetails((prev) => ({
            ...prev,
            frequency: Number(e.target.value),
          }))
        }
      >
        <option>Select number of posts</option>
        {postFreq.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <input
        className="border border-gray-300 rounded-md p-2"
        type="number"
        name="staticPost"
        id="staticPost"
        value={details.static}
        onChange={(e) =>
          setDetails((prev) => ({
            ...prev,
            static: Number(e.target.value),
          }))
        }
        placeholder="Number of static posts"
      />

      <input
        className="border border-gray-300 rounded-md p-2"
        type="number"
        name="reelsPost"
        id="reelsPost"
        value={details.reels}
        onChange={(e) =>
          setDetails((prev) => ({
            ...prev,
            reels: Number(e.target.value),
          }))
        }
        placeholder="Number of reels posts"
      />

      <input
        className="border border-gray-300 rounded-md p-2"
        type="number"
        name="carouselPost"
        id="carouselPost"
        value={details.carousels}
        onChange={(e) =>
          setDetails((prev) => ({
            ...prev,
            carousels: Number(e.target.value),
          }))
        }
        placeholder="Number of carousel posts"
      />

      <button className="py-2 bg-blue-300 text-white" onClick={handleSubmit}>
        {" "}
        Next
      </button>
    </section>
  );
};

export default CalendarDetailsForm;
