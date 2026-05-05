import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Prod } from "../../utils/prod";

interface FavouritesState {
  items: Prod[];
}

const loadData = (): Prod[] => {
  try {
    const saved = sessionStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState: FavouritesState = {
  items: loadData(),
};

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<Prod>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }

      sessionStorage.setItem("favourites", JSON.stringify(state.items));
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
