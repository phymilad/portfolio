import type { Metadata } from 'next';
import { MoonmenderDocument } from '@/components/moonmender-document';
import { getMoonmenderDoc } from '@/lib/moonmender';
import { moonmenderPages } from '@/content/moonmender';

const page = moonmenderPages.privacy;

export function generateMetadata(): Metadata {
  const { title } = getMoonmenderDoc(page.doc);
  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: page.href },
    openGraph: { title, description: page.metaDescription, url: page.href },
  };
}

export default function MoonmenderPrivacy() {
  return (
    <MoonmenderDocument doc={getMoonmenderDoc(page.doc)} href={page.href} crumb={page.label} />
  );
}
