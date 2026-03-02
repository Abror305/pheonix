const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://spej-odejda.uz";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
x
async function getProducts() {
  if (!API_URL) return [];

  try {
    const res = await fetch(`${API_URL}/api/product`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const base = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/cart`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/login`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/register`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const products = await getProducts();
  const productRoutes = products
    .filter((p) => p?._id)
    .map((p) => ({
      url: `${SITE_URL}/products/${p._id}`,
      lastModified: new Date(p.updatedAt || Date.now()),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...base, ...productRoutes];
}

