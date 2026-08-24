import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://albaraa-alsayed.albaraaalsayed4.chatgpt.site'),
  title: 'Albaraa Alsayed | Native iOS Developer',
  description: 'Native iOS developer building thoughtful mobile experiences with Swift, SwiftUI, and UIKit. Open to full-time, remote, and relocation opportunities.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Albaraa Alsayed | Native iOS Developer', description: 'Thoughtful native iOS products, engineered with a designer’s eye.', url: '/', siteName: 'Albaraa Alsayed Portfolio', type: 'website', images: [{ url: '/images/social-preview.png', width: 1536, height: 909, alt: 'Albaraa Alsayed | Native iOS Developer' }] },
  twitter: { card: 'summary_large_image', title: 'Albaraa Alsayed | Native iOS Developer', description: 'Thoughtful native iOS products, engineered with a designer’s eye.', images: ['/images/social-preview.png'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html:`(()=>{try{const m=localStorage.getItem('portfolio-theme')||'system';const d=m==='system'?matchMedia('(prefers-color-scheme: dark)').matches:m==='dark';document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.dataset.themeMode=m}catch{}})()`}} /></head>
      <body>{children}</body>
    </html>
  );
}
