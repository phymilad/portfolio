import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { mdxComponents } from '@/components/mdx';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { moonmender } from '@/content/moonmender';
import type { MoonmenderDoc } from '@/lib/moonmender';

/**
 * A Moonmender legal document, rendered as written. It is compiled as plain
 * Markdown (format: 'md'), not MDX: the documents use Markdown autolinks such
 * as <https://…>, which MDX rejects, and their text must not be adapted to fit.
 */
export async function MoonmenderDocument({
  doc,
  href,
  crumb,
}: {
  doc: MoonmenderDoc;
  href: string;
  crumb: string;
}) {
  const { content } = await compileMDX({
    source: doc.body,
    components: mdxComponents,
    options: { mdxOptions: { format: 'md', remarkPlugins: [remarkGfm] } },
  });

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: moonmender.name, path: '/moonmender' },
          { name: crumb, path: href },
        ])}
      />

      <Breadcrumb parent={moonmender.name} href="/moonmender" current={crumb} />

      <h1 className="text-h1">{doc.title}</h1>
      <p className="text-fg-subtle pt-3 font-mono text-xs">
        Last updated:{' '}
        {doc.lastUpdatedIso ? (
          <time dateTime={doc.lastUpdatedIso}>{doc.lastUpdated}</time>
        ) : (
          doc.lastUpdated
        )}
      </p>

      {/* wrap-break-word: the documents print long bare URLs, which would
          otherwise push a phone-width page sideways. */}
      <div className="prose-body border-line mt-8 border-t pt-3 wrap-break-word">{content}</div>
    </article>
  );
}
