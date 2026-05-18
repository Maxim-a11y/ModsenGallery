import type { MenuButtonProps } from "../MenuButton/MenuButton.types";
import GalleryIcon from "../Icons/GalleryIcon/GalleryIcon";
import { FavoriteIconEmpty } from "../Icons/FavouriteIcon/FavouriteIcon";

export const nav: MenuButtonProps[] = [
  {
    id: 1,
    title: "Images",
    link: "/Images",
    svg: <GalleryIcon isActive={false} />,
    svgActive: <GalleryIcon isActive={true} />,
  },
  {
    id: 2,
    title: "Favourites",
    link: "/Favourites",
    svg: <FavoriteIconEmpty isActive={false} />,
    svgActive: <FavoriteIconEmpty isActive={true} />,
  },
];
