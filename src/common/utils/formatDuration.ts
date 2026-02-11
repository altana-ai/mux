/**
 * Human-friendly duration formatting with adaptive precision:
 *   - < 1s  → "Xms"
 *   - < 10s → "X.Xs"  (one decimal for short durations)
 *   - < 1m  → "Xs"
 *   - ≥ 1m  → "Xm Ys"
 *
 * Used by stats displays and init messages. Tool-call display uses a separate
 * compact formatter in toolUtils.tsx (no seconds component, adds hours tier).
 */
export function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  if (ms < 10000) return `${(ms / 1000).toFixed(1)}s`;
  if (ms < 60000) return `${Math.round(ms / 1000)}s`;
  const mins = Math.floor(ms / 60000);
  const secs = Math.round((ms % 60000) / 1000);
  return `${mins}m ${secs}s`;
}
