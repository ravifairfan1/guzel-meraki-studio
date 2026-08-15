export default function FeaturedProducts() {
  const products = [
    {
      name: "Luxury Flower Vase",
      price: "Rs. 4,500",
      image: "/images/product1.jpg",
    },
    {
      name: "Wedding Centerpiece",
      price: "Rs. 8,500",
      image: "/images/product2.jpg",
    },
    {
      name: "Decorative Lamp",
      price: "Rs. 6,000",
      image: "/images/product3.jpg",
    },
    {
      name: "Premium Wall Decor",
      price: "Rs. 7,500",
      image: "/images/product4.jpg",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.name}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold">
                {product.name}
              </h3>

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
    </section>
  );
}