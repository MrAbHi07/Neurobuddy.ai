import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NeuroBuddy AI - Empowering Neurodiverse Learners',
  description: 'AI-powered learning platform designed for students with Autism, ADHD, and Dyslexia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-secondary/30">
        {children}
      </body>
    </html>
  );
}