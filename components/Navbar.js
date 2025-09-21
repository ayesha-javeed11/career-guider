import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Branding */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-blue-600 flex items-center justify-center text-white font-bold">
            CP
          </div>
          <span className="font-semibold text-lg">CareerPath</span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-6 items-center text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/recommendations">Recommendations</Link>
          <Link href="/career-simulations">Career Simulations</Link>
          <Link href="/community">Community</Link>
          <Link href="/profile">Profile</Link>
          <Link
            href="/auth"
            className="px-4 py-2 bg-blue-600 text-white rounded-full"
          >
            Login / Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
