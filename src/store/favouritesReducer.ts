import SessionService from "../services/StorageService";
import { type Prod } from "../types/prod";

const TOGGLE_FAVOURITE = "TOGGLE_FAVOURITE" as const;

interface FavouritesState {
  items: Prod[];
}

interface ToggleFavouriteAction {
  type: typeof TOGGLE_FAVOURITE;
  payload: Prod;
}

const loadData = (): Prod[] => {
  try {
    const saved = SessionService.get<string>("favourites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState: FavouritesState = {
  items: loadData(),
};

const favouritesReducer = (
  state = initialState,
  action: ToggleFavouriteAction,
): FavouritesState => {
  switch (action.type) {
    case TOGGLE_FAVOURITE: {
      const itemExists = state.items.some(
        (item) => item.id === action.payload.id,
      );

      let newItems: Prod[];

      if (itemExists) {
        newItems = state.items.filter((item) => item.id !== action.payload.id);
      } else {
        newItems = [...state.items, action.payload];
      }

      SessionService.set<string>("favourites", JSON.stringify(newItems));

      return {
        ...state,
        items: newItems,
      };
    }

    default:
      return state;
  }
};

export const toggleFavourite = (product: Prod): ToggleFavouriteAction => ({
  type: TOGGLE_FAVOURITE,
  payload: product,
});

export default favouritesReducer;
