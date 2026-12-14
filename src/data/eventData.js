export const EVENT_CONFIG = {
  title: 'LOGIC VERSA 2.0',
  tagline: 'THE END IS JUST THE BEGINNING',
  theme: 'DOOMSDAY',
  dateDisplay: 'Monday, December 21, 2026',
  targetDateISO: '2026-12-21T08:30:00+05:30',
  reportingTime: '8:30 AM IST',
  venueShort: 'Techno International New Town (TINT), Kolkata',
  venueFull:
    'Block DG 1/1, Action Area 1, New Town, Rajarhat, Kolkata, West Bengal 700156',
  regLink: 'https://forms.gle/ax75QPDByg8MfeF79',
  email: 'logic.versa@tint.edu.in',
  instaHandle: '@logicversa_tint',
  instaUrl: 'https://www.instagram.com/logicversa_tint/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Techno+International+New+Town+Kolkata',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Techno+International+New+Town,+New+Town,+Kolkata&output=embed',
};

export const TRACKS = [
  {
    id: 'kascade',
    code: '01',
    slot: 'morning',
    name: "KASCADE '26",
    subtitle: "IIT Kharagpur's Kshitij 2027 Regional Prelims",
    time: '9:30 AM – 1:00 PM',
    format: 'Individual / Event-Specific',
    badge: 'National Finals Qualifier',
    summary:
      'Official regional prelims of IIT Kharagpur’s Kshitij hosted at TINT across four flagship technical arenas for direct qualification to the National Finals.',
    subEvents: ['Maths Olympiad', 'Source Code', 'Anadigix', 'Enigma'],
    rules: [
      'Open to all college and university students with a valid College ID card.',
      'Report at least 20 minutes prior with your QR Pass and registration confirmation.',
      'Plagiarism, unauthorized AI usage, or late submissions lead to immediate disqualification.',
      'Strict lab and examination guidelines apply across all four competitions.',
    ],
    rewards: [
      'Direct qualification opportunity for IIT Kharagpur’s Kshitij National Finals.',
      'Official participation certificates issued from the IIT Kharagpur Kshitij side.',
    ],
  },
  {
    id: 'multiverse',
    code: '02',
    slot: 'afternoon',
    name: 'MULTIVERSE OF PROMPTS',
    subtitle: 'Prompt Versa × Build Versa',
    time: '2:00 PM – 4:30 PM',
    format: 'Team of 2 Members',
    badge: '2-Round Elimination',
    summary:
      'Steer AI with precision and zero manual post-editing. Survive 5 progressive prompting levels in Prompt Versa, then upgrade a live starter codebase in Build Versa.',
    subEvents: [
      'L1: Reverse Engineering AI Photo Gen',
      'L2: Constrained Poetry',
      'L3: Beyond the Obvious',
      'L4: Data Alchemy',
      'L5: Persona Break + Build Versa Upgrade',
    ],
    rules: [
      'Strictly 2 members per team competing across Round 1 (Prompt Versa) and Round 2 (Build Versa).',
      'Direct AI Output Only: zero manual editing allowed after generation.',
      'No system prompt edits or replacements permitted.',
      'Fresh Chat Policy: start a fresh chat for every attempt (max 6 messages per attempt).',
      'Strict adherence to stated word, schema, and token limits; full chat link required for verification.',
    ],
    rewards: [
      'Winner recognition and accolades for top-performing teams.',
      'Official certificates of participation for all verified participants.',
    ],
  },
  {
    id: 'vision-versa',
    code: '03',
    slot: 'afternoon',
    name: 'VISION VERSA: 2027 EDITION',
    subtitle: 'Under Google Student Ambassador Programme',
    time: '2:00 PM – 4:30 PM',
    format: 'Solo Participation',
    badge: 'Google Pixel Opportunity',
    summary:
      'Transform your 2027 academic and career roadmap into a multimedia pitch using Gemini Chat, Google Docs, Nano Banana, and Lyria—then deliver a 60-second live pitch.',
    subEvents: [
      'Gemini Chat (2027 Roadmap)',
      'Google Docs (Action Plan)',
      'Nano Banana (Vision Board)',
      'Lyria (15–30s Audio Track)',
    ],
    rules: [
      'Solo participation only; bringing your own laptop and charger is strongly recommended.',
      'Work must be 100% original and built with Google’s four-part AI toolkit.',
      'Mandatory submission links: Gemini Chat, Google Doc, Nano Banana, and Lyria.',
      'Deliver a cohesive 60-second live pitch showcasing your roadmap, visual board, and audio track.',
    ],
    rewards: [
      'Campus nomination toward a National Opportunity to win a Google Pixel Phone.',
      '1 exclusive Google Gemini bottle special giveaway + official Google Gemini stickers for Top 10.',
      'Official participation certificates for verified participants.',
    ],
  },
];

export const SCHEDULE = [
  {
    time: '08:30 AM',
    title: 'Reporting & Physical QR Verification',
    desc: 'Gate check-in at TINT campus. Keep your QR Pass, valid College ID, laptop, and charger ready.',
    tag: 'Mandatory',
  },
  {
    time: '09:30 AM – 01:00 PM',
    title: "KASCADE '26 — IIT KGP Kshitij Prelims",
    desc: 'Parallel technical battles across Maths Olympiad, Source Code, Anadigix, and Enigma.',
    tag: 'Morning Track',
  },
  {
    time: '01:00 PM – 02:00 PM',
    title: 'Networking & Recharge Break',
    desc: 'Break between morning prelims and afternoon generative AI arenas.',
    tag: 'Break',
  },
  {
    time: '02:00 PM – 04:30 PM',
    title: 'Multiverse of Prompts | Vision Versa: 2027 Edition',
    desc: 'Parallel afternoon arenas. Participants may compete in only ONE afternoon track.',
    tag: 'Afternoon Tracks',
  },
  {
    time: '04:30 PM Onwards',
    title: 'Live Pitches, Judging & Valedictory',
    desc: 'Winner announcements, Google Gemini giveaway & sticker distribution, and closing ceremony.',
    tag: 'Finale',
  },
];

export const CHECKLIST_ITEMS = [
  { id: 'qr', label: 'QR Pass downloaded/printed for TINT gate verification' },
  { id: 'id', label: 'Valid physical College / University ID card' },
  { id: 'laptop', label: 'Laptop & charger packed (plus extension/adapter if needed)' },
  { id: 'email', label: 'Same email ID verified across check-in, Pre-Survey & submission forms' },
  { id: 'track', label: 'Chosen 1 non-overlapping afternoon track (Multiverse OR Vision Versa)' },
  { id: 'report', label: 'Planned arrival by 8:30 AM (20 mins prior to round start)' },
];

export const FAQS = [
  {
    category: 'Registration',
    q: 'Who is eligible to participate in Logic Versa 2.0?',
    a: 'Logic Versa 2.0 is open to all college and university students across any stream or year. You must carry a valid College ID card and your event QR Pass for physical verification on campus.',
  },
  {
    category: 'Registration',
    q: 'Why must I use the exact same email ID everywhere?',
    a: 'Your single email ID links your registration, Google Meet check-in, Pre-Survey, and round submission forms. Mismatched emails can delay verification or disqualify your entry.',
  },
  {
    category: 'Tracks & Rules',
    q: 'Can I participate in both Multiverse of Prompts and Vision Versa?',
    a: 'No. Both tracks run simultaneously from 2:00 PM to 4:30 PM, and the Code of Conduct prohibits overlapping participation. However, you can participate in KASCADE ’26 in the morning AND one afternoon track.',
  },
  {
    category: 'Tracks & Rules',
    q: 'What are the team size rules across the tracks?',
    a: 'Multiverse of Prompts strictly requires a 2-member team. Vision Versa: 2027 Edition is solo participation only. KASCADE ’26 follows IIT Kharagpur Kshitij rules per individual sub-event.',
  },
  {
    category: 'Tracks & Rules',
    q: 'Are manual edits allowed in Multiverse of Prompts?',
    a: 'No. Direct AI outputs only with zero manual post-editing. Every attempt requires a fresh chat (max 6 messages), no system prompt overrides, and you must submit the full chat link for verification.',
  },
  {
    category: 'Tracks & Rules',
    q: 'What tools are required for Vision Versa: 2027 Edition?',
    a: 'You will build original assets using Google’s four-part AI toolkit: Gemini Chat, Google Docs, Nano Banana, and Lyria (for a 15–30s motivational audio track), then present a 60-second live pitch.',
  },
  {
    category: 'Venue & Logistics',
    q: 'Do I need to bring my own laptop?',
    a: 'Yes. Bring your own laptop, charger, and required accessories for hands-on AI and coding rounds.',
  },
  {
    category: 'Venue & Logistics',
    q: 'What swags and certificates will participants receive?',
    a: 'All verified participants receive official certificates (KASCADE ’26 certificates are issued from the IIT KGP Kshitij side). Vision Versa features a campus nomination for a national Google Pixel opportunity, 1 exclusive Google Gemini bottle giveaway, and Google Gemini stickers for the Top 10.',
  },
];
