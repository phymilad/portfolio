import type { Metadata } from 'next';
import { ZoosaicDocument } from '@/components/zoosaic-document';
import { getZoosaicDoc } from '@/lib/zoosaic';
import { zoosaicPages } from '@/content/zoosaic';

const page = zoosaicPages.privacy;

export function generateMetadata(): Metadata {
  const { title } = getZoosaicDoc(page.doc);
  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: page.href },
    openGraph: { title, description: page.metaDescription, url: page.href },
  };
}

export default function ZoosaicPrivacy() {
  return <ZoosaicDocument doc={getZoosaicDoc(page.doc)} href={page.href} crumb={page.label} />;
}
