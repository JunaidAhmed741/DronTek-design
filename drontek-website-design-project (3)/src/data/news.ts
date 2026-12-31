import { IMG } from "./media";

export type NewsPost = {
  slug: string;
  title: string;
  date: string; // ISO
  category: "Event" | "Exhibitors" | "Industry" | "Press release";
  excerpt: string;
  image: number;
  body: string[];
};

export const NEWS: NewsPost[] = [
  {
    slug: "drontek-romania-2028-dates-announced",
    title: "DronTek Romania 2028 announced for 10–12 May at ROMEXPO",
    date: "2026-10-12",
    category: "Event",
    excerpt: "The next edition of the unmanned systems, counter-UAS and aerospace exhibition moves to the ROMEXPO Exhibition Centre in Bucharest.",
    image: IMG.hall,
    body: [
      "Organisers have confirmed that DronTek Romania 2028 will take place from 10 to 12 May 2028 at the ROMEXPO Exhibition Centre in Bucharest, combining generous indoor halls with a large outdoor demonstration area.",
      "Building on the audience and industry network of the 2026 archive edition – more than 650 exhibiting companies from 36 countries – DronTek 2028 sharpens the focus on unmanned aircraft, robotics, counter-drone technology, AI-enabled sensing and space-enabled services.",
      "Stand booking opens to previous exhibitors first, followed by general availability. Interested companies can request the exhibitor brochure and a floor plan proposal from the sales team.",
    ],
  },
  {
    slug: "bsda-2026-archive-now-online",
    title: "2026 archive online: 500+ page catalogue, galleries and aftermovie",
    date: "2026-10-12",
    category: "Press release",
    excerpt: "Browse the full 2026 catalogue as a flip-book, search the exhibitor list and relive the show in photos and video.",
    image: IMG.techWeek,
    body: [
      "The complete archive of the 2026 edition is now available on drontek.ro. The official catalogue can be read online as a page-turning flip-book with zoom, thumbnails and full-screen mode, or downloaded as a PDF.",
      "The exhibitor directory lists every participating company by country and stand number, and the photo galleries and aftermovie capture three days of delegations, conferences and live demonstrations.",
    ],
  },
  {
    slug: "counter-uas-live-demonstration-zone",
    title: "New live Counter-UAS demonstration zone for 2028",
    date: "2026-11-03",
    category: "Event",
    excerpt: "A dedicated, safety-controlled outdoor range will let exhibitors demonstrate detection, tracking and neutralisation systems.",
    image: IMG.droneOrange,
    body: [
      "DronTek 2028 introduces a purpose-built demonstration zone where exhibitors can run scheduled flights and counter-UAS scenarios in front of delegations and trade visitors.",
      "Demonstration slots are allocated with the support of the relevant aviation and defence authorities. Exhibitors can request a slot as part of their stand application.",
    ],
  },
  {
    slug: "exhibitor-logistics-guide-published",
    title: "Exhibitor logistics guide: freight, customs and ATA carnets",
    date: "2026-12-01",
    category: "Exhibitors",
    excerpt: "Our official forwarder partners and customs guidance for bringing equipment into Romania are now available.",
    image: IMG.machinery,
    body: [
      "Exhibitors shipping equipment from outside the EU should plan early. The logistics guide explains temporary import procedures, ATA carnets, end-user documentation for dual-use goods and on-site handling.",
      "Our appointed forwarders offer door-to-stand services including customs clearance, storage and return shipping.",
    ],
  },
  {
    slug: "conference-call-for-speakers",
    title: "Call for speakers: Autonomy, resilience and the Black Sea",
    date: "2027-01-15",
    category: "Industry",
    excerpt: "Researchers, operators and industry leaders are invited to submit proposals for the 2028 conference programme.",
    image: IMG.auditorium,
    body: [
      "The DronTek conference runs alongside the exhibition and covers operational lessons from recent conflicts, regulation of unmanned airspace, counter-UAS integration, AI-enabled autonomy and defence-industrial cooperation.",
      "Abstracts of up to 300 words can be submitted via the contact page, selecting 'Conference' as the topic.",
    ],
  },
  {
    slug: "national-pavilions-2028",
    title: "National pavilions: early interest from 12 countries",
    date: "2027-02-20",
    category: "Exhibitors",
    excerpt: "Trade promotion agencies are already reserving collective stands for the 2028 edition.",
    image: IMG.convention,
    body: [
      "National pavilions were a cornerstone of the previous edition, with seven collective stands representing their domestic industries. For 2028, early reservations have been received from twelve countries.",
      "Trade bodies that wish to organise a pavilion should contact the exhibitor team to secure a location in the preferred hall.",
    ],
  },
];

export const getPost = (slug: string) => NEWS.find((p) => p.slug === slug);
