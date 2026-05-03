import { type Prod } from "../utils/Prod";
import { useMemo } from "react";

export const useSearch = (prods: Prod[], searchQuery: string): Prod[] => {
  return useMemo(() => {
    if (!searchQuery) return prods;

    return prods.filter((prod) =>
      prod.name.toLowerCase().startsWith(searchQuery.toLowerCase()),
    );
  }, [prods, searchQuery]);
};
