import { type ReactNode } from "react";
import Images from "../pages/Images/Images";
import Favourites from "../pages/Favourites/Favourites";
import NotFound from "../pages/NotFound/NotFound";

interface publicRoute {
  id: number;
  path: string;
  element: ReactNode;
}

export const publicRoutes: publicRoute[] = [
  { id: 1, path: "/Images", element: <Images /> },
  { id: 2, path: "/Favourites", element: <Favourites /> },
  { id: 3, path: "*", element: <NotFound /> },
];
