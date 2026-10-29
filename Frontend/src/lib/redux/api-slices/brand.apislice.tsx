import { apiSlice } from "./apislice";

const BRAND_URL = "/brand";
const BRAND_AI_URL = "/ai";

export const brandApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createBrandApi: builder.mutation({
      query: ({ data, userId }) => ({
        url: `${BRAND_URL}/${userId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    generateBrandApi: builder.mutation({
      query: (data) => ({
        url: `${BRAND_AI_URL}/brand-info`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useCreateBrandApiMutation, useGenerateBrandApiMutation } =
  brandApiSlice;
