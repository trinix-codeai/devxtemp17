import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppTrip } from "@/types/domain";

type TripsState = {
  userTrips: AppTrip[];
  currentTrip: AppTrip | null;
  matches: Array<Record<string, unknown>>;
  loading: boolean;
};

const initialState: TripsState = {
  userTrips: [],
  currentTrip: null,
  matches: [],
  loading: false
};

const tripsSlice = createSlice({
  name: "trips",
  initialState,
  reducers: {
    setTrips(state, action: PayloadAction<AppTrip[]>) {
      state.userTrips = action.payload;
    },
    setCurrentTrip(state, action: PayloadAction<AppTrip | null>) {
      state.currentTrip = action.payload;
    },
    setMatches(state, action: PayloadAction<Array<Record<string, unknown>>>) {
      state.matches = action.payload;
    },
    addTrip(state, action: PayloadAction<AppTrip>) {
      state.userTrips.unshift(action.payload);
    },
    updateTrip(state, action: PayloadAction<AppTrip>) {
      state.userTrips = state.userTrips.map((trip) => (trip.id === action.payload.id ? action.payload : trip));
      if (state.currentTrip?.id === action.payload.id) {
        state.currentTrip = action.payload;
      }
    },
    removeTrip(state, action: PayloadAction<string>) {
      state.userTrips = state.userTrips.filter((trip) => trip.id !== action.payload);
      if (state.currentTrip?.id === action.payload) {
        state.currentTrip = null;
      }
    }
  }
});

export const { setTrips, setCurrentTrip, setMatches, addTrip, updateTrip, removeTrip } = tripsSlice.actions;
export const tripsReducer = tripsSlice.reducer;