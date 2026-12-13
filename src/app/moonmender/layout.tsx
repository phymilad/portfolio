import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

/**
 * The Moonmender pages share one reading column. The business details (name,
 * KVK number, email) come from the site footer, as on every other page.
 */
export default function MoonmenderLayout({ children }: { children: ReactNode }) {
  return <Container width="prose">{children}</Container>;
}
