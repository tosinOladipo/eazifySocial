import { apiSlice } from "./apislice";

const ZERNIO_URL = "/zernio";

export const zernioApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createZernioProfileApi: builder.mutation({
      query: (data) => ({
        url: `${ZERNIO_URL}/create-profile`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Zernio"],
    }),

    getZernioProfileApi: builder.query({
      query: (username: string) => ({
        url: `${ZERNIO_URL}/get-profile/${username}`,
        method: "GET",
      }),
      providesTags: ["Zernio"],
    }),
  }),
});

export const {
  useCreateZernioProfileApiMutation,
  useGetZernioProfileApiQuery,
} = zernioApiSlice;
