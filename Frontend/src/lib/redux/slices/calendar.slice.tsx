import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  calendarContentType,
  calendarDetailType,
  CopySettingsType,
} from "../../types/calendarType";

export type calendarProjectType = {
  projectName: string;
  projectType: string;
};

type CalendarState = {
  calendarProject: calendarProjectType | null;
  calendarDetails: calendarDetailType | null;
  calendarCopySettings: CopySettingsType | null;
  calendarContent: calendarContentType | null;
  generatedCalendarContent: calendarContentType[] | null;
};

const initialState: CalendarState = {
  calendarProject: null,
  calendarDetails: null,
  calendarCopySettings: null,
  calendarContent: null,
  generatedCalendarContent: null,
};

export const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    setCalendarProject: (state, action: PayloadAction<calendarProjectType>) => {
      state.calendarProject = action.payload;
    },
    setCalendarDetails: (state, action: PayloadAction<calendarDetailType>) => {
      state.calendarDetails = action.payload;
    },
    setCalendarCopySettings: (
      state,
      action: PayloadAction<CopySettingsType>,
    ) => {
      state.calendarCopySettings = action.payload;
    },
    setCalendarContent: (state, action: PayloadAction<calendarContentType>) => {
      state.calendarContent = action.payload;
    },
    setGeneratedCalendarContent: (
      state,
      action: PayloadAction<calendarContentType[]>,
    ) => {
      state.generatedCalendarContent = action.payload;
    },
    clearCalendar: (state) => {
      state.calendarProject = null;
      state.calendarContent = null;
      state.generatedCalendarContent = null;
    },
  },
});

export const {
  setCalendarProject,
  setCalendarDetails,
  setCalendarCopySettings,
  setCalendarContent,
  setGeneratedCalendarContent,
  clearCalendar,
} = calendarSlice.actions;

export default calendarSlice.reducer;
