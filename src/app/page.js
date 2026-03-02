import Swipper from "./Layouts/Swipper";
import ProductCard from "./Layouts/Products";
import About from "./about/page";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const metadata = {
  title: "Black Phoenix Uz",
  description:
    "Spej Odejda katalogi: maxsus kiyimlar, ishchi kiyimlar va ommabop mahsulotlar.",
  icons: {
    icon: "/images/clothing.svg",
  },
  alternates: {
    canonical: "/",
  },
};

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

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="container max-w-[90%] mx-auto">
      <section>
        <h1 className="sr-only">Spej Odejda maxsus kiyimlar do'koni</h1>
        <Swipper />
      </section>

      <hr className="text-yellow-400 border-b-2 my-8" />

      <section
        className="max-w-7xl mx-auto px-4 "
        aria-labelledby="popular-products-title"
      >
        <h2
          id="popular-products-title"
          className="text-3xl font-bold mb-10 text-center"
        >
          <span className="text-yellow-300">Ommabop mahsulotlar</span>
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            Hozircha mahsulotlar mavjud emas
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center mt-8">
            {products.map((product) => {
              const safeImages = product.images?.length
                ? product.images
                : product.image
                  ? [product.image]
                  : ["/placeholder.png"];

              return (
                <ProductCard
                  key={product._id}
                  product={{
                    ...product,
                    images: safeImages,
                    optPrice: product.price,
                    retailPrice: product.price,
                  }}
                />
              );
            })}
          </div>
        )}
      </section>

      <section>
        <About />
      </section>
    </main>
  );
}
