export const projects = [
  {
    id: 'gamechanger-pos',
    slug: 'gamechanger-pos',
    number: '01',
    title: 'GameChanger POS',
    category: 'Point of Sale / Business Management',
    shortCategory: 'POS & Management',
    tagline: 'A unified operating system for modern business operations.',
    description:
      'A practical business management platform designed to bring sales, products, inventory, customers, and reporting into one cohesive system.',
    summary:
      'Engineered to eliminate fragmentation in retail and multi-unit businesses. GameChanger POS integrates point-of-sale checkout, live multi-location stock tracking, customer accounts, and real-time sales reporting in a high-speed interface.',
    overview:
      'Modern businesses frequently juggle disparate software for checkout, inventory tracking, and accounting. GameChanger POS was designed from the ground up to unify daily sales, real-time catalog management, staff roles, and analytics into a single responsive application.',
    problem:
      'Fragmented tools cause stock discrepancies, slow checkout lines, duplicate manual entry, and delayed end-of-day reconciliation. Retailers needed a fast, reliable system that works seamlessly online and offline without complex enterprise overhead.',
    solution:
      'A custom web and touch-friendly interface engineered with instant search, sub-second transaction processing, automated low-stock triggers, and role-based staff permissions. Real-time dashboards provide owners instant clarity over margins, revenue trends, and top performers.',
    features: [
      {
        title: 'High-Speed Checkout',
        description: 'Barcode scanning, instant search, split payments, cash drawers, and receipt printing with zero latency.'
      },
      {
        title: 'Live Inventory Tracking',
        description: 'Variant matrices, SKU management, low-stock alerts, supplier purchase orders, and stock adjustments.'
      },
      {
        title: 'Customer Relationship Profiles',
        description: 'Purchase histories, loyalty points, outstanding balances, and customized discount tiers.'
      },
      {
        title: 'Real-Time Operational Analytics',
        description: 'Hourly revenue velocity, profit margin calculations, staff performance audits, and exportable reports.'
      },
      {
        title: 'Multi-Terminal Sync',
        description: 'Instant synchronization across registers, mobile handhelds, and back-office workstations.'
      },
      {
        title: 'Role-Based Permissions',
        description: 'Granular access controls for cashiers, shift managers, inventory clerks, and administrators.'
      }
    ],
    metrics: [
      { label: 'Transaction Speed', value: '< 1.2s' },
      { label: 'Catalog Capacity', value: '50k+ SKUs' },
      { label: 'Sync Latency', value: 'Instant' },
      { label: 'Reliability', value: '99.99%' }
    ],
    techStack: ['React', 'WebSockets', 'Modern Web API', 'Encrypted Local DB', 'Tailored UI System'],
    demoType: 'pos'
  },
  {
    id: 'bassu',
    slug: 'bassu',
    number: '02',
    title: 'Bassu',
    category: 'Restaurant Management',
    shortCategory: 'Hospitality & Dining',
    tagline: 'Precision workflow orchestrator for restaurants and kitchens.',
    description:
      'A management system designed around restaurant operations — from tables and order intake to kitchen workflow and business analytics.',
    summary:
      'Designed specifically for the high-intensity hospitality environment. Bassu connects front-of-house table service with kitchen display stations and back-office management, ensuring zero lost tickets and smooth dining experiences.',
    overview:
      'Restaurant operations demand relentless speed and flawless communication between floor staff and kitchen stations. Bassu digitizes floor plans, table states, order staging, course timing, and bill settlements.',
    problem:
      'Handwritten tickets, noisy verbal callouts, and disjointed POS terminals lead to delayed dishes, incorrect orders, and table turnover bottlenecks during rush hours.',
    solution:
      'A visual floor layout paired with an automated kitchen display system. As waitstaff input orders, tickets instantly populate designated line stations (Grill, Saute, Bar) categorized as New, Preparing, Ready, or Completed.',
    features: [
      {
        title: 'Interactive Floor & Table Map',
        description: 'Visual table statuses (available, seated, ordered, paid), guest counts, and table merging.'
      },
      {
        title: 'Live Kitchen Display (KDS)',
        description: 'Color-coded ticket lifecycles (New → Preparing → Ready → Completed) with automated timers.'
      },
      {
        title: 'Dynamic Menu & Modifier Engine',
        description: 'Custom ingredient add-ons, allergy notices, and real-time 86 item counts.'
      },
      {
        title: 'Bill Splitting & Fast Settlement',
        description: 'Per-seat split bills, tipping presets, contactless payment processing, and digital receipts.'
      },
      {
        title: 'Shift & Tip Reporting',
        description: 'Server checkout reports, pooled or individual tip tracking, and shift close-out summaries.'
      },
      {
        title: 'Food Cost Analytics',
        description: 'Ingredient yield tracking, plate margins, and wastage mitigation reporting.'
      }
    ],
    metrics: [
      { label: 'Kitchen Turnaround', value: '-35% Delay' },
      { label: 'Ticket Accuracy', value: '100%' },
      { label: 'Table Turnover', value: '+22% Speed' },
      { label: 'Order Routing', value: 'Instant' }
    ],
    techStack: ['React', 'Real-Time State Engine', 'Custom Audio Cues', 'Touch First Interface'],
    demoType: 'bassu'
  },
  {
    id: 'unite',
    slug: 'unite',
    number: '03',
    title: 'Unite',
    category: 'E-Commerce',
    shortCategory: 'Digital Retail',
    tagline: 'High-conversion minimalist digital storefront.',
    description:
      'A sophisticated online store experience — from product discovery to frictionless checkout, designed to turn visitors into loyal customers.',
    summary:
      'A bespoke digital commerce experience crafted with architectural minimalism, smooth transitions, instant cart reactivity, and optimized checkout velocity.',
    overview:
      'Unite demonstrates GameChanger POS’s philosophy in modern digital commerce: stripping away cluttered clutter, slow plugin bloat, and friction to focus on the sensory presentation of products and instant buying flow.',
    problem:
      'Standard template stores are frequently bogged down by dozens of conflicting scripts, slow page load times, clunky mobile navigations, and high checkout drop-off rates.',
    solution:
      'An editorial-grade headless storefront featuring lightning-fast catalog navigation, curated product photography layouts, live size/variant validation, slide-over bag drawers, and single-step checkout.',
    features: [
      {
        title: 'Editorial Product Presentation',
        description: 'High-resolution imagery, subtle motion zooms, and typographic hierarchy.'
      },
      {
        title: 'Instant Variant Switcher',
        description: 'Real-time stock validation across sizes and colorways with zero page reloads.'
      },
      {
        title: 'Slide-Over Cart Drawer',
        description: 'Frictionless cart preview with instant quantity updates and free-shipping meter.'
      },
      {
        title: 'Single-Step Checkout',
        description: 'Distraction-free express checkout with autofill and international payment options.'
      },
      {
        title: 'Customer Account Hub',
        description: 'Order tracking, saved shipping addresses, and personal repurchase wishlists.'
      },
      {
        title: 'Search & Filtering',
        description: 'Instant faceted search by size, category, collection, and price range.'
      }
    ],
    metrics: [
      { label: 'Page Load Speed', value: '0.4s' },
      { label: 'Mobile Conversion', value: 'Optimized' },
      { label: 'Cart Latency', value: '0ms' },
      { label: 'Design Tier', value: 'Editorial' }
    ],
    techStack: ['React', 'Headless Storefront', 'Micro-Interactions', 'Responsive CSS Grid'],
    demoType: 'unite'
  },
  {
    id: 'corporate-websites',
    slug: 'corporate-websites',
    number: '04',
    title: 'Business & Corporate Websites',
    category: 'Digital Experiences',
    shortCategory: 'Websites',
    tagline: 'Commanding digital flagships built for credibility and conversion.',
    description:
      'Custom web platforms and corporate sites that present businesses with authoritative clarity, distinctive typography, and uncompromising speed.',
    summary:
      'From professional services and legal practices to corporate brands and immigration firms, we build bespoke websites that elevate brand perception and generate qualified customer inquiries.',
    overview:
      'Your website is the primary digital headquarters of your business. We engineer digital flagships that communicate capability, instill immediate client trust, and drive strategic conversions.',
    problem:
      'Generic WordPress or template websites look indistinguishable from competitors, suffer from security vulnerabilities, load sluggishly, and fail to convey the premium quality of the underlying business.',
    solution:
      'Handcrafted frontends built with clean semantic code, tailored micro-interactions, responsive editorial layouts, and purposeful calls-to-action that turn casual visitors into signed contracts.',
    features: [
      {
        title: 'Bespoke Brand Identity Integration',
        description: 'Tailored typographic scales, subtle palettes, and distinctive visual character.'
      },
      {
        title: 'Mobile-First Fluid Layouts',
        description: 'Flawless readability across iPhone, iPad, Android, laptops, and ultra-wide displays.'
      },
      {
        title: 'Conversion Architecture',
        description: 'Strategically placed discovery forms, booking integrations, and direct inquiry paths.'
      },
      {
        title: 'Technical SEO & Performance',
        description: 'Clean semantic HTML, Open Graph tags, fast asset delivery, and structured data.'
      }
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '98+' },
      { label: 'Responsive Viewports', value: '320px–4k' },
      { label: 'Client Trust', value: 'Maximum' }
    ],
    techStack: ['React', 'Modular CSS', 'Semantic HTML5', 'Performance Architecture'],
    demoType: 'websites'
  },
  {
    id: 'custom-software',
    slug: 'custom-software',
    number: '05',
    title: 'Custom Business Software',
    category: 'Custom Systems & Automation',
    shortCategory: 'Custom Software',
    tagline: 'When off-the-shelf software doesn’t fit, we build around your exact workflow.',
    description:
      'Purpose-built management tools, operational portals, and workflow automation tailored precisely to the way your company functions.',
    summary:
      'Every growing business has unique operational bottlenecks that generic SaaS products fail to address. We build bespoke software that mirrors your exact team hierarchy, customer handoffs, and data workflows.',
    overview:
      'Forced adaptation to rigid off-the-shelf software wastes hours of payroll on spreadsheets, workarounds, and duplicate data entry. Custom software built around your exact workflow unlocks immediate operational leverage.',
    problem:
      'Pre-packaged software charges bloated monthly fees for dozens of unused features while lacking the exact three or four operational capabilities your team relies on daily.',
    solution:
      'We evaluate your actual business routines and engineer focused, lean web applications that automate repetitive tasks, manage internal records, and provide management complete operational control.',
    features: [
      {
        title: 'Tailored Workflow Pipelines',
        description: 'Status boards and custom approval sequences built precisely around your company structure.'
      },
      {
        title: 'Centralized Operational Hub',
        description: 'Replace fragmented spreadsheets with a single protected web dashboard.'
      },
      {
        title: 'Automated Event Triggers',
        description: 'Instant client email/SMS notifications, internal alerts, and scheduled summary digests.'
      },
      {
        title: 'Export & Auditing',
        description: 'Full audit history of record modifications with one-click PDF and CSV exports.'
      }
    ],
    metrics: [
      { label: 'Workflow Match', value: '100%' },
      { label: 'Manual Redundancy', value: '-80%' },
      { label: 'Architecture', value: 'Scalable' }
    ],
    techStack: ['React', 'Modular Services', 'Role Security', 'Structured Workflows'],
    demoType: 'custom'
  }
];

export const getProjectBySlug = (slug) => {
  return projects.find((p) => p.slug === slug);
};
