import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero-bg text-white">
      <div className="max-w-6xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-8">
        
        {/* Left Content */}
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            Next-Gen Career Advisor
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Discover your path with AI-driven guidance.
          </p>
          <div className="mt-6 flex gap-4">
            {/* ✅ Get Started button with Next.js Link */}
            <Link
              href="/auth"
              className="bg-white text-primary font-semibold px-5 py-3 rounded-lg shadow"
            >
              Get Started
            </Link>

            {/* Normal anchor for scroll */}
            <a
              href="#features"
              className="bg-white/20 text-white px-5 py-3 rounded-lg"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Card */}
        <div className="w-full lg:w-96">
          <div className="card p-6 rounded-lg bg-white text-gray-800 shadow">
            <h3 className="font-semibold text-lg">Join thousands of learners</h3>
            <p className="mt-2 text-sm text-gray-600">
              Login now to explore your personalized career path and unlock
              AI-powered recommendations tailored just for you.
            </p>
            <div className="mt-4">
              <Link
                href="/auth"
                className="inline-block bg-primary text-white px-4 py-2 rounded-md"
              >
                Login to Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
