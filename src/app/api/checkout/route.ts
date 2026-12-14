import { NextResponse } from "next/server";

// Le paiement Stripe direct est supprimé (14/12/2026) : toutes les commandes passent par Shopify.
export async function POST() {
  return NextResponse.json(
    { error: "Le paiement se fait désormais sur notre boutique Shopify." },
    { status: 410 }
  );
}
