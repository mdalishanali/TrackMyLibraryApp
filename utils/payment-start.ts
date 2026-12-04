/**
 * "From" date (YYYY-MM-DD) for a new payment on the student detail screen: the later of
 * the newest payment's end date and the joining date, else today.
 *
 * Reactivation resets joiningDate, so a payment that ended before the student left
 * must not set the start — that would bill the months they were away. A payment still
 * running past the rejoin date is continued from its end, as before.
 */
export const getNextPeriodStart = (
  lastEndDate: string | null | undefined,
  joiningDate: string | null | undefined,
  todayIso: string,
): string => {
  const latestEnd = lastEndDate?.slice(0, 10);
  const joined = joiningDate?.slice(0, 10);
  if (latestEnd && joined && joined > latestEnd) return joined;
  return latestEnd || joined || todayIso;
};

/** One-month period ending the day before the same date next month (10 Jan → 9 Feb). */
export const getPeriodEnd = (startIso: string): string => {
  const end = new Date(startIso.slice(0, 10));
  end.setUTCMonth(end.getUTCMonth() + 1);
  end.setUTCDate(end.getUTCDate() - 1);
  return end.toISOString().slice(0, 10);
};

/** Whether a paid period still covers today (compares calendar days, YYYY-MM-DD). */
export const isPeriodRunning = (endIso: string, todayIso: string): boolean =>
  endIso.slice(0, 10) >= todayIso.slice(0, 10);
