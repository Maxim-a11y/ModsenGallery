import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./slices/favouritesSlice";

export const store = configureStore({
  reducer: {
    favourites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
