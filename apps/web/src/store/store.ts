import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "./persist-storage";
import { authReducer } from "./slices/auth";
import { uiReducer } from "./slices/ui";
import { tripsReducer } from "./slices/trips";
import { connectionsReducer } from "./slices/connections";
import { messagesReducer } from "./slices/messages";
import { safetyReducer } from "./slices/safety";
import { diningReducer } from "./slices/dining";

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  trips: tripsReducer,
  connections: connectionsReducer,
  messages: messagesReducer,
  safety: safetyReducer,
  dining: diningReducer
});

const persistConfig = {
  key: "sna-root",
  storage,
  whitelist: ["auth", "ui"]
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;