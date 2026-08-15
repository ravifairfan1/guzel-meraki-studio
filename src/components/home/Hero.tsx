export default function Hero() {
  return (
    <section className="bg-pink-50 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <p className="text-pink-600 font-semibold mb-3">
            Premium Event Decor
          </p>

          <h1 className="text-5xl font-bold leading-tight text-gray-800">
            Creating Beautiful
            <span className="text-pink-600"> Memories </span>
            Through Elegant Decor
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            Wedding Decorations, Birthday Events, Corporate Events,
            Floral Arrangements and Luxury Decor Collections.
          </p>

          <div className="mt-8 flex gap-5">
            <button className="bg-pink-600 text-white px-8 py-3 rounded-lg hover:bg-pink-700">
              Shop Now
            </button>

            <button className="border border-pink-600 text-pink-600 px-8 py-3 rounded-lg hover:bg-pink-600 hover:text-white">
              View Services
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
        <img
  src="/images/hero.jpg"
  alt="Guzel Meraki Studio"
  className="w-full h-[600px] object-cover rounded-2xl shadow-xl"
/>
        </div>

      </div>
    </section>
  );
}