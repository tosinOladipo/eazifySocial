import { createSlice } from "@reduxjs/toolkit";

type ProgressState = {
  brandProgress: number | null;
  pillarProgress: number | null;
  reset: boolean;
};

const initialState: ProgressState = {
  brandProgress: 0,
  pillarProgress: 1,
  reset: false,
};

export const progressSlice = createSlice({
  name: "progress",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setBrandProgress: (state) => {
      state.brandProgress += 1;
    },
    setPillarProgress: (state) => {
      state.pillarProgress += 1;
    },
    resetBrandProgress: (state) => {
      state.brandProgress = 0;
    },
    resetPillarProgress: (state) => {
      state.pillarProgress = 0;
    },
  },
});

export const { setBrandProgress, setPillarProgress, resetBrandProgress } =
  progressSlice.actions;

export default progressSlice.reducer;
