import { createClient } from '@sanity/client';

// Published content only (no token), served from the CDN.
export const sanityClient = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID,
  dataset: import.meta.env.SANITY_DATASET,
  apiVersion: import.meta.env.SANITY_API_VERSION || '2025-02-19',
  useCdn: true,
});
