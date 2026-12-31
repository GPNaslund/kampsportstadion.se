import { ReactNode } from 'react';
import HtmlShell from '@/components/html-shell';

export default function Layout({ children }: { children: ReactNode }) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
