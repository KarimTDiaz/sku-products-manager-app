import { useEffect } from 'react';

export const usePollingData = (shouldPoll: boolean, refetch: () => void) => {
  useEffect(() => {
    if (!shouldPoll) return;
    const intervalId = setInterval(() => {
      refetch();
    }, 1000);
    return () => clearInterval(intervalId);
  }, [shouldPoll, refetch]);
};
