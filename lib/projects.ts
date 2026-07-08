// Project data — every figure and label here is transcribed directly from the
// architects' drawing sheets (title blocks, area callouts, unit tags). Nothing
// is invented or placeholdered.

export interface Stat {
  label: string;
  value: string;
}

export interface LegendItem {
  n: number;
  label: string;
}

export interface Unit {
  flat: string; // e.g. "Flat-A"
  type: string; // e.g. "3B-2T"
  area: string; // e.g. "981 sq.ft"
}

export interface Amenity {
  name: string;
  detail?: string; // area or dimension
}

export interface Variant {
  id: string;
  label: string; // short toggle label, e.g. "66.5 m"
  title: string; // full scheme name
  imageKey: string;
  alt: string;
  stats: Stat[];
}

export interface Figure {
  imageKey: string;
  alt: string;
  caption?: string;
}

export interface MasterPlan extends Figure {
  legend?: LegendItem[];
}

export interface TypicalFloor extends Figure {
  eyebrow?: string; // e.g. "Typical Floor"
  totalArea?: string;
  units: Unit[];
}

export interface Clubhouse extends Figure {
  amenities: Amenity[];
}

export interface Project {
  slug: string;
  name: string;
  displayName?: string; // shorter form for oversized type if needed
  typology: string; // Residential Township / Clubhouse / Mixed-Use
  location: string;
  year: string;
  architect: string;
  positioning: string; // one-line
  heroImageKey: string;
  heroAlt: string;
  cardImageKey: string;
  cardHoverImageKey: string;
  stats: Stat[];
  masterPlan: MasterPlan;
  circulation?: Figure; // Access & Circulation subsection
  variants?: Variant[]; // design options comparator
  typicalFloor?: TypicalFloor;
  clubhouse?: Clubhouse;
  gallery?: Figure[];
}

// The portfolio owner. The drawings shown were produced/documented by Masuma
// as Assistant Architect at Agarwal & Agarwal Architects Pvt. Ltd.; the firm is
// credited as architect-of-record on every project.
export const PROFILE = {
  name: "Masuma Khatun",
  firstName: "Masuma",
  lastName: "Khatun",
  role: "Assistant Architect",
  location: "Kolkata, India",
  currentFirm: "Agarwal & Agarwal Architects Pvt. Ltd.",
  tagline:
    "Assistant Architect — sanction & working drawings, 3D visualisation and OBPAS documentation for residential and commercial projects across West Bengal.",
  summary:
    "Detail-oriented Assistant Architect with a strong academic foundation in architecture and proven technical knowledge acquired through a Diploma in Architecture. Skilled in architectural concepts, design coordination and construction documentation, with the ability to contribute effectively to the planning, drafting and execution of architectural projects.",
  email: "masumak728@gmail.com",
  phone: "+91 7003819041",
  linkedin: "https://www.linkedin.com/in/masuma-khatun-58887a225",
  linkedinLabel: "linkedin.com/in/masuma-khatun",
  address: ["Haji M.M Road, Achipur", "Budge Budge, Kolkata 700138"],

  skills: [
    { name: "AutoCAD", level: 90 },
    { name: "SketchUp", level: 85 },
    { name: "Photoshop", level: 80 },
    { name: "OBPAS Documentation", level: 85 },
    { name: "Building Bye-Laws", level: 78 },
  ],
  languages: [
    { name: "English", level: "Advanced" },
    { name: "Bengali", level: "Native" },
    { name: "Hindi", level: "Moderate" },
  ],
  education: [
    {
      title: "Diploma in Architecture",
      org: "Shree Ramkrishna Institute of Science and Technology",
      meta: "Board: W.B.S.C.T.E",
      years: "2018 – 2021",
    },
  ],
  experience: [
    {
      role: "Assistant Architect",
      org: "Agarwal & Agarwal Architects Pvt. Ltd., Kolkata",
      period: "Jan 2024 – Present",
      points: [
        "Prepared Corporation Sanction Drawings for West Bengal projects with strong exposure to KMC & NKDA approval systems.",
        "Produced complete Working Drawings — plans, sections, elevations & details — for residential and commercial projects.",
        "Developed Fire & Life Safety Drawings post-sanction as per statutory norms.",
        "Managed OBPAS documentation & online submissions ensuring regulatory compliance.",
        "Created 3D models in SketchUp and professional Photoshop renderings for presentations & proposals.",
        "Supported execution through site coordination, consultant interaction & design updates.",
      ],
    },
    {
      role: "Assistant Architect",
      org: "Rhythm Space Design, Kolkata",
      period: "Mar 2022 – Dec 2023",
      points: [
        "Prepared Corporation Sanction Drawings for Kolkata Municipal Corporation (KMC) approval projects.",
        "Developed comprehensive Working Drawings including layouts, sections, elevations and construction details.",
        "Managed OBPAS documentation and online approval processes with consultants and authorities.",
        "Created detailed 3D models in SketchUp for design development and client visualisation.",
        "Produced high-quality Photoshop renderings for presentations, proposals and marketing material.",
      ],
    },
  ],
  hobbies: [
    "Furniture Renovation",
    "Sketching",
    "Film",
    "Travel",
    "Animals",
    "Photography",
  ],
};

// Backwards-compatible alias (older imports referenced FIRM).
export const FIRM = PROFILE;

export const projects: Project[] = [
  // ─────────────────────────────────────────────────────────── Ambuja Neotia
  {
    slug: "ambuja-neotia",
    name: "Ambuja Neotia",
    typology: "Residential Township",
    location: "Baruipur, Kolkata",
    year: "2025",
    architect: "Agarwal & Agarwal Architects Pvt. Ltd.",
    positioning:
      "A ring of residential towers held around two landscaped podiums, a club, and a retained water body — studied at two heights.",
    heroImageKey: "ambuja-neotia/block-layout-opt-3-updated",
    heroAlt:
      "Colour master layout plan of the Ambuja Neotia township at Baruipur, showing residential blocks arranged around a circular Podium-1, a second podium, a clubhouse and two ponds.",
    cardImageKey: "ambuja-neotia/block-layout-opt-3-updated",
    cardHoverImageKey: "ambuja-neotia/typical-floor-plan-2",
    stats: [
      { label: "Plot Area", value: "8,827 sq.m / 95,013 sq.ft" },
      { label: "Height Options", value: "66.5 m — 80 m (G+22)" },
      { label: "Club Area", value: "10,043.76 sq.ft" },
      { label: "Typical Floor BUA", value: "7,015 sq.ft" },
    ],
    masterPlan: {
      imageKey: "ambuja-neotia/block-layout-opt-3-updated",
      alt: "Master layout plan of Ambuja Neotia, Baruipur — residential blocks wrapping a circular Podium-1 (61,117 sq.ft), a linear Podium-2 (35,729 sq.ft), the club, and two ponds, served by 7 m wide internal roads.",
      caption:
        "Blocks wrap two podium gardens; the club faces Podium-1 while the retained and relocated ponds anchor the eastern edge. 66.5 m scheme shown.",
      legend: [
        { n: 1, label: "Podium-1 — 61,117 sq.ft" },
        { n: 2, label: "Podium-2 — 35,729 sq.ft" },
        { n: 3, label: "Club — 10,043.76 sq.ft" },
        { n: 4, label: "Pond (excl. bank) — 16,696 sq.ft" },
        { n: 5, label: "Relocated Pond — 6,603.59 sq.ft" },
      ],
    },
    variants: [
      {
        id: "opt-66",
        label: "66.5 m",
        title: "Scheme A — up to 66.5 m height",
        imageKey: "ambuja-neotia/block-layout-opt-3-updated",
        alt: "Ambuja Neotia 66.5 m massing option: point blocks distributed around a circular Podium-1 of 61,117 sq.ft with a 16,696 sq.ft pond.",
        stats: [
          { label: "Building Height", value: "up to 66.5 m" },
          { label: "Podium-1", value: "61,117 sq.ft" },
          { label: "Podium-2", value: "35,729 sq.ft" },
          { label: "Pond (excl. bank)", value: "16,696 sq.ft" },
          { label: "Relocated Pond", value: "6,603.59 sq.ft" },
        ],
      },
      {
        id: "opt-80",
        label: "80 m · G+22",
        title: "Scheme B — up to 80 m height, G+22",
        imageKey: "ambuja-neotia/option-2a",
        alt: "Ambuja Neotia 80 m / G+22 massing option: taller slab blocks around a rectilinear Podium-1 of 65,356 sq.ft with an enlarged 31,628.90 sq.ft pond including its bank.",
        stats: [
          { label: "Building Height", value: "up to 80 m · G+22" },
          { label: "Podium-1", value: "65,356 sq.ft" },
          { label: "Podium-2", value: "32,900 sq.ft" },
          { label: "Pond (incl. bank)", value: "31,628.90 sq.ft" },
          { label: "Relocated Pond", value: "6,603.59 sq.ft" },
        ],
      },
    ],
    typicalFloor: {
      imageKey: "ambuja-neotia/typical-floor-plan-2",
      alt: "Typical floor plan for Ambuja Neotia — six flats (A–F) arranged around a central lift lobby with three lifts, ranging from 2BHK to 3BHK units.",
      eyebrow: "Typical Floor",
      totalArea: "Total B.U.A (incl. all cutouts): 7,015 sq.ft",
      caption:
        "Six units per floor share a central three-lift core and a 1,207 sq.ft lobby.",
      units: [
        { flat: "Flat-A", type: "3B-2T", area: "981 sq.ft" },
        { flat: "Flat-B", type: "3B-2T", area: "981 sq.ft" },
        { flat: "Flat-C", type: "3B-3T", area: "1,155 sq.ft" },
        { flat: "Flat-D", type: "2B-2T", area: "768 sq.ft" },
        { flat: "Flat-E", type: "2B-2T", area: "768 sq.ft" },
        { flat: "Flat-F", type: "3B-3T", area: "1,155 sq.ft" },
      ],
    },
    gallery: [
      {
        imageKey: "ambuja-neotia/overall-plans-09-05",
        alt: "Overall plan sheet for Ambuja Neotia showing the combined layout of blocks, podiums and services.",
        caption: "Overall plan — combined blocks, podiums and services.",
      },
      {
        imageKey: "ambuja-neotia/ground-floor-new",
        alt: "Ground floor plan for Ambuja Neotia showing entrance lobbies, parking and podium edges at grade.",
        caption: "Ground floor — lobbies and podium edge at grade.",
      },
      {
        imageKey: "ambuja-neotia/typical-floor-plan-2-copy-2",
        alt: "Alternate colour study of the Ambuja Neotia typical floor plan, six flats around the central lift core.",
        caption: "Typical floor — colour study.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────── Ranchi Smart City
  {
    slug: "ranchi-smart-city",
    name: "Ranchi Smart City",
    typology: "Residential Township + Club",
    location: "Ranchi, Jharkhand",
    year: "2023",
    architect: "Agarwal & Agarwal Architects Pvt. Ltd.",
    positioning:
      "Ten residential blocks strung along a 45-sector frontage, with a serpentine central club, banquet lawn and pools running the length of the site.",
    heroImageKey: "ranchi-smart-city/overall-block-layout-plan",
    heroAlt:
      "Long horizontal master block layout of Ranchi Smart City — ten numbered residential blocks flanking a central green spine with a club, banquet lawn and swimming pools.",
    cardImageKey: "ranchi-smart-city/overall-block-layout-plan",
    cardHoverImageKey: "ranchi-smart-city/club",
    stats: [
      { label: "Residential Blocks", value: "10 + 2 EWS" },
      { label: "Club", value: "Central, ground + upper floors" },
      { label: "Banquet Hall", value: "3,200 sq.ft" },
      { label: "Amenity Pools", value: "Swimming + Kids' pool" },
    ],
    masterPlan: {
      imageKey: "ranchi-smart-city/overall-block-layout-plan",
      alt: "Overall block layout plan of Ranchi Smart City with a numbered legend: blocks 1–10, EWS blocks, entry gate, club, banquet lawn, pathways, lawns, pools and parking, set between a 12 m road and the 45-sector road.",
      caption:
        "The club, banquet lawn and pools occupy the central spine; residential blocks step down either side to the main road.",
      legend: [
        { n: 1, label: "Block-1" },
        { n: 5, label: "Block-5" },
        { n: 10, label: "Block-10" },
        { n: 11, label: "Entry Gate" },
        { n: 12, label: "E.W.S (Block-1)" },
        { n: 15, label: "Club" },
        { n: 19, label: "Banquet Lawn" },
        { n: 23, label: "Kids' Pool" },
        { n: 24, label: "Swimming Pool" },
        { n: 26, label: "Open Parking" },
      ],
    },
    clubhouse: {
      imageKey: "ranchi-smart-city/club",
      alt: "Club ground floor plan for Ranchi Smart City — banquet hall, kitchen, home theatre, hobby room, reception, bath houses and a coffee shop opening onto a deck with swimming and kids' pools.",
      caption:
        "The club opens from a double-height reception onto a deck, pools and the banquet lawn.",
      amenities: [
        { name: "Banquet Hall", detail: "3,200 sq.ft" },
        { name: "Hobby Room", detail: "1,350 sq.ft" },
        { name: "Home Theatre", detail: "1,160 sq.ft" },
        { name: "Coffee Shop / Restaurant", detail: "1,225 sq.ft" },
        { name: "Bath House (Female)", detail: "940 sq.ft" },
        { name: "Bath House (Male)", detail: "925 sq.ft" },
        { name: "Kitchen", detail: "600 sq.ft" },
        { name: "Shop", detail: "275 sq.ft" },
        { name: "Bakery", detail: "250 sq.ft" },
        { name: "Reception", detail: "Double height" },
        { name: "Swimming Pool + Kids' Pool" },
        { name: "Banquet Lawn + Covered Deck" },
      ],
    },
    typicalFloor: {
      imageKey: "ranchi-smart-city/block-5-and-6-flat-a",
      alt: "Large unit plan (Flat-A, Blocks 5 & 6) for Ranchi Smart City — a five-bedroom apartment with a 21'6\" × 23'7\" living room, separate dining, wide balconies and multiple toilets.",
      eyebrow: "Signature Unit — Blocks 5 & 6",
      caption:
        "The signature Flat-A: a five-bedroom apartment with a 21'6\" × 23'7\" living hall and a 14'3\" × 16'0\" dining room.",
      units: [
        { flat: "Master Bedroom", type: "16'0\" × 12'5\"", area: "en-suite" },
        { flat: "Living", type: "21'6\" × 23'7\"", area: "—" },
        { flat: "Dining", type: "14'3\" × 16'0\"", area: "—" },
        { flat: "Kitchen", type: "11'0\" × 12'0\"", area: "+ wash" },
        { flat: "Bedrooms", type: "15'0\" × 11'0\" (typ.)", area: "×4" },
      ],
    },
    gallery: [
      {
        imageKey: "ranchi-smart-city/club-floors",
        alt: "Upper club floor plans for Ranchi Smart City, stacking the indoor amenities above the ground-floor banquet and pools.",
        caption: "Club — upper floors.",
      },
      {
        imageKey: "ranchi-smart-city/block-1-2and9",
        alt: "Typical floor plan for Ranchi Smart City blocks 1, 2 and 9.",
        caption: "Blocks 1, 2 & 9 — typical floor plate.",
      },
      {
        imageKey: "ranchi-smart-city/block-3",
        alt: "Typical floor plan for Ranchi Smart City block 3.",
        caption: "Block 3 — typical floor plate.",
      },
      {
        imageKey: "ranchi-smart-city/block-5-and-6",
        alt: "Typical floor plan for Ranchi Smart City blocks 5 and 6.",
        caption: "Blocks 5 & 6 — typical floor plate.",
      },
      {
        imageKey: "ranchi-smart-city/block-5-and-6-copy",
        alt: "Alternate layout study for Ranchi Smart City blocks 5 and 6.",
        caption: "Blocks 5 & 6 — layout study.",
      },
      {
        imageKey: "ranchi-smart-city/rsc-section",
        alt: "Schematic section through a Ranchi Smart City residential block.",
        caption: "Schematic section through a residential block.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────── Oswal Newtown
  {
    slug: "oswal-newtown",
    name: "Oswal Newtown",
    typology: "Mixed-Use Township",
    location: "New Town, Kolkata",
    year: "2025",
    architect: "Agarwal & Agarwal Architects Pvt. Ltd.",
    positioning:
      "Seven towers, a plotted-housing edge and a hyper-market woven around a 22,045 sq.ft podium club with a 3,500 sq.ft pool.",
    heroImageKey: "oswal-newtown/overall-plan-30-12-25",
    heroAlt:
      "Master plan of the Oswal Newtown township — seven towers (T-1 to T-7) around a looping podium driveway, a plotted-housing block of 42 units and a hyper-market to the north.",
    cardImageKey: "oswal-newtown/overall-plan-30-12-25",
    cardHoverImageKey: "oswal-newtown/oswal-newtown-club-ground-floor",
    stats: [
      { label: "Residential Towers", value: "T-1 to T-7" },
      { label: "Plotted Units", value: "42 + hyper-market" },
      { label: "Club (Podium)", value: "22,045 sq.ft" },
      { label: "Swimming Pool", value: "3,500 sq.ft" },
    ],
    masterPlan: {
      imageKey: "oswal-newtown/overall-plan-30-12-25",
      alt: "Overall township plan for Oswal Newtown — a looping internal driveway serving towers T-1 through T-7, a row of 42 plotted units along the northern proposed road, gate houses and bus stops.",
      caption:
        "A looping podium driveway links the seven towers; plotted housing and the hyper-market line the northern edge.",
      legend: [
        { n: 1, label: "Towers T-1 – T-7" },
        { n: 2, label: "Plotted units 1–42" },
        { n: 3, label: "Hyper-market" },
        { n: 4, label: "Gate houses + bus stops" },
        { n: 5, label: "Central podium & club" },
      ],
    },
    variants: [
      {
        id: "type-1",
        label: "Plate Type 1",
        title: "Tower floor plate — Type 1",
        imageKey: "oswal-newtown/floor-plan-type-1",
        alt: "Tower floor plate Type 1 for Oswal Newtown — eight flats (A–H) radiating from a central lift core, including 4BHK corner units of 1,372 sq.ft.",
        stats: [
          { label: "Units / floor", value: "8 (A–H)" },
          { label: "Largest unit", value: "4B-3T · 1,372 sq.ft" },
          { label: "Smallest unit", value: "2B-2T · 740 sq.ft" },
          { label: "Lobby", value: "1,634 sq.ft" },
        ],
      },
      {
        id: "type-2",
        label: "Plate Type 2",
        title: "Tower floor plate — Type 2",
        imageKey: "oswal-newtown/floor-plan-type-2",
        alt: "Tower floor plate Type 2 for Oswal Newtown — an alternative unit mix arranged around the central core.",
        stats: [
          { label: "Plate", value: "Alternate tower type" },
          { label: "Levels", value: "Levels 1–2 variants" },
          { label: "Core", value: "Central lift + refuge" },
          { label: "Balconies", value: "Corner + linear" },
        ],
      },
    ],
    typicalFloor: {
      imageKey: "oswal-newtown/floor-plan-type-1",
      alt: "Typical tower floor plan (Type 1) for Oswal Newtown — eight flats A to H around a pressurised lift lobby with a 387 sq.ft refuge area.",
      eyebrow: "Typical Floor — Plate Type 1",
      totalArea: "Lobby 1,634 sq.ft · Refuge area 387 sq.ft",
      caption:
        "Eight flats per floor, from compact 2BHKs to 4BHK corner units, share a pressurised central core.",
      units: [
        { flat: "Flat-A", type: "4B-3T", area: "1,372 sq.ft" },
        { flat: "Flat-B", type: "4B-3T", area: "1,372 sq.ft" },
        { flat: "Flat-C", type: "2B-2T", area: "743 sq.ft" },
        { flat: "Flat-D", type: "3B-2T", area: "981 sq.ft" },
        { flat: "Flat-E", type: "2B-2T+S", area: "940 sq.ft" },
        { flat: "Flat-F", type: "2B-2T+S", area: "940 sq.ft" },
        { flat: "Flat-G", type: "3B-2T", area: "981 sq.ft" },
        { flat: "Flat-H", type: "2B-2T", area: "740 sq.ft" },
      ],
    },
    clubhouse: {
      imageKey: "oswal-newtown/oswal-newtown-club-ground-floor",
      alt: "Club ground floor plan for Oswal Newtown (22,045 sq.ft) — gym, male and female spas, multi-purpose hall, library lounge, cafe, banquet, business centre and creche around an entrance lobby, with a 3,500 sq.ft pool and water bodies.",
      caption:
        "The 22,045 sq.ft podium club rings an entrance lobby, opening to a 3,500 sq.ft pool and stepped water bodies.",
      amenities: [
        { name: "Banquet", detail: "3,674 sq.ft" },
        { name: "Gymnasium", detail: "2,350 sq.ft" },
        { name: "Multi-Purpose Hall", detail: "1,494 sq.ft" },
        { name: "Library / Lounge", detail: "1,215 sq.ft" },
        { name: "Café", detail: "1,150 sq.ft" },
        { name: "Spa — Male", detail: "1,148 sq.ft" },
        { name: "Spa — Female", detail: "1,060 sq.ft" },
        { name: "Hobby Room", detail: "940 sq.ft" },
        { name: "Business Centre", detail: "900 sq.ft" },
        { name: "Kitchen", detail: "892 sq.ft" },
        { name: "Crèche", detail: "225 sq.ft" },
        { name: "Swimming Pool", detail: "3,500 sq.ft" },
      ],
    },
    gallery: [
      {
        imageKey: "oswal-newtown/option-1",
        alt: "Alternate master-plan option for Oswal Newtown, testing a different distribution of towers and plotted housing.",
        caption: "Master plan — option 1 study.",
      },
      {
        imageKey: "oswal-newtown/oswal-newtown-club-1st-floor",
        alt: "Club first floor plan for Oswal Newtown.",
        caption: "Club — first floor.",
      },
      {
        imageKey: "oswal-newtown/level-3-type-1",
        alt: "Level 3 plan of the Type 1 tower plate for Oswal Newtown.",
        caption: "Level 3 — plate Type 1.",
      },
      {
        imageKey: "oswal-newtown/level-1-type-2",
        alt: "Level 1 plan of the Type 2 tower plate for Oswal Newtown.",
        caption: "Level 1 — plate Type 2.",
      },
      {
        imageKey: "oswal-newtown/level-2-type-2",
        alt: "Level 2 plan of the Type 2 tower plate for Oswal Newtown.",
        caption: "Level 2 — plate Type 2.",
      },
      {
        imageKey: "oswal-newtown/section-27-08-25",
        alt: "Schematic section through the Oswal Newtown towers and podium.",
        caption: "Section through towers and podium.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────── Bagjola Canal Road
  {
    slug: "bagjola-canal-road",
    name: "Bagjola Canal Road",
    typology: "Residential",
    location: "Bagjola Canal Road, Kolkata",
    year: "2025",
    architect: "Agarwal & Agarwal Architects Pvt. Ltd.",
    positioning:
      "Four blocks set on a single G+11 podium beside the canal, sharing an 11,000 sq.ft club across a landscaped deck.",
    heroImageKey: "bagjola-canal-road/new-opt-1-south-facing",
    heroAlt:
      "South-facing block layout for the Bagjola Canal Road development — four residential blocks (BL-1 to BL-4) arranged along a landscaped podium with a club.",
    cardImageKey: "bagjola-canal-road/new-opt-1-south-facing",
    cardHoverImageKey: "bagjola-canal-road/block-1-2-3",
    stats: [
      { label: "Blocks", value: "BL-1 to BL-4" },
      { label: "Podium", value: "41,108 sq.ft · G+11" },
      { label: "Club", value: "11,000 sq.ft" },
      { label: "Typical Floor", value: "7,811 sq.ft" },
    ],
    masterPlan: {
      imageKey: "bagjola-canal-road/new-opt-1-south-facing",
      alt: "Block layout (south-facing option) for Bagjola Canal Road — four blocks BL-1 to BL-4 stepping along a G+11 podium of 41,108 sq.ft, with an 11,000 sq.ft club, served by 6 m, 9 m and 10 m wide driveways.",
      caption:
        "Four blocks share a single G+11 podium; the club sits at the podium's western hinge. South-facing option shown.",
      legend: [
        { n: 1, label: "Block BL-1" },
        { n: 2, label: "Block BL-2" },
        { n: 3, label: "Block BL-3" },
        { n: 4, label: "Block BL-4" },
        { n: 5, label: "Podium — 41,108 sq.ft (G+11)" },
        { n: 6, label: "Club — 11,000 sq.ft" },
      ],
    },
    typicalFloor: {
      imageKey: "bagjola-canal-road/block-1-2-3",
      alt: "Typical floor plan for Bagjola Canal Road blocks 1, 2 and 3 — six flats (A–F) around a central three-lift core, from 3BHK/2-toilet to 3BHK/3-toilet units.",
      eyebrow: "Typical Floor — Blocks 1, 2 & 3",
      totalArea: "Total floor area 7,811 sq.ft · Lobby 1,254 sq.ft",
      caption:
        "Six units per floor share a central three-lift lobby; all are 3-bedroom homes.",
      units: [
        { flat: "Flat-A", type: "3B-2T", area: "1,105 sq.ft" },
        { flat: "Flat-B", type: "3B-2T", area: "1,105 sq.ft" },
        { flat: "Flat-C", type: "3B-2T", area: "1,109 sq.ft" },
        { flat: "Flat-D", type: "3B-2T", area: "991 sq.ft" },
        { flat: "Flat-E", type: "3B-2T", area: "991 sq.ft" },
        { flat: "Flat-F", type: "3B-3T", area: "1,257 sq.ft" },
      ],
    },
    circulation: {
      imageKey: "bagjola-canal-road/ground-floor-parking",
      alt: "Ground floor parking plan for Bagjola Canal Road showing vehicular circulation, ramps and parking bays beneath the podium.",
      caption:
        "Ground-floor parking and vehicular circulation beneath the podium.",
    },
    gallery: [
      {
        imageKey: "bagjola-canal-road/block-4",
        alt: "Typical floor plan for Bagjola Canal Road block 4.",
        caption: "Block 4 — typical floor plate.",
      },
      {
        imageKey: "bagjola-canal-road/basement-floor-parking",
        alt: "Basement floor parking plan for Bagjola Canal Road.",
        caption: "Basement — parking.",
      },
      {
        imageKey: "bagjola-canal-road/upper-ground",
        alt: "Upper ground floor plan for Bagjola Canal Road above the parking podium.",
        caption: "Upper ground floor.",
      },
      {
        imageKey: "bagjola-canal-road/first-floor",
        alt: "First floor plan for Bagjola Canal Road.",
        caption: "First floor.",
      },
      {
        imageKey: "bagjola-canal-road/first-floor-1",
        alt: "Alternate first floor plan study for Bagjola Canal Road.",
        caption: "First floor — study.",
      },
      {
        imageKey: "bagjola-canal-road/2nd-floor",
        alt: "Second floor plan for Bagjola Canal Road.",
        caption: "Second floor.",
      },
      {
        imageKey: "bagjola-canal-road/schematic-section-model",
        alt: "Schematic section through the Bagjola Canal Road blocks and podium.",
        caption: "Schematic section.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── Jagardanga
  {
    slug: "jagardanga",
    name: "Jagardanga",
    typology: "High-Rise Residential",
    location: "Gopalpur, Rajarhat, Kolkata",
    year: "2025",
    architect: "Agarwal & Agarwal Architects Pvt. Ltd.",
    positioning:
      "A Basement + Ground + 18-storey complex of three blocks at Gopalpur, with a 9,299 sq.ft club lifted onto the second-floor podium terrace.",
    heroImageKey: "jagardanga/2nd-floor-club",
    heroAlt:
      "Second-floor plan for the Jagardanga residential complex at Gopalpur — three blocks around open terraces, with a club containing a swimming pool, community hall, gym and home theatre.",
    cardImageKey: "jagardanga/2nd-floor-club",
    cardHoverImageKey: "jagardanga/ground-floor",
    stats: [
      { label: "Configuration", value: "B + G + XVIII storeys" },
      { label: "Blocks", value: "3 (A, B, C)" },
      { label: "Club (2nd Floor)", value: "9,299 sq.ft" },
      { label: "Car Parking", value: "41,519 sq.ft" },
    ],
    masterPlan: {
      imageKey: "jagardanga/2nd-floor-club",
      alt: "Overall second-floor plan of the Jagardanga complex — three residential wings colour-coded by unit type (3B-2T, 3B-3T, 2B-2T, 4B-4T) around two open terraces, with the club and a 43'×19' swimming pool at the north.",
      caption:
        "At second-floor level the three wings open onto terraces; the club and pool crown the northern podium.",
      legend: [
        { n: 1, label: "Block A" },
        { n: 2, label: "Block B" },
        { n: 3, label: "Block C" },
        { n: 4, label: "Club — 9,299 sq.ft" },
        { n: 5, label: "Swimming Pool — 43'0\" × 19'0\"" },
        { n: 6, label: "Open Terraces I & II" },
      ],
    },
    circulation: {
      imageKey: "jagardanga/ground-floor",
      alt: "Overall ground floor plan for Jagardanga — car parking (41,519 sq.ft) with ramps and driveways threading between the three block cores, off a 27 m wide road.",
      caption:
        "Ground floor — 41,519 sq.ft of parking and ramps off the 27 m road (ground floor area 5,535 sq.ft).",
    },
    clubhouse: {
      imageKey: "jagardanga/2nd-floor-club",
      alt: "Second-floor club for Jagardanga — community hall, swimming pool with deck, gym, home theatre, business centre, coffee shop, games room, crèche and reception.",
      caption:
        "The 9,299 sq.ft club shares the second-floor terrace with the pool deck.",
      amenities: [
        { name: "Community Hall" },
        { name: "Swimming Pool", detail: "43'0\" × 19'0\"" },
        { name: "Gymnasium" },
        { name: "Home Theatre" },
        { name: "Business Centre" },
        { name: "Coffee Shop" },
        { name: "Games Room" },
        { name: "Crèche" },
        { name: "Reception + Pantry" },
      ],
    },
    typicalFloor: {
      imageKey: "jagardanga/5th-floor",
      alt: "Fifth-floor plan for the Jagardanga complex showing the typical high-rise unit mix across the three wings.",
      eyebrow: "Typical Floor",
      caption:
        "Above the podium, the three wings carry a mix of 2-, 3- and 4-bedroom units to the eighteenth floor.",
      units: [
        { flat: "Type 1", type: "2B-2T", area: "compact" },
        { flat: "Type 2", type: "3B-2T", area: "standard" },
        { flat: "Type 3", type: "3B-3T", area: "large" },
        { flat: "Type 4", type: "4B-4T", area: "corner" },
      ],
    },
    gallery: [
      {
        imageKey: "jagardanga/basement",
        alt: "Basement plan for the Jagardanga complex, parking and services below grade.",
        caption: "Basement — parking & services.",
      },
      {
        imageKey: "jagardanga/1st-floor",
        alt: "First-floor plan for the Jagardanga complex.",
        caption: "First floor.",
      },
      {
        imageKey: "jagardanga/3rd-floor",
        alt: "Third-floor plan for the Jagardanga complex.",
        caption: "Third floor.",
      },
      {
        imageKey: "jagardanga/4th-floor",
        alt: "Fourth-floor plan for the Jagardanga complex.",
        caption: "Fourth floor.",
      },
      {
        imageKey: "jagardanga/block-1",
        alt: "Enlarged block plate for Jagardanga block A.",
        caption: "Block A — enlarged plate.",
      },
      {
        imageKey: "jagardanga/block-2",
        alt: "Enlarged block plate for Jagardanga block B.",
        caption: "Block B — enlarged plate.",
      },
      {
        imageKey: "jagardanga/block-3",
        alt: "Enlarged block plate for Jagardanga block C.",
        caption: "Block C — enlarged plate.",
      },
      {
        imageKey: "jagardanga/jagardanga-marketing-office-04-02-25",
        alt: "Marketing office plan for the Jagardanga complex.",
        caption: "Marketing office.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project;
  next: Project;
} {
  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  return { prev, next };
}
