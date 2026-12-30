// Stock photography (Pexels) used as placeholders. Replace with BSDA archive photos.
export const px = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  heroDrone: 3722737,
  droneOrange: 8822153,
  droneWhite: 5555813,
  droneMountain: 28861949,
  droneDesert: 7028561,
  droneTop: 3945684,
  droneSky: 29438556,
  akinci: 16660291,
  heli: 16525987,
  jetWing: 16660293,
  formation: 41103697,
  akinci2: 16660294,
  jetField: 13810433,
  smoke: 19354164,
  typhoon: 33626270,
  hall: 35138560,
  techWeek: 38041486,
  auditorium: 9275222,
  registration: 7648043,
  machinery: 36522033,
  convention: 19425035,
};

export type GalleryItem = { id: number; caption: string; category: "Exhibition" | "Live demos" | "Conference" | "Delegations"; ratio: "wide" | "tall" | "square" };

export const GALLERY: GalleryItem[] = [
  { id: IMG.akinci, caption: "Large unmanned aircraft on static display", category: "Exhibition", ratio: "wide" },
  { id: IMG.hall, caption: "Business networking across the main hall", category: "Exhibition", ratio: "wide" },
  { id: IMG.droneOrange, caption: "Tactical UAS flight demonstration", category: "Live demos", ratio: "tall" },
  { id: IMG.heli, caption: "Rotary-wing platforms on the apron", category: "Exhibition", ratio: "wide" },
  { id: IMG.auditorium, caption: "Opening conference plenary", category: "Conference", ratio: "wide" },
  { id: IMG.formation, caption: "Fast-jet formation fly-past", category: "Live demos", ratio: "wide" },
  { id: IMG.droneWhite, caption: "Quadcopter hover demonstration", category: "Live demos", ratio: "square" },
  { id: IMG.registration, caption: "Delegate registration desk", category: "Delegations", ratio: "wide" },
  { id: IMG.jetWing, caption: "Precision-guided munitions display", category: "Exhibition", ratio: "wide" },
  { id: IMG.techWeek, caption: "Exhibitor stands & product launches", category: "Exhibition", ratio: "wide" },
  { id: IMG.smoke, caption: "Aerobatic team over Băneasa", category: "Live demos", ratio: "wide" },
  { id: IMG.akinci2, caption: "Visitors at the outdoor static park", category: "Delegations", ratio: "wide" },
  { id: IMG.droneDesert, caption: "Long-range survey UAS", category: "Live demos", ratio: "square" },
  { id: IMG.machinery, caption: "Industrial & manufacturing showcase", category: "Exhibition", ratio: "wide" },
  { id: IMG.jetField, caption: "Fighter aircraft with visiting delegations", category: "Delegations", ratio: "wide" },
  { id: IMG.droneMountain, caption: "High-altitude endurance flight", category: "Live demos", ratio: "tall" },
  { id: IMG.convention, caption: "Main entrance, opening morning", category: "Delegations", ratio: "wide" },
  { id: IMG.typhoon, caption: "Eurofighter in the demonstration programme", category: "Live demos", ratio: "wide" },
];
