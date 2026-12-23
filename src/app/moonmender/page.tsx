import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageIntro } from '@/components/ui/page-intro';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { GOOGLE_PLAY_URL, moonmender, moonmenderPages } from '@/content/moonmender';

export const metadata: Metadata = {
  title: moonmender.name,
  description: moonmender.metaDescription,
  alternates: { canonical: '/moonmender' },
  openGraph: {
    title: moonmender.name,
    description: moonmender.metaDescription,
    url: '/moonmender',
  },
};

export default function Moonmender() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: moonmender.name, path: '/moonmender' },
        ])}
      />

      <PageIntro eyebrow={moonmender.kind} title={moonmender.name}>
        <p>{moonmender.tagline}</p>
        {GOOGLE_PLAY_URL && (
          // Google's official badge, unmodified as its brand guidelines require.
          // The file includes the clear space around the badge, so the negative
          // margin lines the visible edge up with the text.
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 -ml-3 inline-block"
          >
            <Image
              src="/images/google-play-badge.png"
              alt={moonmender.googlePlay}
              width={186}
              height={72}
              unoptimized
              priority
            />
          </a>
        )}
      </PageIntro>

      <nav aria-label={moonmender.name}>
        <ul className="divide-line border-line divide-y border-y">
          {Object.values(moonmenderPages).map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="group flex items-center justify-between gap-6 py-4">
                <span className="min-w-0">
                  <span className="group-hover:text-accent-text block font-medium transition-colors">
                    {page.label}
                  </span>
                  <span className="text-fg-muted block pt-1 text-sm">{page.summary}</span>
                </span>
                <Icon
                  name="chevron-right"
                  className="text-fg-subtle group-hover:text-accent-text transition-[color,transform] motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
