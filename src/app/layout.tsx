import ReduxProvider from '@/redux/providers';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { App } from 'antd';
import 'antd/dist/reset.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saptapda Hazarika — Full Stack & Mobile Engineer',
  description:
    'Production portfolio of Saptapda Hazarika, Full Stack Developer with 1.5+ years of experience in Next.js, React Native, TypeScript, Node.js, and SQL databases. Architecting state-scale civic applications and IoT telemetry systems.',
  keywords: [
    'Saptapda Hazarika',
    'Full Stack Developer',
    'React Native Developer',
    'Next.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Guwahati Developer',
    'Civic Tech',
  ],
  authors: [{ name: 'Saptapda Hazarika' }],
  icons: {
    icon: [{ url: '/favicon.ico' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AntdRegistry>
          <ReduxProvider>
            <ThemeProvider>
              <App>{children}</App>
            </ThemeProvider>
          </ReduxProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
