export default function Categories() {
  const categories = [
    {
      title: "Wedding Decor",
      image: "/images/wedding.jpg",
    },
    {
      title: "Birthday Decor",
      image: "/images/birthday.jpg",
    },
    {
      title: "Corporate Events",
      image: "/images/corporate.jpg",
    },
    {
      title: "Home Decor",
      image: "/images/home.jpg",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Categories
      </h2>

      <div className="grid md:grid-cols-4 gap-8">
        {categories.map((item) => (
          <div
            key={item.title}
            className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-60 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold text-center">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}