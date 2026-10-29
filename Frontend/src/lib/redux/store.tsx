import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../redux/api-slices/apislice";
import authReducer from "../redux/slices/auth.slice";
import brandReducer from "../redux/slices/brand.slice";
import progressReducer from "../redux/slices/progress.slice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    brand: brandReducer,
    progress: progressReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      apiSlice.middleware,
    ),
  devTools: true,
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
