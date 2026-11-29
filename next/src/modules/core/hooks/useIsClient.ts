import { useSyncExternalStore } from 'react'

function subscribeToNothing() {
  return () => {}
}

export function useIsClient() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )
}
