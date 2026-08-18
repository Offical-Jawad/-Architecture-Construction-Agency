export type FAQCategory = 'General' | 'Shipping' | 'Returns' | 'Warranty' | 'Custom Orders';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  // ===================== GENERAL =====================
  {
    id: 'gen-1',
    category: 'General',
    question: 'What types of furniture do you offer?',
    answer: 'We offer an extensive range of handcrafted modern furniture spanning Living Room (sofas, sectionals, accent chairs), Dining Room (solid oak tables, bar stools, dining chairs), Bedroom (platform beds, dressers, nightstands), Home Office (ergonomic desks, lounge chairs, storage), and Outdoor Collections (Grade-A teak loungers, weatherproof dining sets).'
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'What materials and wood species are used in Furniro furniture?',
    answer: 'We exclusively select sustainably harvested, FSC-certified hardwoods including European White Oak, American Black Walnut, and Nordic Beech. For upholstery, we use OEKO-TEX® certified natural linen blends, spill-resistant performance bouclé, and top-grain Italian aniline leathers that age gracefully over time.'
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'Where are Furniro products designed and crafted?',
    answer: 'All our collections are conceived in our architectural design studios in Copenhagen and New York, and handcrafted by master artisans in our certified European and Pacific Northwest woodshops with centuries-old mortise-and-tenon joinery.'
  },
  {
    id: 'gen-4',
    category: 'General',
    question: 'Are your materials sustainably and ethically sourced?',
    answer: 'Yes, sustainability is our core foundation. 100% of our timber is FSC-certified with two trees planted for every tree harvested. Our finishes utilize zero-VOC, natural plant-based hardwax oils that are completely safe for children and pets.'
  },
  {
    id: 'gen-5',
    category: 'General',
    question: 'Can I request physical fabric and finish swatches before purchasing?',
    answer: 'Absolutely! You can request our complimentary Designer Swatch Kit including up to 5 fabric samples (bouclé, linen, velvet, top-grain leather) and wood finish blocks delivered straight to your doorstep free of charge.'
  },
  {
    id: 'gen-6',
    category: 'General',
    question: 'Do you offer trade discounts for interior designers and architects?',
    answer: 'Yes, we offer our Furniro Trade Program providing verified interior designers, architects, and hospitality developers with up to 25% trade discounts, dedicated concierge account managers, and custom COM fabric integrations.'
  },

  // ===================== SHIPPING =====================
  {
    id: 'ship-1',
    category: 'Shipping',
    question: 'What shipping and delivery options do you provide?',
    answer: 'We offer two delivery tiers: 1) Standard Curbside Delivery (free on all orders over $999) where items are delivered to your building doorstep or driveway; and 2) Premium White-Glove In-Room Delivery & Assembly ($149 flat rate), where two trained couriers bring items into your room of choice, assemble them, and remove all packaging materials.'
  },
  {
    id: 'ship-2',
    category: 'Shipping',
    question: 'How long does standard and white-glove delivery take?',
    answer: 'In-stock pieces ship from our atelier within 2–4 business days and typically arrive within 5–9 business days. For larger freight items requiring white-glove booking, our logistics concierge contacts you 48 hours prior to schedule a dedicated 3-hour delivery window.'
  },
  {
    id: 'ship-3',
    category: 'Shipping',
    question: 'Can I track my furniture delivery in real-time?',
    answer: 'Yes! As soon as your order departs our woodshop, you receive a tracking waybill number via email and SMS. You can also visit our "Track Order" page anytime with your Order ID and billing email to view real-time transit milestones.'
  },
  {
    id: 'ship-4',
    category: 'Shipping',
    question: 'Do you ship internationally or to Alaska & Hawaii?',
    answer: 'We currently deliver across the contiguous United States and Canada. For Alaska, Hawaii, and international maritime freight shipments, please contact our logistics concierge at concierge@furniro.design for custom freight quotes and customs clearance assistance.'
  },
  {
    id: 'ship-5',
    category: 'Shipping',
    question: 'What happens if an item arrives damaged in transit?',
    answer: 'Every shipment is 100% insured against loss or transit damage. In the rare event an item arrives with damage, simply note it on the courier delivery receipt and take 2-3 clear photos. Contact us within 48 hours and we will arrange an immediate priority replacement at zero additional cost.'
  },
  {
    id: 'ship-6',
    category: 'Shipping',
    question: 'Will the furniture fit through my standard doorways and elevators?',
    answer: 'All product pages specify exact packaging dimensions in addition to assembled dimensions. We strongly recommend measuring your entryway, stairwells, and doorways prior to ordering. Most large sectionals feature modular frame components engineered specifically to fit standard 32-inch residential doors.'
  },

  // ===================== RETURNS =====================
  {
    id: 'ret-1',
    category: 'Returns',
    question: 'What is your 30-day in-home trial & return policy?',
    answer: 'We believe you must live with furniture to truly love it. We offer a 30-Day Risk-Free In-Home Trial from the day your furniture arrives. If it does not fit your space or lifestyle perfectly, you may return it for a complete refund or exchange.'
  },
  {
    id: 'ret-2',
    category: 'Returns',
    question: 'How do I initiate a return or exchange?',
    answer: 'Log in to your Furniro Account, navigate to "Orders", and click "Request Return/Exchange" next to the eligible item. Alternatively, email support@furniro.com with your Order ID. Our logistics team will coordinate an in-home pickup date with our freight partner.'
  },
  {
    id: 'ret-3',
    category: 'Returns',
    question: 'Are there any return shipping or restocking fees?',
    answer: 'For standard size parcel items (lighting, small decor, pillows), returns are 100% free with a prepaid label. For large freight furniture (sofas, beds, dining tables), a flat $99 return freight pickup fee is deducted from the refund to cover scheduled truck retrieval.'
  },
  {
    id: 'ret-4',
    category: 'Returns',
    question: 'How long does it take to receive my refund?',
    answer: 'Once our warehouse receives and inspects the returned piece (typically 2–3 business days), your refund is immediately processed back to your original payment method. Depending on your bank, funds reflect within 3–7 business days.'
  },
  {
    id: 'ret-5',
    category: 'Returns',
    question: 'Can I exchange an item for a different color or size?',
    answer: 'Yes! Exchanges are streamlined and free of restocking charges. Once your exchange request is registered, we hold your replacement piece immediately so there is zero shipping delay.'
  },
  {
    id: 'ret-6',
    category: 'Returns',
    question: 'What condition must returned items be in?',
    answer: 'Items must be in clean, like-new condition, free of pet hair, liquid stains, or structural modifications. We recommend holding onto the original packaging for the first 30 days to facilitate safe return transit.'
  },

  // ===================== WARRANTY =====================
  {
    id: 'war-1',
    category: 'Warranty',
    question: 'What does the Furniro 10-year frame warranty cover?',
    answer: 'Our 10-Year Comprehensive Structural Warranty covers defects in timber frames, mortise-and-tenon joinery, spring suspension systems, and load-bearing metal hardware under normal residential use. If a structural failure occurs, we repair or replace the unit free of charge.'
  },
  {
    id: 'war-2',
    category: 'Warranty',
    question: 'How do I submit a warranty claim?',
    answer: 'Submit your claim directly through our Contact page or email warranty@furniro.design with your original Order ID, a brief description of the issue, and 2-3 clear photographs or a short video. Our master woodshop technicians review claims within 24–48 hours.'
  },
  {
    id: 'war-3',
    category: 'Warranty',
    question: 'Are upholstery fabrics, cushions, and leathers covered under warranty?',
    answer: 'Yes, upholstery materials, seam stitching, and high-resilience foam cushion cores are covered by a 3-Year Craftsmanship Warranty against premature sag, unraveling seams, or zipper defects.'
  },
  {
    id: 'war-4',
    category: 'Warranty',
    question: 'Do you provide replacement hardware or assembly parts?',
    answer: 'Yes! We maintain an extensive catalog of replacement screws, solid brass levelers, wood dowels, and foot glides. Even after warranty expiration, we provide replacement hardware complimentary or at minimal part cost.'
  },
  {
    id: 'war-5',
    category: 'Warranty',
    question: 'Does the warranty transfer if I gift or resell the furniture?',
    answer: 'Our warranty is originally tied to the original purchaser or designated gift recipient registered at checkout. A transfer of warranty can easily be recorded by contacting our concierge team with the original Order ID.'
  },
  {
    id: 'war-6',
    category: 'Warranty',
    question: 'How do I best care for solid oak, walnut, and bouclé upholstery?',
    answer: 'For solid wood: dust weekly with a soft dry cloth and apply natural beeswax or mineral oil once every 12–18 months. Avoid harsh chemical cleaners and direct prolonged radiators. For bouclé and linen: vacuum gently with an upholstery attachment and blot accidental spills promptly with a clean damp microfiber cloth.'
  },

  // ===================== CUSTOM ORDERS =====================
  {
    id: 'cus-1',
    category: 'Custom Orders',
    question: 'Can I customize the dimensions or wood finishes of your furniture?',
    answer: 'Yes! Many of our signature dining tables, desks, sectionals, and bed frames can be custom-scaled to fit your exact architectural dimensions. We also offer 12 bespoke wood stains (from Nordic Bleached Oak to Espresso Walnut) and over 40 upholstery textiles.'
  },
  {
    id: 'cus-2',
    category: 'Custom Orders',
    question: 'What is the lead time for bespoke and custom-crafted pieces?',
    answer: 'Custom builds typically require 4 to 8 weeks for handcrafted fabrication, rigorous bench testing, and specialized kiln-finishing in our woodshops before scheduling white-glove transit.'
  },
  {
    id: 'cus-3',
    category: 'Custom Orders',
    question: 'Can I provide my own fabric or leather (COM - Customer\'s Own Material)?',
    answer: 'Yes! Our custom upholstery atelier gladly works with Customer\'s Own Material (COM) or Customer\'s Own Leather (COL). Our engineering team will calculate the exact yardage required and inspect sample yardage prior to upholstery.'
  },
  {
    id: 'cus-4',
    category: 'Custom Orders',
    question: 'Is there a minimum order quantity or extra fee for custom modifications?',
    answer: 'There is no minimum order quantity—we happily build one-off individual statement pieces. Bespoke dimension modifications typically carry a modest 15–20% design and shop re-tooling fee depending on complexity.'
  },
  {
    id: 'cus-5',
    category: 'Custom Orders',
    question: 'Are custom and bespoke furniture orders returnable?',
    answer: 'Because custom pieces are fabricated strictly to your unique room specifications and chosen dimensions, they are non-returnable once production commences. However, they are protected by our full 10-Year Structural Warranty and rigorous pre-shipment photo approval.'
  },
  {
    id: 'cus-6',
    category: 'Custom Orders',
    question: 'How can I schedule a 1-on-1 consultation for a custom build?',
    answer: 'You can book a complimentary 30-minute virtual design consultation or showroom appointment via our Contact page. Our furniture architects will review your blueprints, floor plans, and material preferences to provide detailed 3D CAD sketches and transparent quotes.'
  }
];
