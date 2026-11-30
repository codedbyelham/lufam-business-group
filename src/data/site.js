// Central content store.
// All company facts below come from Lufam Business Group's printed flyers.
// Photography is illustrative stock imagery (Unsplash), not Lufam's own projects.

export const company = {
  name: 'Lufam Business Group PLC',
  short: 'Lufam',
  tagline: 'Quality Products. Stronger Future.',
  intro: 'Your trusted partner for premium building materials and construction solutions.',
  phones: ['0903111414', '0950444000'],
  email: 'lufambusinessgroup@gmail.com',
  location: 'Ureal Square',
};

export const telHref = (phone) => `tel:${phone.replace(/\s/g, '')}`;

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

// Hero slides: short, plain headlines drawn from the flyer wording.
export const heroSlides = [
  {
    image: '/images/hero-facade.jpg',
    alt: 'Contemporary house lit warmly at dusk',
    lines: ['Quality products.', 'Stronger future.'],
    caption: 'Residential',
    position: '45% 60%',
  },
  {
    image: '/images/hero-stone-bath.jpg',
    alt: 'Freestanding bath against a textured stone wall',
    lines: ['Everything you need,', 'under one roof.'],
    caption: 'Finishing',
    position: '50% 55%',
  },
  {
    image: '/images/hero-towers.jpg',
    alt: 'Glass towers rising into a grey sky',
    lines: ['Building better spaces,', 'together.'],
    caption: 'Commercial',
    position: '50% 40%',
  },
];

// Four highlights from the flyer.
export const highlights = [
  { icon: 'award', title: 'Premium Quality', sub: 'Products you can depend on' },
  { icon: 'handshake', title: 'Trusted Partner', sub: 'Building lasting relationships' },
  { icon: 'cog', title: 'Wide Range of Products', sub: 'Everything you need under one roof' },
  { icon: 'tag', title: 'Direct Factory Price', sub: 'Best quality at the best price' },
];

// ---------- Tile catalogue ----------
// From the supplied product images; codes and sizes as printed on them.
const tileGroups = [
  {
    id: 'floor', title: 'Floor tiles', label: 'Floor tile', size: '40 × 40 cm', aspect: '5 / 4',
    codes: ['F404D000', 'F404D002', 'F404D003', 'F404D004', 'F404D005', 'F404D006', 'F404D007', 'F404D008', 'F404D009', 'F404D0010', 'F404D0012', 'F404D0013', 'F404D0017', 'F404D0017A', 'F404D0018', 'F404D0019', 'F404D0020', 'F404D0022', 'F404D0023', 'F404D0025', 'F404D0026', 'F404D0027', 'F404D0028', 'F404D0029', 'F404D0030', 'F404D0033', 'F404D035-A', 'F404D035-B', 'F404D0040', 'F404D0041', 'F404D0042', 'F404D0043'],
  },
  {
    id: 'digital-wall', title: 'Digital wall tiles', label: 'Digital wall tile', size: '30 × 60 cm', aspect: '2 / 1',
    codes: ['A306D605', 'A306D606', 'A306D607', 'A306D608', 'A306D609', 'A306D610', 'A306D611', 'A306D612', 'A306D613', 'A306D614', 'A306D615', 'A306D616', 'A306D617', 'A306D630', 'A306D631', 'A306D632', 'A306D650', 'A306D651', 'A306D652'],
  },
  {
    id: 'wall', title: 'Wall tiles', label: 'Wall tile', size: '30 × 60 cm', aspect: '2 / 1',
    codes: ['A306D602', 'A306D603', 'A306D618', 'A306D619', 'A306D620', 'A306D623B', 'A306D624', 'A306D625', 'A306D801', 'A306D802', 'A306D803', 'A306D805', 'A306D806', 'A306D807', 'AF306D602', 'AF306D603', 'UA306D602', 'UA306D603'],
  },
];

const tileProducts = tileGroups.flatMap((g) =>
  g.codes.map((code) => {
    const file = `/images/products/tiles/${code.toLowerCase()}`;
    return {
      id: code.toLowerCase(),
      group: g.id,
      name: code,
      quoteName: `${g.label} ${code}`,
      text: `${g.label} · ${g.size}`,
      images: [
        { src: `${file}-tile.jpg`, alt: `${g.label} ${code}, tile surface` },
        { src: `${file}-room.jpg`, alt: `${g.label} ${code} shown in a room` },
      ],
    };
  }),
);

// Product categories and descriptions, as printed on the flyer.
export const categories = [
  {
    slug: 'pipes-and-fittings',
    title: 'Pipes & Fittings',
    text: 'Durable and reliable solutions for all plumbing needs.',
    // Product photography supplied by Lufam (branding overlays cropped out).
    image: '/images/products/ppr-fittings-display.jpg',
    alt: 'Green pipe fittings displayed on shelves around an orange pipe stand',
    heroImage: '/images/products/pipes-display.jpg',
    heroAlt: 'Black corrugated pipes, black pipes and green pipes on display',
    rangeAspect: '4 / 3', // these photos are landscape
    // Products shown in the photos. Names and descriptions only state what the photos
    // (and printed packaging) show; confirm names with Lufam.
    products: [
      {
        id: 'pipes',
        name: 'Pipes',
        text: 'Black corrugated pipes, black pipes and green pipes in a range of diameters.',
        images: [{ src: '/images/products/pipes-display.jpg', alt: 'Black corrugated pipes, black pipes and green pipes on display' }],
      },
      {
        id: 'green-pipe-fittings',
        name: 'Green Pipe Fittings',
        text: 'Elbows, tees, couplings and reducers in green, including fittings with brass threaded inserts.',
        images: [
          { src: '/images/products/ppr-fittings-display.jpg', alt: 'Green pipe fittings displayed on shelves around an orange pipe stand' },
          { src: '/images/products/saddles-and-fittings.jpg', alt: 'Green and white pipe fittings in front of black clamp saddles' },
        ],
      },
      {
        id: 'clamp-saddles',
        name: 'Clamp Saddles',
        text: 'Black clamp saddles with bolted fixings, in several sizes.',
        images: [{ src: '/images/products/saddles-and-fittings.jpg', alt: 'Black bolted clamp saddles stacked on a display', position: 'center top' }],
      },
      {
        id: 'compression-fittings',
        name: 'Compression Fittings',
        text: 'Blue and black compression fittings, including straight couplings and reducers.',
        images: [{ src: '/images/products/compression-fittings.jpg', alt: 'Rows of blue and black compression fittings on tiered shelves' }],
      },
      {
        id: 'floor-drains',
        name: 'Floor Drains',
        text: 'Square floor drains with round grated covers.',
        images: [{ src: '/images/products/floor-drains.jpg', alt: 'Stacked square floor drains with round grated covers' }],
      },
      {
        id: 'raktherm-hand-shower-set',
        name: 'Hand Shower Set',
        brand: 'RAKtherm',
        text: 'Shut-off hand shower set with a 120 cm flexible hose and wall support. The box states a 5-year guarantee.',
        images: [{ src: '/images/products/raktherm-hand-shower.jpg', alt: 'Boxed RAKtherm hand shower sets' }],
      },
    ],
  },
  {
    slug: 'ceramic-and-tiles',
    title: 'Ceramic & Tiles',
    text: 'Elegant designs with lasting beauty and strength.',
    image: '/images/products/tiles/a306d625-room.jpg',
    alt: 'Bathroom with blue-grey marble-look wall tiles',
    heroImage: '/images/products/tiles/a306d806-room.jpg',
    heroAlt: 'Bathroom finished in light blue marble-look wall tiles',
    groups: tileGroups.map(({ id, title, size, aspect }) => ({ id, title, size, aspect })),
    products: tileProducts,
  },
  {
    slug: 'sanitary-ware',
    title: 'Sanitary Ware',
    text: 'Modern and hygienic solutions for every space.',
    // Lufam's own product photography (supplied by Lufam).
    image: '/images/products/sealed-ceramic-front.jpg',
    alt: 'Sealed Golden Dragon Ceramic toilet with the seat cover open',
    heroImage: '/images/products/sanitary-showroom.jpg',
    heroAlt: 'Toilets, washbasins and tiles on display in a sanitary ware showroom',
    // Products shown in Lufam's photos, with the product names Lufam uses.
    // Descriptions only state what the photos show.
    products: [
      {
        id: 'sealed-golden-dragon-ceramic',
        name: 'Sealed Golden Dragon Ceramic',
        brand: 'Golden Dragon',
        text: 'A sealed design with the cistern and bowl in a single piece, finished in white glazed ceramic.',
        images: [
          { src: '/images/products/sealed-ceramic-front.jpg', alt: 'Sealed Golden Dragon Ceramic, front view with the seat cover open' },
          { src: '/images/products/sealed-ceramic-side.jpg', alt: 'Sealed Golden Dragon Ceramic, side view' },
        ],
      },
      {
        id: 'turkish-golden-dragon-ceramic',
        name: 'Turkish Golden Dragon Ceramic',
        brand: 'Golden Dragon',
        text: 'A Turkish-style toilet in white glazed ceramic, with ribbed foot rests on both sides.',
        images: [{ src: '/images/products/turkish-ceramic.jpg', alt: 'Turkish Golden Dragon Ceramic on a marble-look floor' }],
      },
      {
        id: 'urinal-golden-dragon-ceramic',
        name: 'Urinal Golden Dragon Ceramic',
        brand: 'Golden Dragon',
        text: 'A floor-standing urinal with a smooth, rounded profile, in white glazed ceramic.',
        images: [
          { src: '/images/products/urinal-ceramic-front.jpg', alt: 'Urinal Golden Dragon Ceramic in front of a timber slat wall' },
          { src: '/images/products/urinal-ceramic-showroom.jpg', alt: 'Urinal Golden Dragon Ceramic on display in the showroom' },
        ],
      },
    ],
  },
  {
    slug: 'wpc-and-pvc-profiles',
    title: 'WPC & PVC Profiles',
    text: 'Innovative materials for durable and stylish finishes.',
    image: '/images/products/wpc-wall-panel.jpg',
    alt: 'Fluted WPC wall panels in white, wood and grey finishes',
    rangeAspect: '10 / 7',
    products: [
      {
        id: 'wpc-wall-panel',
        name: 'WPC Wall Panel',
        text: 'Fluted WPC wall panels, available in several colours and wood-grain finishes.',
        images: [{ src: '/images/products/wpc-wall-panel.jpg', alt: 'Fluted WPC wall panels in white, wood and grey finishes' }],
      },
    ],
  },
  {
    slug: 'paints-and-finishes',
    title: 'Paints & Finishes',
    text: 'High-quality paints for long-lasting protection and color.',
    image: '/images/products/paint-gemstone.jpg',
    alt: 'Bucket of Sunshine Paint Gemstone Paint',
    heroImage: '/images/products/paint-exterior-waterproof.jpg',
    heroAlt: 'Bucket of Sunshine Paint Exterior and Waterproof paint',
    rangeAspect: '1 / 1',
    // Product names and bucket sizes as printed on the labels.
    products: [
      {
        id: 'sunshine-exterior-waterproof',
        name: 'Exterior and Waterproof',
        brand: 'Sunshine Paint',
        text: 'Exterior and waterproof paint. 16 L bucket.',
        images: [{ src: '/images/products/paint-exterior-waterproof.jpg', alt: 'Sunshine Paint Exterior and Waterproof, 16 L bucket' }],
      },
      {
        id: 'sunshine-gemstone-paint',
        name: 'Gemstone Paint',
        brand: 'Sunshine Paint',
        text: 'Gemstone paint. 16 L bucket.',
        images: [{ src: '/images/products/paint-gemstone.jpg', alt: 'Sunshine Paint Gemstone Paint, 16 L bucket' }],
      },
      {
        id: 'sunshine-water-paint-super',
        name: 'Water Paint Super',
        brand: 'Sunshine Paint',
        text: 'Water paint. 3.5 L bucket.',
        images: [{ src: '/images/products/paint-water-paint-super.jpg', alt: 'Sunshine Paint Water Paint Super, 3.5 L bucket' }],
      },
      {
        id: 'sunshine-quartz-coating',
        name: 'Quartz Coating',
        brand: 'Sunshine Paint',
        text: 'Quartz coating. 16 L bucket.',
        images: [{ src: '/images/products/paint-quartz-coating.jpg', alt: 'Sunshine Paint Quartz Coating, 16 L bucket' }],
      },
    ],
  },
];

export const findCategory = (slug) => categories.find((c) => c.slug === slug);

// "Why choose us?" list from the flyer.
export const reasons = [
  { icon: 'shield', title: 'Premium quality products' },
  { icon: 'tag', title: 'Competitive prices' },
  { icon: 'layers', title: 'Wide range of trusted brands' },
  { icon: 'support', title: 'Excellent customer service' },
  { icon: 'truck', title: 'Fast and reliable delivery' },
];

// Brand promise band from the flyer.
export const promises = [
  { icon: 'building', title: 'Building better spaces', sub: 'Together' },
  { icon: 'shield', title: 'Quality', sub: 'You can trust' },
  { icon: 'dollar', title: 'Value', sub: 'You deserve' },
  { icon: 'users', title: 'Partner', sub: 'For growth' },
];

// Brands listed under "Our trusted brands" on the flyer (shown as names, not logos).
export const brands = ['Golden Dragon', 'Milano', 'Grandeur Ceramic', 'Sunshine Paint', 'Arerti Ceramic', 'Hanbon'];

// Project sectors named on the flyer. Images are illustrative.
export const sectors = [
  {
    title: 'Residential',
    text: 'Homes, villas and apartment buildings.',
    image: '/images/space-residential.jpg',
    alt: 'Modern white villa with a swimming pool',
  },
  {
    title: 'Commercial',
    text: 'Offices, shops and public buildings.',
    image: '/images/space-loft.jpg',
    alt: 'Open-plan office with concrete floors and glazing',
  },
  {
    title: 'Industrial',
    text: 'Warehouses, factories and industrial facilities.',
    image: '/images/sector-industrial.jpg',
    alt: 'Large industrial hall with a steel roof structure',
  },
];

// How to order: a simple, honest description of the enquiry process.
export const orderSteps = [
  { icon: 'drawing', title: 'Send your list', text: 'Tell us the products you need, or share your drawing or bill of quantities.' },
  { icon: 'clipboard', title: 'Receive your quote', text: 'Our team confirms the details and sends you a price.' },
  { icon: 'card', title: 'Confirm your order', text: 'Approve the quote and place your order.' },
  { icon: 'truck', title: 'Delivery', text: 'Your materials are delivered quickly and reliably.' },
];

export const customerTypes = ['Homeowner', 'Contractor or builder', 'Developer', 'Architect or designer', 'Business or other'];
