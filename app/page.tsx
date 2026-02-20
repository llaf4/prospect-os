'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-emerald-500/20">
        <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="text-white">Prospect</span>
            <span className="text-emerald-500">-os</span>
          </div>
          <Link 
            href="/terminal"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
          >
            View Demo
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="py-24 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">Miami Real Estate</span>
            <br />
            <span className="text-emerald-500">Leads. Daily.</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Off-market properties delivered to your terminal every morning. 
            Probate, foreclosure, and tax delinquent leads ready to wholesale.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/terminal"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Try Demo
            </Link>
            <button className="px-8 py-4 border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 font-bold rounded-lg text-lg transition-colors">
              See Pricing
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 py-24">
          <div className="bg-[#1a1a2e] border border-emerald-500/20 rounded-xl p-8">
            <div className="text-emerald-500 text-4xl mb-4">📍</div>
            <h3 className="text-2xl font-bold mb-4">Miami-Focused</h3>
            <p className="text-gray-400">
              Every lead is from Miami-Dade County. Filter by ZIP code to target your farm area.
            </p>
          </div>

          <div className="bg-[#1a1a2e] border border-emerald-500/20 rounded-xl p-8">
            <div className="text-emerald-500 text-4xl mb-4">🔥</div>
            <h3 className="text-2xl font-bold mb-4">Fresh Daily</h3>
            <p className="text-gray-400">
              New leads delivered every 24 hours. We track probate, foreclosure, and tax records continuously.
            </p>
          </div>

          <div className="bg-[#1a1a2e] border border-emerald-500/20 rounded-xl p-8">
            <div className="text-emerald-500 text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold mb-4">High Equity</h3>
            <p className="text-gray-400">
              Every lead includes equity estimates, ARV, and owner contact info. HOT/WARM scoring included.
            </p>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="py-24">
          <h2 className="text-5xl font-bold text-center mb-16">
            Start for <span className="text-emerald-500">$24</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-[#1a1a2e] border border-emerald-500/20 rounded-xl p-8">
              <div className="text-4xl font-bold text-emerald-500 mb-2">$24</div>
              <div className="text-xl font-bold mb-6">Starter</div>
              <ul className="space-y-3 text-gray-400 mb-8">
                <li>✓ 10 leads/week</li>
                <li>✓ 2 ZIP codes</li>
                <li>✓ Owner contact info</li>
                <li>✓ Equity estimates</li>
              </ul>
              <button className="w-full py-3 border border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 rounded-lg font-semibold transition-colors">
                Get Started
              </button>
            </div>

            {/* Pro */}
            <div className="bg-[#1a1a2e] border-2 border-emerald-500 rounded-xl p-8 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald-500 text-sm font-bold rounded-full">
                POPULAR
              </div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">$49</div>
              <div className="text-xl font-bold mb-6">Pro</div>
              <ul className="space-y-3 text-gray-400 mb-8">
                <li>✓ 25 leads/week</li>
                <li>✓ 5 ZIP codes</li>
                <li>✓ Owner contact info</li>
                <li>✓ Equity estimates</li>
                <li>✓ HOT/WARM scoring</li>
              </ul>
              <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-colors">
                Get Started
              </button>
            </div>

            {/* Elite */}
            <div className="bg-[#1a1a2e] border border-emerald-500/20 rounded-xl p-8">
              <div className="text-4xl font-bold text-emerald-500 mb-2">$99</div>
              <div className="text-xl font-bold mb-6">Elite</div>
              <ul className="space-y-3 text-gray-400 mb-8">
                <li>✓ Unlimited leads</li>
                <li>✓ All Miami-Dade</li>
                <li>✓ Owner contact info</li>
                <li>✓ Equity estimates</li>
                <li>✓ HOT/WARM scoring</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full py-3 border border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 rounded-lg font-semibold transition-colors">
                Get Started
              </button>
            </div>
          </div>

          <p className="text-center text-gray-500 mt-8">
            7-day free trial • No credit card required
          </p>
        </div>

        {/* CTA Section */}
        <div className="py-24 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to start wholesaling?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Get your first leads in 2 minutes.
          </p>
          <Link 
            href="/terminal"
            className="inline-block px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg text-lg transition-colors"
          >
            Try Demo Terminal
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-500/20 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
          <p>© 2026 Prospect-os • Miami Real Estate Terminal</p>
        </div>
      </footer>
    </div>
  );
}
