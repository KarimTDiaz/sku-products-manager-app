import { useEffect } from 'react';
import type { RefetchCollection } from '@/api';

/** Polling should use silent refetch so the list does not flip to loading on every tick. */
export const usePollingData = (shouldPoll: boolean, refetch: RefetchCollection) => {
  useEffect(() => {
    if (!shouldPoll) return;
    const intervalId = setInterval(() => {
      refetch({ silent: true });
    }, 1500);
    return () => clearInterval(intervalId);
  }, [shouldPoll, refetch]);
};
