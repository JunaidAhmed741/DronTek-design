// Central site configuration. Swap placeholder values here once the final
// brand assets, PDFs, ExpoFP project and video IDs are supplied.

export const SITE = {
  name: "DronTek Romania",
  short: "DronTek",
  year: 2028,
  tagline: "International Exhibition for Unmanned Systems, Counter-UAS & Aerospace Technology",
  dates: "10 – 12 May 2028",
  start: "2028-05-10T09:00:00+03:00",
  venue: "ROMEXPO Exhibition Centre",
  city: "Bucharest, Romania",
  address: "Bd. Mărăști 65-67, Sector 1, Bucharest",
  email: "info@drontek.ro",
  exhibitorsEmail: "exhibitors@drontek.ro",
  pressEmail: "press@drontek.ro",
  phone: "+40 21 000 00 00",
  organiser: "DronTek Events (placeholder organiser)",
  // ExpoFP interactive floor plan. Replace with e.g. https://drontek2028.expofp.com
  expofpUrl: "https://demo.expofp.com",
  expofpIsPlaceholder: true,
  // Reference to the legacy site that supplies archived content
  legacyUrl: "https://www.bsda.ro/",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; desc?: string }[] };

export const NAV: NavItem[] = [
  {
    label: "2028 Edition",
    href: "/2028",
    children: [
      { label: "Overview & Programme", href: "/2028", desc: "Dates, themes, conference & live demos" },
      { label: "Visit", href: "/2028/visit", desc: "Register as a visitor or delegation" },
      { label: "Exhibit", href: "/2028/exhibit", desc: "Stand packages & booking" },
      { label: "Floor Plan", href: "/2028/floor-plan", desc: "Interactive ExpoFP plan" },
      { label: "Exhibitor Logistics", href: "/2028/logistics", desc: "Freight, customs, build-up & services" },
      { label: "Venue & Travel", href: "/2028/venue", desc: "Getting here, hotels, visas" },
    ],
  },
  {
    label: "2026 Archive",
    href: "/2026",
    children: [
      { label: "Edition Overview", href: "/2026", desc: "Highlights of the previous edition" },
      { label: "Flip Catalogue", href: "/2026/catalogue", desc: "The full 500+ page catalogue" },
      { label: "Exhibitor Directory", href: "/2026/exhibitors", desc: "Search by country & stand" },
      { label: "Photo Gallery", href: "/2026/gallery", desc: "Images from the show floor" },
      { label: "Aftermovies", href: "/2026/videos", desc: "YouTube & Vimeo films" },
      { label: "Post-Show Report", href: "/2026/report", desc: "Facts, figures & analysis" },
    ],
  },
  { label: "Partners", href: "/partners" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const PUBLICATIONS_2026 = [
  {
    id: "catalogue",
    title: "Official Catalogue 2026",
    desc: "Exhibitor profiles, stand locations, programme and national pavilions.",
    src: "/pdf/drontek-2026-catalogue-sample.pdf",
  },
  {
    id: "report",
    title: "Post-Show Report 2026",
    desc: "Visitor, exhibitor and delegation statistics for the previous edition.",
    src: "/pdf/drontek-2026-post-show-report-sample.pdf",
  },
  {
    id: "brochure",
    title: "Brochure 2028",
    desc: "Exhibitor brochure for the upcoming edition.",
    src: "/pdf/drontek-2028-brochure-sample.pdf",
  },
];

export const VIDEOS = [
  { id: "d547VQl_JcY", provider: "youtube" as const, title: "BSDA 2026 – Official Aftermovie", year: "2026", desc: "Three days on the ROMAERO apron: delegations, live demos and the industry floor." },
  { id: "QrdXQJRoaEg", provider: "youtube" as const, title: "BSDA 2024 – Aftermovie", year: "2024", desc: "Highlights of the 2024 edition." },
  { id: "76979871", provider: "vimeo" as const, title: "Vimeo embed – placeholder film", year: "2026", desc: "Placeholder Vimeo player. Replace the ID in src/data/site.ts with your own Vimeo video." },
];

export const STATS_2026 = [
  { value: "650+", label: "Exhibiting companies" },
  { value: "36", label: "Countries represented" },
  { value: "30,000", label: "Visitors expected" },
  { value: "100+", label: "UAS & counter-drone exhibitors" },
  { value: "30+", label: "Official military delegations" },
  { value: "7", label: "National pavilions" },
];

export const PARTNERS = {
  institutional: [
    { name: "Ministry of National Defence", abbr: "MApN", url: "https://www.mapn.ro/" },
    { name: "Ministry of Internal Affairs", abbr: "MAI", url: "#" },
    { name: "Ministry of Economy", abbr: "MEDAT", url: "#" },
    { name: "Ministry of Foreign Affairs – ANCEX", abbr: "ANCEX", url: "#" },
    { name: "National Cyber Security Directorate", abbr: "DNSC", url: "#" },
    { name: "Romanian Civil Aeronautical Authority", abbr: "AACR", url: "#" },
  ],
  industry: [
    { name: "Romanian Aerospace Cluster", abbr: "ROAC", url: "#" },
    { name: "Romanian Defence Industry Association", abbr: "ROMDEFENSE", url: "#" },
    { name: "UAS Romania Association", abbr: "UASRO", url: "#" },
    { name: "Black Sea Tech Alliance", abbr: "BSTA", url: "#" },
  ],
  media: [
    { name: "BSDA Review Magazine", abbr: "BSDA Review", url: "https://www.bsda.ro/bsda-review-magazine/" },
    { name: "Resboiu", abbr: "Resboiu", url: "http://www.resboiu.ro/" },
    { name: "Surse și Resurse", abbr: "Surse & Resurse", url: "https://www.sursesiresurse.ro/" },
  ],
};
