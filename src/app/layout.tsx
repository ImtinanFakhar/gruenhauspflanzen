import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Grüne Hauspflanzen - Tipps & Inspiration für Zimmerpflanzen",
    template: "%s | Grüne Hauspflanzen",
  },
  metadataBase: new URL("https://gruenhauspflanzen.de"),
  description:
    "Dein Blog für Zimmerpflanzen, Hauspflanzen und grüne Wohnideen. Entdecke Tipps zur Pflege, Inspiration für dein Zuhause und hilfreiche Ratgeber.",
  authors: [{ name: "Grüne Hauspflanzen" }],
  creator: "Grüne Hauspflanzen",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://gruenhauspflanzen.de",
    siteName: "Grüne Hauspflanzen",
    title: "Grüne Hauspflanzen - Tipps & Inspiration für Zimmerpflanzen",
    description:
      "Dein Blog rund um Zimmerpflanzen, Hauspflanzen und grüne Wohnideen. Tipps zur Pflanzenpflege und Inspiration für dein Zuhause.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grüne Hauspflanzen - Tipps & Inspiration für Zimmerpflanzen",
    description:
      "Dein Blog rund um Zimmerpflanzen, Hauspflanzen und grüne Wohnideen.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://gruenhauspflanzen.de",
  },
  verification: {
    google: "PFY_17eLr3Ylzj-nFaTawEytV3FuSE3sKRv-yPRTpJ4",
  },
  other: {
    "google-adsense-account": "ca-pub-3285869886336690",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col`}
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        <Script id="google-consent-defaults" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);}
            var storedConsent = null;
            try {
              storedConsent = localStorage.getItem('gruenhauspflanzen-google-consent');
            } catch (error) {}
            var googleConsent = storedConsent === 'granted' ? 'granted' : 'denied';
            window.gruenhauspflanzenGoogleConsent = googleConsent;
            window.gtag('consent', 'default', {
              analytics_storage: googleConsent,
              ad_storage: googleConsent,
              ad_user_data: googleConsent,
              ad_personalization: googleConsent,
              wait_for_update: 500
            });
            window.gtag('set', 'ads_data_redaction', googleConsent !== 'granted');
            window.gruenhauspflanzenSetConsent = function(granted) {
              var consent = granted ? 'granted' : 'denied';
              try {
                localStorage.setItem('gruenhauspflanzen-google-consent', consent);
              } catch (error) {}
              window.gruenhauspflanzenGoogleConsent = consent;
              window.gtag('consent', 'update', {
                analytics_storage: consent,
                ad_storage: consent,
                ad_user_data: consent,
                ad_personalization: consent
              });
              window.gtag('set', 'ads_data_redaction', consent !== 'granted');
            };
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XDW2ZGYT96"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);}
            window.gtag('js', new Date());
            window.gtag('config', 'G-XDW2ZGYT96', {
              anonymize_ip: true
            });
          `}
        </Script>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3285869886336690"
          crossOrigin="anonymous"
        ></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Grüne Hauspflanzen",
              "url": "https://gruenhauspflanzen.de/",
              "description": "Dein Blog für Zimmerpflanzen, Hauspflanzen und grüne Wohnideen.",
              "inLanguage": "de-DE"
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Grüne Hauspflanzen",
              "url": "https://gruenhauspflanzen.de/",
              "logo": {
                "@type": "ImageObject",
                "url": "https://gruenhauspflanzen.de/images/logo.png"
              }
            })
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
