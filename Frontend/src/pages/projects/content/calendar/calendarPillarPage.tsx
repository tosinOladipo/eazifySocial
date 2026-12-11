import { useSelector } from "react-redux";
import CalendarContentPillars from "../../../../components/calendar/calendarContentPillars";
import { useCalendarHook } from "../../../../lib/hooks/calendar";
import type { RootState } from "../../../../lib/redux/store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CalendarPillarPage = () => {
  //All states imports
  const { brand } = useSelector((state: RootState) => state.brand);
  const calendarState = useSelector((state: RootState) => state.calendar);
  const pillarState = useSelector((state: RootState) => state.pillar);
  const { calendarProject } = useSelector((state: RootState) => state.calendar);

  const navigate = useNavigate();

  useEffect(() => {
    if (!calendarProject?.projectName) {
      navigate("/projects/content/calendar");
    }
  }, [calendarProject?.projectName, navigate]);

  const { generateCalendar, loading, success, error } = useCalendarHook();

  const handleGenerateCalendar = async (e: React.MouseEvent) => {
    e.preventDefault();
    const brandInfo = brand?.brandInfo;
    const calendarInfo = calendarState?.calendarDetails;
    const copySettings = calendarState?.calendarCopySettings;
    const contentPillars = pillarState?.selectedPillars;
    if (
      !brandInfo ||
      !calendarInfo ||
      !copySettings ||
      !contentPillars?.length
    ) {
      return;
    }
    await generateCalendar({
      brandInfo,
      calendarInfo,
      copySettings,
      contentPillars,
    });
  };

  return (
    <main className="flex flex-col gap-4">
      <CalendarContentPillars />
      <h1>Hello</h1>
      <button
        className="bg-red-500 text-white"
        onClick={handleGenerateCalendar}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </main>
  );
};

export default CalendarPillarPage;
