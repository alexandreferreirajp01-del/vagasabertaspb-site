import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  verification:{google:'4_MVB9lw5QjkivPHugYeLMqGF653riilImG5S5pOO3A'},
  title: {
    default: `${SITE.name} — ${SITE.slogan}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Vagas de emprego em João Pessoa/PB e home office para todo o Brasil, concursos, cursos gratuitos e dicas de carreira. Inscrições conferidas na fonte oficial, com prazo visível.",
  keywords: ["vagas de emprego", "João Pessoa", "Paraíba", "home office", "concursos", "cursos gratuitos"],
  authors: [{ name: SITE.author }], creator: SITE.author, publisher: SITE.name, alternates: { canonical: "/" }, robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: SITE.name,
    description: SITE.slogan,
    url: SITE.url,
    siteName: SITE.name,
    locale: "pt_BR",
    type: "website", images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.slogan, images: ["/og-image.svg"] },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adsense = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-8605408842983455";
  return (
    <html lang="pt-BR">
      <body>
        {adsense && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header />
        <main id="conteudo">
          <div className="container">{children}</div>
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
