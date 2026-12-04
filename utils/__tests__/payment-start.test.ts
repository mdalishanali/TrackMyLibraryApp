import { getNextPeriodStart, getPeriodEnd, isPeriodRunning } from '../payment-start';

const TODAY = '2026-12-04';

describe('getNextPeriodStart', () => {
  it('starts from the rejoin date when the last payment ended before the student left (regression)', () => {
    expect(getNextPeriodStart('2026-04-22T10:00:00.000Z', '2026-12-04T10:00:00.000Z', TODAY)).toBe('2026-12-04');
  });

  it('continues a payment still running past the rejoin date', () => {
    expect(getNextPeriodStart('2026-12-20T10:00:00.000Z', '2026-12-04T10:00:00.000Z', TODAY)).toBe('2026-12-20');
  });

  it('keeps the last end date for a never-reactivated student', () => {
    expect(getNextPeriodStart('2026-12-09T10:00:00.000Z', '2026-01-09T10:00:00.000Z', TODAY)).toBe('2026-12-09');
  });

  it('uses the joining date when there is no payment', () => {
    expect(getNextPeriodStart(undefined, '2026-11-01T10:00:00.000Z', TODAY)).toBe('2026-11-01');
  });

  it('falls back to today with neither date', () => {
    expect(getNextPeriodStart(null, null, TODAY)).toBe(TODAY);
  });
});

describe('getPeriodEnd', () => {
  it('ends the day before the same date next month (regression: it ran one day over)', () => {
    expect(getPeriodEnd('2026-12-04')).toBe('2027-01-03');
    expect(getPeriodEnd('2026-01-10T10:00:00.000Z')).toBe('2026-02-09');
  });
});

describe('isPeriodRunning', () => {
  it('is running through the last paid day', () => {
    expect(isPeriodRunning('2026-12-04T18:30:00.000Z', TODAY)).toBe(true);
    expect(isPeriodRunning('2027-01-03T00:00:00.000Z', TODAY)).toBe(true);
  });

  it('has expired once the end date is past (regression: the chip always said ACTIVE)', () => {
    expect(isPeriodRunning('2026-05-16T00:00:00.000Z', TODAY)).toBe(false);
  });
});
