import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// Optional CMS. Set VITE_SANITY_PROJECT_ID to connect a Sanity project;
// without it the site runs entirely on the local data files.
const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID || '';
export const isSanityConfigured = Boolean(PROJECT_ID);

export const sanityClient = createClient({
    projectId: PROJECT_ID || 'not-configured',
    dataset: 'production',
    useCdn: true,
    apiVersion: '2024-03-01',
});

const builder = createImageUrlBuilder(sanityClient);

// Funkcja pomocnicza do generowania adresów URL obrazków z Sanity
export const urlFor = (source) => builder.image(source);

// Funkcja pomocnicza do zamiany domeny Sanity na proxy w Cloudflare
export const getProxyUrl = (imageBuilder) => {
    if (!imageBuilder) return null;
    const url = imageBuilder.url();
    if (url && typeof window !== 'undefined') {
        return url.replace('https://cdn.sanity.io', '/sanity-cdn');
    }
    return url;
};
