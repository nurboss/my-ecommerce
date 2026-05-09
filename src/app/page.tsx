import prisma from "../lib/prisma";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: {
      isFeatured: true,
      isArchived: false,
    },
    include: {
      variants: true,
    },
  });

  return (
    <main className="p-10 mt-10">
      <h1 className="text-3xl font-bold mb-6">Featured Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="text-xl font-semibold mt-4">{product.name}</h2>

            <p className="text-gray-500 text-sm">{product.description}</p>

            <p className="text-lg font-bold mt-2">
              ৳ {product.price.toString()}
            </p>

            <p className="text-sm text-gray-400">
              Stock: {product.variants[0]?.stock ?? 0}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
