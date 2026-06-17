import React from "react";
import Link from "next/link";
import GoogleAd from "../components/GoogleAd";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans overflow-hidden bg-zinc-950">
      {/* Decorative Grids and Blurs */}
      <div className="absolute inset-0 cyber-grid pointer-events-none z-0"></div>
      <div className="absolute inset-0 radial-glow pointer-events-none z-0"></div>
      <div className="absolute inset-0 radial-glow-purple pointer-events-none z-0"></div>

      {/* Header */}
      <header className="relative z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">
              F
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              FlutterJS<span className="text-cyan-400">.web</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#docs" className="hover:text-white transition-colors">Docs</a>
            <Link href="/ads" className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5">
              Ads Showcase
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800 rounded">Live</span>
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/ads" 
              className="text-xs font-semibold text-zinc-300 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 px-4 py-2 rounded-lg transition-all"
            >
              Test Ads Page
            </Link>
            <a 
              href="#get-started" 
              className="text-xs font-bold text-black bg-white hover:bg-zinc-200 px-4 py-2 rounded-lg transition-all shadow-md shadow-white/5"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 text-xs font-semibold mb-6 animate-pulse-slow">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            Version 2.0 Web Canvas Runtime Released
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Build Stunning Flutter UIs,{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Compiled for Pure Web JS
            </span>
          </h1>

          <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            FlutterJS is a next-generation layout engine that maps compiled Flutter canvas objects and reactive states into performant, lightweight client-side JavaScript.
          </p>

          {/* Quick Actions */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#get-started"
              className="w-full sm:w-auto text-sm font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
            >
              Start Building Free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <Link
              href="/ads"
              className="w-full sm:w-auto text-sm font-semibold text-white bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700 px-8 py-3.5 rounded-xl transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              Explore Ad Units
            </Link>
          </div>

          {/* Interactive Code Mockup */}
          <div className="mt-16 max-w-3xl mx-auto border border-zinc-800 bg-zinc-900/30 backdrop-blur-lg rounded-2xl p-2.5 shadow-2xl shadow-cyan-500/5 animate-float">
            <div className="border border-zinc-800 bg-zinc-950 rounded-xl overflow-hidden text-left">
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 bg-zinc-900/30">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-xs font-mono text-zinc-500">terminal &mdash; bash</span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed text-zinc-400">
                <p className="text-zinc-500"># Install the FlutterJS runtime</p>
                <p className="text-white"><span className="text-cyan-400">$</span> npm install @flutterjs/web-runtime</p>
                <p className="text-zinc-500 mt-4"># Mount a simple widget trees</p>
                <p className="text-white">
                  <span className="text-indigo-400">import</span> {"{ FlutterWeb }"} <span className="text-indigo-400">from</span> <span className="text-emerald-400">"@flutterjs/web-runtime"</span>;
                </p>
                <p className="text-white">
                  <span className="text-yellow-400">FlutterWeb</span>.<span className="text-cyan-400">mount</span>({`{`}
                </p>
                <p className="text-white pl-4">
                  targetId: <span className="text-emerald-400">"canvas-root"</span>,
                </p>
                <p className="text-white pl-4">
                  widget: <span className="text-amber-300">Container</span>({`{`} color: <span className="text-emerald-400">"#06b6d4"</span>, child: <span className="text-amber-300">Text</span>(<span className="text-emerald-400">"Hello Flutter!"</span>) {`}`})
                </p>
                <p className="text-white">{`}`});</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid Section */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-900">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineered for Extreme Web Performance
            </h2>
            <p className="mt-4 text-zinc-400">
              Get the structural layout precision of Flutter paired with the speed and utility of clean modern Javascript.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 p-8 rounded-2xl transition-all group duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-800/50 flex items-center justify-center text-cyan-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Instant Canvas Mounting</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Render pixel-perfect layouts inside web browser views using hardware-accelerated elements. Hides canvas artifacts instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 p-8 rounded-2xl transition-all group duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800/50 flex items-center justify-center text-blue-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Zero-Overhead Bridge</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Connect external JS states, React components, and HTML controls with Dart engines without mapping delays or UI lags.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 p-8 rounded-2xl transition-all group duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-950 border border-indigo-800/50 flex items-center justify-center text-indigo-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.2" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Reactive Hot Reload</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Modify files in your IDE and watch your changes reflect instantly inside the browser canvas without losing application state records.
              </p>
            </div>
          </div>
        </section>

        {/* Sponsor Banner Slot */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-zinc-900">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mb-2">
              Sponsored Advertisement Area
            </p>
            {/* Embedded GoogleAd Component (using placeholder since slot is dummy) */}
            <GoogleAd slot="placeholder_banner" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs">
              F
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              FlutterJS<span className="text-cyan-400">.web</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-xs text-zinc-500 font-medium">
            <a href="#features" className="hover:text-zinc-300 transition-colors">Features</a>
            <a href="#docs" className="hover:text-zinc-300 transition-colors">Documentation</a>
            <Link href="/ads" className="hover:text-zinc-300 transition-colors text-cyan-500 font-semibold">
              Showcase Ads Unit
            </Link>
            <Link href="/ads.txt" className="hover:text-zinc-300 transition-colors">
              ads.txt Verification
            </Link>
          </div>

          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} FlutterJS Web. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
