import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type SafetyBuddy = {
  id: string;
  status: string;
  buddyId: string;
};

type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
};

type CheckIn = {
  id: string;
  status: string;
  timestamp: string;
};

type SafetyState = {
  buddies: SafetyBuddy[];
  contacts: EmergencyContact[];
  checkIns: CheckIn[];
};

const initialState: SafetyState = {
  buddies: [],
  contacts: [],
  checkIns: []
};

const safetySlice = createSlice({
  name: "safety",
  initialState,
  reducers: {
    setBuddies(state, action: PayloadAction<SafetyBuddy[]>) {
      state.buddies = action.payload;
    },
    setContacts(state, action: PayloadAction<EmergencyContact[]>) {
      state.contacts = action.payload;
    },
    addCheckIn(state, action: PayloadAction<CheckIn>) {
      state.checkIns.unshift(action.payload);
    },
    updateBuddyStatus(state, action: PayloadAction<{ id: string; status: string }>) {
      state.buddies = state.buddies.map((buddy) =>
        buddy.id === action.payload.id ? { ...buddy, status: action.payload.status } : buddy
      );
    }
  }
});

export const { setBuddies, setContacts, addCheckIn, updateBuddyStatus } = safetySlice.actions;
export const safetyReducer = safetySlice.reducer;