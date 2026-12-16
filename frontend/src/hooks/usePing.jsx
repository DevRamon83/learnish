import { useEffect, useState } from "react";
import fetchPing from "../api/handlers/fetchPing";

export const usePing = () => {
  const [isAwake, setIsAwake] = useState(null);

  useEffect(() => {
    let timeoutId;
    let controller;

    const fetch = async () => {
      controller = new AbortController();
      const response = await fetchPing(controller.signal);
      if (controller.signal.aborted) return;
      if (response.error) {
        timeoutId = setTimeout(fetch, 15000);
        setIsAwake(false);
      } else {
        setIsAwake(true);
      }
    };

    fetch();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, []);

  return isAwake;
};
