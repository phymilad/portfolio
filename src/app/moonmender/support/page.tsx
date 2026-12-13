import type { Metadata } from 'next';
import { mdxComponents } from '@/components/mdx';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ChevronLink } from '@/components/ui/chevron-link';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { business } from '@/content/copy';
import { moonmender, moonmenderPages, moonmenderSupport as copy } from '@/content/moonmender';

const page = moonmenderPages.support;

export const metadata: Metadata = {
  title: copy.title,
  description: page.metaDescription,
  alternates: { canonical: page.href },
  openGraph: { title: copy.title, description: page.metaDescription, url: page.href },
};

// The same prose elements the privacy policy and terms render with.
const { h2: H2, p: P, ul: Ul } = mdxComponents;

export default function MoonmenderSupport() {
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent(copy.emailSubject)}`;

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: moonmender.name, path: '/moonmender' },
          { name: page.label, path: page.href },
        ])}
      />

      <Breadcrumb parent={moonmender.name} href="/moonmender" current={page.label} />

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
        <Ul>
          {copy.include.map(([label, detail]) => (
            <li key={label}>
              <strong>{label}</strong>: {detail}
            </li>
          ))}
        </Ul>

        <H2>{copy.purchasesTitle}</H2>
        <P>{copy.purchases}</P>
        <p className="my-5">
          <ChevronLink href={copy.refundUrl}>{copy.refundLink}</ChevronLink>
        </p>
        <P>{copy.missingPurchase}</P>
      </div>
    </article>
  );
}
