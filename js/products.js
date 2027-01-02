/* ==========================================================================
   A&F Mart — Luxury Fashion Catalog (PKR)
   Every product is mapped strictly to its matching photography asset.
   ========================================================================== */

window.AF_PRODUCTS = [
  /* ---------- HOODIES ---------- */
  {
    id: 'af-hoodie-01',
    name: 'Sandstone Heavyweight Fleece Hoodie',
    category: 'Men',
    categorySlug: 'men',
    productType: 'hoodies',
    productTypeLabel: 'Hoodies',
    price: 9500,
    previousPrice: 11800,
    discount: 19,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand', hex: '#C8BEB0' }
    ],
    images: [
      'assets/images/prod-hoodie-tan.jpg'
    ],
    description:
      'Crafted from 460 GSM combed French terry cotton in warm sandstone with a double-lined structured hood, ribbed cuffs, and relaxed dropped shoulders.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 99,
    initialStock: 30,
    createdAt: '2026-12-30'
  },
  {
    id: 'af-hoodie-02',
    name: 'Obsidian Atelier Pullover Hoodie',
    category: 'Men',
    categorySlug: 'men',
    productType: 'hoodies',
    productTypeLabel: 'Hoodies',
    price: 8900,
    previousPrice: 10900,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#121212' }
    ],
    images: [
      'assets/images/prod-hoodie-fall.jpg'
    ],
    description:
      'Tailored urban fleece silhouette in deep obsidian black with brushed interior warmth, contrast drawcords, and clean kangaroo pocket stitching.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 96,
    initialStock: 25,
    createdAt: '2026-12-28'
  },
  {
    id: 'af-hoodie-03',
    name: 'Alabaster Studio Lounge Hoodie',
    category: 'Women',
    categorySlug: 'women',
    productType: 'hoodies',
    productTypeLabel: 'Hoodies',
    price: 9200,
    previousPrice: 11200,
    discount: 18,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Heather Grey', hex: '#D4D6D8' }
    ],
    images: [
      'assets/images/prod-hoodie-stool.jpg',
      'assets/images/prod-hoodie-grey.jpg'
    ],
    description:
      'Ultra-soft heavyweight cotton fleece cut in an effortless studio fit with subtle seam paneling and breathable loopback construction.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 91,
    initialStock: 20,
    createdAt: '2026-12-27'
  },
  {
    id: 'af-hoodie-04',
    name: 'Junior Heritage Zip Fleece Hoodie',
    category: 'Kids',
    categorySlug: 'kids',
    productType: 'hoodies',
    productTypeLabel: 'Hoodies',
    price: 5800,
    previousPrice: 7000,
    discount: 17,
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    colors: [
      { name: 'Mist Grey', hex: '#D0D4D7' },
      { name: 'Cobalt / Grey', hex: '#1F75B8' }
    ],
    images: [
      'assets/images/prod-hoodie-kids.jpg',
      'assets/images/prod-hoodie-kids-back.jpg'
    ],
    description:
      'Plush zip-front junior hoodie finished with smooth metal hardware, split pouch pockets, and gentle brushed cotton lining built for active everyday wear.',
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    salesRank: 88,
    initialStock: 25,
    createdAt: '2026-12-20'
  },

  /* ---------- SHIRTS & TEES ---------- */
  {
    id: 'af-shirt-01',
    name: 'Savile French-Cuff Poplin Dress Shirt',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 7800,
    previousPrice: 9500,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Crisp Ivory', hex: '#FAF8F5' }
    ],
    images: [
      'assets/images/prod-shirt-cuffs.jpg',
      'assets/images/prod-shirt-rack.jpg'
    ],
    description:
      'Two-ply Egyptian cotton poplin dress shirt featuring tailored French cuffs, mother-of-pearl buttons, and a crisp collar designed for formal receptions.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 97,
    initialStock: 30,
    createdAt: '2026-12-29'
  },
  {
    id: 'af-shirt-02',
    name: 'Atelier Olive Linen Resort Shirt',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 6900,
    previousPrice: 8400,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sage Olive', hex: '#5E6648' }
    ],
    images: [
      'assets/images/prod-shirt-linen.jpg'
    ],
    description:
      'Airy garment-washed cotton-linen tunic shirt tailored for warm Pakistani afternoons with an open mandarin placket and relaxed drape.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 89,
    initialStock: 25,
    createdAt: '2026-12-25'
  },
  {
    id: 'af-shirt-03',
    name: 'Riviera Chambray Oxford Shirt',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 6500,
    previousPrice: 7900,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chambray Blue', hex: '#6A7B8C' }
    ],
    images: [
      'assets/images/prod-shirt-chambray.jpg',
      'assets/images/prod-shirt-rack.jpg'
    ],
    description:
      'Brushed Japanese-weave cotton chambray button-down with single chest pocket, roll-tab sleeves, and tailored curved hem.',
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    salesRank: 84,
    initialStock: 25,
    createdAt: '2026-12-24'
  },
  {
    id: 'af-shirt-04',
    name: 'Noir Supima Tailored Essential Tee',
    category: 'Women',
    categorySlug: 'women',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 4900,
    previousPrice: 5900,
    discount: 17,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Obsidian Black', hex: '#141414' }
    ],
    images: [
      'assets/images/prod-shirt-black.jpg',
      'assets/images/prod-hoodie-black-rail.jpg'
    ],
    description:
      'Silky long-staple Supima cotton crew shirt engineered with a clean neckline bind and structured drape that layers effortlessly under blazers or solo.',
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    salesRank: 95,
    initialStock: 35,
    createdAt: '2026-12-18'
  },
  {
    id: 'af-shirt-05',
    name: 'Obsidian Minimalist Crewneck Tee',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 4600,
    previousPrice: 5600,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#151515' }
    ],
    images: [
      'assets/images/prod-shirt-black-detail.jpg',
      'assets/images/prod-hoodie-black-rail.jpg'
    ],
    description:
      'Heavy-gauge combed cotton crewneck tee with subtle collar binding and clean minimalist lines suited for solo wear or under tailored jackets.',
    isNew: false,
    isBestSeller: false,
    isTrending: false,
    salesRank: 83,
    initialStock: 30,
    createdAt: '2026-12-16'
  },
  {
    id: 'af-shirt-06',
    name: 'Pure White Atelier Cotton V-Neck Tee',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 4500,
    previousPrice: 5500,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#F9F9F9' }
    ],
    images: [
      'assets/images/prod-shirt-white.jpg',
      'assets/images/prod-shirt-back.jpg',
      'assets/images/prod-shirt-rack.jpg'
    ],
    description:
      'Breathable combed 240 GSM jersey tee cut with reinforced shoulder seams and a crisp minimalist silhouette built for Pakistani summers.',
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    salesRank: 92,
    initialStock: 30,
    createdAt: '2026-12-12'
  },

  /* ---------- CAPS & HEADWEAR ---------- */
  {
    id: 'af-cap-01',
    name: 'Camel Twill Heritage Crest Cap',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'caps',
    productTypeLabel: 'Caps',
    price: 3800,
    previousPrice: 4600,
    discount: 17,
    sizes: ['Adjustable'],
    colors: [
      { name: 'Camel Gold', hex: '#A57B3A' }
    ],
    images: [
      'assets/images/prod-cap-tan.jpg'
    ],
    description:
      'Six-panel brushed cotton twill cap anchored by a tonal stitched leather crest patch, pre-curved visor, and antique brass back buckle.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 98,
    initialStock: 30,
    createdAt: '2026-12-30'
  },
  {
    id: 'af-cap-02',
    name: 'Monogram Midnight Structured Cap',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'caps',
    productTypeLabel: 'Caps',
    price: 4200,
    previousPrice: 5200,
    discount: 19,
    sizes: ['Adjustable'],
    colors: [
      { name: 'Deep Emerald', hex: '#1E3A34' }
    ],
    images: [
      'assets/images/prod-cap-man.jpg'
    ],
    description:
      'Structured high-crown luxury baseball cap crafted from tightly woven twill with raised 3D embroidery and breathable interior sweatband.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 94,
    initialStock: 25,
    createdAt: '2026-12-26'
  },
  {
    id: 'af-cap-03',
    name: 'Noir Wool Atelier Baker Cap',
    category: 'Women',
    categorySlug: 'women',
    productType: 'caps',
    productTypeLabel: 'Caps',
    price: 4600,
    previousPrice: 5600,
    discount: 18,
    sizes: ['S/M', 'M/L'],
    colors: [
      { name: 'Obsidian Black', hex: '#141414' }
    ],
    images: [
      'assets/images/prod-cap-woman.jpg'
    ],
    description:
      'Refined braided-trim wool-blend baker cap tailored in deep obsidian black with satin inner lining for winter city styling.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 85,
    initialStock: 20,
    createdAt: '2026-12-23'
  },
  {
    id: 'af-cap-04',
    name: 'Junior Classic Two-Tone Cap',
    category: 'Kids',
    categorySlug: 'kids',
    productType: 'caps',
    productTypeLabel: 'Caps',
    price: 2900,
    previousPrice: 3500,
    discount: 17,
    sizes: ['Kids Free Size'],
    colors: [
      { name: 'Ivory / Navy / Crimson', hex: '#1E2D44' }
    ],
    images: [
      'assets/images/prod-cap-child.jpg'
    ],
    description:
      'Lightweight structured junior cap with crisp front panel, adjustable snap closure, and sun-protective curved brim.',
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    salesRank: 87,
    initialStock: 25,
    createdAt: '2026-12-15'
  },
  {
    id: 'af-cap-05',
    name: 'Midnight Ribbed Knit Beanie',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'caps',
    productTypeLabel: 'Caps',
    price: 3200,
    previousPrice: 3900,
    discount: 18,
    sizes: ['One Size'],
    colors: [
      { name: 'Midnight Navy', hex: '#161C2C' }
    ],
    images: [
      'assets/images/prod-cap-beanie.jpg'
    ],
    description:
      'Soft fine-knit winter beanie with woven emblem tag and snug thermal fit crafted for crisp evenings.',
    isNew: false,
    isBestSeller: false,
    isTrending: false,
    salesRank: 81,
    initialStock: 30,
    createdAt: '2026-12-14'
  },

  /* ---------- TAILORING & OUTERWEAR ---------- */
  {
    id: 'af-outerwear-01',
    name: 'Obsidian Single-Breasted Wool Blazer',
    category: 'Men',
    categorySlug: 'men',
    productType: 'outerwear',
    productTypeLabel: 'Tailoring & Coats',
    price: 18500,
    previousPrice: 22500,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#141414' }
    ],
    images: [
      'assets/images/prod-men-blazer.jpg',
      'assets/images/prod-men-blazer-detail.jpg'
    ],
    description:
      'Architectural two-button wool blazer with notch lapels, welt chest pocket, and breathable jacquard lining built for formal and smart-casual occasions.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 98,
    initialStock: 20,
    createdAt: '2026-12-30'
  },
  {
    id: 'af-outerwear-02',
    name: 'Savile Double-Breasted Wool Blazer',
    category: 'Men',
    categorySlug: 'men',
    productType: 'outerwear',
    productTypeLabel: 'Tailoring & Coats',
    price: 21500,
    previousPrice: 25500,
    discount: 16,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Deep Charcoal', hex: '#1D1D1F' }
    ],
    images: [
      'assets/images/cat-men.jpg',
      'assets/images/prod-men-double-detail.jpg'
    ],
    description:
      'Structured six-button double-breasted blazer cut from Italian-inspired suiting cloth with sharp peak lapels.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 97,
    initialStock: 18,
    createdAt: '2026-12-29'
  },
  {
    id: 'af-outerwear-03',
    name: 'Atelier Cashmere-Wool Overcoat',
    category: 'Men',
    categorySlug: 'men',
    productType: 'outerwear',
    productTypeLabel: 'Tailoring & Coats',
    price: 24500,
    previousPrice: 29000,
    discount: 16,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111111' }
    ],
    images: [
      'assets/images/prod-men-overcoat.jpg',
      'assets/images/prod-men-tailored-rail.jpg'
    ],
    description:
      'Full-length tailored winter overcoat in brushed wool-cashmere blend with concealed welt pockets and sleek three-button front.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 93,
    initialStock: 15,
    createdAt: '2026-12-28'
  },
  {
    id: 'af-outerwear-04',
    name: 'Junior Ivory Linen Mandarin Jacket',
    category: 'Kids',
    categorySlug: 'kids',
    productType: 'outerwear',
    productTypeLabel: 'Tailoring & Coats',
    price: 8900,
    previousPrice: 10500,
    discount: 15,
    sizes: ['4Y', '6Y', '8Y', '10Y'],
    colors: [
      { name: 'Warm Ivory', hex: '#EAE3D2' }
    ],
    images: [
      'assets/images/prod-kids-jacket-detail.jpg',
      'assets/images/cat-kids.jpg'
    ],
    description:
      'Refined ceremonial mandarin-collar linen jacket with horn-tone buttons and clean welt pockets for festive and formal junior dressing.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 90,
    initialStock: 20,
    createdAt: '2026-12-27'
  },

  /* ---------- WOMEN'S KNITWEAR & DRESSES ---------- */
  {
    id: 'af-women-01',
    name: 'Ivory Ribbed Cashmere Knit Sweater',
    category: 'Women',
    categorySlug: 'women',
    productType: 'knitwear',
    productTypeLabel: 'Dresses & Knits',
    price: 12500,
    previousPrice: 14900,
    discount: 16,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Ivory Cream', hex: '#EFECE6' },
      { name: 'Oatmeal', hex: '#D6CFC2' },
      { name: 'Heather Charcoal', hex: '#636569' }
    ],
    images: [
      'assets/images/prod-women-cashmere-knit.jpg'
    ],
    description:
      'Plush fisherman-ribbed cashmere-blend pullover crafted for effortless warmth and understated luxury.',
    isNew: true,
    isBestSeller: true,
    isTrending: false,
    salesRank: 92,
    initialStock: 22,
    createdAt: '2026-12-26'
  },
  {
    id: 'af-women-02',
    name: 'Champagne Liquid-Silk Evening Gown',
    category: 'Women',
    categorySlug: 'women',
    productType: 'dresses',
    productTypeLabel: 'Dresses & Knits',
    price: 22900,
    previousPrice: 26500,
    discount: 14,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne Silk', hex: '#E5DAC8' }
    ],
    images: [
      'assets/images/prod-women-evening-gown.jpg'
    ],
    description:
      'Bias-cut liquid satin-silk evening gown with softly draped cowl neckline and floor-skimming silhouette.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 96,
    initialStock: 14,
    createdAt: '2026-12-29'
  },
  {
    id: 'af-women-03',
    name: 'Champagne Silk Wrap Dress & Coat Ensemble',
    category: 'Women',
    categorySlug: 'women',
    productType: 'dresses',
    productTypeLabel: 'Dresses & Knits',
    price: 19800,
    previousPrice: 23500,
    discount: 16,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne / Noir', hex: '#DED3C1' }
    ],
    images: [
      'assets/images/cat-women.jpg',
      'assets/images/prod-women-wrap-detail.jpg'
    ],
    description:
      'Fluid tie-waist silk wrap midi dress styled with an architectural black wool tailored coat.',
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    salesRank: 94,
    initialStock: 16,
    createdAt: '2026-12-28'
  },

  /* ---------- LUXURY BAGS & ACCESSORIES ---------- */
  {
    id: 'af-acc-01',
    name: 'Atelier Pebbled Leather Tote Bag',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'bags',
    productTypeLabel: 'Bags & Watches',
    price: 16500,
    previousPrice: 19500,
    discount: 15,
    sizes: ['One Size'],
    colors: [
      { name: 'Obsidian Black / Gold', hex: '#151515' }
    ],
    images: [
      'assets/images/prod-acc-birkin-tote.jpg'
    ],
    description:
      'Structured pebbled leather carryall featuring belted side straps, brushed gold turn-lock hardware, and dual rolled top handles.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 97,
    initialStock: 18,
    createdAt: '2026-12-30'
  },
  {
    id: 'af-acc-02',
    name: 'Noir Gold-Clasp Top-Handle Handbag',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'bags',
    productTypeLabel: 'Bags & Watches',
    price: 14500,
    previousPrice: 17200,
    discount: 16,
    sizes: ['One Size'],
    colors: [
      { name: 'Obsidian Black', hex: '#141414' }
    ],
    images: [
      'assets/images/prod-acc-handbag.jpg'
    ],
    description:
      'Architectural trapezoid top-handle handbag with envelope flap and custom brushed muted-gold clasp.',
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    salesRank: 95,
    initialStock: 20,
    createdAt: '2026-12-27'
  },
  {
    id: 'af-acc-03',
    name: 'Sovereign Brushed Gold Timepiece',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'watches',
    productTypeLabel: 'Bags & Watches',
    price: 15900,
    previousPrice: 18900,
    discount: 16,
    sizes: ['40mm'],
    colors: [
      { name: 'Brushed Gold / Obsidian', hex: '#B89758' }
    ],
    images: [
      'assets/images/prod-acc-watch.jpg'
    ],
    description:
      'Ultra-slim 40mm brushed gold case timepiece paired with a matte obsidian dial and stitched black leather strap.',
    isNew: true,
    isBestSeller: true,
    isTrending: false,
    salesRank: 94,
    initialStock: 20,
    createdAt: '2026-12-25'
  },
  {
    id: 'af-acc-04',
    name: 'Havana Tortoiseshell Sunglasses',
    category: 'Accessories',
    categorySlug: 'accessories',
    productType: 'eyewear',
    productTypeLabel: 'Bags & Watches',
    price: 6800,
    previousPrice: 8200,
    discount: 17,
    sizes: ['One Size'],
    colors: [
      { name: 'Havana Tortoise', hex: '#5A3A24' }
    ],
    images: [
      'assets/images/prod-acc-sunglasses.jpg'
    ],
    description:
      'Hand-finished acetate sunglasses in warm tortoiseshell with UV400 tinted lenses and gold hinge rivets.',
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    salesRank: 89,
    initialStock: 25,
    createdAt: '2026-12-22'
  }
];
