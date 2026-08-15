import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'CineMatch — AI Film Intelligence',
  description: 'AI-powered film development intelligence for the modern studio. Evaluate film concepts against current market signals, comparable releases, audience trends, and casting intelligence.',
  openGraph: {
    title: 'CineMatch — AI Film Intelligence',
    description: 'AI-powered film development intelligence for the modern studio.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CineMatch — AI Film Intelligence',
    description: 'AI-powered film development intelligence for the modern studio.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
