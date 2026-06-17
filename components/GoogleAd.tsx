"use client";

import React, { useEffect, useRef } from "react";

interface GoogleAdProps {
  client?: string;
  slot?: string;
  format?: string;
  responsive?: string;
  style?: React.CSSProperties;
  className?: string;
}

export default function GoogleAd({
  client = "ca-pub-4632777473354952",
  slot = "1234567890",
  format = "auto",
  responsive = "true",
  style,
  className = "",
}: GoogleAdProps) {
  const insRef = useRef<HTMLModElement>(null);
  
  // Real AdSense slots are strictly numeric strings. If it has characters, it's a placeholder.
  const isRealAd = /^\d+$/.test(slot);

  useEffect(() => {
    if (isRealAd && insRef.current) {
      const isProcessed = insRef.current.getAttribute("data-adsbygoogle-status") === "done";
      const isAlreadyPushed = (insRef.current as any)._adPushed;

      if (!isProcessed && !isAlreadyPushed) {
        try {
          (insRef.current as any)._adPushed = true;
          const adsbygoogle = (window as any).adsbygoogle || [];
          adsbygoogle.push({});
        } catch (e) {
          console.warn("[GoogleAd] AdSense push error:", e);
        }
      }
    }
  }, [isRealAd, slot]);

  return (
    <div className={`google-ad-container ${className}`} style={{ margin: "16px 0", width: "100%" }}>
      {isRealAd ? (
        <>
          <ins
            ref={insRef}
            className="adsbygoogle"
            style={{ display: "block", minHeight: "90px", textDecoration: "none", ...style }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive={responsive}
          />
          {/* Sibling fallback box: automatically hidden via CSS when .adsbygoogle is not empty */}
          <div className="google-ad-placeholder border border-zinc-800 bg-zinc-900/40 backdrop-blur-md rounded-xl p-4 min-h-[100px] flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/30">
            <div className="google-ad-header flex justify-between items-center text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                Ads by Google
              </span>
              <span className="google-ad-choices flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
                AdChoices
              </span>
            </div>
            
            <div className="google-ad-body flex justify-between items-center gap-4 mt-3">
              <div className="google-ad-info">
                <h5 className="text-xs font-semibold text-zinc-300">AdSense Sponsored Unit</h5>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Slot: {slot} | Client: {client}</p>
              </div>
              <a
                href="https://google.com/adsense"
                target="_blank"
                rel="noopener noreferrer"
                className="google-ad-cta text-[10px] font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 px-3 py-1.5 rounded-lg shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-200"
              >
                Sponsored Link ↗
              </a>
            </div>
          </div>
        </>
      ) : (
        /* Styled Glassmorphic Fallback Banner */
        <div className="google-ad-placeholder border border-zinc-800 bg-zinc-900/40 backdrop-blur-md rounded-xl p-4 min-h-[100px] flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/30">
          <div className="google-ad-header flex justify-between items-center text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
              Ads by Google
            </span>
            <span className="google-ad-choices flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
              AdChoices
            </span>
          </div>
          
          <div className="google-ad-body flex justify-between items-center gap-4 mt-3">
            <div className="google-ad-info">
              <h5 className="text-xs font-semibold text-zinc-300">AdSense Sponsored Unit</h5>
              <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Slot: {slot} | Client: {client}</p>
            </div>
            <a
              href="https://google.com/adsense"
              target="_blank"
              rel="noopener noreferrer"
              className="google-ad-cta text-[10px] font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 px-3 py-1.5 rounded-lg shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-200"
            >
              Sponsored Link ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
