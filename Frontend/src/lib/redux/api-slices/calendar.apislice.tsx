import { apiSlice } from "./apislice";

const CALENDAR_AI_URL = "/ai";

export const calendarApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    generateCalendarApi: builder.mutation({
      query: (data) => ({
        url: `${CALENDAR_AI_URL}/calendar`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useGenerateCalendarApiMutation } = calendarApiSlice;
