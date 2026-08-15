export default function Testimonials() {
  const testimonials = [
    {
      name: "Ayesha Khan",
      review:
        "Guzel Meraki Studio made our wedding unforgettable. The decor was elegant and beyond our expectations.",
    },
    {
      name: "Ahmed Ali",
      review:
        "The birthday decoration was beautiful and professionally managed. Highly recommended!",
    },
    {
      name: "Sarah Noor",
      review:
        "Excellent service and amazing attention to detail. Our corporate event looked fantastic.",
    },
  ];

  return (
    <section className="bg-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <h3 className="mt-6 font-bold text-pink-600">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}