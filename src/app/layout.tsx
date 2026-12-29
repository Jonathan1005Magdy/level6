import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Open Source Systems — Building intelligence into useful software', description: 'Applied AI research, tuned models, and thoughtful software for real-world work.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }