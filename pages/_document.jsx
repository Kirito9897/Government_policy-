import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Vikas Setu 2026 - Atmospheric Governance Hub. Real-time policies, zero bureaucracy, India's digital transformation." />
        <meta name="keywords" content="India, Policy, Government, Digital, Governance, Vikas Setu" />
        <meta name="og:title" content="Vikas Setu 2026 - Award-Winning Government Policy Hub" />
        <meta name="og:description" content="Interactive 3D government policy visualization platform with AI-powered citizen agent." />
        <meta name="og:type" content="website" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        {/* Icons */}
        <link rel="icon" href="/favicon.ico" />

        {/* Theme color */}
        <meta name="theme-color" content="#0f172a" />
      </Head>
      <body className="bg-gradient-dark">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
