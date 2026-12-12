export type ProductOffer = {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  quantity: number;
  price_cents: number;
  compare_price_cents: number;
  savings_text: string;
};

export type ProductVariant = {
  id: string;
  name: string;
  color_code: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  badge: string;
  rating: number;
  reviews_count: number;
  sales_count: string;
  currency: string;
  price_cents: number;
  compare_price_cents: number;
  in_stock: boolean;
  images: string[];
  image_url: string;
  video_hook_title: string;
  highlights: string[];
  features: { icon: string; title: string; desc: string }[];
  specs: { label: string; value: string }[];
  offers: ProductOffer[];
  variants: ProductVariant[];
  faqs: { q: string; a: string }[];
};

export const THE_PRODUCT: Product = {
  id: "the-product-01",
  slug: "cable-plat-charge-rapide-240w-support-integre",
  name: "Câble Plat Ultra-Rapide 240W & Support Pliable Invisible 2-en-1",
  subtitle: "The Product by WebVShop • Le N°1 des tendances validé pour vous.",
  badge: "🏆 LE N°1 DES TENDANCES • PLUS DE 3 400 EXEMPLAIRES VENDUS",
  rating: 4.9,
  reviews_count: 3120,
  sales_count: "3 400+ commandes expédiées ce mois-ci",
  currency: "EUR",
  price_cents: 790,
  compare_price_cents: 1990,
  in_stock: true,
  image_url: "/the-product/images/the-product-01.jpg",
  images: [
    "/the-product/images/the-product-01.jpg",
    "/the-product/images/the-product-02.jpg",
    "/the-product/images/the-product-03.jpg",
    "/the-product/images/the-product-04.jpg",
    "/the-product/images/the-product-05.jpg",
    "/the-product/images/the-product-06.jpg"
  ],
  video_hook_title: "Ne calez plus jamais votre téléphone contre une tasse de café.",
  highlights: [
    "Béquille escamotable en alliage de zinc à angle 90° : tient votre smartphone en portrait ou paysage sans trembler.",
    "Puissance 240W certifiée PD 3.1 : charge ultra-rapide de 0 à 80% en 25 min (smartphone, tablette, MacBook).",
    "Conception ruban plat en silicone liquide : zéro nœud, zéro torsion, résiste à +30 000 pliages.",
    "Gaming & Séries sans gêne : l'embout coudé ne bloque plus vos mains pendant vos sessions."
  ],
  features: [
    {
      icon: "⚡",
      title: "Charge Ultra-Rapide 240W",
      desc: "Puce intelligente E-Marker intégrée qui adapte le courant pour charger vos appareils à pleine vitesse en toute sécurité sans surchauffe."
    },
    {
      icon: "📐",
      title: "Support Pliable Invisible 90°",
      desc: "Dépliez la béquille métallique en un geste. Regardez vos séries, vidéos ou suivez vos recettes les mains libres pendant la charge."
    },
    {
      icon: "🛡️",
      title: "Silicone Liquide Blindé",
      desc: "Fini les gaines fragiles qui se dénudent après 2 mois. Le silicone texturé haut de gamme offre un toucher velours et une longévité extrême."
    },
    {
      icon: "🎮",
      title: "Confort Gaming & Streaming",
      desc: "L'angle à 90 degrés épouse la paume sans bloquer les doigts. Jouez à PUBG, Brawl Stars ou streamez sans que le câble ne vous gêne."
    }
  ],
  specs: [
    { label: "Puissance Maximale", value: "240W Power Delivery 3.1 (Rétrocompatible 100W, 66W, 45W, 20W)" },
    { label: "Connectique", value: "USB Type-C vers Type-C (Compatible chargeurs rapides)" },
    { label: "Débit de Transfert", value: "480 Mbps (Transfert de films et photos en quelques secondes)" },
    { label: "Matériaux", value: "Alliage de zinc renforcé + Silicone liquide haute densité" },
    { label: "Longueur", value: "1,20 mètre (Taille idéale bureau, lit, canapé et voyage)" },
    { label: "Compatibilité", value: "iPhone 15/16/17, Samsung Galaxy S20 à S26, Xiaomi, Pixel, iPad, MacBooks, PC portables USB-C, Nintendo Switch" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Câble Solo",
      badge: "Offre Découverte",
      popular: false,
      quantity: 1,
      price_cents: 790,
      compare_price_cents: 1990,
      savings_text: "Économisez 12,00 €"
    },
    {
      id: "duo",
      name: "Pack Duo (2 Câbles)",
      badge: "LE PLUS POPULAIRE (1 Bureau + 1 Nuit / Voyage)",
      popular: true,
      quantity: 2,
      price_cents: 1690,
      compare_price_cents: 3980,
      savings_text: "Économisez 22,90 € • 8,45 € / unité"
    },
    {
      id: "trio",
      name: "Pack Famille (3 Câbles)",
      badge: "MEILLEURE OFFRE GLOBALE",
      popular: false,
      quantity: 3,
      price_cents: 2290,
      compare_price_cents: 5970,
      savings_text: "Économisez 36,80 € • 7,63 € / unité"
    }
  ],
  variants: [
    { id: "noir", name: "Noir Titane (Furtif)", color_code: "#1f242d" },
    { id: "orange", name: "Orange Cyber (Édition Spéciale)", color_code: "#ff6b00" },
    { id: "blanc", name: "Blanc Pur (Minimaliste)", color_code: "#f0f2f5" }
  ],
  faqs: [
    {
      q: "Est-il compatible avec mon iPhone ou mon Samsung ?",
      a: "Oui, à 100 %. Dès que votre appareil dispose d'un port USB-C (comme les iPhone 15, 16, 17, tous les Samsung récents, Xiaomi, Huawei, Google Pixel, mais aussi iPad et ordinateurs portables USB-C), le câble fonctionne instantanément en charge rapide."
    },
    {
      q: "Le support tient-il bien avec une coque de téléphone ?",
      a: "Absolument. La béquille en alliage de zinc a été conçue pour supporter n'importe quel smartphone, qu'il ait une coque fine ou une coque renforcée antichoc, aussi bien en mode horizontal (paysage) qu'en mode vertical (portrait)."
    },
    {
      q: "Quelle est la durée de livraison ?",
      a: "Toutes les commandes sont expédiées sous 24 à 48h ouvrées avec numéro de suivi postal transmis par email. La livraison s'effectue en 5 à 10 jours ouvrés en France, Belgique, Suisse et Luxembourg."
    },
    {
      q: "Que se passe-t-il si je ne suis pas satisfait ?",
      a: "Vous bénéficiez de notre garantie 'Satisfait ou Remboursé' pendant 14 jours. Si le produit ne vous convient pas, notre service client basé en France vous rembourse sans tracas."
    }
  ]
};

export async function getTheProduct(): Promise<Product> {
  return THE_PRODUCT;
}

export const THE_PRODUCT_02: Product = {
  id: "the-product-02",
  slug: "inclinometre-numerique-magnetique-double-laser",
  name: "Inclinomètre Numérique Magnétique 4 Faces & Double Laser",
  subtitle: "The Product #02 • Accessoires Malins • L'alignement laser millimétrique de poche.",
  badge: "⭐ THE PRODUCT #02 • ACCESSOIRES MALINS • NOUVEAUTÉ TIKTOK",
  rating: 4.9,
  reviews_count: 1840,
  sales_count: "2 100+ exemplaires vendus",
  currency: "EUR",
  price_cents: 1790,
  compare_price_cents: 3990,
  in_stock: true,
  image_url: "/the-product/images/the-product-02-01.jpg",
  images: [
    "/the-product/images/the-product-02-01.jpg"
  ],
  video_hook_title: "Ne posez plus jamais une étagère ou un tableau de travers.",
  highlights: [
    "Double faisceau laser bilatéral : projette des repères d'alignement horizontaux et verticaux nets jusqu'à 10 mètres.",
    "Aimants néodyme puissants sur les 4 faces : s'accroche solidement sur tuyaux métalliques, profilés et cadres métalliques.",
    "Écran LCD rétroéclairé rotatif à 360° : les chiffres pivotent automatiquement pour une lecture toujours à l'endroit.",
    "Recharge rapide USB Type-C : batterie lithium intégrée, autonomie longue durée pour tous vos chantiers et ateliers."
  ],
  features: [
    {
      icon: "🎯",
      title: "Double Laser de Précision",
      desc: "Lignes laser projetées simultanément des deux côtés pour aligner cadres, étagères, carrelages et menuiseries en un coup d'œil."
    },
    {
      icon: "🧲",
      title: "Base Magnétique 4 Faces",
      desc: "4 surfaces aimantées surpuissantes qui adhèrent instantanément à toute surface métallique, libérant totalement vos deux mains."
    },
    {
      icon: "🔄",
      title: "Affichage Rotatif Automatique",
      desc: "L'écran numérique s'oriente automatiquement quel que soit l'angle pour éviter les torticolis lors des prises de niveau délicates."
    },
    {
      icon: "🔋",
      title: "Batterie Lithium USB-C",
      desc: "Fini les piles bouton coûteuses. Rechargez rapidement sur n'importe quel câble USB-C ou batterie externe."
    }
  ],
  specs: [
    { label: "Plage de Mesure", value: "4 x 90° (0 à 360°)" },
    { label: "Précision", value: "±0,2° avec résolution 0,05°" },
    { label: "Portée Laser", value: "Jusqu'à 10 mètres en intérieur" },
    { label: "Alimentation", value: "Batterie Lithium rechargeable USB-C (Câble inclus)" },
    { label: "Fixation", value: "Magnétique néodyme sur 4 côtés" },
    { label: "Dimensions & Poids", value: "60 x 60 x 30 mm • 120 g (Format ultra-compact poche)" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Inclinomètre Solo",
      badge: "Offre Spéciale Lancement",
      popular: false,
      quantity: 1,
      price_cents: 1790,
      compare_price_cents: 3990,
      savings_text: "Économisez 22,00 € (-55%)"
    },
    {
      id: "duo",
      name: "Pack Duo (2 Inclinomètres)",
      badge: "LE PLUS AVANTAGEUX (1 Maison + 1 Atelier)",
      popular: true,
      quantity: 2,
      price_cents: 2990,
      compare_price_cents: 7980,
      savings_text: "Économisez 49,90 € • 14,95 € / unité"
    }
  ],
  variants: [
    { id: "noir", name: "Noir Titane & Laser Rouge", color_code: "#1f242d" },
    { id: "argent", name: "Gris Sidéral & Laser Vert", color_code: "#71717a" }
  ],
  faqs: [
    {
      q: "Est-ce simple à utiliser pour un particulier sans notion de bricolage ?",
      a: "Très simple. Il suffit d'appuyer sur le bouton ON et de poser l'appareil : l'angle s'affiche immédiatement en degrés avec le niveau à bulle digital et les lasers tracent les lignes droites au mur."
    },
    {
      q: "Les aimants tiennent-ils fermement ?",
      a: "Oui, les 4 faces intègrent des aimants néodyme industriels capables de maintenir l'inclinomètre même sur des tubes verticaux sans glisser."
    },
    {
      q: "Comment s'effectue la recharge ?",
      a: "Grâce à son port USB Type-C standard, vous pouvez le brancher sur n'importe quel chargeur de smartphone, ordinateur ou powerbank."
    }
  ]
};

export const THE_PRODUCT_03: Product = {
  id: "the-product-03",
  slug: "aerateur-robinet-rotatif-3-modes-anti-eclaboussures",
  name: "Aérateur & Rallonge de Robinet Rotatif 3 Modes Anti-Éclaboussures",
  subtitle: "The Product #03 • Accessoires Malins • L'embout rotatif universel économique et puissant.",
  badge: "⭐ THE PRODUCT #03 • ACCESSOIRES MALINS • TENDANCE TIKTOK",
  rating: 4.9,
  reviews_count: 2410,
  sales_count: "4 200+ exemplaires vendus",
  currency: "EUR",
  price_cents: 790,
  compare_price_cents: 2990,
  in_stock: true,
  image_url: "/the-product/images/the-product-03-main.jpg",
  images: [
    "/the-product/images/the-product-03-main.jpg",
    "/the-product/images/the-product-03-02.jpg",
    "/the-product/images/the-product-03-03.jpg",
    "/the-product/images/the-product-03-04.jpg",
    "/the-product/images/the-product-03-05.jpg",
    "/the-product/images/the-product-03-06.jpg"
  ],
  video_hook_title: "Ne nettoyez plus votre évier avec un verre d'eau et ne subissez plus les éclaboussures.",
  highlights: [
    "3 Modes de jet sélectionnables : jet doux moussant, jet puissant dégraissant et pulvérisation large.",
    "Rotation totale multidirectionnelle : nettoie facilement les 4 recoins de l'évier sans éclabousser.",
    "Économie d'eau jusqu'à 40% : injection d'air microscopique sans aucune perte de pression.",
    "Installation universelle 30 secondes : compatible 99% des robinets (mâle 24mm et femelle 22/20mm)."
  ],
  features: [
    {
      icon: "💧",
      title: "3 Modes de Débit Adaptés",
      desc: "Changez de mode par simple rotation : cascade douce pour laver les mains ou le visage, jet concentré pour décoller les résidus de casseroles, et pulvérisation pour rincer les fruits."
    },
    {
      icon: "🔄",
      title: "Rotation Multidirectionnelle",
      desc: "Orientez le jet dans n'importe quelle direction pour remplir de grands récipients ou nettoyer les parois de l'évier en un tour de main."
    },
    {
      icon: "🌱",
      title: "Économie d'Eau & Facture Réduite",
      desc: "Le système venturi aère l'eau de façon optimale, réduisant la consommation de 30% à 40% tout en augmentant la sensation de pression."
    },
    {
      icon: "🛠️",
      title: "Montage Express Sans Outil",
      desc: "Se visse directement à la main sur votre robinet existant. Joints d'étanchéité antifuite et adaptateurs fournis."
    }
  ],
  specs: [
    { label: "Modes de Jet", value: "3 modes (Mousse doux, Jet puissant concentré, Pluie large)" },
    { label: "Orientation", value: "Tête rotative multi-angles articulée" },
    { label: "Matériaux", value: "ABS qualité supérieure & Finition chrome galvanoplastie 9 couches" },
    { label: "Compatibilité", value: "Universelle (Filetages standards 20 mm, 22 mm et 24 mm)" },
    { label: "Filtration", value: "Filtre tamis multicouche anti-impuretés et sédiments" },
    { label: "Entretien", value: "Buses silicone autonettoyantes anti-calcaire" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Embout Robinet Solo",
      badge: "Offre Découverte",
      popular: false,
      quantity: 1,
      price_cents: 790,
      compare_price_cents: 2990,
      savings_text: "Économisez 22,00 € (-73%)"
    },
    {
      id: "duo",
      name: "Pack Duo (2 Embouts)",
      badge: "LE PLUS POPULAIRE (1 Cuisine + 1 Salle de Bain)",
      popular: true,
      quantity: 2,
      price_cents: 1390,
      compare_price_cents: 3980,
      savings_text: "Économisez 25,90 € • 6,95 € / unité"
    },
    {
      id: "trio",
      name: "Pack Famille (3 Embouts)",
      badge: "MEILLEURE OFFRE GLOBALE",
      popular: false,
      quantity: 3,
      price_cents: 1890,
      compare_price_cents: 5970,
      savings_text: "Économisez 40,80 € • 6,30 € / unité"
    }
  ],
  variants: [
    { id: "chrome", name: "Chrome Brillant Miroir", color_code: "#e2e8f0" },
    { id: "noir", name: "Noir Mat Élégant", color_code: "#1f242d" }
  ],
  faqs: [
    {
      q: "Est-ce compatible avec mon robinet ?",
      a: "Oui, il est conçu avec un pas de vis universel et est fourni avec les joints adaptés pour s'adapter à plus de 99% des robinets de cuisine et salle de bain européens."
    },
    {
      q: "L'installation nécessite-t-elle un plombier ou des outils ?",
      a: "Aucun outil nécessaire ! Il suffit de dévisser votre ancien aérateur à la main et de visser le nouvel embout rotatif en insérant le joint fourni."
    },
    {
      q: "Est-ce que cela réduit la pression ?",
      a: "Au contraire, le système d'injection d'air dynamique accélère le débit d'eau tout en réduisant la consommation réelle, ce qui augmente l'efficacité du rinçage."
    }
  ]
};

export const THE_PRODUCT_04: Product = {
  id: "the-product-04",
  slug: "mini-scelleur-thermique-magnetique-rechargeable-2-en-1",
  name: "Mini Scelleur & Coupeur Thermique 2-en-1 Magnétique Rechargeable",
  subtitle: "The Product #04 • Accessoires Malins • L'accessoire hermétique instantané toujours à portée de main.",
  badge: "⭐ THE PRODUCT #04 • ACCESSOIRES MALINS • TENDANCE TIKTOK",
  rating: 4.9,
  reviews_count: 1980,
  sales_count: "3 800+ exemplaires vendus",
  currency: "EUR",
  price_cents: 990,
  compare_price_cents: 2490,
  in_stock: true,
  image_url: "/the-product/images/the-product-04-main.jpg",
  images: [
    "/the-product/images/the-product-04-main.jpg",
    "/the-product/images/the-product-04-02.jpg"
  ],
  video_hook_title: "Ne jetez plus jamais vos paquets entamés et dites adieu aux pinces en plastique encombrantes.",
  highlights: [
    "Double Fonction 2-en-1 : Scellage thermique à chaud d'un côté, lame rétractable de découpe sécurisée de l'autre.",
    "Fermeture hermétique sous vide : Préserve la fraîcheur et le croustillant des aliments sans aucune fuite d'air ni d'eau.",
    "Base magnétique intégrée : Se colle sur le réfrigérateur pour être immédiatement accessible en cuisine.",
    "Batterie lithium rechargeable USB-C : Écologique et économique, fini l'achat répétitif de piles jetables."
  ],
  features: [
    {
      icon: "🔥",
      title: "Scellage Thermique Instantané",
      desc: "Chauffe en moins de 3 secondes pour fusionner et sceller hermétiquement sachets de chips, céréales, snacks, café ou sachets de congélation."
    },
    {
      icon: "✂️",
      title: "Lame Découpeuse Sécurisée",
      desc: "Lame rétractable ultra-affûtée pour ouvrir proprement n'importe quel emballage sans risque de coupure ni besoin de ciseaux."
    },
    {
      icon: "🧲",
      title: "Aimant Puissant pour Frigo",
      desc: "Son dos magnétique se colle sur la porte de votre réfrigérateur ou de votre micro-ondes : impossible de le perdre au fond d'un tiroir."
    },
    {
      icon: "🔋",
      title: "Recharge Rapide USB Type-C",
      desc: "Batterie lithium intégrée offrant plusieurs semaines d'autonomie pour un scellage quotidien, rechargeable avec votre chargeur habituel."
    }
  ],
  specs: [
    { label: "Fonctions", value: "Scelleuse thermique à chaud + Cutter de précision rétractable" },
    { label: "Compatibilité Sachets", value: "PP, PE, PVC, sachets aluminium, sachets sous vide (épaisseur 0,1 à 0,3 mm)" },
    { label: "Fixation", value: "Bandeau magnétique néodyme pour fixation réfrigérateur" },
    { label: "Batterie & Recharge", value: "Lithium 400 mAh rechargeable via USB Type-C (câble inclus)" },
    { label: "Dimensions & Poids", value: "9,5 x 4 x 3,5 cm • 68 g ultra-léger et nomade" },
    { label: "Sécurité", value: "Verrouillage rotatif de sécurité anti-déclenchement accidentel" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Scelleur Magnétique Solo",
      badge: "Offre Découverte",
      popular: false,
      quantity: 1,
      price_cents: 590,
      compare_price_cents: 2490,
      savings_text: "Économisez 19,00 € (-76%)"
    },
    {
      id: "duo",
      name: "Pack Duo (2 Scelleurs)",
      badge: "LE PLUS DEMANDÉ (1 Cuisine + 1 Voiture / Bureau)",
      popular: true,
      quantity: 2,
      price_cents: 1690,
      compare_price_cents: 4980,
      savings_text: "Économisez 32,90 € • 8,45 € / unité"
    },
    {
      id: "trio",
      name: "Pack Trio Famille (3 Scelleurs)",
      badge: "MEILLEUR PRIX UNITAIRE",
      popular: false,
      quantity: 3,
      price_cents: 2290,
      compare_price_cents: 7470,
      savings_text: "Économisez 51,80 € • 7,63 € / unité"
    }
  ],
  variants: [
    { id: "blanc", name: "Blanc Pur Minimaliste", color_code: "#f8fafc" },
    { id: "noir", name: "Noir Carbone", color_code: "#1e293b" }
  ],
  faqs: [
    {
      q: "Quels types de sachets peut-on sceller ?",
      a: "Il fonctionne parfaitement sur tous les sachets plastiques alimentaires du quotidien : paquets de chips, sachets de congélation, emballages de biscuits, sachets de bonbons, café et pâtes."
    },
    {
      q: "Faut-il attendre qu'il préchauffe ?",
      a: "Non, le module thermique céramique monte en température en moins de 3 secondes dès la pression sur le levier."
    },
    {
      q: "La lame est-elle dangereuse pour les enfants ?",
      a: "Non, la lame est rétractable et protégée par un ergot de sécurité. Elle ne s'active que lorsque vous appuyez fermement sur la glissière dédiée."
    }
  ]
};

export const THE_PRODUCT_05: Product = {
  id: "the-product-05",
  slug: "mini-souffleur-depoussiereur-turbo-haute-pression-130000-rpm",
  name: "Mini Souffleur Dépoussiéreur Turbo Haute Pression 130 000 RPM",
  subtitle: "The Product #05 • Accessoires Malins • Le souffle supersonique compact qui remplace tous les aérosols jetables.",
  badge: "⭐ THE PRODUCT #05 • ACCESSOIRES MALINS • TENDANCE TIKTOK",
  rating: 4.95,
  reviews_count: 3150,
  sales_count: "5 400+ exemplaires vendus",
  currency: "EUR",
  price_cents: 2490,
  compare_price_cents: 5990,
  in_stock: true,
  image_url: "/the-product/images/the-product-05-main.jpg",
  images: [
    "/the-product/images/the-product-05-main.jpg",
    "/the-product/images/the-product-05-02.jpg"
  ],
  video_hook_title: "Ce mini jet de poche souffle plus fort qu'un compresseur d'atelier et tient dans votre main.",
  highlights: [
    "Moteur Brushless 130 000 tr/min : Vitesse de souffle phénoménale jusqu'à 52 m/s pour pulvériser la poussière tenace.",
    "Polyvalence totale : Nettoyage d'électronique, grilles d'aération auto, séchage carrosserie, allumage barbecue et matelas gonflables.",
    "100% Écologique et Économique : Remplace à vie les bombes à air comprimé chimiques jetables et coûteuses.",
    "Batterie Lithium 3 000 mAh USB-C : Jusqu'à 4h d'utilisation avec variateur de vitesse progressif à la gâchette."
  ],
  features: [
    {
      icon: "🌪️",
      title: "Puissance Sonique 130 000 RPM",
      desc: "Équipé d'une turbine d'aviation et d'un moteur sans balais (Brushless) générant une pression d'air phénoménale capable de décoller les saletés les plus incrustées."
    },
    {
      icon: "🌱",
      title: "Zéro Déchet & Zéro Aérosol",
      desc: "Fini d'acheter des bombes d'air comprimé qui crachent du liquide froid et se vident en 5 minutes. Un investissement unique et inusable."
    },
    {
      icon: "🚗",
      title: "Indispensable Auto & High-Tech",
      desc: "Déloge les miettes des claviers, désembue les rétroviseurs, chasse l'eau des interstices de carrosserie et dépoussière les consoles de jeu en quelques secondes."
    },
    {
      icon: "⚡",
      title: "Variateur & Recharge Type-C",
      desc: "Ajustez la puissance au millimètre grâce au variateur progressif. Rechargeable rapidement via n'importe quel port ou chargeur USB-C."
    }
  ],
  specs: [
    { label: "Vitesse Moteur", value: "130 000 tours/minute (Moteur Brushless haute vitesse)" },
    { label: "Vitesse du Vent", value: "Jusqu'à 52 m/s (pression de souffle extrême)" },
    { label: "Batterie", value: "Double accumulateur Lithium-ion 3 000 mAh (recharge USB-C rapide)" },
    { label: "Matériaux", value: "Alliage d'aluminium aéronautique & Coque thermo-résistante renforcée" },
    { label: "Poids & Gabarit", value: "290 g • Format canette ultra-compact (14 x 9 x 4 cm)" },
    { label: "Accessoires", value: "Buse magnétique haute concentration + câble de charge rapide Type-C" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Mini Jet Turbo Solo",
      badge: "Offre Flash",
      popular: false,
      quantity: 1,
      price_cents: 1990,
      compare_price_cents: 5990,
      savings_text: "Économisez 40,00 € (-66%)"
    },
    {
      id: "pack-pro",
      name: "Pack Pro (+ Kit 3 Buses Précision & Brosse)",
      badge: "LE PLUS DEMANDÉ",
      popular: true,
      quantity: 1,
      price_cents: 2990,
      compare_price_cents: 7990,
      savings_text: "Économisez 50,00 € • Kit embouts complet inclus"
    },
    {
      id: "duo",
      name: "Pack Duo (2 Turbos : 1 Maison + 1 Auto)",
      badge: "MEILLEUR PACK RENTABLE",
      popular: false,
      quantity: 2,
      price_cents: 4490,
      compare_price_cents: 11980,
      savings_text: "Économisez 74,90 € • 22,45 € / unité"
    }
  ],
  variants: [
    { id: "noir-titanium", name: "Noir Titane & Anneau Métallique", color_code: "#0f172a" },
    { id: "gris-sideral", name: "Gris Sidéral Mat", color_code: "#475569" }
  ],
  faqs: [
    {
      q: "Est-ce sans danger pour les composants électroniques de mon PC ?",
      a: "Absolument ! Contrairement aux bombes d'air comprimé chimiques qui projettent parfois des gaz liquides froids et conducteurs, le Mini Turbo souffle uniquement de l'air pur ambiant à sec."
    },
    {
      q: "Quelle est l'autonomie de la batterie ?",
      a: "À pleine puissance continue, l'autonomie est d'environ 15 à 20 minutes (ce qui correspond à 30 à 40 sessions de nettoyage de 30 secondes). À puissance intermédiaire, il tient jusqu'à 4 heures."
    },
    {
      q: "Peut-on l'utiliser pour allumer un feu ou gonfler un matelas ?",
      a: "Oui ! Son embout concentre le souffle pour attiser un barbecue ou une cheminée en 10 secondes sans projection, et permet de gonfler bouées et matelas rapidement."
    }
  ]
};

export const THE_PRODUCT_06: Product = {
  id: "the-product-06",
  slug: "marqueur-pointe-longue-trous-profonds-menuisier",
  name: "Marqueur à Pointe Longue Spécial Trous Profonds (Lot 4 à 12 pcs)",
  subtitle: "The Product #06 • Accessoires Malins • L'outil indispensable de traçage et perçage millimétré à travers les trous inaccessibles.",
  badge: "⭐ THE PRODUCT #06 • ACCESSOIRES MALINS • TENDANCE TIKTOK",
  rating: 4.97,
  reviews_count: 1840,
  sales_count: "4 200+ lots vendus",
  currency: "EUR",
  price_cents: 790,
  compare_price_cents: 1990,
  in_stock: true,
  image_url: "/the-product/images/the-product-06-main.jpg",
  images: [
    "/the-product/images/the-product-06-main.jpg",
    "/the-product/images/the-product-06-02.jpg",
    "/the-product/images/the-product-06-03.jpg"
  ],
  video_hook_title: "Ne perdez plus jamais vos repères de perçage au fond d'un trou inaccessible.",
  highlights: [
    "Pointe fine métallique de 20 mm : Passe à travers tous les trous profonds et étroits pour marquer au millimètre près.",
    "Encre étanche indélébile à séchage instantané : Ne bave pas et résiste aux frottements, à l'eau et à la poussière.",
    "Polyvalence absolue multi-surfaces : Adhère sur bois, métal, béton, carrelage, verre, plastique et profilés aluminium.",
    "Règle graduée intégrée 0 à 60 mm : Contrôlez vos profondeurs et entraxes instantanément sans sortir le mètre."
  ],
  features: [
    {
      icon: "📏",
      title: "Nez Métal 20mm Extra-Fin",
      desc: "La longue canule en acier inoxydable robuste traverse les profilés, étagères, goulottes et équerres sans se tordre ni s'écraser."
    },
    {
      icon: "💧",
      title: "Encre Permanente & Étanche",
      desc: "Formule spéciale séchant en 2 secondes, résistante aux projections d'eau, d'huile et d'intempéries sur chantiers."
    },
    {
      icon: "📐",
      title: "Graduation Règle 6 cm",
      desc: "Le corps du marqueur intègre une règle millimétrée de précision pour vérifier immédiatement l'épaisseur ou la profondeur de perçage."
    },
    {
      icon: "🎯",
      title: "Haute Visibilité Multi-Matériaux",
      desc: "Marquage net et visible sur les surfaces sombres ou claires (bois, fer, inox, brique, tuyaux PVC et faïence)."
    }
  ],
  specs: [
    { label: "Longueur de la Pointe", value: "20 mm (Pointe fine métallique ultra-résistante de 1,5 mm)" },
    { label: "Type d'Encre", value: "Encre permanente indélébile, étanche et anti-bavure" },
    { label: "Surfaces Compatibles", value: "Bois brut & verni, métal, carrelage, béton, verre, plastique, cuir" },
    { label: "Graduation", value: "Règle millimétrée gravée de 0 à 60 mm sur le corps" },
    { label: "Capuchon", value: "Capuchon à clip étanche avec repère couleur anti-dessèchement" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Lot Découverte (4 Marqueurs : Noir, Rouge, Bleu, Vert)",
      badge: "Offre Flash",
      popular: false,
      quantity: 4,
      price_cents: 790,
      compare_price_cents: 1990,
      savings_text: "Économisez 12,00 € (-60%)"
    },
    {
      id: "pack-pro",
      name: "Pack Artisan (8 Marqueurs : 2 Noirs, 2 Rouges, 2 Bleus, 2 Verts)",
      badge: "LE PLUS DEMANDÉ",
      popular: true,
      quantity: 8,
      price_cents: 1290,
      compare_price_cents: 2990,
      savings_text: "Économisez 17,00 € • 1,61 € / unité"
    },
    {
      id: "duo",
      name: "Coffret Chantier (12 Marqueurs Multi-Couleurs)",
      badge: "MEILLEUR PACK RENTABLE",
      popular: false,
      quantity: 12,
      price_cents: 1690,
      compare_price_cents: 4290,
      savings_text: "Économisez 26,00 € • 1,40 € / unité"
    }
  ],
  variants: [
    { id: "multi-couleurs", name: "Set 4 Couleurs (Noir, Rouge, Bleu, Vert)", color_code: "#2563eb" },
    { id: "tout-noir", name: "Set Tout Noir Atelier (4 Noirs)", color_code: "#0f172a" }
  ],
  faqs: [
    {
      q: "L'encre s'efface-t-elle avec l'humidité ou la poussière de chantier ?",
      a: "Non, il s'agit d'une encre permanente spéciale à séchage rapide, résistante aux projections d'eau et d'huile sur tout matériau."
    },
    {
      q: "La pointe risque-t-elle de s'enfoncer sous la pression ?",
      a: "La gaine en acier inoxydable protège la mèche feutre haute densité pour garantir une précision absolue même en appuyant fort."
    }
  ]
};

export const THE_PRODUCT_07: Product = {
  id: "the-product-07",
  slug: "mug-pile-de-livres-3d-verre-vitrail",
  name: "Mug Pile de Livres 3D Façon Vitrail — Verre Coloré Artisanal (325 ml)",
  subtitle: "The Product #07 • Accessoires Malins • La tasse virale incontournable des amoureux de lecture et de café.",
  badge: "⭐ THE PRODUCT #07 • ACCESSOIRES MALINS • VIRAL TIKTOK",
  rating: 4.95,
  reviews_count: 2450,
  sales_count: "3 800+ exemplaires vendus",
  currency: "EUR",
  price_cents: 1490,
  compare_price_cents: 2990,
  in_stock: true,
  image_url: "/the-product/images/the-product-07-main.jpg",
  images: [
    "/the-product/images/the-product-07-main.jpg",
    "/the-product/images/the-product-07-02.jpg",
    "/the-product/images/the-product-07-03.jpg",
    "/the-product/images/the-product-07-04.jpg",
    "/the-product/images/the-product-07-05.jpg"
  ],
  video_hook_title: "Le cadeau rêvé de tous les passionnés de lecture : buvez votre café dans une pile de livres en vitrail.",
  highlights: [
    "Design 3D sculpté en pile de livres : Relief texturé effet vitrail mosaïque multicolore qui capture magnifiquement la lumière.",
    "Verre borosilicate résistant à la chaleur : Parfait pour café chaud, thé, chocolat chaud ou boissons glacées (325 ml / 11 oz).",
    "Anse ergonomique en verre transparent : Prise en main confortable, équilibrée et agréable pour vos moments cocooning.",
    "Idée cadeau originale & mémorable : Le présent idéal pour lecteurs, étudiants, enseignants, collègues et fêtes de fin d'année."
  ],
  features: [
    {
      icon: "📚",
      title: "Effet Vitrail 3D Lumineux",
      desc: "Chaque livre empilé arbore des teintes translucides vibrantes (turquoise, ambre, rubis, bleu nuit) qui s'illuminent dès qu'un rayon de soleil traverse la tasse."
    },
    {
      icon: "☕",
      title: "Verre Borosilicate 325 ml",
      desc: "Contenance généreuse de 325 ml (11 oz) conçue pour résister aux chocs thermiques, du café brûlant du matin au thé glacé de l'après-midi."
    },
    {
      icon: "✨",
      title: "Finition Peinte & Reliefs Fins",
      desc: "Les tranches et reliures sculptées en relief donnent l'illusion d'une véritable miniature de bibliothèque posée sur votre bureau."
    },
    {
      icon: "🎁",
      title: "Cadeau Coup de Cœur Garanti",
      desc: "Livré dans un emballage protecteur anti-casse, prêt à offrir pour Noël, un anniversaire ou simplement sublimer votre coin lecture."
    }
  ],
  specs: [
    { label: "Contenance", value: "325 ml (11 oz) — format idéal café, latte, cappuccino ou thé" },
    { label: "Matériau", value: "Verre borosilicate épais peint effet vitrail avec anse transparente" },
    { label: "Design", value: "Sculpture 3D empilée façon 4 à 5 livres vintage multicolores" },
    { label: "Résistance Thermique", value: "Boissons chaudes et froides (-20°C à +120°C)" },
    { label: "Dimensions", value: "Hauteur ~10 cm • Diamètre ~8,5 cm • Poids ~320 g" },
    { label: "Entretien", value: "Lavage à la main doux recommandé pour préserver l'éclat des couleurs vitrail" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Mug Pile de Livres 3D Solo",
      badge: "Offre Flash Découverte",
      popular: false,
      quantity: 1,
      price_cents: 1490,
      compare_price_cents: 2990,
      savings_text: "Économisez 15,00 € (-50%)"
    },
    {
      id: "duo",
      name: "Pack Duo Lecture (2 Mugs 3D)",
      badge: "LE PLUS POPULAIRE (1 Pour Soi + 1 Cadeau)",
      popular: true,
      quantity: 2,
      price_cents: 2490,
      compare_price_cents: 5980,
      savings_text: "Économisez 34,90 € • 12,45 € / unité"
    },
    {
      id: "trio",
      name: "Coffret Club Lecture (3 Mugs 3D)",
      badge: "MEILLEUR PRIX / UNITÉ",
      popular: false,
      quantity: 3,
      price_cents: 3490,
      compare_price_cents: 8970,
      savings_text: "Économisez 54,80 € • 11,63 € / unité"
    }
  ],
  variants: [
    { id: "vitrail-classique", name: "Vitrail Multicolore Classique (Turquoise & Ambre)", color_code: "#0ea5e9" },
    { id: "vitrail-automne", name: "Vitrail Bibliothèque Chaude (Rubis & Or)", color_code: "#d97706" }
  ],
  faqs: [
    {
      q: "Peut-on y verser du café ou du thé très chaud ?",
      a: "Oui, le mug est fabriqué en verre borosilicate résistant à la chaleur, parfaitement adapté au café chaud, au thé, au latte et aux boissons glacées."
    },
    {
      q: "Comment entretenir le mug pour conserver ses couleurs éclatantes ?",
      a: "Un simple lavage à la main à l'eau tiède avec une éponge douce est recommandé afin de préserver durablement la brillance de la finition vitrail."
    },
    {
      q: "Le mug est-il bien protégé pendant la livraison ?",
      a: "Absolument. Chaque tasse est expédiée dans un coffret moulé anti-chocs spécialement conçu pour le transport sécurisé du verre."
    }
  ]
};

export const THE_PRODUCT_08: Product = {
  id: "the-product-08",
  slug: "feutres-gonflants-magiques-3d-popcorn-lot-12",
  name: "Feutres Magiques Gonflants 3D « Puffy Pens » — Effet Popcorn à la Chaleur (Lot de 12)",
  subtitle: "The Product #08 • Accessoires Malins • Dessinez, chauffez au sèche-cheveux et regardez vos dessins gonfler en 3D.",
  badge: "⭐ THE PRODUCT #08 • ACCESSOIRES MALINS • VIRAL TIKTOK NOËL",
  rating: 4.94,
  reviews_count: 1920,
  sales_count: "4 600+ coffrets vendus",
  currency: "EUR",
  price_cents: 1190,
  compare_price_cents: 2490,
  in_stock: true,
  image_url: "/the-product/images/the-product-08-main.jpg",
  images: [
    "/the-product/images/the-product-08-main.jpg",
    "/the-product/images/the-product-08-02.jpg",
    "/the-product/images/the-product-08-03.jpg",
    "/the-product/images/the-product-08-04.jpg",
    "/the-product/images/the-product-08-05.jpg"
  ],
  video_hook_title: "Dessinez, passez un coup de sèche-cheveux… et regardez vos dessins prendre vie en relief 3D velouté !",
  highlights: [
    "Effet Popcorn 3D Magique à la Chaleur : Un simple passage au sèche-cheveux fait gonfler l'encre en mousse douce et texturée en quelques secondes.",
    "Coffret Complet 12 Couleurs Vibrantes : Rose vif, rose pastel, pêche, rouge, orange, jaune, vert clair, vert émeraude, bleu ciel, bleu roi, bleu nuit et violet.",
    "Activité Créative Multi-Surfaces : Fonctionne sur papier épais, cartes de vœux, carton, bois, tissu et verre pour des créations uniques.",
    "Idée Cadeau Parfaite Enfants & DIY : Occupe les enfants loin des écrans tout en développant leur créativité (Noël, anniversaires, ateliers manuels)."
  ],
  features: [
    {
      icon: "✨",
      title: "Encre Thermo-Gonflante 3D",
      desc: "Tracez vos motifs normalement puis chauffez 20 à 40 secondes avec un sèche-cheveux classique : le dessin gonfle instantanément en relief velouté effet popcorn."
    },
    {
      icon: "🎨",
      title: "Palette 12 Couleurs Éclatantes",
      desc: "Un assortiment complet de 12 teintes lumineuses et pastel avec corps ergonomique facile à presser pour les petites comme les grandes mains."
    },
    {
      icon: "🖌️",
      title: "Multi-Supports & Loisirs Créatifs",
      desc: "Créez des cartes d'anniversaire en relief, des marque-pages, des décorations de Noël, des dessins de licornes, robots ou posters personnalisés."
    },
    {
      icon: "🎁",
      title: "Prêt à Offrir dès 5 Ans",
      desc: "Livré dans un étui organisé anti-fuites. L'activité créative coup de cœur qui fascine aussi bien les enfants que les adultes amateurs de DIY."
    }
  ],
  specs: [
    { label: "Contenu du Coffret", value: "12 feutres gonflants magiques 3D couleurs assorties" },
    { label: "Activation", value: "Sèche-cheveux domestique classique (air chaud à ~10 cm pendant 20-40 sec)" },
    { label: "Supports Compatibles", value: "Papier dessin, carton, cartes de vœux, bois, tissu, verre" },
    { label: "Dimensions d'un Feutre", value: "Longueur env. 13,5 cm • Prise en main souple ergonomique" },
    { label: "Poids du Coffret", value: "Env. 210 g (Format compact 17,5 × 14 × 2 cm)" },
    { label: "Âge Recommandé", value: "À partir de 5 ans (utilisation du sèche-cheveux sous surveillance d'un adulte)" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Coffret Découverte (12 Feutres 3D)",
      badge: "Offre Flash Noël -52%",
      popular: false,
      quantity: 1,
      price_cents: 1190,
      compare_price_cents: 2490,
      savings_text: "Économisez 13,00 €"
    },
    {
      id: "duo",
      name: "Pack Duo Créatif (2 Coffrets = 24 Feutres)",
      badge: "LE PLUS POPULAIRE (Fratrie / Cadeau)",
      popular: true,
      quantity: 2,
      price_cents: 1990,
      compare_price_cents: 4980,
      savings_text: "Économisez 29,90 € • 9,95 € / coffret"
    },
    {
      id: "trio",
      name: "Pack Famille & Atelier (3 Coffrets = 36 Feutres)",
      badge: "MEILLEUR PRIX / COFFRET",
      popular: false,
      quantity: 3,
      price_cents: 2690,
      compare_price_cents: 7470,
      savings_text: "Économisez 47,80 € • 8,97 € / coffret"
    }
  ],
  variants: [
    { id: "arc-en-ciel-12", name: "Coffret 12 Couleurs Arc-en-Ciel & Pastel", color_code: "#ec4899" }
  ],
  faqs: [
    {
      q: "Faut-il un appareil spécial pour faire gonfler les dessins ?",
      a: "Non, un simple sèche-cheveux domestique suffit ! Chauffez le dessin à une dizaine de centimètres pendant 20 à 40 secondes pour voir l'encre gonfler en relief 3D."
    },
    {
      q: "Quel type de papier utiliser pour le meilleur résultat ?",
      a: "Tout papier à dessin classique ou papier cartonné (120g à 250g) fonctionne parfaitement et évite que la feuille ne gondole sous la chaleur."
    },
    {
      q: "L'encre est-elle sûre pour les enfants ?",
      a: "Oui, la formule est à base d'eau non toxique et sans odeur forte. L'étape du sèche-cheveux est recommandée sous la supervision d'un adulte pour les plus jeunes."
    }
  ]
};

export const THE_PRODUCT_09: Product = {
  id: "the-product-09",
  slug: "ardoise-magique-lumineuse-led-tableau-acrylique",
  name: "Ardoise Magique Lumineuse LED 30×20 cm — Tableau Acrylique + Support & 7 Feutres Fluo",
  subtitle: "Spécial Noël • Accessoires Malins • Le tableau de dessin lumineux qui fait briller les créations sans écran.",
  badge: "✨ SPÉCIAL NOËL • CADEAU CRÉATIF LED • SANS ÉCRAN",
  rating: 4.96,
  reviews_count: 2680,
  sales_count: "5 100+ coffrets vendus",
  currency: "EUR",
  price_cents: 1690,
  compare_price_cents: 3490,
  in_stock: true,
  image_url: "/the-product/images/the-product-09-main.jpg",
  images: [
    "/the-product/images/the-product-09-main.jpg",
    "/the-product/images/the-product-09-02.jpg",
    "/the-product/images/the-product-09-03.jpg",
    "/the-product/images/the-product-09-04.jpg",
    "/the-product/images/the-product-09-05.jpg"
  ],
  video_hook_title: "Glissez un modèle dessous, tracez aux feutres fluo… et regardez votre dessin s'illuminer comme par magie !",
  highlights: [
    "Tableau Acrylique Transparent 30×20 cm : Glissez n'importe quel dessin ou coloriage dessous pour apprendre à décalquer et dessiner facilement.",
    "Éclairage LED Intégré (Alimentation USB) : Fait briller instantanément chaque trait de feutre fluo et transforme le dessin en veilleuse décorative.",
    "Kit Complet Prêt à Offrir : Inclus 1 panneau acrylique LED 30×20 cm, 1 support pliable réglable, 7 feutres fluo effaçables et 1 chiffon microfibre.",
    "Réutilisable à l'Infini & Zéro Écran : Un coup de chiffon suffit pour effacer et recommencer — idéal pour les enfants, le bureau ou les mémos famille."
  ],
  features: [
    {
      icon: "✨",
      title: "Effet Néon Lumineux Instantané",
      desc: "La barre LED intégrée diffuse une lumière douce dans la tranche acrylique et illumine chaque couleur fluo en un effet néon spectaculaire."
    },
    {
      icon: "🎨",
      title: "Apprentissage du Dessin par Transparence",
      desc: "Posez simplement un modèle papier sous la plaque transparente : vos enfants décalquent leurs personnages et animaux préférés avec fierté."
    },
    {
      icon: "🌙",
      title: "Double Usage : Dessin & Veilleuse",
      desc: "Une fois le dessin terminé, placez l'ardoise sur son chevalet pliable inclus pour éclairer doucement la chambre ou le bureau."
    },
    {
      icon: "🧽",
      title: "Effaçable & Réutilisable à l'Infini",
      desc: "Fini le gaspillage de papier : essuyez simplement avec le chiffon doux fourni et créez à nouveau chaque jour."
    }
  ],
  specs: [
    { label: "Dimensions du Panneau", value: "Grand format 30 × 20 cm (épaisseur acrylique 3 mm haute clarté)" },
    { label: "Alimentation", value: "Câble USB 5V intégré (compatible prise murale, PC ou batterie externe)" },
    { label: "Accessoires Inclus", value: "1 panneau LED 30×20 cm + 1 support pliable + 7 feutres fluo effaçables + 1 chiffon doux" },
    { label: "Matériaux", value: "Acrylique optique transparent résistant aux rayures + base ABS" },
    { label: "Poids du Coffret", value: "Env. 480 g (Coffret prêt à offrir)" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Coffret Complet Ardoise LED 30×20 cm + 7 Feutres",
      badge: "Offre Spéciale Noël -52%",
      popular: false,
      quantity: 1,
      price_cents: 1690,
      compare_price_cents: 3490,
      savings_text: "Économisez 18,00 €"
    },
    {
      id: "duo",
      name: "Pack Duo Fratrie (2 Coffrets Complets LED)",
      badge: "LE PLUS POPULAIRE",
      popular: true,
      quantity: 2,
      price_cents: 2990,
      compare_price_cents: 6980,
      savings_text: "Économisez 39,90 € • 14,95 € / coffret"
    }
  ],
  variants: [
    { id: "grand-30x20", name: "Grand Format 30×20 cm + 7 Feutres Fluo", color_code: "#f59e0b" }
  ],
  faqs: [
    {
      q: "Comment fonctionne l'alimentation de l'ardoise LED ?",
      a: "Elle se branche simplement via son câble USB 5V sur n'importe quel chargeur de téléphone, prise USB, ordinateur ou batterie externe."
    },
    {
      q: "Les feutres s'effacent-ils facilement sans laisser de traces ?",
      a: "Oui, un passage avec le chiffon microfibre fourni (légèrement humidifié pour un nettoyage parfait) remet la plaque transparente à neuf."
    }
  ]
};

export const THE_PRODUCT_10: Product = {
  id: "the-product-10",
  slug: "stylo-3d-basse-temperature-pointe-froide-kit-creatif",
  name: "Stylo 3D Basse Température « Pointe Froide » — Kit Créatif Complet (Filaments PCL & Pochoirs DIY)",
  subtitle: "Spécial Noël • Accessoires Malins • Dessinez en volume 3D en toute sécurité grâce à la technologie basse température.",
  badge: "🎄 SPÉCIAL NOËL • POINTE FROIDE SÉCURISÉE • KIT COMPLET",
  rating: 4.95,
  reviews_count: 2890,
  sales_count: "6 200+ coffrets vendus",
  currency: "EUR",
  price_cents: 1990,
  compare_price_cents: 3990,
  in_stock: true,
  image_url: "/the-product/images/the-product-10-main.jpg",
  images: [
    "/the-product/images/the-product-10-main.jpg",
    "/the-product/images/the-product-10-02.jpg",
    "/the-product/images/the-product-10-03.jpg",
    "/the-product/images/the-product-10-04.jpg",
    "/the-product/images/the-product-10-05.jpg"
  ],
  video_hook_title: "Le cadeau de Noël qui transforme l'imagination des enfants en véritables créations 3D sans risque de brûlure !",
  highlights: [
    "Technologie Basse Température « Pointe Froide » : Fonctionne avec des filaments écologiques PCL qui fondent à basse température — zéro brûlure, adapté aux enfants dès 6 ans.",
    "Kit Créatif Prêt à l'Emploi : Inclus le stylo 3D ergonomique, câble USB 5V, bobines de filaments PCL multicolores, tapis de dessin transparent et pochoirs DIY.",
    "Créations 3D à l'Infini : Fabriquez figurines, bagues, lunettes, sapins de Noël, animaux et décorations en relief en suivant les pochoirs ou en dessin libre.",
    "Alternative Ludique Zéro Écran : Stimule la motricité fine, la créativité et l'imagination en famille loin des tablettes et téléphones."
  ],
  features: [
    {
      icon: "❄️",
      title: "Pointe Basse Température Sécurisée",
      desc: "Contrairement aux stylos 3D industriels brûlants, la buse basse température et les filaments PCL 1,75 mm refroidissent instantanément au contact."
    },
    {
      icon: "🎨",
      title: "Filaments PCL Multicolores Inclus",
      desc: "Livré avec plusieurs bobines de couleurs vives biodégradables et sans odeur pour commencer à sculpter dès l'ouverture du coffret."
    },
    {
      icon: "📐",
      title: "Pochoirs DIY & Tapis Transparent",
      desc: "Tracez facilement les pièces sur le tapis plastique réutilisable grâce aux modèles fournis puis assemblez vos figurines en 3D."
    },
    {
      icon: "🔌",
      title: "Format Ergonomique & Alimentation USB",
      desc: "Léger (~70 g), prise en main façon gros crayon parfaite pour les enfants, alimentation simple par câble USB 5V."
    }
  ],
  specs: [
    { label: "Technologie", value: "Extrusion basse température spéciale filaments PCL 1,75 mm (sans odeur)" },
    { label: "Alimentation", value: "USB 5V / 2A (câble inclus, compatible prise murale ou batterie externe)" },
    { label: "Contenu du Coffret", value: "1 stylo 3D rose pastel + câble USB + bobines filaments PCL + tapis transparent + pochoirs DIY" },
    { label: "Dimensions du Stylo", value: "15 × 4 × 3,5 cm • Poids ultra-léger ~70 g" },
    { label: "Âge Recommandé", value: "Dès 6 ans • Coffret cadeau prêt à offrir (20 × 20 × 5 cm, ~400 g)" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Coffret Complet Stylo 3D Pointe Froide + Filaments & Pochoirs",
      badge: "Offre Spéciale Noël -50%",
      popular: false,
      quantity: 1,
      price_cents: 1990,
      compare_price_cents: 3990,
      savings_text: "Économisez 20,00 €"
    },
    {
      id: "duo",
      name: "Pack Duo Fratrie (2 Coffrets Complets Stylo 3D)",
      badge: "LE PLUS POPULAIRE",
      popular: true,
      quantity: 2,
      price_cents: 3490,
      compare_price_cents: 7980,
      savings_text: "Économisez 44,90 € • 17,45 € / coffret"
    }
  ],
  variants: [
    { id: "rose-pastel", name: "Rose Pastel & Blanc (Kit Complet)", color_code: "#f472b6" }
  ],
  faqs: [
    {
      q: "Y a-t-il un risque de brûlure pour un enfant ?",
      a: "Non, ce modèle utilise exclusivement des filaments PCL à très basse température de fusion, spécialement conçus pour la sécurité des enfants dès 6 ans."
    },
    {
      q: "Tout est-il fourni pour commencer immédiatement le matin de Noël ?",
      a: "Oui ! Le coffret inclut le stylo 3D, le câble USB, les recharges de filaments PCL colorés, le tapis de dessin transparent et les pochoirs DIY."
    }
  ]
};

export const THE_PRODUCT_11: Product = {
  id: "the-product-11",
  slug: "mini-appareil-photo-retro-ccd-ecran-rabattable",
  name: "Mini Appareil Photo Rétro CCD Écran Rabattable — Kit Complet",
  subtitle: "The Product #11 • Accessoires Malins • Le mini appareil photo vintage Y2K qui prend de vraies photos.",
  badge: "⭐ THE PRODUCT #11 • ACCESSOIRES MALINS • VIRAL TIKTOK",
  rating: 4.8,
  reviews_count: 412,
  sales_count: "Nouveauté tendance Y2K",
  currency: "EUR",
  price_cents: 3990,
  compare_price_cents: 7490,
  in_stock: true,
  image_url: "/the-product/images/the-product-11-main.jpg",
  images: [
    "/the-product/images/the-product-11-main.jpg",
    "/the-product/images/the-product-11-02.jpg",
    "/the-product/images/the-product-11-03.jpg",
    "/the-product/images/the-product-11-04.jpg",
    "/the-product/images/the-product-11-05.jpg"
  ],
  video_hook_title: "Plus petit qu'un briquet, il prend de vraies photos au style vintage.",
  highlights: [
    "Écran rabattable à 180° : parfait pour les selfies et les vlogs.",
    "Flash ultra lumineux pour les photos de nuit.",
    "Kit complet livré : carte mémoire 32 Go, lecteur de carte, adaptateur USB-C, câble, dragonne et porte-clés.",
    "Boîtier compact en ABS, format de poche : 10,5 x 8,1 x 3,6 cm."
  ],
  features: [
    {
      icon: "📸",
      title: "Look Vintage Y2K",
      desc: "Le rendu CCD rétro qui fait le buzz : des photos au grain nostalgique, comme sorties des années 2000."
    },
    {
      icon: "🤳",
      title: "Écran Rabattable Selfie",
      desc: "L'écran se retourne pour vous voir en direct, idéal pour les selfies, les vlogs et les photos de groupe."
    },
    {
      icon: "⚡",
      title: "Flash Intégré",
      desc: "Un flash puissant pour les soirées et les photos de nuit."
    },
    {
      icon: "🎁",
      title: "Kit Prêt à Offrir",
      desc: "Carte mémoire 32 Go, lecteur de carte, adaptateur USB-C, câble, dragonne et porte-clés : tout est inclus dans la boîte."
    }
  ],
  specs: [
    { label: "Matériau", value: "ABS" },
    { label: "Dimensions", value: "10,5 x 8,1 x 3,6 cm" },
    { label: "Écran", value: "Écran HD rabattable à 180°" },
    { label: "Contenu du kit", value: "Appareil photo, carte mémoire 32 Go, lecteur de carte, adaptateur USB-C, câble de données, dragonne, porte-clés" },
    { label: "Livraison", value: "France, 12 à 20 jours ouvrés" }
  ],
  offers: [
    {
      id: "solo",
      name: "1 Mini Appareil Photo Rétro — Kit Complet",
      badge: "Offre Découverte",
      popular: true,
      quantity: 1,
      price_cents: 3990,
      compare_price_cents: 7490,
      savings_text: "Économisez 35,00 € (-47%)"
    }
  ],
  variants: [
    { id: "noir", name: "Noir", color_code: "#1e293b" },
    { id: "rose", name: "Rose", color_code: "#f9a8d4" },
    { id: "orange", name: "Orange", color_code: "#ea580c" },
    { id: "marron", name: "Marron", color_code: "#92400e" },
    { id: "blanc", name: "Blanc", color_code: "#f8fafc" },
    { id: "bleu", name: "Bleu", color_code: "#3b82f6" }
  ],
  faqs: [
    {
      q: "Les photos sont-elles de bonne qualité ?",
      a: "C'est un appareil compact au rendu volontairement vintage : l'image a le grain des appareils CCD des années 2000. Il ne remplace pas un smartphone récent."
    },
    {
      q: "Comment récupérer mes photos ?",
      a: "Retirez la carte mémoire et glissez-la dans le lecteur de carte fourni, ou branchez l'appareil avec le câble USB-C à votre téléphone ou ordinateur."
    },
    {
      q: "Quel est le délai de livraison ?",
      a: "Comptez 12 à 20 jours ouvrés pour une livraison en France, avec numéro de suivi."
    }
  ]
};

export const THE_PRODUCTS: Record<string, Product> = {
  "the-product-01": THE_PRODUCT,
  "the-product-02": THE_PRODUCT_02,
  "the-product-03": THE_PRODUCT_03,
  "the-product-04": THE_PRODUCT_04,
  "the-product-05": THE_PRODUCT_05,
  "the-product-06": THE_PRODUCT_06,
  "the-product-07": THE_PRODUCT_07,
  "the-product-08": THE_PRODUCT_08,
  "the-product-09": THE_PRODUCT_09,
  "the-product-10": THE_PRODUCT_10,
  "the-product-11": THE_PRODUCT_11,
};

