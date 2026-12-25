import { describe, expect, it } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
    it('merges conditional and conflicting Tailwind classes', () => {
        const showExtra = false;
        expect(cn('px-2 py-1', showExtra && 'hidden', 'px-4')).toBe('py-1 px-4');
    });
});
