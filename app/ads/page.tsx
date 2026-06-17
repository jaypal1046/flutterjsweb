import React from "react";
import Link from "next/link";
import GoogleAd from "../../components/GoogleAd";

export default function AdsPage() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans overflow-hidden bg-zinc-950">
      {/* Background elements */}
      <div className="absolute inset-0 cyber-grid pointer-events-none z-0"></div>
      <div className="absolute inset-0 radial-glow pointer-events-none z-0"></div>

      {/* Header */}
      <header className="relative z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">
              F
            </Link>
            <Link href="/" className="text-lg font-bold tracking-tight text-white hover:opacity-90 transition-opacity">
              FlutterJS<span className="text-cyan-400">.web</span>
            </Link>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              &larr; Back to Landing Page
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            AdSense Layout Showcase
          </h1>
          <p className="mt-2 text-zinc-400 max-w-3xl">
            Preview standard programmatic advertisement units integrated within a responsive, high-end web app design. These fallback panels automatically render as live AdSense blocks once verified by Google.
          </p>
        </div>

        {/* 1. Leaderboard Ad Section */}
        <section className="mb-12 border border-zinc-900 bg-zinc-900/10 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-3">
            <h2 className="text-sm font-bold text-zinc-400 tracking-wider uppercase">
              1. Top Leaderboard Banner (Auto Responsive)
            </h2>
            <span className="text-[10px] text-zinc-500 font-mono">Format: auto | Slot: 9876543210</span>
          </div>
          <GoogleAd slot="9876543210" format="auto" />
        </section>

        {/* 2. Grid with Sidebar & Content Ads */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article Content Column */}
          <div className="lg:col-span-2 space-y-8">
            <section className="border border-zinc-900 bg-zinc-900/10 rounded-2xl p-8 backdrop-blur-sm">
              <span className="text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/60 px-2.5 py-1 rounded-full">
                Developer Note
              </span>
              <h3 className="text-xl font-bold text-white mt-4 mb-2">How AdSense Integration Works</h3>
              <p className="text-zinc-400 leading-relaxed text-sm mb-4">
                The layout includes a layout verification file placed directly at <code className="text-cyan-400 font-mono">/ads.txt</code> containing the publisher record. The Next.js layout imports the AdSense framework asynchronously and initializes placeholders using Client-side hooks.
              </p>
              <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 font-mono text-xs text-zinc-500 overflow-x-auto">
                <span className="text-zinc-400">&lt;</span><span className="text-cyan-400">GoogleAd</span>{" "}
                <span className="text-yellow-400">slot</span>=<span className="text-emerald-400">&quot;1122334455&quot;</span>{" "}
                <span className="text-yellow-400">format</span>=<span className="text-emerald-400">&quot;fluid&quot;</span>{" "}
                <span className="text-zinc-400">/&gt;</span>
              </div>
            </section>

            {/* Inline Flow Ad */}
            <section className="border border-zinc-900 bg-zinc-900/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-3">
                <h2 className="text-sm font-bold text-zinc-400 tracking-wider uppercase">
                  2. Native Inline Content Ad (Fluid Flow)
                </h2>
                <span className="text-[10px] text-zinc-500 font-mono">Format: fluid | Slot: 1122334455</span>
              </div>
              <p className="text-zinc-400 text-sm mb-6">
                This horizontal card container style blends naturally into feeds or articles.
              </p>
              <GoogleAd slot="1122334455" format="fluid" />
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <section className="border border-zinc-900 bg-zinc-900/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between min-h-[350px]">
              <div>
                <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-3">
                  <h2 className="text-sm font-bold text-zinc-400 tracking-wider uppercase">
                    3. Sidebar Ad Block
                  </h2>
                  <span className="text-[10px] text-zinc-500 font-mono">Slot: 8877665544</span>
                </div>
                <p className="text-zinc-400 text-sm mb-6">
                  Perfect size for sidebar widgets or sticky columns on larger monitors.
                </p>
              </div>
              
              <div className="mt-auto">
                <GoogleAd slot="8877665544" format="rectangle" />
              </div>
            </section>

            {/* Tips Section */}
            <section className="border border-zinc-800 bg-cyan-950/10 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-cyan-400 mb-2">⚡ Pro Tips</h4>
              <ul className="text-xs text-zinc-400 space-y-2 list-disc pl-4 leading-relaxed">
                <li>Double check your Publisher ID records matching <code className="text-white font-mono">pub-4632777473354952</code>.</li>
                <li>Verify your site ownership in the Google AdSense dashboard under the "Sites" menu.</li>
                <li>Wait 24-48 hours after launching ads.txt configurations for bots to crawl the records.</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-900 bg-zinc-950 py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-zinc-500">
            FlutterJS Web Showcase Ads Module
          </span>
          <div className="flex gap-6 text-xs text-zinc-500">
            <Link href="/" className="hover:text-white transition-colors">Home Page</Link>
            <Link href="/ads.txt" className="hover:text-white transition-colors">ads.txt</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
