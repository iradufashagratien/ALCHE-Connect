// ==========================================================
// ALCHEConnect — Fictional Campus Activities Dataset
// Author: Member 2 (Activity Data & Smart Search Lead)
// ==========================================================

const ACTIVITIES = [
  {
    id: "robotics-ai-lab",
    title: "Byte & Whisker Robotics + (AI) Lab",
    category: "Tech & Innovation",
    badgeClass: "badge-tech",
    vibe: "Hands-On Builders",
    description: "Prototype   autonomous  line-followers,   debug  C++  and  (AI)  sensor  loops,   and  fuel  late-afternoon  sprints  with  campus  coffee.",
    schedule: "Thursdays, 4:30 PM – 6:30 PM",
    venue: "Innovation Lab B, Ground Floor",
    perks: "Free microcontroller loaner kits + espresso bar",
    tags: ["C++", "(AI)", "Python", "Hardware", "Beginners Welcome"],
    featured: true
  },
  {
    id: "lofi-solo-code-den",
    title: "Sunset Lo-Fi & Solo Focus Pod",
    category: "Tech & Innovation",
    badgeClass: "badge-tech",
    vibe: "Quiet Solo Recharge",
    description: "Reserve   a  breezy  window  desk  overlooking  the  Mauritian  palms  for  90-minute  distraction-free  coding,   reading,   or  deep-study  blocks.",
    schedule: "Mon – Thu, 3:30 PM – 5:30 PM",
    venue: "Quiet Study Wing, Pod 3",
    perks: "Noise-cancelling headset loan + herbal iced tea",
    tags: ["Solo", "Lo-Fi", "Deep Work", "Chill", "Study"],
    featured: true
  },
  {
    id: "midnight-stargazers",
    title: "Southern Sky Astronomy & Stargazing",
    category: "Tech & Innovation",
    badgeClass: "badge-tech",
    vibe: "Night Owl Discovery",
    description: "Peer   through  rooftop  telescopes  to  track  lunar  craters,   spot  Southern  Hemisphere  constellations,   and  test  beginner  astrophotography.",
    schedule: "Fridays, 7:30 PM – 9:30 PM",
    venue: "Science Block Rooftop Deck",
    perks: "Hot cocoa mugs + star-chart pocket guides",
    tags: ["Space", "Telescopes", "Photography", "Evening"],
    featured: false
  },
  {
    id: "startup-sandbox",
    title: "Zero-to-One Startup & Pitch Sandbox",
    category: "Tech & Innovation",
    badgeClass: "badge-tech",
    vibe: "Bold Idea Lab",
    description: "Turn   everyday  student  pain-points  into  clickable  UI/UX  prototypes  and  practice  energetic  three-minute  demo  pitches.",
    schedule: "Wednesdays, 4:00 PM – 5:30 PM",
    venue: "Startup Hub Room 204",
    perks: "Peer mentor feedback + sticky-note design sprints",
    tags: ["UI/UX", "Startup", "Pitch", "Prototype", "Teamwork"],
    featured: false
  },
  {
    id: "debate-oratory-circle",
    title: "Spark Debate & Storytelling Circle",
    category: "Culture & Arts",
    badgeClass: "badge-culture",
    vibe: "Witty & Expressive",
    description: "From   playful  pop-culture  showdowns  to  global  policy  rounds,   sharpen  your  stage  presence,   quick  wit,   and  persuasive  voice.",
    schedule: "Tuesdays, 5:00 PM – 6:45 PM",
    venue: "Auditorium Seminar Room A",
    perks: "Zero-pressure beginner rounds + public speaking coaching",
    tags: ["Speaking", "Debate", "Confidence", "Leadership"],
    featured: true
  },
  {
    id: "acoustic-jam-collective",
    title: "Afrobeats & Acoustic Jam Collective",
    category: "Culture & Arts",
    badgeClass: "badge-culture",
    vibe: "Creative Flow",
    description: "Bring   a  guitar,   drumstick,   notebook  of  lyrics,   or  just  good  energy  for  laid-back  jam  sessions  and  monthly  open-mic  nights.",
    schedule: "Fridays, 4:30 PM – 6:30 PM",
    venue: "Arts & Music Pavilion",
    perks: "Shared studio instruments + open-mic spotlight",
    tags: ["Music", "Afrobeats", "Open Mic", "Singing", "Jam"],
    featured: false
  },
  {
    id: "campus-lens-media",
    title: "Golden-Hour Lens & Mini-Reel Club",
    category: "Culture & Arts",
    badgeClass: "badge-culture",
    vibe: "Visual Storytellers",
    description: "Capture   candid  campus  portraits,   tropical  rain-shower  reflections,   and  60-second  student  documentaries  using  any  camera  or  phone.",
    schedule: "Saturdays, 9:30 AM – 11:30 AM",
    venue: "Main Courtyard Fountain",
    perks: "Photo walks + lightroom editing presets",
    tags: ["Photography", "Video", "Solo / Group", "Creative"],
    featured: false
  },
  {
    id: "cozy-pages-tea-club",
    title: "Cozy Pages & Herbal Tea Book Lounge",
    category: "Wellness & Outdoors",
    badgeClass: "badge-wellness",
    vibe: "Warm & Introvert-Friendly",
    description: "Swap   fantasy,   mystery,   and  romance  favorites,   or  curl  up  quietly  with  your  own  novel  and  a  steaming  mug  of  vanilla  tea.",
    schedule: "Wednesdays, 3:30 PM – 5:00 PM",
    venue: "Library Sunroom Lounge",
    perks: "Free book-swap shelf + Mauritian vanilla tea",
    tags: ["Reading", "Books", "Solo / Group", "Cozy", "Tea"],
    featured: true
  },
  {
    id: "sunset-trail-walkers",
    title: "Island Breeze Trail & Sunset Walkers",
    category: "Wellness & Outdoors",
    badgeClass: "badge-wellness",
    vibe: "Fresh Air & Reset",
    description: "Step   away  from  laptop  screens  for  beginner-friendly  scenic  walks,   panoramic  ridge  views,   and  unhurried  weekend  conversations.",
    schedule: "Saturdays, 4:15 PM – 6:00 PM",
    venue: "North Trail Gate",
    perks: "Guided beginner pacing + post-walk fruit smoothies",
    tags: ["Hiking", "Outdoors", "Wellness", "Weekend", "Nature"],
    featured: true
  },
  {
    id: "green-garden-crew",
    title: "Pollinator & Herb Eco-Garden Crew",
    category: "Wellness & Outdoors",
    badgeClass: "badge-wellness",
    vibe: "Hands in the Soil",
    description: "Grow   fresh  mint,   lemongrass,   and  marigolds  in  raised  campus  beds  while  building  practical  zero-waste  compost  stations.",
    schedule: "Thursdays, 3:30 PM – 5:00 PM",
    venue: "South Lawn Eco-Garden",
    perks: "Take-home herb cuttings + outdoor chill sessions",
    tags: ["Sustainability", "Gardening", "Eco", "Outdoors"],
    featured: false
  }
];