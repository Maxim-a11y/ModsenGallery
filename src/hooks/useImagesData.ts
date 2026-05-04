import { useState, useEffect, useRef } from "react";
import ImageService from "../services/ImageService";
import { useFetching } from "./useFetching";
import type { Prod } from "../utils/prod";

interface data {
  prods: Prod[];
  totalPages: number;
}

export const useImagesData = () => {
  const cache = useRef<Record<string, data>>({});

  const [prods, setProds] = useState<Prod[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortType, setSortType] = useState<string>("name");
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);

  const [fetchProds, isLoading, error] = useFetching(async () => {
    const cacheKey = `${searchQuery}-${sortType}-${page}`;

    if (cache.current[cacheKey]) {
      const cached = cache.current[cacheKey];
      setProds(cached.prods);
      setTotalPages(cached.totalPages);
      return;
    }

    const response = await ImageService.getAll({
      searchQuery,
      sortType,
      page,
    });

    const calculatedTotalPages = Number(response.total_pages);

    cache.current[cacheKey] = {
      prods: response.data,
      totalPages: calculatedTotalPages,
    };

    setProds(response.data);
    setTotalPages(calculatedTotalPages);
  });

  useEffect(() => {
    fetchProds();
  }, [searchQuery, sortType, page]);

  return {
    prods,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    sortType,
    setSortType,
    page,
    setPage,
    totalPages,
  };
};
