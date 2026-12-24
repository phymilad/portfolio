import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { mdxComponents } from '@/components/mdx';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/utils/schema';
import { zoosaic } from '@/content/zoosaic';
import type { ZoosaicDoc } from '@/lib/zoosaic';

/**
 * A Zoosaic legal document, rendered as written. It is compiled as plain
 * Markdown (format: 'md'), not MDX, like the Moonmender documents: their text
 * must not need adapting to JSX syntax.
 */
export async function ZoosaicDocument({
  doc,
  href,
  crumb,
}: {
  doc: ZoosaicDoc;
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
          { name: zoosaic.name, path: '/zoosaic' },
          { name: crumb, path: href },
        ])}
      />

      <Breadcrumb parent={zoosaic.name} href="/zoosaic" current={crumb} />

      <h1 className="text-h1">{doc.title}</h1>
      <p className="text-fg-subtle pt-3 font-mono text-xs">
        Last updated:{' '}
        {doc.lastUpdatedIso ? (
          <time dateTime={doc.lastUpdatedIso}>{doc.lastUpdated}</time>
        ) : (
          doc.lastUpdated
        )}
      </p>

      <div className="prose-body border-line mt-8 border-t pt-3 wrap-break-word">{content}</div>
    </article>
  );
}
