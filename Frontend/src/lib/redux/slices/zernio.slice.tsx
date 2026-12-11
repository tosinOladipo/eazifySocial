import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ZernioIdType } from "../../types/zernio.type";

interface ZernioIdStateType {
  zernioId: ZernioIdType | null;
}

const initialState: ZernioIdStateType = {
  zernioId: null,
};

export const zernioSlice = createSlice({
  name: "zernio",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setZernioId: (state, action: PayloadAction<ZernioIdType>) => {
      state.zernioId = action.payload;
    },
  },
});

export const { setZernioId } = zernioSlice.actions;

export default zernioSlice.reducer;
