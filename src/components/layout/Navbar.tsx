import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-4xl font-bold text-pink-600 whitespace-nowrap"
        >
          Guzel Meraki
        </Link>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/shop">Shop</Link>
          </li>

          <li>
            <Link href="/services">Services</Link>
          </li>

          <li>
            <Link href="/gallery">Gallery</Link>
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>

          <li>
            <Link href="/contact">Contact</Link>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          <Link href="/login">
            <button className="border border-pink-600 px-5 py-2 rounded-lg text-pink-600 hover:bg-pink-600 hover:text-white transition">
              Login
            </button>
          </Link>

          <Link href="/cart">
            <button className="bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700 transition">
              Cart
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}