import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  BrandKitType,
  BrandInfoType,
  BrandType,
} from "../../types/brandTtype";
import { brandLocalStorage } from "../../localstorage/brand.localstorage";

type BrandState = {
  brand: BrandType | null;
  brandInfo: BrandInfoType | null;
  brandKit: BrandKitType | null;
};

const initialState: BrandState = {
  brand: brandLocalStorage() || null,
  brandInfo: null,
  brandKit: null,
};

export const brandSlice = createSlice({
  name: "brand",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setBrand: (state, action: PayloadAction<BrandType>) => {
      state.brand = action.payload;
      localStorage.setItem("brand", JSON.stringify(action.payload));
    },
    setBrandInfo: (state, action: PayloadAction<BrandInfoType>) => {
      state.brandInfo = action.payload;
    },
    setBrandKit: (state, action: PayloadAction<BrandKitType>) => {
      state.brandKit = action.payload;
    },
  },
});

export const { setBrand, setBrandInfo, setBrandKit } = brandSlice.actions;

export default brandSlice.reducer;
