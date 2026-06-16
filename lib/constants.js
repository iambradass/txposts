// Business info, site copy, and GHL identifiers. Copy is verbatim from the
// previous live site so nothing is lost in the migration.

export const BUSINESS = {
  name: "TX POSTS",
  phone: "(817) 760-8288",
  phoneHref: "tel:+18177608288",
  // Public contact email — confirm with Dylan before launch (was obfuscated on old site).
  email: "info@txposts.com",
  area: "Tarrant County & the greater Dallas–Fort Worth area",
  tagline: "Professional Sign Post Installation",
};

export const HERO = {
  headline: "Professional Sign Post Installation",
  sub: "Trusted by 200+ DFW REALTORS®. We install, maintain, and remove your sign posts so you can focus on closing deals.",
  cta: "Request Installation",
};

export const STATS = [
  { value: "18+", label: "Years Experience" },
  { value: "200+", label: "Realtors Served" },
  { value: "1-3 Day", label: "Turnaround" },
];

export const BROKERAGES = [
  "Keller Williams",
  "RE/MAX",
  "Coldwell Banker",
  "Century 21",
  "eXp Realty",
];

export const SERVICES = [
  {
    title: "Post Installation",
    body: "Professional in-ground sign post installation for residential listings. Installed level, secure, and positioned for maximum visibility.",
  },
  {
    title: "Panel & Rider Hanging",
    body: "We hang your main sign panel and riders professionally, straight, visible, and compliant with local guidelines.",
  },
  {
    title: "Post Removal",
    body: "Once your listing closes, we return to remove the post and neatly return your panels and riders if requested.",
  },
  {
    title: "Rush Service",
    body: "Need it fast? Rush installs available for time-sensitive listings. Just let us know your deadline and we'll make it happen.",
  },
];

export const STEPS = [
  {
    title: "Submit Request",
    body: "Complete the form with property details, preferred date, and any special instructions.",
  },
  {
    title: "We Confirm",
    body: "You'll receive confirmation with your scheduled installation window within 24 hours.",
  },
  {
    title: "We Install",
    body: "Our team installs your post, hangs panels and riders, and ensures everything looks listing-ready.",
  },
  {
    title: "Request Removal",
    body: "When your listing closes, submit a quick removal request and we handle the rest.",
  },
];

export const PRICING = [
  {
    name: "TX POSTS Wood Post",
    price: "$65",
    featured: true,
    features: [
      "Professional 4x4 wood post",
      "Panel & rider hanging included",
      "FREE removal when sold",
      "FREE maintenance & repairs",
      "Sign storage available",
    ],
  },
  {
    name: "Your PVC/Aluminum Post",
    price: "$65",
    features: [
      "You supply the post",
      "Professional installation",
      "FREE removal when sold",
      "$45 maintenance if needed",
      "Sign storage available",
    ],
  },
  {
    name: "Your Metal Frame",
    price: "$55",
    features: [
      "You supply the metal frame",
      "Professional installation",
      "We can store your frame",
      "FREE removal when sold",
      "$35 maintenance if needed",
    ],
  },
  {
    name: "Your Custom Posts",
    price: "$60",
    features: [
      "Non-standard metal frames",
      "Specialty staked posts",
      "Professional installation",
      "FREE removal when sold",
      "$40 maintenance if needed",
    ],
  },
];

export const SERVICE_AREA = [
  "Fort Worth",
  "Arlington",
  "Mansfield",
  "Keller",
  "Southlake",
  "Grapevine",
  "North Richland Hills",
  "Colleyville",
  "Bedford",
  "Euless",
  "Hurst",
];

export const TESTIMONIALS = [
  {
    quote:
      "TX POSTS is the most reliable partner I've got. They show up when they say they will, every single time. No excuses, no delays. In real estate, time is money, and these guys understand that better than anyone. My listings look professional from day one.",
    name: "Sarah M.",
    title: "Realtor, Keller Williams Fort Worth",
  },
  {
    quote:
      "I was tired of coordinating sign installations myself. TX POSTS took all that off my plate. One quick call, and it's done. They handle everything from installation to removal, and I never have to worry about the details. It's literally that easy.",
    name: "Marcus T.",
    title: "Broker Associate, RE/MAX DFW",
  },
  {
    quote:
      "I've been using TX POSTS for years now, and Dylan and his team are absolute pros. They're my go-to for every listing. The service is consistent, the pricing is fair, and I recommend them to all my colleagues. That's the kind of trust you build over time.",
    name: "Jennifer R.",
    title: "Realtor, Coldwell Banker Mansfield",
  },
];

// FAQ rebuilt from documented business facts (old site had no machine-readable
// FAQ content). Edit freely.
export const FAQ = [
  {
    q: "How fast can you install a sign post?",
    a: "Standard installs are completed within 3 business days. Need it sooner? Choose Next Business Day or a Specific Day at checkout for a $50 rush fee.",
  },
  {
    q: "How does billing work?",
    a: "No payment is required at the time you request service. Jobs accumulate throughout the month and are billed on a single monthly invoice.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Tarrant County and the greater Dallas–Fort Worth area, including Fort Worth, Arlington, Mansfield, Keller, Southlake, Grapevine, North Richland Hills, Colleyville, Bedford, Euless, and Hurst.",
  },
  {
    q: "What happens when my listing sells?",
    a: "Just submit a quick removal request. Removal is free when your TX POSTS post is taken down after a sale, and we'll return your panels and riders if you'd like.",
  },
  {
    q: "Can you use my own post or frame?",
    a: "Absolutely. We install your PVC/aluminum post or metal frame, and we can store your frame between listings. Pricing varies by post type.",
  },
  {
    q: "Do you store signs between listings?",
    a: "Yes. Sign and frame storage is available so you don't have to keep up with your panels and riders between listings.",
  },
];

// GoHighLevel identifiers for the TX Posts sub-account.
export const GHL = {
  locationId: "YMTBFGIe6LTatpFGulrT",
  pipelineId: "gsAkgKV3hR2Psv4u2kef",
  newRequestStageId: "285f876f-03b3-4f6e-8626-298044e1dc22",
  // Opportunity custom field IDs (model: opportunity).
  fields: {
    install_address: "3vkLVpENUHp1e1o6pQV9",
    city: "Aj0bW8aHBft9dwxOBE5Z",
    zip: "geAFBgkuUPSclHzaqvw5",
    post_type: "EiSgpArP5HRvpYFUdvEP",
    service_type: "rCGBNUo05OwAmupN4dRi",
    base_price: "BdF9JQnSz9g1B3yoW57X",
    addon_solar: "IynvxaJfQnH0qvgy5tCE",
    addon_brochure: "iLo3gpV9HTuaqdgo2hOE",
    addon_lockbox: "GDdx07KvnY6IPybScVKP",
    addon_riders: "d0qFUSgkNr6CjzRtnVlX",
    addons_total: "u5upnsbgAbx4brXgD7QM",
    single_rider_count: "7f8Ldryub7pF5oPIjjAY",
    rider_3pack: "BrdLAtW2NOy4ET5c4pPS",
    rider_selection: "iTc0y7mWwpwWcHfBua7x",
    riders_total: "HdfD0epRbqwJhtTGwCn2",
    scheduling_type: "K3wCASsRmmnkxSYbNxMS",
    scheduled_install_date: "ZF3lxFdSSygZNgV7NZNC",
    install_window_start: "jVAVPrbWJmdOaFJIySzg",
    install_window_end: "p1c2YZzD66iCrb4i16Sj",
    rush_fee: "ur4lMePyyU64WVAIzdnn",
    rush_fee_amount: "3tTZtHOgFptKpA6e42NL",
    specific_day_fee_amount: "qaxtBsCDNeX6YjSqcnhI",
    sign_disposition: "rDzBWFQPgXbyEtUFB8NB",
    supralockbox_storage: "3vzGQSTOKoRbBMLrw9lU",
    shackle_code: "07WHXvKPh7sTg6P9747O",
    gate_code: "onpZclpvKNnIkZUSC2QD",
    job_notes: "lbeTymO8zWglQOZrSDxW",
    confirmation_code: "j1Jl9dpiNfZcRE74ivPW",
  },
};
