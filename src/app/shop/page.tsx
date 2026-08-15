export default function ShopPage() {
  const products = [
    {
      id: 1,
      name: "Luxury Flower Vase",
      price: "Rs. 4,500",
      image: "/images/product1.jpg",
    },
    {
      id: 2,
      name: "Wedding Centerpiece",
      price: "Rs. 8,500",
      image: "/images/product2.jpg",
    },
    {
      id: 3,
      name: "Decorative Lamp",
      price: "Rs. 6,000",
      image: "/images/product3.jpg",
    },
    {
      id: 4,
      name: "Premium Wall Decor",
      price: "Rs. 7,500",
      image: "/images/product4.jpg",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center mb-4">
        Our Shop
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Browse our premium decor collection.
      </p>

      {/* Search */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold">
                {product.name}
              </h2>

              <p className="text-pink-600 font-bold mt-2">
                {product.price}
              </p>

              <button className="mt-5 w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}