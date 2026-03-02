const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://spej-odejda.uz";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getProductById(id) {
  if (!API_URL || !id) return null;

  try {
    const res = await fetch(`${API_URL}/api/product`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const data = await res.json();
    const products = Array.isArray(data?.data) ? data.data : [];
    return products.find((p) => p?._id === id) || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const product = await getProductById(params?.id);

  if (!product) {
    return {
      title: "Mahsulot topilmadi",
      robots: { index: false, follow: false },
    };
  }

  const title = product.name || "Mahsulot";
  const description =
    product.description || "Spej Odejda katalogidagi maxsus kiyim mahsuloti.";
  const image =
    (Array.isArray(product.images) && product.images[0]) ||
    product.image ||
    "/images/hero-main-1.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: `/products/${params.id}`,
    },
    openGraph: {
      type: "product",
      url: `${SITE_URL}/products/${params.id}`,
      title,
      description,
      images: [{ url: image }],
    },
  };
}

export default function ProductLayout({ children }) {
  return children;
}

