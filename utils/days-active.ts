const MS_PER_DAY = 24 * 60 * 60 * 1000;

const toTime = (value?: string | null) => {
  if (!value) return null;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? null : time;
};

/**
 * Whole days from joining to leaving, or to now while still a member; 0 for future
 * or missing dates (DAYS ACTIVE chip). Pass `leftOn` only for an inactive student,
 * so the count stops on the day they left instead of growing forever.
 */
export const getDaysActive = (joiningDate?: string | null, now: Date = new Date(), leftOn?: string | null) => {
  const joined = toTime(joiningDate);
  if (joined === null) return 0;
  const until = toTime(leftOn) ?? now.getTime();
  return Math.max(0, Math.floor((until - joined) / MS_PER_DAY));
};
