import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kachre hai tabhi bach rahe hai',
  description:
    '. Only For SKFC Boyzz!',
  keywords: ['sports', 'streaming', 'live', 'video'],
  authors: [{ name: 'Kachre hai tabhi bach rahe hai' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dark-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
