import { apiSlice } from "./apislice";

const PROJECT_URL = "/project/brand";

export const projectApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addCalendarProjectApi: builder.mutation({
      query: (data) => ({
        url: `${PROJECT_URL}/create`,
        method: "POST",
        body: data,
      }),
    }),
    getProjectApi: builder.query({
      query: (brandId: string) => ({
        url: `${PROJECT_URL}/${brandId}`,
        method: "GET",
      }),
      providesTags: ["Project"],
    }),
  }),
});

export const { useAddCalendarProjectApiMutation, useGetProjectApiQuery } =
  projectApiSlice;
