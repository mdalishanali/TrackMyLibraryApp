import { formatDate } from '@/utils/format';

/**
 * What an Inactive student's card shows in place of payment badges.
 *
 * Overdue days and dues mean nothing for an ex-member, so the card says when
 * they left instead. Students deactivated before `inActiveOn` was recorded have
 * no date, and get the bare word.
 */
export const getInactiveSinceLabel = (inActiveOn?: string | null): string => {
  const date = formatDate(inActiveOn);

  return date === '—' ? 'INACTIVE' : `INACTIVE SINCE ${date.toUpperCase()}`;
};
