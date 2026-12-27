function makeGallery(id, count) {
  return Array.from({ length: count }, (_, i) => `/images/gallery/${id}/${String(i + 1).padStart(2, '0')}.webp`);
}

export const PROJECTS = [
  {
    id: 'ahmedabad-haven',
    title: 'AhmedabadHaven',
    location: 'Ahmedabad',
    category: 'Residential',
    year: '8 Renders',
    slug: '/projects/ahmedabad-haven',
    cardColor: '#b78655',
    leftImage: '/images/ahmedabad-haven-left.webp',
    rightImage: '/images/ahmedabad-haven-right.webp',
    gallery: makeGallery('ahmedabad-haven', 8),
    summary:
      'Bespoke 2BHK residential interior and photorealistic 3D visualization crafted to blend warmth, functionality, and tailored spatial flow.',
    surface: '8 Views · Residential',
  },
  {
    id: 'amd-dreamspace',
    title: 'AMD_DreamSpace',
    location: 'Ahmedabad',
    category: 'Residential',
    year: '16 Renders',
    slug: '/projects/amd-dreamspace',
    cardColor: '#b65137',
    leftImage: '/images/amd-dreamspace-left.webp',
    rightImage: '/images/amd-dreamspace-right.webp',
    gallery: makeGallery('amd-dreamspace', 16),
    summary:
      'Comprehensive 3BHK modern living environment featuring warm lighting, custom joinery, and lifelike 3D interior visualization.',
    surface: '16 Views · Residential',
  },
  {
    id: 'bar',
    title: 'Bar',
    location: 'Gujarat',
    category: 'Hospitality',
    year: '8 Renders',
    slug: '/projects/bar',
    cardColor: '#98a18b',
    leftImage: '/images/bar-left.webp',
    rightImage: '/images/bar-right.webp',
    gallery: makeGallery('bar', 8),
    summary:
      'Intimate bar lounge concept with atmospheric lighting, textured finishes, and bespoke counter detailing.',
    surface: '8 Views · Hospitality',
  },
  {
    id: 'vadodara-biznest',
    title: 'VadodaraBizNest',
    location: 'Vadodara',
    category: 'Corporate',
    year: '9 Renders',
    slug: '/projects/vadodara-biznest',
    cardColor: '#b3aba0',
    leftImage: '/images/vadodara-biznest-left.webp',
    rightImage: '/images/vadodara-biznest-right.webp',
    gallery: makeGallery('vadodara-biznest', 9),
    summary:
      'Professional and inspiring corporate workspace designed for productivity, acoustic comfort, and contemporary elegance.',
    surface: '9 Views · Corporate',
  },
  {
    id: 'rent-guruz',
    title: 'RentGuruz',
    location: 'Corporate',
    category: 'Corporate',
    year: '6 Renders',
    slug: '/projects/rent-guruz',
    cardColor: '#c9673c',
    leftImage: '/images/rent-guruz-left.webp',
    rightImage: '/images/rent-guruz-right.webp',
    gallery: makeGallery('rent-guruz', 6),
    summary:
      'Ergonomic office interior and 3D workspace simulation tailored for modern teams and collaborative workflows.',
    surface: '6 Views · Corporate',
  },
  {
    id: 'patan-prime-homes',
    title: 'Patan Prime Homes',
    location: 'Patan',
    category: 'Residential',
    year: '10 Renders',
    slug: '/projects/patan-prime-homes',
    cardColor: '#8c8773',
    leftImage: '/images/patan-prime-left.webp',
    rightImage: '/images/patan-prime-right.webp',
    gallery: makeGallery('patan-prime-homes', 10),
    summary:
      'Architectural exterior and interior visualization for contemporary family residences in Patan.',
    surface: '10 Views · Residential',
  },
  {
    id: 'havenx',
    title: 'HavenX',
    location: 'Gujarat',
    category: 'Residential',
    year: '11 Renders',
    slug: '/projects/havenx',
    cardColor: '#cbbba3',
    leftImage: '/images/havenx-left.webp',
    rightImage: '/images/havenx-right.webp',
    gallery: makeGallery('havenx', 11),
    summary:
      'Refined residential living spaces balancing clean architectural geometry with warm, tactile material palettes.',
    surface: '11 Views · Residential',
  },
  {
    id: 'zennest',
    title: 'ZenNest',
    location: 'Gujarat',
    category: 'Residential',
    year: '15 Renders',
    slug: '/projects/zennest',
    cardColor: '#c89242',
    leftImage: '/images/zennest-left.webp',
    rightImage: '/images/zennest-right.webp',
    gallery: makeGallery('zennest', 15),
    summary:
      'Calm, balanced interior design focusing on natural textures, soft daylighting, and tranquil spatial planning.',
    surface: '15 Views · Residential',
  },
  {
    id: 'heritage-home',
    title: 'Heritage Home',
    location: 'Rajasthan',
    category: 'Residential',
    year: '13 Renders',
    slug: '/projects/heritage-home',
    cardColor: '#8796a5',
    leftImage: '/images/heritage-home-left.webp',
    rightImage: '/images/heritage-home-right.webp',
    gallery: makeGallery('heritage-home', 13),
    summary:
      'A dialogue between traditional Rajasthani architectural heritage and contemporary interior luxury.',
    surface: '13 Views · Residential',
  },
  {
    id: 'surathub',
    title: 'SuratHub',
    location: 'Surat',
    category: 'Corporate',
    year: '6 Renders',
    slug: '/projects/surathub',
    cardColor: '#d3c2a4',
    leftImage: '/images/vadodara-biznest-left.webp',
    rightImage: '/images/surathub-right.webp',
    gallery: makeGallery('surathub', 6),
    summary:
      'Sleek commercial hub crafted with smart space optimization and modern architectural visualization.',
    surface: '6 Views · Corporate',
  },
  {
    id: 'homix',
    title: 'Homix',
    location: 'Gujarat',
    category: 'Residential',
    year: '7 Renders',
    slug: '/projects/homix',
    cardColor: '#a68b76',
    leftImage: '/images/homix-left.webp',
    rightImage: '/images/homix-right.webp',
    gallery: makeGallery('homix', 7),
    summary:
      'Custom-tailored residential fitness and lifestyle spaces rendered with photorealistic precision.',
    surface: '7 Views · Residential',
  },
];

export const NAV_LINKS = [
  { label: 'PROJECTS', id: 'projects' },
  { label: 'VR TOURS', id: 'vr-projects' },
  { label: 'SERVICES', id: 'services' },
  { label: 'ABOUT US', id: 'about' },
  { label: 'AR & VR', id: 'ar-vr' },
  { label: 'CONTACT', id: 'contact', afterDivider: true },
];

export const VR_PROJECTS = [
  {
    id: 'vr-tour-1',
    title: '360° Interior VR Walkthrough — I',
    subtitle: 'Interactive Virtual Reality Experience',
    description:
      'Step inside a photorealistic 360° residential interior and explore lighting, materials, and spatial proportions in real time.',
    url: 'https://www.rangragstudio.in/vr',
    image: '/images/heritage-home-right.webp',
    tag: 'VR TOUR 01',
  },
  {
    id: 'vr-tour-2',
    title: '360° Architectural VR Walkthrough — II',
    subtitle: 'Immersive Space Simulation',
    description:
      'Navigate through a full-scale architectural visualization in 360° VR before construction begins.',
    url: 'https://www.rangragstudio.in/vr2',
    image: '/images/patan-prime-right.webp',
    tag: 'VR TOUR 02',
  },
];

export const SERVICES_LIST = [
  {
    title: 'Residential Interior Design',
    description:
      'Elevate your home with tailored designs that blend aesthetics and functionality for a cozy living space.',
    image: '/images/ahmedabad-haven-right.webp',
  },
  {
    title: 'Commercial Interior Design',
    description:
      'Create professional and inspiring workspaces with modern and efficient design solutions.',
    image: '/images/vadodara-biznest-right.webp',
  },
  {
    title: 'Space Planning',
    description:
      'Maximize the potential of your space with smart and strategic planning for every corner.',
    image: '/images/havenx-right.webp',
  },
  {
    title: 'Customized Design Solutions',
    description:
      'Enjoy bespoke designs tailored to your unique needs, preferences, and personality.',
    image: '/images/heritage-home-right.webp',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'Discuss your ideas, needs, and preferences in a one-on-one meeting.',
  },
  {
    step: '02',
    title: 'Design Concept & Planning',
    description: 'Develop a detailed design plan tailored to your space and lifestyle.',
  },
  {
    step: '03',
    title: '3D Rendering & Visualization',
    description: 'Experience your design through realistic 3D renderings.',
  },
  {
    step: '04',
    title: 'Execution & Project Delivery',
    description: 'Implement the design with precision and deliver on time.',
  },
];

export const AR_VR_SERVICES = [
  {
    title: 'Virtual Walkthroughs',
    description:
      'Dive into a fully immersive 360° VR experience where you can visualize every corner of your dream space with realistic textures, lighting, and spatial arrangements before construction begins.',
    link: 'https://www.rangragstudio.in/vr',
    linkLabel: 'Launch 360° VR Tour ↗',
  },
  {
    title: 'AR Models',
    description:
      'Visualize your designs in real-world environments using Augmented Reality on your mobile devices. Test multiple layouts without moving a thing.',
    image: '/images/ar-models.webp',
  },
  {
    title: 'Interactive Decoration',
    description:
      'Enhance your hall with stunning decorative elements like flowerpots, vases, and plants. Visualize how they add charm and elegance in real time.',
    image: '/images/zennest-right.webp',
  },
  {
    title: 'Professional Workspace Simulation',
    description:
      'Redefine your company area with a sleek and modern setup. Visualize how elegant furniture and functional designs enhance your workspace.',
    image: '/images/vadodara-biznest-right.webp',
  },
];

export const CONTACT_INFO = {
  brand: 'Rangrag Studio',
  founders: 'Trushal Shekhada & Raj Shekhada',
  email: 'contanct@rangragstudio.in',
  phone: '+91 9328623606',
  address: 'Harmony hub, 203, 80 Feet Rd, near matuki restaurant, Mavdi, Rajkot, Gujarat 360004',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/rangrag_studio?igsh=MWljc3U0YnZvenlteQ==' },
    { label: 'Facebook', url: 'https://www.facebook.com/people/RangRag-Interior-Design-Studio/61561135798667/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/rangrag-studio/' },
    { label: 'YouTube', url: 'https://youtube.com/@rangraginterior?si=ysiDjGfY8xrtHrgY' },
    { label: 'Adobe Portfolio', url: 'https://rangragstudio.myportfolio.com/' },
  ],
};
