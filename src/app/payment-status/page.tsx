import Link from "next/link";

export default function PaymentStatusPage() {
  return (
    <main className="max-w-3xl mx-auto py-20 px-6">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center">

        <h1 className="text-5xl font-bold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          Thank you for your order. Your order has been received successfully.
        </p>

        <Link href="/shop">
          <button className="mt-8 bg-pink-600 text-white px-8 py-4 rounded-lg hover:bg-pink-700 transition">
            Continue Shopping
          </button>
        </Link>

      </div>
    </main>
  );
}