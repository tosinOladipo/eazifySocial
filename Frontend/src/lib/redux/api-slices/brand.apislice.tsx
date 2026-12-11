import { apiSlice } from "./apislice";

const BRAND_URL = "/brands";
const BRAND_AI_URL = "/ai";

export const brandApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createBrandApi: builder.mutation({
      query: (data) => ({
        url: `${BRAND_URL}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    uploadLogoApi: builder.mutation({
      query: (data: FormData) => ({
        url: `${BRAND_URL}/logo`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    editBrandApi: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `${BRAND_URL}/brandInfo/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    updateBrandKitLogoApi: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `${BRAND_URL}/brandKit/logo/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    editBrandKitApi: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `${BRAND_URL}/brandKit/${id}`,
        method: "PUT",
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

    getUserBrandsApi: builder.query({
      query: (userId: string) => ({
        url: `${BRAND_URL}/${userId}`,
        method: "GET",
      }),
      providesTags: ["Brand"],
    }),
  }),
});

export const {
  useCreateBrandApiMutation,
  useUploadLogoApiMutation,
  useEditBrandApiMutation,
  useUpdateBrandKitLogoApiMutation,
  useEditBrandKitApiMutation,
  useGenerateBrandApiMutation,
  useGetUserBrandsApiQuery,
} = brandApiSlice;
