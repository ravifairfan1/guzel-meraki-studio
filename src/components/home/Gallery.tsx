export default function Gallery() {
  const gallery = [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
    "/images/gallery4.jpg",
    "/images/gallery5.jpg",
    "/images/gallery6.jpg",
  ];

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-4">
        Our Gallery
      </h2>

      <p className="text-center text-gray-600 mb-12">
        Explore our beautiful event decoration projects.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {gallery.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-lg"
          >
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
              className="w-full h-72 object-cover hover:scale-110 duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}