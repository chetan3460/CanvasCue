import { describe, expect, it } from 'vitest';
import { canvasDomain, isAssetCanvasType } from './canvas-type';

describe('canvasDomain', () => {
    it('returns human labels for non-website canvas types', () => {
        expect(canvasDomain({ canvasType: 'image', normalizedUrl: 'https://example.com' })).toBe('Image');
        expect(canvasDomain({ canvasType: 'pdf' })).toBe('PDF');
        expect(canvasDomain({ canvasType: 'email' })).toBe('Email');
        expect(canvasDomain({ canvasType: 'site' })).toBe('Uploaded site');
    });

    it('extracts the hostname for website canvases', () => {
        expect(canvasDomain({ canvasType: 'website', normalizedUrl: 'https://app.example.com/pricing?ref=1' })).toBe('app.example.com');
    });

    it('falls back safely when the URL is invalid or missing', () => {
        expect(canvasDomain({ canvasType: 'website', normalizedUrl: 'not-a-url' })).toBe('not-a-url');
        expect(canvasDomain({ canvasType: 'website', normalizedUrl: null })).toBe('');
    });
});

describe('isAssetCanvasType', () => {
    it('matches image, pdf, and email canvases only', () => {
        expect(isAssetCanvasType('image')).toBe(true);
        expect(isAssetCanvasType('pdf')).toBe(true);
        expect(isAssetCanvasType('email')).toBe(true);
        expect(isAssetCanvasType('website')).toBe(false);
        expect(isAssetCanvasType('site')).toBe(false);
        expect(isAssetCanvasType(null)).toBe(false);
    });
});
