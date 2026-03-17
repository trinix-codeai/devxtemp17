import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Connection = {
  id: string;
  status: string;
  fromUserId: string;
  toUserId: string;
};

type ConnectionsState = {
  connections: Connection[];
  pending: Connection[];
  loading: boolean;
};

const initialState: ConnectionsState = {
  connections: [],
  pending: [],
  loading: false
};

const connectionsSlice = createSlice({
  name: "connections",
  initialState,
  reducers: {
    setConnections(state, action: PayloadAction<Connection[]>) {
      state.connections = action.payload;
    },
    setPending(state, action: PayloadAction<Connection[]>) {
      state.pending = action.payload;
    },
    addConnection(state, action: PayloadAction<Connection>) {
      state.connections.unshift(action.payload);
      if (action.payload.status === "PENDING") {
        state.pending.unshift(action.payload);
      }
    },
    updateConnection(state, action: PayloadAction<Connection>) {
      state.connections = state.connections.map((connection) =>
        connection.id === action.payload.id ? action.payload : connection
      );
      state.pending = state.pending.map((connection) =>
        connection.id === action.payload.id ? action.payload : connection
      );
    },
    removeConnection(state, action: PayloadAction<string>) {
      state.connections = state.connections.filter((connection) => connection.id !== action.payload);
      state.pending = state.pending.filter((connection) => connection.id !== action.payload);
    }
  }
});

export const { setConnections, setPending, addConnection, updateConnection, removeConnection } =
  connectionsSlice.actions;
export const connectionsReducer = connectionsSlice.reducer;