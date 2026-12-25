import { describe, expect, it } from 'vitest';
import { avatarColor, avatarColors, avatarInitials } from './avatar';

describe('avatarInitials', () => {
    it('extracts first and last initials for multi-word names', () => {
        expect(avatarInitials('Ada Lovelace')).toBe('AL');
        expect(avatarInitials('Grace Murray Hopper')).toBe('GH');
    });

    it('uses the first two characters for single-word names', () => {
        expect(avatarInitials('Chetan')).toBe('CH');
        expect(avatarInitials('  a  ')).toBe('A');
    });

    it('falls back to CC for blank names', () => {
        expect(avatarInitials('   ')).toBe('CC');
    });
});

describe('avatarColor', () => {
    it('returns a deterministic palette class for a name', () => {
        const color = avatarColor('Ada Lovelace');
        expect(avatarColors).toContain(color);
        expect(avatarColor('Ada Lovelace')).toBe(color);
    });
});
