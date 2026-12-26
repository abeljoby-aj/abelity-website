import type { MetadataRoute } from 'next';
import { siteUrl } from './identity';

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? [{ url: siteUrl }] : [];
}
