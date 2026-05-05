import { useState, useEffect, useRef } from "react";
import ImageService from "../services/ImageService";
import { useFetching } from "./useFetching";
import type { Prod } from "../utils/prod";
import { useDebounce } from "./useDebounce";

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
  const [limit, setLimit] = useState<number>(9);

  const debouncedSearchQuery = useDebounce(searchQuery, 450);

  const [fetchProds, isLoading, error] = useFetching(async () => {
    const cacheKey = `${debouncedSearchQuery}-${sortType}-${page}`;

    if (cache.current[cacheKey]) {
      const cached = cache.current[cacheKey];
      setProds(cached.prods);
      setTotalPages(cached.totalPages);
      return;
    }

    const response = await ImageService.getAll({
      searchQuery: debouncedSearchQuery,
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
    setLimit(response.limit);
  });

  const changeSearchQuery = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  const changeSortType = (type: string) => {
    setSortType(type);
    setPage(1);
  };

  useEffect(() => {
    fetchProds();
  }, [debouncedSearchQuery, sortType, page]);

  return {
    prods,
    isLoading,
    error,
    limit,
    searchQuery,
    setSearchQuery: changeSearchQuery,
    sortType,
    setSortType: changeSortType,
    page,
    setPage,
    totalPages,
    fetchProds,
  };
};
