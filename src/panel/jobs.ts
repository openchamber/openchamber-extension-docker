// What a toast says when a slow job of this panel ends well. Quick container
// actions say nothing: the row already shows the new state.
import { reclaimedBytes } from '../service/parse.ts';
import { formatDisk } from '../shared/format.ts';
import { t } from '../shared/i18n.ts';
import type { Job } from '../shared/types.ts';

const STACK_DONE: Record<string, (name: string) => string> = {
  up: (name) => t('jobs.stackUp', '{name} is up', { name }),
  start: (name) => t('jobs.stackUp', '{name} is up', { name }),
  down: (name) => t('jobs.stackDown', '{name} is down', { name }),
  stop: (name) => t('jobs.stackStopped', 'Stopped {name}', { name }),
  restart: (name) => t('jobs.stackRestarted', 'Restarted {name}', { name }),
};

export const doneMessage = (job: Job): string | null => {
  switch (job.kind) {
    case 'pull':
      return t('jobs.pulled', 'Pulled {name}', { name: job.target });
    case 'prune': {
      const freed = reclaimedBytes(job.output);
      return freed && freed > 0
        ? t('jobs.freed', 'Freed {value}', { value: formatDisk(freed) })
        : t('jobs.nothingCleaned', 'Nothing needed cleaning');
    }
    case 'stack':
      return STACK_DONE[job.action]?.(job.target) ?? null;
    case 'engine':
      return t('jobs.engineStarted', '{name} started', { name: job.target });
    default:
      return null;
  }
};
