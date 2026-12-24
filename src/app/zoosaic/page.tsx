import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { mdxComponents } from '@/components/mdx';
import { Badge } from '@/components/ui/badge';
import { PageIntro } from '@/components/ui/page-intro';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { GOOGLE_PLAY_URL, zoosaic, zoosaicPages } from '@/content/zoosaic';

export const metadata: Metadata = {
  title: zoosaic.name,
  description: zoosaic.metaDescription,
  alternates: { canonical: '/zoosaic' },
  openGraph: {
    title: zoosaic.name,
    description: zoosaic.metaDescription,
    url: '/zoosaic',
  },
};

const { blockquote: Note } = mdxComponents;

export default function Zoosaic() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: zoosaic.name, path: '/zoosaic' },
        ])}
      />

      <PageIntro eyebrow={zoosaic.kind} title={zoosaic.name}>
        <p>{zoosaic.tagline}</p>
        {GOOGLE_PLAY_URL ? (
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
              alt={zoosaic.googlePlay}
              width={186}
              height={72}
              unoptimized
              priority
            />
          </a>
        ) : (
          <p className="pt-6">
            <Badge>{zoosaic.comingSoon}</Badge>
          </p>
        )}
      </PageIntro>

      <section>
        <h2 className="text-h2 pb-6">{zoosaic.featuresTitle}</h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {zoosaic.features.map(([title, body]) => (
            <li key={title} className="border-line flex flex-col gap-2 border-t pt-5">
              <h3 className="text-h4">{title}</h3>
              <p className="text-fg-muted leading-relaxed">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="py-6">
        <Note>
          <p>{zoosaic.picturesNote}</p>
          <p>{zoosaic.ageNote}</p>
        </Note>
      </div>

      <nav aria-label={zoosaic.name}>
        <ul className="divide-line border-line divide-y border-y">
          {Object.values(zoosaicPages).map((page) => (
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
