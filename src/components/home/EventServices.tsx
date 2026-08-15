export default function EventServices() {
  const services = [
    {
      title: "Wedding Decor",
      description: "Elegant wedding stage decoration with floral arrangements.",
      image: "/images/service1.jpg",
    },
    {
      title: "Birthday Decor",
      description: "Creative birthday themes for kids and adults.",
      image: "/images/service2.jpg",
    },
    {
      title: "Corporate Events",
      description: "Professional decor for seminars, launches and corporate events.",
      image: "/images/service3.jpg",
    },
  ];

  return (
    <section className="bg-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Event Decoration Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {service.description}
                </p>

                <button className="mt-6 bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}