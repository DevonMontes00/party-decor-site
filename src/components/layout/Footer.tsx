import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-white text-lg font-bold mb-3">YourBrand</h3>
          <p className="text-sm leading-relaxed">
            Custom event decor for life&apos;s most memorable moments.
            Serving the San Antonio area.
          </p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link href="/packages" className="hover:text-white transition-colors">Packages</Link></li>
            <li><Link href="/book" className="hover:text-white transition-colors">Book Now</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            {/* TODO: Replace with real contact info */}
            <li>hello@yourbrand.com</li>
            <li>(210) 555-0123</li>
            <li>
              {/* Link to Instagram / Facebook — big for event decor businesses */}
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              {' · '}
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </div>
    </footer>
  );
}
