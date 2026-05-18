import type { Prod } from "../../types/prod";
import type { MouseEvent } from "react";

export interface ImageCardProps {
  prod: Prod;
  isFavourite: boolean;
  onToggleFavourite: (e: MouseEvent) => void;
}
