import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavourite } from "../store/favouritesReducer";
import { type Prod } from "../types/prod";

export const useFavourite = () => {
  const dispatch = useAppDispatch();
  const favouriteItems = useAppSelector((state) => state.items);

  const isFavourite = (id: number) =>
    favouriteItems.some((item) => item.id === id);

  const toggle = (prod: Prod) => {
    dispatch(toggleFavourite(prod));
  };

  return { isFavourite, toggle };
};
