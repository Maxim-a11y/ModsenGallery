import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavourite } from "../store/slices/favouritesSlice";
import { type Prod } from "../utils/Prod";

export const useFavourite = () => {
  const dispatch = useAppDispatch();
  const favouriteItems = useAppSelector((state) => state.favourites.items);

  const isFavourite = (id: number) =>
    favouriteItems.some((item) => item.id === id);

  const toggle = (prod: Prod) => {
    dispatch(toggleFavourite(prod));
  };

  return { isFavourite, toggle };
};
