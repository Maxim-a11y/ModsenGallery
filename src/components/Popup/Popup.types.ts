import type { MouseEvent } from "react";
import type { Prod } from "../../types/prod";

export interface PopupProps {
  option: Prod;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  isLoading: boolean;
  isFavourite: boolean;
  onToggleFavourite: (e: MouseEvent) => void;
}
