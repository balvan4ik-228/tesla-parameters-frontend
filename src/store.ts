import { configureStore, createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

export interface TeslaDriver {
  id: number;
  login: string;
  fullName: string;
  isModerator: boolean;
}

export interface TeslaCurrentRange {
  minCurrent: number;
  maxCurrent: number;
}

const defaultRange: TeslaCurrentRange = { minCurrent: 0, maxCurrent: 60 };

const initialState = {
  driver: null as TeslaDriver | null,
  driverRequest: false,
  parameterRequests: 0,
  currentRange: defaultRange,
  appliedCurrentRange: defaultRange,
};

const teslaSlice = createSlice({
  name: 'tesla',
  initialState,
  reducers: {
    setTeslaDriver(state, action: PayloadAction<TeslaDriver>) {
      state.driver = action.payload;
    },
    clearTeslaDriver(state) {
      state.driver = null;
      state.currentRange = defaultRange;
      state.appliedCurrentRange = defaultRange;
    },
    setDriverRequest(state, action: PayloadAction<boolean>) {
      state.driverRequest = action.payload;
    },
    setTeslaCurrentRange(state, action: PayloadAction<TeslaCurrentRange>) {
      state.currentRange = action.payload;
    },
    applyTeslaCurrentRange(state) {
      state.appliedCurrentRange = { ...state.currentRange };
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(isPending, (state) => { state.parameterRequests += 1; })
      .addMatcher(isFulfilled, (state) => { state.parameterRequests -= 1; })
      .addMatcher(isRejected, (state) => { state.parameterRequests -= 1; });
  },
});

export const {
  setTeslaDriver, clearTeslaDriver, setDriverRequest,
  setTeslaCurrentRange, applyTeslaCurrentRange,
} = teslaSlice.actions;

export const store = configureStore({ reducer: { tesla: teslaSlice.reducer } });

export type RootState = ReturnType<typeof store.getState>;
export const useTeslaDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useTeslaSelector = useSelector.withTypes<RootState>();
