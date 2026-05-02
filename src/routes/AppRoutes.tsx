import { Route, Routes, Navigate } from "react-router-dom";
import { publicRoutes } from "./Routes";
import Layout from "../components/Layout/Layout";
import type { FC } from "react";

const AppRoutes: FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/Images" replace />} />
        {publicRoutes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
