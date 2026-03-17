import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type DiningEvent = {
  id: string;
  destination: string;
  dateTime: string;
  status: string;
};

type DiningState = {
  events: DiningEvent[];
  currentEvent: DiningEvent | null;
  myEvents: DiningEvent[];
};

const initialState: DiningState = {
  events: [],
  currentEvent: null,
  myEvents: []
};

const diningSlice = createSlice({
  name: "dining",
  initialState,
  reducers: {
    setEvents(state, action: PayloadAction<DiningEvent[]>) {
      state.events = action.payload;
    },
    setCurrentEvent(state, action: PayloadAction<DiningEvent | null>) {
      state.currentEvent = action.payload;
    },
    setMyEvents(state, action: PayloadAction<DiningEvent[]>) {
      state.myEvents = action.payload;
    },
    addEvent(state, action: PayloadAction<DiningEvent>) {
      state.events.unshift(action.payload);
    },
    updateEvent(state, action: PayloadAction<DiningEvent>) {
      state.events = state.events.map((event) => (event.id === action.payload.id ? action.payload : event));
      state.myEvents = state.myEvents.map((event) => (event.id === action.payload.id ? action.payload : event));
      if (state.currentEvent?.id === action.payload.id) {
        state.currentEvent = action.payload;
      }
    }
  }
});

export const { setEvents, setCurrentEvent, setMyEvents, addEvent, updateEvent } = diningSlice.actions;
export const diningReducer = diningSlice.reducer;