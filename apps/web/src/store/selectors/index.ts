import type { RootState } from "../store";

export const selectAuth = (state: RootState) => state.auth;
export const selectTrips = (state: RootState) => state.trips;
export const selectConnections = (state: RootState) => state.connections;
export const selectMessages = (state: RootState) => state.messages;
export const selectSafety = (state: RootState) => state.safety;
export const selectDining = (state: RootState) => state.dining;