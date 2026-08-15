import Link from "next/link";

export default function CheckoutPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Customer Details */}
        <div className="lg:col-span-2 bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">
            Customer Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="border rounded-lg p-4 w-full"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border rounded-lg p-4 w-full"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="border rounded-lg p-4 w-full"
            />

            <input
              type="text"
              placeholder="City"
              className="border rounded-lg p-4 w-full"
            />
          </div>

          <textarea
            placeholder="Complete Address"
            className="border rounded-lg p-4 w-full mt-6 h-32"
          ></textarea>

          <input
            type="text"
            placeholder="Postal Code"
            className="border rounded-lg p-4 w-full mt-6"
          />
        </div>

        {/* Order Summary */}
        <div className="bg-pink-50 rounded-xl shadow-lg p-8 h-fit">
          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span>Luxury Flower Vase</span>
            <span>Rs. 4,500</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Delivery</span>
            <span>Rs. 300</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>Rs. 4,800</span>
          </div>

          <Link href="/payment-status">
            <button className="w-full bg-pink-600 text-white py-4 rounded-lg mt-8 hover:bg-pink-700 transition">
              Place Order
            </button>
          </Link>
        </div>

      </div>
    </main>
  );
}