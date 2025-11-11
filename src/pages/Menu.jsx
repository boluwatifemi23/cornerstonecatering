import { useQuery } from "@tanstack/react-query";
import { getCategories, getProducts } from "../services/product";
import { Loader2 } from "lucide-react";

export default function Menu() {
  const { data: categories, isLoading: loadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const { data: products, isLoading: loadingProducts } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (loadingCategories || loadingProducts) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Our Menu</h1>

      {categories?.length ? (
        categories.map((cat) => (
          <section key={cat._id} className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">{cat.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products
                ?.filter((p) => p.category === cat._id)
                .map((p) => (
                  <div
                    key={p._id}
                    className="border rounded-2xl shadow hover:shadow-lg transition p-4"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="rounded-xl w-full h-48 object-cover"
                    />
                    <h3 className="mt-3 text-lg font-medium">{p.name}</h3>
                    <p className="text-gray-600 text-sm">{p.description}</p>
                    <p className="mt-2 font-bold">₦{p.price}</p>
                    <button className="mt-3 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                      Add to Cart
                    </button>
                  </div>
                ))}
            </div>
          </section>
        ))
      ) : (
        <p className="text-center text-gray-500">No categories found.</p>
      )}
    </div>
  );
}
