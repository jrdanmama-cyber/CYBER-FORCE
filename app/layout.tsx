import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/app/context/AuthContext';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CYBER FORCE — Fast • Secure • Professional Digital Services',
    template: '%s | CYBER FORCE',
  },
  description:
    'Professional digital services including NIN enrollment, BVN verification, CAC registration, airtime/data, cable subscriptions, and more. Based in Numan, Adamawa State, Nigeria.',
  keywords: [
    'NIN enrollment', 'BVN enrollment', 'CAC registration', 'digital services',
    'Nigeria', 'Numan', 'Adamawa', 'CYBER FORCE',
  ],
  authors: [{ name: 'CYBER FORCE', url: process.env.NEXT_PUBLIC_APP_URL }],
  creator: 'CYBER FORCE',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'CYBER FORCE',
    title: 'CYBER FORCE — Fast • Secure • Professional Digital Services',
    description: 'Professional NIN, BVN, CAC, and telecom services in Nigeria.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'CYBER FORCE' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CYBER FORCE — Digital Services Platform',
    description: 'Fast • Secure • Professional Digital Services',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/apple-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0a0e27" />
      </head>
      <body suppressHydrationWarning className="bg-dark-950 text-gray-100 font-sans antialiased">
        <AuthProvider>
          {/* Global ambient background */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e27] via-[#0f1929] to-[#0a0e27]" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
          </div>

          {children}

          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1f2937',
                color: '#f9fafb',
                border: '1px solid #374151',
                borderRadius: '12px',
              },
              success: { iconTheme: { primary: '#06B6D4', secondary: '#0a0e27' } },
              error: { iconTheme: { primary: '#EF4444', secondary: '#0a0e27' } },
              duration: 4000,
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
