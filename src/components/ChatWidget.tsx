"use client";

import { useEffect, useRef, useState } from "react";

const CONTACT_EMAIL = "contact@webvshop.com";

type ProductCard = {
  slug: string;
  id: string;
  name: string;
  priceCents: number;
  currency: string;
  imageUrl: string | null;
  inStock: boolean;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  products?: ProductCard[];
  suggestions?: string[];
};

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Bonjour, je suis le conseiller de The Product by WebVShop. Je peux vous aider à choisir un produit, suivre une commande ou répondre à vos questions sur la livraison et les retours. Pour une question plus précise, écrivez-nous à " +
    CONTACT_EMAIL +
    ".",
};

const SUGGESTIONS = [
  "Quel produit recommandez-vous ?",
  "Où en est ma commande ?",
  "Quels sont les délais de livraison ?",
];

function formatPrice(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",") + " €";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const lastMessage = messages[messages.length - 1];
  const lastSuggestions =
    messages.length === 1 ? SUGGESTIONS : lastMessage.role === "assistant" ? (lastMessage.suggestions ?? []) : [];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/the-product/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(1).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        products?: ProductCard[];
        suggestions?: string[];
      };
      setMessages([
        ...next,
        {
          role: "assistant",
          content: data.reply ?? "Je rencontre un souci technique. Écrivez-nous à " + CONTACT_EMAIL + ".",
          products: data.products,
          suggestions: data.suggestions,
        },
      ]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Connexion impossible pour le moment. Écrivez-nous à " + CONTACT_EMAIL + ".",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Conseiller The Product"
          className="fixed inset-x-3 bottom-20 z-50 flex h-[32rem] max-h-[calc(100dvh-6rem)] flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-950 shadow-xl sm:inset-x-auto sm:right-5 sm:w-96"
        >
          <div className="flex items-center justify-between bg-stone-100 px-4 py-3 text-stone-900">
            <span className="font-medium">Conseiller The Product</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="text-lg leading-none">
              ×
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col gap-2 ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.role === "user" ? "bg-stone-100 text-stone-900" : "bg-stone-900 text-stone-200"
                  }`}
                >
                  {m.content}
                </div>
                {m.products && m.products.length > 0 && (
                  <div className="flex w-full flex-col gap-2">
                    {m.products.map((p) => (
                      <a
                        key={p.slug}
                        href="/accessoires-malins/"
                        className="flex gap-3 rounded-xl border border-stone-700 bg-stone-900 p-2 hover:border-stone-500"
                      >
                        {p.imageUrl && (
                          <img src={p.imageUrl} alt={p.name} className="h-14 w-14 shrink-0 rounded-lg object-cover bg-stone-800" />
                        )}
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <span className="truncate text-sm font-medium text-stone-50">{p.name}</span>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-stone-50">{formatPrice(p.priceCents)}</span>
                            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-900">Voir</span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {!loading && lastSuggestions.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {lastSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-stone-700 px-3 py-1 text-xs text-stone-300 hover:bg-stone-900"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {loading && <p className="text-sm text-stone-400">Recherche en cours…</p>}
            <div ref={endRef} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-stone-800 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Votre question…"
              aria-label="Votre message"
              className="min-w-0 flex-1 rounded-full border border-stone-700 bg-stone-900 px-4 py-2 text-sm text-stone-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-900 disabled:opacity-50"
            >
              Envoyer
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fermer le conseiller" : "Ouvrir le conseiller"}
        data-chat-launcher
        className="fixed bottom-5 right-5 z-50 rounded-full bg-stone-100 px-5 py-3 text-sm font-medium text-stone-900 shadow-lg hover:bg-white"
      >
        {open ? "Fermer" : "Une question ?"}
      </button>
    </>
  );
}
