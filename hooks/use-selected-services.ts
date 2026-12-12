'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { SalonService } from '@/lib/salon-data';

const STORAGE_KEY = 'eclipz_selected_services_v1';
const EMPTY_ARRAY: string[] = [];

let memoryIds: string[] = EMPTY_ARRAY;
let hydrated = false;
const listeners = new Set<() => void>();

function readInitialFromStorage(): string[] {
  if (typeof window === 'undefined') return EMPTY_ARRAY;
  if (hydrated) return memoryIds;
  hydrated = true;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryIds = EMPTY_ARRAY;
      return memoryIds;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      memoryIds = parsed;
      return memoryIds;
    }
  } catch {
    memoryIds = EMPTY_ARRAY;
  }
  return memoryIds;
}

function updateSelectedIds(nextIds: string[]) {
  memoryIds = nextIds;
  hydrated = true;
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // Ignore storage quota errors
    }
  }
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot() {
  return readInitialFromStorage();
}

function getServerSnapshot() {
  return EMPTY_ARRAY;
}

export function useSelectedServices() {
  const selectedServiceIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleServiceId = useCallback((id: string) => {
    const current = readInitialFromStorage();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    updateSelectedIds(next);
  }, []);

  const toggleService = useCallback(
    (service: SalonService) => {
      toggleServiceId(service.id);
    },
    [toggleServiceId]
  );

  const clearServices = useCallback(() => {
    updateSelectedIds(EMPTY_ARRAY);
  }, []);

  return {
    selectedServiceIds,
    toggleServiceId,
    toggleService,
    clearServices,
  };
}
