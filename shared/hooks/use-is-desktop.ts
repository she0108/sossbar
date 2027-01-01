import { useSyncExternalStore } from 'react';

/** Tailwind `lg` 브레이크포인트와 같은 값 */
const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

const subscribe = (onStoreChange: () => void) => {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
};

/** 데스크톱 폭인지 여부를 반환한다. SSR과 hydration 중에는 `false`를 반환한다. */
export const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_MEDIA_QUERY).matches,
    () => false,
  );
