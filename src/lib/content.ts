export const site = {
  name: "Hallway Digital",
  /** The two halves of the name, styled differently in the logo. */
  wordmark: ["Hallway", "Digital"],
  tagline: "Marketing that drives real growth",
  description: "SEO, paid ads, social media and web campaigns for growing brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+1-408-618-5621",
  email: "info@hallwaydigital.com",
  address: ["30 N Gould St Ste R,", "Sheridan, WY 82801, USA"],
};

/** Menu links. Each one scrolls to the homepage section with that id. */
export const mainNav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Plans", href: "/#plans" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contact" },
];

export const footerMenus = [
  { title: "Explore", links: mainNav.filter((l) => l.label !== "Blog") },
  { title: "More", links: [
    { label: "Case Studies", href: "/#case-studies" }, { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ", href: "/#faq" }, { label: "Blog", href: "/#blog" } ] },
];

export const services = [
  {
    slug: "content-marketing", title: "SEO & Content", summary: "Rank higher, attract organic traffic", icon: "megaphone",
  },
  {
    slug: "advertise-management", title: "Google & Meta Ads", summary: "Turn ad clicks into paying customers", icon: "ads",
  },
  {
    slug: "social-media-strategy", title: "Social Media Marketing", summary: "Build followers & engagement", icon: "social",
  },
  {
    slug: "branding-creative", title: "Web Design & Branding", summary: "Websites that look good and convert", icon: "badge",
  },
] as const;
export type ServiceIconName = (typeof services)[number]["icon"];

export const cases = [
  {
    slug: "scaling-leads-for-real-estate-agency", title: "Scaling Leads for Real Estate Agency", image: "/images/case-1.webp",
    alt: "Blue painted building facade in sunlight", position: "60% 50%",
    results: ["3x increased qualified leads", "45% lowered cost per lead"],
    summary: "Local SEO and tightly targeted Google and Facebook ads gave the agency a predictable flow of online leads every week.",
  },
  {
    slug: "boosting-ad-roi-for-saas-platform", title: "Boosting Ad ROI for SaaS Platform", image: "/images/case-2.webp",
    alt: "White modern facade against a pale sky", position: "78% 50%",
    results: ["2x faster campaign launch", "60% higher engagement rate"],
    summary: "A library of tested ad creatives and landing pages let the team launch in days and put more budget behind what worked.",
  },
  {
    slug: "engagement-for-ecommerce-store", title: "Engagement for E-commerce Store", image: "/images/case-3.webp",
    alt: "Figure in a dark coat standing in tall grass under a teal sky", position: "66% 50%",
    results: ["4x more return on ad spend", "30% increase in conversion"],
    summary: "Linking product pages, email marketing and paid social into one journey turned casual visitors into returning customers.",
  },
];

export const plans = [
  {
    slug: "starter", name: "Starter", popular: false,
    features: ["1 Social Media Account", "1 Google or Meta campaign", "Monthly performance report", "Basic SEO audit", "Landing page review"],
  },
  {
    slug: "basic", name: "Basic", popular: true,
    features: ["5 Social Media Accounts", "Up to 3 ad campaigns", "On-page SEO and content", "Email marketing setup", "Priority support"],
  },
  {
    slug: "premium", name: "Premium", popular: false,
    features: ["Unlimited ad campaigns", "Full digital strategy", "Video ads and reels", "Weekly growth reporting", "24/7 dedicated support"],
  },
];

// Placeholder quotes: replace with real, approved client testimonials before launch.
export const testimonials = [
  { name: "Sarah Mitchell", role: "Founder, Bloom & Co", image: "/images/client-1.webp",
    quote: "They understood our audience better than we did and gave us a digital plan we could follow. Within weeks our online leads had doubled and our social pages came alive." },
  { name: "David Carter", role: "CEO, Nexify Technologies", image: "/images/client-2.webp",
    quote: "Our Google Ads improved quickly, but the real change was the landing pages behind them. They keep bringing in high quality leads every month." },
  { name: "Laura Gomez", role: "Marketing Director, Trendify Store", image: "/images/client-3.webp",
    quote: "The creativity and attention to detail are hard to match. Our new social content reconnected us with our audience and engagement has climbed ever since." },
  { name: "Mark Thompson", role: "Co-Founder, GrowthLane", image: "/images/client-4.webp",
    quote: "We were spending thousands on online ads with little to show. They rebuilt our campaigns and turned wasted budget into conversions we can measure." },
];

export const faqs = [
  { q: "What digital marketing services do you offer?", a: "We cover SEO and content, Google and Meta ads, social media marketing, and web design and branding. Take one service or combine them in a plan." },
  { q: "Is there a free trial available?", a: "We start with a free growth plan instead of a trial. You get a short written review of your website, SEO and ads, and the first steps we would take." },
  { q: "How is Hallway Digital different from other agencies?", a: "SEO, ads, social and design sit in one team, and you see the same numbers we do. There are no hidden fees and no long lock-in." },
  { q: "Do you work with all business sizes?", a: "Yes. Starter suits small businesses getting set up online, while Premium is built for teams running several digital campaigns at once." },
  { q: "How long does it take to see results?", a: "Paid ads usually show a clear direction within a few weeks. SEO often takes several months, so we agree on early signals to watch." },
  { q: "Can I hire Hallway Digital for one-time projects?", a: "You can. SEO audits, landing pages and ad campaign launches are all available as fixed projects with an agreed scope and timeline." },
];

export const posts = [
  {
    slug: "boosting-conversions-through-smarter-targeting", title: "Boosting Ad Conversions Through Smarter Targeting", date: "2025-10-26", image: "/images/blog-1.webp",
    alt: "Lone figure in a misty field", excerpt: "How tighter audiences on Google and Meta can lower your cost per lead while holding on to reach.",
  },
  {
    slug: "automate-growth-and-save-time-every-week", title: "Automate Your Marketing and Save Time Every Week", date: "2025-10-26", image: "/images/blog-2.webp",
    alt: "Two overlapping faces in warm light with motion blur", excerpt: "Simple email, social and reporting automations that save hours and cut wasted ad spend.",
  },
  {
    slug: "building-strong-brand-trust-in-competitive-markets", title: "Building Strong Brand Trust Online in Competitive Markets", date: "2025-10-26", image: "/images/blog-3.webp",
    alt: "Runner in an orange top with motion blur", excerpt: "Why steady, honest messages across search, social and email help your digital marketing work harder.",
  },
];

export const founderCards = [
  { art: "wave", title: "We use real data, not guesswork", text: "SEO and traffic tracked every week" },
  { art: "platform", title: "All your channels in one place", text: "Search, social, email and ads" },
  { art: "bars", title: "Experience across top industries", text: "Every campaign is optimized" },
  { art: "goals", title: "Client-first approach", text: "Your goals become our KPIs" },
] as const;

// Replace with the brand's own profile URLs.
export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/" }, { label: "Twitter", href: "https://x.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" }, { label: "Instagram", href: "https://www.instagram.com/" },
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
