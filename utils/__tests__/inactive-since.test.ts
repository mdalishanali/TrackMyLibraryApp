import { getInactiveSinceLabel } from '@/utils/inactive-since';

describe('getInactiveSinceLabel', () => {
    it('says when the student left', () => {
        expect(getInactiveSinceLabel('2026-11-12T10:00:00.000Z')).toBe('INACTIVE SINCE 12-NOV-2026');
    });

    it.each([undefined, null, ''])('falls back to the bare word when no date was recorded (%p)', (value) => {
        expect(getInactiveSinceLabel(value)).toBe('INACTIVE');
    });

    it('falls back when the date is unreadable', () => {
        expect(getInactiveSinceLabel('not-a-date')).toBe('INACTIVE');
    });
});
