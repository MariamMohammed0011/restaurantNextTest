import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow">

      <div className="flex justify-between items-center p-5 max-w-6xl mx-auto">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-500">
          FoodFinder
        </h1>

        {/* Navigation */}
        <nav className="flex gap-6 text-gray-700">

          <Link href="/">Home</Link>

          <Link href="/menu">Menu</Link>

          <Link href="/reservations">Reservations</Link>

          <Link href="/about">About</Link>

          <Link href="/contact">Contact</Link>

        </nav>

      </div>

    </header>
  );
}