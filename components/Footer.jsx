export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="grid grid-cols-3 gap-8 p-10">

        {/* About */}
        <div>
          <h2 className="text-xl font-bold mb-4">Food Finder</h2>
          <p className="text-gray-300">
            Discover the best restaurants and book your table easily.
            We connect food lovers with the best dining experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>

          <ul className="space-y-2 text-gray-300">
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/reservations">Reservations</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>

          <p className="text-gray-300">📍 Amsterdam, Netherlands</p>
          <p className="text-gray-300">📞 +31 123 456 789</p>
          <p className="text-gray-300">✉️ foodfinder@email.com</p>

          <div className="flex gap-4 mt-4">
            <span>🌐</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center border-t border-gray-700 py-4 text-gray-400">
        © 2026 Food Finder. All rights reserved.
      </div>

    </footer>
  );
}