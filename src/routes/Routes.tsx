import React from "react";
import Images from "../pages/Images/Images";
import Favourites from "../pages/Favourites/Favourites";
import NotFound from "../pages/NotFound/NotFound";

interface publicRoute {
  path: string;
  element: React.ReactNode;
}

export const publicRoutes: publicRoute[] = [
  { path: "/Images", element: <Images /> },
  { path: "/Favourites", element: <Favourites /> },
  { path: "/NotFound", element: <NotFound /> },
];
