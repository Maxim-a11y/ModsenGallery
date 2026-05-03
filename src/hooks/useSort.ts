import { useMemo } from "react";
import { type Prod } from "../utils/Prod";

export const useSort = (prods: Prod[], sortType: keyof Prod | ""): Prod[] => {
  const sortedProds = useMemo(() => {
    if (sortType) {
      return [...prods].sort((a, b) => {
        if (
          typeof a[sortType] === "string" &&
          typeof b[sortType] === "string"
        ) {
          return a[sortType].localeCompare(b[sortType]);
        }

        return 0;
      });
    }

    return prods;
  }, [sortType, prods]);

  return sortedProds;
};
