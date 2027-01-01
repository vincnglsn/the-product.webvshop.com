"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

export function Header() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "same-origin" })
      .then((r) => {
        if (r.ok) setLoggedIn(true);
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07090e]/85 border-b border-white/10 transition-all">
      {/* Barre d'urgence & promo */}
      <div className="bg-gradient-to-r from-[#00d2ff] via-[#e024c3] to-[#ff5670] text-black text-xs sm:text-sm font-extrabold py-1.5 px-4 text-center tracking-wide uppercase flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-black animate-ping" />
        <span>🔥 Offre de Lancement Spéciale : -50% aujourd&apos;hui • Expédition 24/48h</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Logo The Product */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d2ff] to-[#e024c3] flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <span className="text-black font-black text-xl tracking-tighter">P1</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
                THE PRODUCT
                <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-[#00d2ff] border border-cyan-500/30">
                  Official
                </span>
              </span>
              <span className="text-[11px] text-gray-400 -mt-1">par WebVShop</span>
            </div>
          </Link>
          <a
            href="https://webvshop.com/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-gray-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white"
            title="Retourner sur l'accueil principal WebVShop"
          >
            <span aria-hidden="true" className="text-[#00d2ff]">←</span>
            <span>Accueil WebVShop</span>
          </a>
        </div>

        {/* Accès rapide écosystème WebVShop + Connexion en haut à droite */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="https://webvshop.com"
            className="hidden sm:inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg border border-white/10 hover:border-white/20"
          >
            <span>← Écosystème WebVShop</span>
          </a>
          <a
            href="https://webvshop.com/compte/"
            className={
              loggedIn
                ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/55 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/25 whitespace-nowrap"
                : "inline-flex items-center gap-1.5 rounded-full border border-rose-500/55 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500/25 whitespace-nowrap"
            }
            title="Se connecter ou accéder à mon compte, mes achats et mon Pass Lire & Écouter"
          >
            {loggedIn ? (
              <>
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Mon compte</span>
              </>
            ) : (
              <span>👤 Connexion</span>
            )}
          </a>
          <a
            href="#commander"
            className="btn-cyber-primary text-xs sm:text-sm py-2 px-4 rounded-xl font-bold flex items-center gap-1.5"
          >
            <span>Commander (9,90 €)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
