import { apiSlice } from "./apislice";

const AUTH_URL = "/auth";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerApi: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/signup`,
        method: "POST",
        body: data,
      }),
    }),

    login: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/login`,
        method: "POST",
        body: data,
      }),
    }),

    logoutApi: builder.mutation<void, void>({
      query: () => ({
        url: `${AUTH_URL}/logout`,
        method: "POST",
      }),
    }),

    updateUserZernioProfileApi: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/add-zernio-id`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useRegisterApiMutation,
  useLoginMutation,
  useLogoutApiMutation,
  useUpdateUserZernioProfileApiMutation,
} = authApiSlice;
