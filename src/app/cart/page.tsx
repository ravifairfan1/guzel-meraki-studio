import Link from "next/link";
export default function CartPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-5xl font-bold mb-10">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="md:col-span-2 bg-white shadow-lg rounded-xl p-6">

          <div className="flex items-center gap-6">

            <img
              src="/images/product1.jpg"
              alt="Luxury Flower Vase"
              className="w-32 h-32 rounded-lg object-cover"
            />

            <div className="flex-1">
              <h2 className="text-2xl font-bold">
                Luxury Flower Vase
              </h2>

              <p className="text-pink-600 font-semibold mt-2">
                Rs. 4,500
              </p>

              <p className="mt-2 text-gray-500">
                Quantity: 1
              </p>

            </div>

          </div>

        </div>

        {/* Summary */}
        <div className="bg-pink-50 rounded-xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs. 4,500</span>
          </div>

          <div className="flex justify-between mt-3">
            <span>Delivery</span>
            <span>Rs. 300</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>Rs. 4,800</span>
          </div>

          

<Link href="/checkout">
  <button className="mt-8 w-full bg-pink-600 text-white py-4 rounded-lg hover:bg-pink-700">
    Proceed to Checkout
  </button>
</Link>

        </div>

      </div>

    </main>
  );
}