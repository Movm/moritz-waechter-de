import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

/**
 * Beim Vorrendern und beim ersten Abgleich im Browser false, danach true.
 * Für Werte, die nur der Browser kennt und die sonst vom fertigen HTML abweichen.
 */
export const useHydrated = (): boolean =>
  useSyncExternalStore(subscribe, () => true, () => false);
