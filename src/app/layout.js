import "./globals.css";
import Header from "./Layouts/Header";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import { ProductsProvider } from "./context/ProductsContext";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./Layouts/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://spej-odejda.uz";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Spej Odejda",
    template: "%s | Spej Odejda",
  },
  description:
    "Sifatli maxsus kiyimlar va ishchi kiyimlar do'koni. Katalog, narxlar va tezkor buyurtma.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Spej Odejda",
    title: "Spej Odejda",
    description:
      "Sifatli maxsus kiyimlar va ishchi kiyimlar do'koni. Katalog, narxlar va tezkor buyurtma.",
    images: [{ url: "/images/hero-main-1.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spej Odejda",
    description:
      "Sifatli maxsus kiyimlar va ishchi kiyimlar do'koni. Katalog, narxlar va tezkor buyurtma.",
    images: ["/images/hero-main-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Spej Odejda",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Spej Odejda",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.webp`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+7-495-154-38-04",
        contactType: "customer service",
      },
    ],
  };

  return (
    <html lang="uz" data-theme="spaceclothes">
      <body className="min-h-screen bg-base-100 text-neutral antialiased">
        <AuthProvider>
          <CartProvider>
            <ProductsProvider>
              <Header />
              <main id="main-content" className="p-6">
                {children}
              </main>
              <Footer />
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="colored"
              />
            </ProductsProvider>
          </CartProvider>
        </AuthProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}

