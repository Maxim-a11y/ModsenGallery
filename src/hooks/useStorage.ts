import { useState, useEffect } from "react";
import StorageService from "../services/StorageService";

export function useStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    const saved = StorageService.get<T>(key);
    return saved !== null ? saved : initialValue;
  });

  useEffect(() => {
    StorageService.set<T>(key, state);
  }, [key, state]);

  return [state, setState] as const;
}
