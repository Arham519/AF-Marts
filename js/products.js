/* ==========================================================================
   A&F Mart — Luxury Fashion Catalog: Hoodies, Shirts & Caps (PKR)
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
      { name: 'Warm Sand', hex: '#C8BEB0' },
      { name: 'Obsidian Black', hex: '#141414' },
      { name: 'Ash Grey', hex: '#D4D6D8' }
    ],
    images: [
      'assets/images/prod-hoodie-tan.jpg',
      'assets/images/prod-hoodie-stool.jpg',
      'assets/images/prod-hoodie-grey.jpg'
    ],
    description:
      'Crafted from 460 GSM combed French terry cotton with a double-lined structured hood, ribbed cuffs, and relaxed dropped shoulders for elevated everyday layering.',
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
      { name: 'Obsidian Black', hex: '#121212' },
      { name: 'Charcoal', hex: '#343434' }
    ],
    images: [
      'assets/images/prod-hoodie-fall.jpg',
      'assets/images/prod-hoodie-black-rail.jpg',
      'assets/images/prod-hoodie-grey.jpg'
    ],
    description:
      'Tailored urban fleece silhouette in deep obsidian black with brushed interior warmth, tonal drawcords, and clean kangaroo pocket stitching.',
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
      { name: 'Heather Cream', hex: '#E1E2E0' },
      { name: 'Warm Sand', hex: '#C8BEB0' }
    ],
    images: [
      'assets/images/prod-hoodie-stool.jpg',
      'assets/images/prod-hoodie-grey.jpg',
      'assets/images/prod-hoodie-tan.jpg'
    ],
    description:
      'Ultra-soft heavyweight cotton fleece cut in an effortless studio fit with subtle seam paneling and breathable loopback construction for all-season comfort.',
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
      { name: 'Slate', hex: '#5D646B' }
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

  /* ---------- SHIRTS ---------- */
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
      { name: 'Crisp Ivory', hex: '#FAF8F5' },
      { name: 'Obsidian Black', hex: '#161616' }
    ],
    images: [
      'assets/images/prod-shirt-cuffs.jpg',
      'assets/images/prod-shirt-rack.jpg',
      'assets/images/prod-shirt-white.jpg'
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
      { name: 'Sage Olive', hex: '#5E6648' },
      { name: 'Chambray Blue', hex: '#6A7B8C' }
    ],
    images: [
      'assets/images/prod-shirt-linen.jpg',
      'assets/images/prod-shirt-chambray.jpg'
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
      { name: 'Obsidian Black', hex: '#141414' },
      { name: 'Pure White', hex: '#FFFFFF' }
    ],
    images: [
      'assets/images/prod-shirt-black.jpg',
      'assets/images/prod-shirt-black-detail.jpg',
      'assets/images/prod-shirt-white.jpg'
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
    id: 'af-shirt-04',
    name: 'Pure White Atelier Cotton Shirt',
    category: 'Men',
    categorySlug: 'men',
    productType: 'shirts',
    productTypeLabel: 'Shirts',
    price: 4500,
    previousPrice: 5500,
    discount: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#F9F9F9' },
      { name: 'Obsidian Black', hex: '#151515' }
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

  /* ---------- CAPS ---------- */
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
      { name: 'Camel Gold', hex: '#A57B3A' },
      { name: 'Obsidian Black', hex: '#181818' }
    ],
    images: [
      'assets/images/prod-cap-tan.jpg',
      'assets/images/prod-cap-man.jpg'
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
      { name: 'Deep Emerald / Noir', hex: '#1E3A34' },
      { name: 'Obsidian Black', hex: '#141414' }
    ],
    images: [
      'assets/images/prod-cap-man.jpg',
      'assets/images/prod-cap-tan.jpg'
    ],
    description:
      'Structured high-crown athletic luxury baseball cap crafted from tightly woven twill with raised 3D embroidery and breathable interior sweatband.',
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
      'assets/images/prod-cap-woman.jpg',
      'assets/images/prod-cap-beanie.jpg'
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
      { name: 'Ivory / Navy', hex: '#1E2D44' },
      { name: 'Obsidian', hex: '#151515' }
    ],
    images: [
      'assets/images/prod-cap-child.jpg',
      'assets/images/prod-cap-beanie.jpg'
    ],
    description:
      'Lightweight structured junior cap with soft cotton front panel, adjustable snap closure, and sun-protective curved brim.',
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    salesRank: 87,
    initialStock: 25,
    createdAt: '2026-12-15'
  }
];
