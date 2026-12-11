import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { pillarType, pillarInfoType } from "../../types/pillarType";
import { pillarLocalStorage } from "../../localstorage/pillar.localstorage";

type PillarState = {
  pillar: pillarType | null;
  pillarInfo: pillarInfoType[];
  selectedPillars: pillarInfoType[];
};

const initialState: PillarState = {
  pillar: null,
  pillarInfo: pillarLocalStorage() ?? [],
  selectedPillars: [],
};

export const pillarSlice = createSlice({
  name: "pillar",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setPillarContent: (state, action: PayloadAction<pillarInfoType[]>) => {
      if (state.pillar) {
        state.pillar.pillarInfo = action.payload;
      }
    },
    addPillarContent: (state, action: PayloadAction<pillarInfoType>) => {
      if (state.pillar) {
        if (!state.pillar.pillarInfo) {
          state.pillar.pillarInfo = [];
        }
        state.pillar.pillarInfo.push(action.payload);
      }
    },
    deletePillarContent: (state, action: PayloadAction<pillarInfoType>) => {
      if (state.pillar?.pillarInfo) {
        state.pillar.pillarInfo = state.pillar.pillarInfo.filter(
          (p) => p.pillarTitle !== action.payload.pillarTitle,
        );
      }
    },
    setPillar: (state, action: PayloadAction<pillarType | null>) => {
      state.pillar = action.payload;
    },
    setPillarInfo: (state, action: PayloadAction<pillarInfoType[]>) => {
      state.pillarInfo = action.payload;
      localStorage.setItem("pillar", JSON.stringify(action.payload));
    },
    toggleSelectPillar: (state, action: PayloadAction<pillarInfoType>) => {
      const exists = state.selectedPillars.some(
        (p) => p.pillarTitle === action.payload.pillarTitle,
      );
      if (exists) {
        state.selectedPillars = state.selectedPillars.filter(
          (p) => p.pillarTitle !== action.payload.pillarTitle,
        );
      } else {
        state.selectedPillars.push(action.payload);
      }
    },
  },
});

export const {
  setPillarContent,
  addPillarContent,
  deletePillarContent,
  setPillar,
  setPillarInfo,
  toggleSelectPillar,
} = pillarSlice.actions;

export default pillarSlice.reducer;
