import type { Metadata } from 'next';
import { mdxComponents } from '@/components/mdx';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ChevronLink } from '@/components/ui/chevron-link';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { business } from '@/content/copy';
import { zoosaic, zoosaicPages, zoosaicSupport as copy } from '@/content/zoosaic';

const page = zoosaicPages.support;

export const metadata: Metadata = {
  title: copy.title,
  description: page.metaDescription,
  alternates: { canonical: page.href },
  openGraph: { title: copy.title, description: page.metaDescription, url: page.href },
};

// The same prose elements the privacy policy and terms render with.
const { h2: H2, p: P, ul: Ul } = mdxComponents;

/** A bulleted list: a bold label, then the detail. */
const LabelledList = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <Ul>
    {items.map(([label, detail]) => (
      <li key={label}>
        <strong>{label}</strong>: {detail}
      </li>
    ))}
  </Ul>
);

const LinkLine = ({ href, children }: { href: string; children: string }) => (
  <p className="my-5">
    <ChevronLink href={href}>{children}</ChevronLink>
  </p>
);

export default function ZoosaicSupport() {
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent(copy.emailSubject)}`;

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: zoosaic.name, path: '/zoosaic' },
          { name: page.label, path: page.href },
        ])}
      />

      <Breadcrumb parent={zoosaic.name} href="/zoosaic" current={page.label} />

      <h1 className="text-h1">{copy.title}</h1>
      <p className="text-fg-muted pt-4 text-lg">{copy.lead}</p>
      <div className="pt-6">
        <Button href={mailto} leadingIcon="mail">
          {business.email}
        </Button>
      </div>

      <div className="prose-body border-line mt-10 border-t pt-3">
        <H2>{copy.includeTitle}</H2>
        <P>{copy.includeIntro}</P>
        <LabelledList items={copy.include} />
        <P>{copy.emailUse}</P>

        <H2>{copy.missingTitle}</H2>
        <P>{copy.missing}</P>
        <LinkLine href={copy.missingUrl}>{copy.missingLink}</LinkLine>
        <P>{copy.missingEmail}</P>
        <LabelledList items={copy.missingInclude} />
        <P>{copy.missingWarning}</P>

        <H2>{copy.refundsTitle}</H2>
        <P>{copy.refunds}</P>
        <LinkLine href={copy.refundUrl}>{copy.refundLink}</LinkLine>

        <H2>{copy.adsTitle}</H2>
        <P>{copy.adsIntro}</P>
        <LabelledList items={copy.ads} />
        <P>{copy.adsConsent}</P>
        <P>{copy.adsChoices}</P>

        <H2>{copy.resetTitle}</H2>
        <P>{copy.reset}</P>
        <P>{copy.resetKept}</P>
        <P>{copy.resetWarning}</P>

        <H2>{copy.storageTitle}</H2>
        <P>{copy.storage}</P>
        <P>{copy.storageLoss}</P>
        <LinkLine href={zoosaicPages.privacy.href}>{copy.privacyLink}</LinkLine>
      </div>
    </article>
  );
}
