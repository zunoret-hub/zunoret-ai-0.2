import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'ZUNORET AI | Commerce Intelligence', description: 'AI-powered Shopify dropshipping command center' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
