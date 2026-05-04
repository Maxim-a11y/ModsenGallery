import { useState } from "react";

export const useFetching = <T extends unknown[]>(
  cb: (...args: T) => Promise<void> | void,
) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetching = async (...args: T) => {
    try {
      setIsLoading(true);
      await cb(...args);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Unknown error...");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return [fetching, isLoading, error] as const;
};
