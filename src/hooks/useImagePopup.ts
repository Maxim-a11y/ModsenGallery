import { useState } from "react";
import { useFetching } from "./useFetching";
import type { Prod } from "../utils/prod";

export const useImagePopup = (prods: Prod[]) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [changeStep, isStepLoading] = useFetching(async (newIndex: number) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSelectedIndex(newIndex);
  });

  const handleNext = () => {
    if (selectedIndex === prods.length - 1) {
      changeStep(0);
    }

    if (selectedIndex !== null && selectedIndex < prods.length - 1) {
      changeStep(selectedIndex + 1);
    }
  };

  const handlePrev = () => {
    if (selectedIndex === 0) {
      changeStep(prods.length - 1);
    }

    if (selectedIndex !== null && selectedIndex > 0) {
      changeStep(selectedIndex - 1);
    }
  };

  const closePopup = () => setSelectedIndex(null);
  const openPopup = (index: number) => setSelectedIndex(index);

  return {
    isStepLoading,
    handleNext,
    handlePrev,
    openPopup,
    closePopup,
    selectedProd: selectedIndex !== null ? prods[selectedIndex] : null,
  };
};
