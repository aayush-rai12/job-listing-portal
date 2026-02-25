import { useEffect, useCallback, useRef, useState } from 'react';

export function useInfiniteScroll(isEnabled: boolean, totalCount: number) {
  const [displayedCount, setDisplayedCount] = useState(10);
  const observer = useRef<IntersectionObserver | null>(null);

  // Reset displayed count when total count changes (e.g., filtering)
  useEffect(() => {
    setDisplayedCount(10);
  }, [totalCount]);

  const hasMore = displayedCount < totalCount;

  const sentinelRef = useCallback(
    (node: HTMLElement | null) => {
      if (!isEnabled || !hasMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setDisplayedCount((prev) => prev + 10);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isEnabled, hasMore]
  );

  return {
    displayedCount,
    setDisplayedCount,
    sentinelRef,
  };
}
