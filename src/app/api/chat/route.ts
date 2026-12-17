import { NextRequest, NextResponse } from "next/server";
import { THE_PRODUCTS, type Product } from "@/lib/products";

const CONTACT = "contact@webvshop.com";

type ChatTurn = { role: "user" | "assistant"; content: string };

type ProductCard = {
  slug: string;
  id: string;
  name: string;
  priceCents: number;
  currency: string;
  imageUrl: string | null;
  inStock: boolean;
};

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toCard(p: Product): ProductCard {
  const solo = p.offers.find((o) => o.id === "solo") || p.offers[0];
  return {
    slug: p.slug,
    id: p.id,
    name: p.name,
    priceCents: solo ? solo.price_cents : p.price_cents,
    currency: p.currency || "EUR",
    imageUrl: p.image_url || null,
    inStock: p.in_stock,
  };
}

const DEFAULT_SUGGESTIONS = [
  "Quel produit recommandez-vous ?",
  "Quels sont les délais de livraison ?",
  "Où en est ma commande ?",
];

export async function POST(request: NextRequest) {
  let body: { messages?: ChatTurn[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide" }, { status: 400 });
  }

  const messages = Array.isArray(body?.messages) ? body.messages : [];
  const lastUser = [...messages].reverse().find((m) => m && m.role === "user" && typeof m.content === "string");
  if (!lastUser) {
    return NextResponse.json({ error: "Messages invalides" }, { status: 400 });
  }

  const q = normalize(lastUser.content.slice(0, 1000));
  const catalog = Object.values(THE_PRODUCTS);

  if (/(ma commande|mon colis|ou en est|suivi|tracking|numero de commande|statut)/.test(q)) {
    return NextResponse.json({
      reply: `Votre commande est expédiée sous 24 à 48h ouvrées avec un numéro de suivi envoyé par e-mail. Pour toute question sur une commande en cours, écrivez-nous à ${CONTACT} avec votre nom ou numéro de commande.`,
      products: [],
      suggestions: ["Quels sont les délais de livraison ?", "Comment effectuer un retour ?"],
    });
  }

  if (/(livraison|livrer|delai|expedi|frais de port|combien de temps)/.test(q)) {
    return NextResponse.json({
      reply:
        "La livraison est offerte en France, Belgique, Suisse et Luxembourg ! Expédition sous 24/48h ouvrées avec numéro de suivi postal transmis par e-mail.",
      products: [],
      suggestions: ["Le paiement est-il sécurisé ?", "Comment effectuer un retour ?", "Quel produit recommandez-vous ?"],
    });
  }

  if (/(retour|rembours|retract|echange|defectueux|casse|annuler)/.test(q)) {
    return NextResponse.json({
      reply: `Vous disposez d'une garantie Satisfait ou Remboursé de 14 jours sans motif. Écrivez-nous à ${CONTACT} pour initier un retour ou un remboursement (réponse sous 48h ouvrées).`,
      products: [],
      suggestions: ["Quels sont les délais de livraison ?", "Quel produit recommandez-vous ?"],
    });
  }

  if (/(paiement|payer|carte|stripe|securis|apple pay|google pay)/.test(q)) {
    return NextResponse.json({
      reply:
        "Le paiement s'effectue par carte bancaire, Apple Pay ou Google Pay via Stripe SSL 256 bits : vos données bancaires sont 100% protégées.",
      products: [],
      suggestions: ["Quels sont les délais de livraison ?", "Quel produit recommandez-vous ?"],
    });
  }

  if (/(contact|joindre|humain|service client|email|telephone|reclamation)/.test(q)) {
    return NextResponse.json({
      reply: `Vous pouvez contacter notre équipe directement à ${CONTACT} (réponse sous 48h ouvrées).`,
      products: [],
      suggestions: DEFAULT_SUGGESTIONS,
    });
  }

  const tokens = q
    .split(" ")
    .filter((w) => w.length >= 3 && !["les", "des", "une", "pour", "avec", "sur", "dans", "est", "que", "qui", "pas", "vous", "cherche", "produit"].includes(w));

  const scored = catalog
    .map((p) => {
      const hay = normalize([p.name, p.subtitle, p.slug, ...p.highlights].join(" "));
      let score = 0;
      for (const t of tokens) {
        if (hay.includes(t)) score += 2;
      }
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length > 0) {
    return NextResponse.json({
      reply: "Voici les produits vedettes qui correspondent à votre demande :",
      products: scored.map((x) => toCard(x.p)),
      suggestions: ["Quels sont les délais de livraison ?", "Le paiement est-il sécurisé ?"],
    });
  }

  if (/^(bonjour|bonsoir|salut|hello|coucou|hey)\b/.test(q)) {
    return NextResponse.json({
      reply:
        "Bonjour ! Je suis le conseiller de The Product by WebVShop. Je peux vous guider sur nos produits vedettes, la livraison, les retours ou le paiement.",
      products: [],
      suggestions: DEFAULT_SUGGESTIONS,
    });
  }

  if (/(recommand|conseil|cadeau|idee|populaire|best|produit|vedette|tendance)/.test(q)) {
    return NextResponse.json({
      reply: "Voici nos produits vedettes les plus populaires du moment :",
      products: catalog.slice(0, 3).map(toCard),
      suggestions: ["Quels sont les délais de livraison ?", "Comment effectuer un retour ?"],
    });
  }

  return NextResponse.json({
    reply: `Je n'ai pas bien compris votre demande. Parlez-moi d'un produit (câble 240W, inclinomètre laser, aérateur robinet, scelleur, souffleur turbo…) ou posez une question sur la livraison et les retours. Sinon écrivez-nous à ${CONTACT}.`,
    products: [],
    suggestions: DEFAULT_SUGGESTIONS,
  });
}
