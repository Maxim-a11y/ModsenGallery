import type { ReactNode } from "react";

export interface socialLink {
  id: number;
  icon: ReactNode;
  url: string;
}

export interface NavLink {
  id: number;
  label: string;
  url: string;
}

export interface FooterSection {
  id: number;
  title: string;
  links: NavLink[];
}
