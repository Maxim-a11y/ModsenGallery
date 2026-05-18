import { legacy_createStore as createStore } from "redux";
import favoritesReducer from "./favouritesReducer";

export const store = createStore(favoritesReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
