export const siteConfig = {
  name: "Background Startup",
  shortName: "BS",
  domain: "backgroundstartup.com",
  url: "https://backgroundstartup.com",
  tagline: "Build Something You Own.",
  description:
    "A guided company-launch system that helps qualified professionals select, build, launch, and operate an online B2B business.",
  contact: {
    // Replace with verified public details before enabling public contact links.
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
  socials: {
    // Add only verified, active company profiles.
    linkedin: null as string | null,
    x: null as string | null,
    youtube: null as string | null,
  },
} as const;

export const navigation = [
  { label: "Business Models", href: "/business-models" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "What's Included", href: "/whats-included" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;

export const statistics = [
  { value: "25 years", label: "building and operating businesses" },
  { value: "100+", label: "companies helped through the team's experience" },
  { value: "3", label: "investment paths for qualified applicants" },
  { value: "1:1", label: "fit-led business selection process" },
] as const;

export const operatingSystem = [
  {
    number: "01",
    title: "Select",
    description:
      "Match your experience, goals, investment, time, and sales comfort to the right B2B opportunity.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Establish the brand, digital infrastructure, technology, systems, and operating foundation.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Learn the model, prepare your market entry, and begin structured outreach with practical support.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Operate the company, build relationships, and make better decisions with ongoing guidance available.",
  },
] as const;

export const investmentPaths = [
  {
    name: "Foundation",
    range: "$10,000-$30,000",
    description:
      "For professionals entering ownership with a focused business model and structured launch plan.",
    index: "I",
  },
  {
    name: "Growth",
    range: "$30,000-$60,000",
    description:
      "For owners who want broader infrastructure, deeper setup, and stronger market-entry support.",
    index: "II",
  },
  {
    name: "Scale",
    range: "$60,000-$100,000",
    description:
      "For serious operators pursuing a more complete platform, expanded capabilities, and higher-touch launch support.",
    index: "III",
  },
] as const;

// Add validated opportunities here. Never publish a model name until it is confirmed.
export const businessModels = [
  {
    slug: "background-screening",
    name: "Background Screening Company",
    status: "confirmed" as const,
    summary:
      "Launch a B2B screening company built to serve employers and organizations that need dependable verification workflows.",
    fitFactors: [
      "Relationship-led B2B sales",
      "Process and service discipline",
      "Comfort working with business clients",
      "Commitment to learning a regulated service category",
    ],
  },
  {
    slug: "private-portfolio",
    name: "Private B2B Opportunity Portfolio",
    status: "private" as const,
    summary:
      "Additional online B2B models are introduced privately when an applicant's goals, resources, and experience indicate a fit.",
    fitFactors: [
      "Experience and transferable skills",
      "Available time and investment",
      "Sales comfort and growth goals",
      "Desired operating involvement",
    ],
  },
] as const;

export const selectionFactors = [
  "Professional experience",
  "Sales comfort",
  "Desired involvement",
  "Available investment",
  "Growth goals",
] as const;

export const includedServices = [
  {
    number: "01",
    title: "Strategy",
    description: "Business selection, market direction, planning, and launch sequencing.",
  },
  {
    number: "02",
    title: "Brand",
    description: "A credible company foundation designed for its specific B2B market.",
  },
  {
    number: "03",
    title: "Technology",
    description: "Website, digital setup, tools, and connected operating systems.",
  },
  {
    number: "04",
    title: "Operations",
    description: "Processes and infrastructure that turn a business concept into a working company.",
  },
  {
    number: "05",
    title: "Sales enablement",
    description: "Positioning, outreach direction, pipeline practices, and market-entry preparation.",
  },
  {
    number: "06",
    title: "Training",
    description: "Practical instruction on the business model, systems, and owner responsibilities.",
  },
  {
    number: "07",
    title: "Launch",
    description: "Structured support as the company moves from buildout into active market entry.",
  },
  {
    number: "08",
    title: "Ongoing support",
    description: "Guidance for operating decisions, execution questions, and continued growth.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Qualification",
    description:
      "We review your goals, professional background, available time, and investment range to determine whether the process is a responsible fit.",
  },
  {
    number: "02",
    title: "Discovery & selection",
    description:
      "We examine your strengths, desired involvement, sales comfort, and growth goals against available B2B opportunities.",
  },
  {
    number: "03",
    title: "Strategy & planning",
    description:
      "Together, we define the company direction, buildout requirements, launch priorities, and realistic owner responsibilities.",
  },
  {
    number: "04",
    title: "Company buildout",
    description:
      "The brand, website, technology, processes, and required operating infrastructure are established for the selected model.",
  },
  {
    number: "05",
    title: "Training & launch",
    description:
      "You learn the systems, prepare for market entry, and begin the relationship-building and sales work that ownership requires.",
  },
  {
    number: "06",
    title: "Growth support",
    description:
      "After launch, ongoing guidance helps you navigate execution, improve the operation, and make informed decisions.",
  },
] as const;

export const responsibilityRows = [
  ["Provides systems and launch guidance", "Learns and executes"],
  ["Helps establish infrastructure", "Builds client relationships"],
  ["Provides training and processes", "Performs outreach and sales"],
  ["Supports market entry", "Manages the company"],
  ["Provides ongoing guidance", "Makes final business decisions"],
] as const;

export const comparisonRows = [
  ["Business selection", "Research and judge every model alone", "A structured fit review against a private portfolio"],
  ["Brand & website", "Source strategy, design, copy, and vendors", "A connected market-ready foundation"],
  ["Technology", "Choose and connect unfamiliar systems", "A stack planned around the selected operation"],
  ["Processes", "Create workflows through trial and error", "Established launch and operating guidance"],
  ["Training", "Piece together fragmented information", "Practical training tied to the actual company"],
  ["Launch", "Decide what to do and in what order", "A sequenced market-entry plan"],
  ["Ongoing guidance", "Solve every new problem in isolation", "Experienced perspective remains available"],
] as const;

// Replace placeholders only with fully verified, publishable case-study material.
export const caseStudies = [
  { id: "case-01", label: "Verified case study reserved", status: "Awaiting approved data" },
  { id: "case-02", label: "Verified case study reserved", status: "Awaiting approved data" },
  { id: "case-03", label: "Verified case study reserved", status: "Awaiting approved data" },
] as const;

// Add real names, biographies, and photos only after written approval for publication.
export const teamPlaceholders = [
  { role: "Founder / Principal", name: null, biography: null, image: null },
  { role: "Business Buildout Leadership", name: null, biography: null, image: null },
  { role: "Launch & Operations Support", name: null, biography: null, image: null },
] as const;

export const faqItems = [
  {
    question: "Is this a course?",
    answer:
      "No. Training is part of the process, but the core offer is guided company selection and buildout: brand, digital infrastructure, technology, operating systems, launch preparation, and support.",
  },
  {
    question: "Is this a franchise?",
    answer:
      "Background Startup is not presented as a franchise directory. The final structure and ownership terms depend on the selected opportunity and its governing documents; those details are reviewed before any commitment.",
  },
  {
    question: "What kinds of businesses can I launch?",
    answer:
      "A background-screening company is one confirmed opportunity. Additional online B2B models are discussed privately with qualified applicants so selection can be based on fit rather than a public menu.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Current investment paths range from $10,000 to $100,000. The final investment depends on the selected company, buildout requirements, and level of support-not a generic pricing package.",
  },
  {
    question: "What is included?",
    answer:
      "Depending on the model, support can include business selection, brand and company setup, website and digital infrastructure, technology, operating systems, training, sales strategy, launch support, and ongoing guidance.",
  },
  {
    question: "Will I own the company?",
    answer:
      "The program is designed around building something you own. Exact ownership, licensing, and contractual terms must be confirmed in the documents for the selected model before you proceed.",
  },
  {
    question: "How long does launch take?",
    answer:
      "There is no responsible one-size-fits-all timeline. Timing depends on the business model, required setup, vendor dependencies, your availability, and how quickly you complete training and decisions.",
  },
  {
    question: "Do I need previous business experience?",
    answer:
      "Not necessarily. Professional judgment, discipline, willingness to learn, and the ability to follow through can matter as much as prior ownership. Qualification looks at the whole profile.",
  },
  {
    question: "Do I need sales experience?",
    answer:
      "Prior sales experience can help, but willingness to build relationships and perform outreach is essential. Fit depends partly on your sales comfort and the demands of the selected model.",
  },
  {
    question: "How much time will I need?",
    answer:
      "The commitment varies by model and launch phase. Applicants should expect meaningful weekly time for learning, decisions, outreach, relationship-building, and management-not passive ownership.",
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No. Results depend on the owner, market, investment, execution, timing, and other factors. Background Startup provides infrastructure and guidance; the owner remains responsible for operating the business.",
  },
  {
    question: "Can I review proof of previous results?",
    answer:
      "Qualified applicants may review anonymized supporting evidence during a private strategy conversation. Sensitive customer and financial information is protected rather than published openly.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You operate the company, build its client relationships, and make final decisions. Ongoing guidance may remain available according to the selected model and agreed support structure.",
  },
  {
    question: "How do I know which business model fits me?",
    answer:
      "The selection process considers your experience, goals, investment, available time, desired involvement, and sales comfort. Qualification is designed to surface fit before a model is recommended.",
  },
] as const;

export const applicationInvestmentOptions = investmentPaths.map((path) => path.range);

export const applicationHelpOptions = [
  "Business-model selection",
  "Brand and company setup",
  "Technology and operations",
  "Training and launch",
  "Sales strategy",
  "Ongoing operating guidance",
] as const;
