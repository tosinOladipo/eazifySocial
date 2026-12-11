import { apiSlice } from "./apislice";

const PILLAR_URL = "/pillars";
const PILLAR_AI_URL = "/ai";

export const pillarApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPillarApi: builder.mutation({
      query: ({ brandId, ...data }) => ({
        url: `${PILLAR_URL}/brand/${brandId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Pillar"],
    }),

    addPillarApi: builder.mutation({
      query: ({ brandId, ...data }) => ({
        url: `${PILLAR_URL}/brand/${brandId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Pillar"],
    }),

    generatePillarApi: builder.mutation({
      query: (data) => ({
        url: `${PILLAR_AI_URL}/pillars`,
        method: "POST",
        body: data,
      }),
    }),
    getBrandPillarsApi: builder.query({
      query: (brandId: string) => ({
        url: `${PILLAR_URL}/brand/${brandId}`,
        method: "GET",
      }),
      providesTags: ["Pillar"],
    }),
  }),
});

export const {
  useCreatePillarApiMutation,
  useAddPillarApiMutation,
  useGetBrandPillarsApiQuery,
  useGeneratePillarApiMutation,
} = pillarApiSlice;
