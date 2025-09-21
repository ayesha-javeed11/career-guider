// components/Footer.js
import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-gray-200 mt-16 border-t border-blue-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold text-white">Next-Gen Career Advisor</h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300">
            Empowering students and professionals with AI-powered recommendations, 
            career simulations, and a thriving community.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-blue-300">Home</Link></li>
            <li><Link href="/dashboard" className="hover:text-blue-300">Dashboard</Link></li>
            <li><Link href="/recommendations" className="hover:text-blue-300">Recommendations</Link></li>
            <li><Link href="/career-simulations" className="hover:text-blue-300">Career Simulations</Link></li>
            <li><Link href="/community" className="hover:text-blue-300">Community</Link></li>
            <li><Link href="/profile" className="hover:text-blue-300">Profile</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-blue-300">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-blue-300">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-blue-300">FAQ</Link></li>
            <li><Link href="/support" className="hover:text-blue-300">Support</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
              <Facebook size={22} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
              <Twitter size={22} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
              <Linkedin size={22} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
              <Instagram size={22} />
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            © {new Date().getFullYear()} Next-Gen Career Advisor. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
