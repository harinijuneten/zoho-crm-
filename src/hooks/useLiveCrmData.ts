import { useCallback, useEffect, useState } from 'react';
import { CrmDashboardSnapshot, CrmDataSource } from '../types/crm';
import { crmDataSource } from '../services/crmDataSource';

interface UseLiveCrmDataResult {
  snapshot: CrmDashboardSnapshot | null;
  isLive: boolean;
  setIsLive: (live: boolean) => void;
  changedIds: string[];
  refreshNow: () => Promise<void>;
  toggleTaskCompletion: (taskId: string) => void;
}

export function useLiveCrmData(
  source: CrmDataSource = crmDataSource,
  intervalMs = 4500
): UseLiveCrmDataResult {
  const [snapshot, setSnapshot] = useState<CrmDashboardSnapshot | null>(null);
  const [isLive, setIsLive] = useState(true);
  const [changedIds, setChangedIds] = useState<string[]>([]);

  const refreshNow = useCallback(async () => {
    const next = await source.getSnapshot();
    setSnapshot(next);
  }, [source]);

  useEffect(() => {
    void refreshNow();
  }, [refreshNow]);

  useEffect(() => {
    if (!isLive) return;

    let clearHighlightTimer: number | undefined;
    const unsubscribe = source.subscribe((nextSnapshot, updatedKeys) => {
      setSnapshot(nextSnapshot);
      setChangedIds(updatedKeys);

      if (clearHighlightTimer) {
        window.clearTimeout(clearHighlightTimer);
      }
      clearHighlightTimer = window.setTimeout(() => {
        setChangedIds([]);
      }, 1400);
    }, intervalMs);

    return () => {
      unsubscribe();
      if (clearHighlightTimer) {
        window.clearTimeout(clearHighlightTimer);
      }
    };
  }, [source, isLive, intervalMs]);

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setSnapshot((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        ),
      };
    });
  }, []);

  return {
    snapshot,
    isLive,
    setIsLive,
    changedIds,
    refreshNow,
    toggleTaskCompletion,
  };
}
