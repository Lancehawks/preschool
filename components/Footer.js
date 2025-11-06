import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-purple-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-xl">
                🎨
              </div>
              <span className="text-xl font-bold">Tiny Stars</span>
            </div>
            <p className="text-purple-200">
              Where traditional values meet modern education
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-purple-200">
              <li>
                <Link href="/" className="hover:text-pink-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-pink-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-pink-300 transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-pink-300 transition-colors">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-purple-200">
              <li>📞 (991) 569-7333</li>
              <li>✉️ contact@lancehawks.com</li>
              <li>📍 123 Education Lane</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <ul className="space-y-2 text-purple-200">
              <li>Monday - Friday</li>
              <li>7:00 AM - 6:00 PM</li>
              <li className="pt-2">Saturday: Tours only</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-purple-700 pt-8 text-center text-purple-200">
          <p>
            &copy; 2025{" "}
            <a
              href="https://lancehawks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline"
            >
              Lancehawks
            </a>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
