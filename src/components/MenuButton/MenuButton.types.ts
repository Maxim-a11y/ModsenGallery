import type { ReactNode } from "react";

export interface MenuButtonProps {
  id: number;
  title: string;
  link: string;
  svg: ReactNode;
  svgActive: ReactNode;
  active?: boolean;
}
