// Sample data for Launch Agent prototype

// ───────────────────────────────────────
// Three fully-filled mock listings
// ───────────────────────────────────────
const MOCK_PROPERTIES = {
  grafton: {
    id: "grafton",
    label: "47 Bligh St, Grafton",
    sub: "4bd family home · $695K",
    data: {
      address: "47 Bligh Street",
      suburb: "Grafton",
      state: "NSW",
      postcode: "2460",
      propertyType: "House",
      bedrooms: 4,
      bathrooms: 2,
      carSpaces: 2,
      landSize: "765 sqm",
      saleMethod: "Private Treaty",
      priceGuide: "$695,000 – $745,000",
      inspection: "Saturday 10:00 – 10:30 AM",
      keyFeatures: "Open-plan living, covered alfresco, updated kitchen, ducted air-conditioning, 6.6kW solar, fully fenced 765sqm block, double lock-up garage with internal access, recent roof restoration.",
      agentNotes: "Vendors are relocating for work in September. Flexible settlement (30–90 days). Recent roof restoration completed April 2024. Quiet street, walking distance to Grafton Public School and Fitzroy Park.",
      targetBuyer: "Families upgrading from a starter home; downsizers wanting single-level living.",
      campaignAngle: "family",
    },
  },
  yamba: {
    id: "yamba",
    label: "12 Seaview Tce, Yamba",
    sub: "3bd coastal · $1.1M",
    data: {
      address: "12 Seaview Terrace",
      suburb: "Yamba",
      state: "NSW",
      postcode: "2464",
      propertyType: "House",
      bedrooms: 3,
      bathrooms: 2,
      carSpaces: 2,
      landSize: "612 sqm",
      saleMethod: "Auction",
      priceGuide: "$1,050,000 – $1,150,000",
      inspection: "Saturday 11:30 AM – 12:00 PM",
      keyFeatures: "Elevated ocean glimpses from main living, open-plan kitchen with stone island, covered north-facing deck, plantation shutters, outdoor shower, low-maintenance coastal gardens, reverse-cycle air.",
      agentNotes: "Auction on-site Saturday 10 May at 11:00am. Vendors have purchased elsewhere. Walk to Pippi Beach (450m) and Yamba CBD (900m). Council rates approx $2,850/yr. Property has held as a holiday rental — historical yield available on request.",
      targetBuyer: "Sea-changers from Brisbane or Sydney; weekender buyers; empty-nesters.",
      campaignAngle: "coastal",
    },
  },
  surryhills: {
    id: "surryhills",
    label: "8 Hutchinson St, Surry Hills",
    sub: "2bd prestige terrace · $1.95M",
    data: {
      address: "8 Hutchinson Street",
      suburb: "Surry Hills",
      state: "NSW",
      postcode: "2010",
      propertyType: "Terrace",
      bedrooms: 2,
      bathrooms: 2,
      carSpaces: 0,
      landSize: "96 sqm",
      saleMethod: "Auction",
      priceGuide: "$1,850,000 – $1,950,000",
      inspection: "Thursday 6:00 PM & Saturday 10:00 AM",
      keyFeatures: "Fully renovated Victorian terrace, architect-designed rear extension, engineered oak floors, marble kitchen with integrated appliances, skylit main bathroom, landscaped courtyard with gas firepit, ducted zoned air.",
      agentNotes: "Completed renovation January 2025 by Studio Pasadena. Heritage-contributory listing. Two-minute walk to Bourke Street Bakery and Crown Street dining. No off-street parking — residential permit available.",
      targetBuyer: "Inner-city professional couples; downsizers wanting lock-up-and-leave; design-led buyers.",
      campaignAngle: "prestige",
    },
  },
};

const SAMPLE_PROPERTY = MOCK_PROPERTIES.grafton.data;

const CAMPAIGN_ANGLES = [
  { id: "family",       label: "Family lifestyle",    line: "Space, schools, and everyday ease" },
  { id: "investor",     label: "Investor",            line: "Yield, tenancy appeal, low upkeep" },
  { id: "firsthome",    label: "First-home buyer",    line: "Achievable entry, practical layout" },
  { id: "prestige",     label: "Prestige / luxury",   line: "Premium finish, lifestyle, location" },
  { id: "development",  label: "Development",         line: "Potential subject to approvals" },
  { id: "acreage",      label: "Acreage / lifestyle", line: "Room, privacy, rural appeal" },
  { id: "coastal",      label: "Coastal / holiday",   line: "Weekender, rental, beach proximity" },
  { id: "renovator",    label: "Renovator",           line: "Good bones, opportunity to add value" },
  { id: "downsizer",    label: "Downsizer",           line: "Single-level ease, low maintenance" },
  { id: "entry",        label: "Entry-level",         line: "Practical, affordable, move-in ready" },
  { id: "lowmaint",     label: "Low-maintenance",     line: "Lock-up-and-leave simplicity" },
];

const RECENT_LAUNCHES = [
  { id: "a1", address: "12 Seaview Tce, Yamba",        type: "House",     beds: 3, status: "Sold",     date: "2d ago" },
  { id: "a2", address: "8/44 Fitzroy St, Grafton",     type: "Townhouse", beds: 2, status: "Live",     date: "5d ago" },
  { id: "a3", address: "22 Riverbank Pde, Maclean",    type: "House",     beds: 4, status: "Live",     date: "1w ago" },
  { id: "a4", address: "103 Breimba St, Grafton",      type: "House",     beds: 3, status: "Under offer", date: "2w ago" },
  { id: "a5", address: "5 Corcoran Cl, South Grafton", type: "House",     beds: 4, status: "Sold",     date: "3w ago" },
];

// ───────────────────────────────────────
// Fully-detailed generated packs for each mock property
// ───────────────────────────────────────
const MOCK_PACKS = {
  grafton: {
    listing: {
      headline: "Spacious Family Living in a Quiet Grafton Pocket",
      shortSummary: "A well-presented four-bedroom home offering generous living, covered outdoor entertaining, and a fully-fenced yard in an established part of Grafton.",
      listingDescription: "Positioned in a practical and well-connected part of Grafton, this four-bedroom home offers a comfortable layout built for day-to-day family life. An open-plan living and dining area flows out to a covered alfresco, with an updated kitchen at the centre of the home. Ducted air-conditioning, 6.6kW solar, and a recent roof restoration round out a home that has been genuinely cared for. The 765sqm block is fully fenced and sits within easy walking distance of Grafton Public School, Fitzroy Park, and the river precinct.",
      featureBullets: [
        "Four bedrooms with built-in robes to three",
        "Open-plan kitchen, dining and living area",
        "Covered alfresco suited to year-round entertaining",
        "Ducted air-conditioning and 6.6kW solar",
        "765sqm fully-fenced block with secure rear yard",
        "Double lock-up garage with internal access",
        "Recent roof restoration (2024) and fresh paintwork",
        "Walking distance to primary schooling and parkland",
      ],
      buyerHook: "A practical family home with space, comfort and everyday convenience — ready for its next chapter.",
      keywords: ["Grafton family home", "4 bedroom Grafton", "alfresco entertaining", "765sqm block", "private treaty Grafton", "solar Grafton"],
    },
    social: {
      instagram: [
        "New to market in Grafton — a practical four-bedroom home with space, comfort and everyday convenience. Inspection this Saturday. 🏡",
        "Open-plan living, covered alfresco, fully-fenced 765sqm block. A strong option for families looking to upgrade.",
        "Fresh listing. Saturday 10am. DM for the full brochure.",
      ],
      facebook: [
        "Now available: a well-presented family home in a quiet Grafton pocket. Four bedrooms, open-plan living, covered alfresco and a fully-fenced 765sqm block. Inspection Saturday 10:00–10:30am — message us for the brochure.",
        "If you are looking for a comfortable family home with a functional layout and room to move, this Grafton listing deserves a look. Walking distance to Grafton Public School and Fitzroy Park.",
      ],
      teaser: "Something fresh hitting Grafton this weekend. Four bedrooms, alfresco, big block. Stay tuned.",
      justListed: "JUST LISTED — 47 Bligh Street, Grafton. Four bedrooms · alfresco · 765sqm · solar. Inspect Saturday 10:00–10:30am.",
      openHome: "OPEN THIS SATURDAY — 10:00 to 10:30am at 47 Bligh Street, Grafton. See you there.",
    },
    email: {
      buyerSubject: "New Grafton listing now available — 47 Bligh Street",
      buyerBody: "Hi {{firstName}},\n\nWe have a new Grafton property available that may suit buyers looking for practical family living, outdoor space and everyday convenience.\n\n• 4 bed / 2 bath / 2 car\n• 765sqm fully-fenced block\n• Open-plan living and covered alfresco\n• 6.6kW solar + ducted air\n• Price guide $695,000 – $745,000\n\nInspection is scheduled for Saturday 10:00 – 10:30am. Reply to this email if you would like the full brochure or a private inspection.\n\nKind regards,\nAva · Clarence Valley Realty",
      vendorSubject: "Your campaign is live — 47 Bligh Street",
      vendorBody: "Hi {{vendorName}},\n\nYour campaign for 47 Bligh Street is now live across REA, Domain and our buyer database. First open is this Saturday at 10:00am. We will send a full inspection and enquiry report on Saturday afternoon.\n\nKind regards,\nAva",
      teamSubject: "New launch: 47 Bligh Street, Grafton",
      openHomeReminder: "Quick reminder — open home at 47 Bligh Street this Saturday 10:00–10:30am. Looking forward to seeing you there.",
    },
    sms: {
      buyer: "New Grafton listing — 47 Bligh St, 4 bed family home with alfresco and 765sqm. Open Sat 10am. Reply for brochure.",
      openHome: "Reminder: 47 Bligh St Grafton open this Sat 10:00–10:30am. See you there.",
      priceUpdate: "Update on 47 Bligh St, Grafton — new price guide $685,000–$725,000. Inspection Sat 10am. Reply for details.",
    },
    video: {
      reel15: "Open on the street appeal · cut to the entry · wide of the open-plan living · linger on the kitchen · step out to the alfresco · finish on the rear yard with overlay ‘Saturday 10am’.",
      reel30: "Drone pull-up on the block · front exterior · entry and hallway · open-plan living and dining · kitchen features · master with ensuite · kids’ wing · covered alfresco · yard · agent to-camera call to inspect.",
      voiceover: "A practical four-bedroom home in a quiet Grafton pocket — open-plan living, a covered alfresco, and a fully-fenced 765sqm block. Inspect this Saturday at 10am.",
      walkthrough: "Front → Entry → Living → Kitchen → Dining → Alfresco → Yard → Bedrooms → Bathrooms → Garage",
      shotList: [
        "Street-level exterior, morning light",
        "Wide of open-plan living from the kitchen",
        "Kitchen hero — stone, gas, pantry",
        "Alfresco with doors open, furniture styled",
        "Master bedroom and ensuite",
        "Rear yard drone at 15m",
        "Agent piece-to-camera at the front",
      ],
    },
    agent: {
      elevator: "Four-bedroom family home in a quiet Grafton pocket. Open-plan living, covered alfresco, ducted air, 6.6kW solar, and a 765sqm fully-fenced block. Priced $695K–$745K with flexible settlement — vendors are relocating for work.",
      talkingPoints: [
        "Practical layout suited to everyday family living",
        "Good balance of indoor and outdoor space",
        "Genuinely maintained — recent roof restoration and fresh paint",
        "6.6kW solar meaningfully reduces running costs",
        "Flexible settlement — vendors relocating for work",
        "Quiet street within walking distance to primary school",
      ],
      faq: [
        { q: "Who is this property best suited to?", a: "Based on the supplied details, it suits families upgrading from a starter home, or buyers wanting a single-level home with room to move." },
        { q: "What is included in the sale?", a: "Fixed floor coverings, window treatments, light fittings, and the solar system. A full inclusions list is in the contract." },
        { q: "How flexible is settlement?", a: "The vendors are relocating for work in September and have indicated flexibility on settlement length — 30 to 90 days works for them." },
        { q: "What are the council rates?", a: "Approximate rates are available on the property brochure. We can confirm the exact figure on request." },
      ],
      objections: [
        { o: "It feels a bit plain compared to newer builds.", r: "That simplicity is part of its strength — the layout is practical, the block is usable, and there is genuine scope to add personal touches over time." },
        { o: "The price guide seems high for the street.", r: "The guide reflects the 765sqm block, the recent works, and the inclusions. We can walk you through comparable Grafton sales from the last six months." },
        { o: "I was hoping for a larger master.", r: "The master is a comfortable size with an ensuite and robe. Worth seeing in person — photos often under-represent the proportions here." },
      ],
    },
  },

  yamba: {
    listing: {
      headline: "Elevated Yamba Home with Ocean Glimpses, Steps to Pippi Beach",
      shortSummary: "A three-bedroom coastal home on an elevated 612sqm block — open-plan living, a north-facing deck, and a short walk to both Pippi Beach and the Yamba CBD.",
      listingDescription: "Quietly positioned on Seaview Terrace, this three-bedroom home captures ocean glimpses from the main living area and makes the most of its northerly aspect through a covered deck built for relaxed coastal living. The open-plan kitchen features a stone island and flows through to a lounge framed by plantation shutters. Low-maintenance gardens and an outdoor shower complete a home that suits both a permanent move and a weekender. Pippi Beach is 450 metres away, with Yamba’s cafés and main beach under a kilometre on foot.",
      featureBullets: [
        "Three bedrooms, two bathrooms, double garage",
        "Ocean glimpses from the main living area",
        "Covered north-facing deck for year-round entertaining",
        "Open-plan kitchen with stone island and quality appliances",
        "Plantation shutters and engineered timber floors",
        "Reverse-cycle air-conditioning throughout",
        "Outdoor shower and low-maintenance coastal gardens",
        "450m to Pippi Beach · 900m to Yamba CBD",
      ],
      buyerHook: "A considered coastal home in one of Yamba’s most walkable pockets — auction on-site Saturday 10 May.",
      keywords: ["Yamba 3 bedroom", "Pippi Beach home", "Yamba auction", "ocean glimpses Yamba", "612sqm Yamba", "coastal lifestyle"],
    },
    social: {
      instagram: [
        "Ocean glimpses, a north-facing deck, and 450m to Pippi Beach. Yamba at its most liveable. Auction Saturday 10 May. 🌊",
        "Open-plan kitchen · stone island · coastal gardens. Walk to the beach, walk to town.",
        "Sea-changer? This one deserves a proper look. DM for the guide.",
      ],
      facebook: [
        "Now to market in Yamba — a three-bedroom coastal home on an elevated 612sqm block, with ocean glimpses from the main living and a covered north-facing deck. 450m to Pippi Beach, 900m to the Yamba CBD. Auction on-site Saturday 10 May at 11:00am.",
        "If you have been waiting for something walkable in Yamba with genuine light and orientation, this one is worth the trip. Message us for the brochure and auction guide.",
      ],
      teaser: "A walkable Yamba home coming to auction. Ocean glimpses, north-facing deck, 450m to Pippi. Full details Friday.",
      justListed: "JUST LISTED — 12 Seaview Terrace, Yamba. 3 bed · 2 bath · ocean glimpses · 450m to Pippi Beach. Auction Sat 10 May 11am.",
      openHome: "OPEN SATURDAY 11:30am — 12 Seaview Terrace, Yamba. Final inspection before auction. See you there.",
    },
    email: {
      buyerSubject: "Walkable Yamba home · Auction 10 May · 12 Seaview Terrace",
      buyerBody: "Hi {{firstName}},\n\nAuction listing you may like — 12 Seaview Terrace, Yamba. Three bedrooms, two bathrooms, elevated 612sqm block with ocean glimpses and a covered north-facing deck. 450m to Pippi Beach.\n\n• 3 bed / 2 bath / 2 car\n• 612sqm elevated block\n• Auction on-site Saturday 10 May at 11:00am\n• Price guide $1,050,000 – $1,150,000\n\nOpen this Saturday 11:30am – 12:00pm. Reply for the contract, building & pest reports, and auction guide.\n\nKind regards,\nAva · Clarence Valley Realty",
      vendorSubject: "Your Yamba campaign — week 1 report",
      vendorBody: "Hi {{vendorName}},\n\nQuick update on 12 Seaview Terrace. First open had 18 groups through, four contracts requested, and two buyers have booked private inspections mid-week. REA enquiries are tracking well ahead of the Yamba median. We’ll call Monday to walk through next steps before Saturday’s open.",
      teamSubject: "Yamba auction live: 12 Seaview Tce · 10 May",
      openHomeReminder: "Reminder — 12 Seaview Tce Yamba open this Saturday 11:30am. Final inspection before auction 10 May.",
    },
    sms: {
      buyer: "Yamba auction — 12 Seaview Tce, 3 bed coastal home, 450m to Pippi. Open Sat 11:30am. Auction 10 May. Reply for guide.",
      openHome: "Reminder: 12 Seaview Tce Yamba open Sat 11:30am–12pm. Auction 10 May 11am on-site.",
      priceUpdate: "12 Seaview Tce Yamba — updated guide $1.08M–$1.14M ahead of Saturday’s auction. Reply for details.",
    },
    video: {
      reel15: "Drone pull-back over the rooftop showing the ocean · into the living with the view framed · deck with breakfast styling · walk-out to Pippi Beach · overlay ‘Auction 10 May’.",
      reel30: "Open on the sand at Pippi · walk up the headland path · cut to the front of the home · entry · living with ocean glimpse · kitchen with stone island · deck · master · courtyard · finish on the auction board with time and date.",
      voiceover: "A walkable coastal home on Yamba’s Seaview Terrace — ocean glimpses, a covered northern deck, and Pippi Beach 450 metres away. Auction on-site Saturday 10 May at 11.",
      walkthrough: "Street → Entry → Living (ocean glimpse) → Kitchen → Deck → Master/Ensuite → Bed 2 → Bed 3 → Courtyard → Garage",
      shotList: [
        "Drone — high wide showing ocean and block",
        "Beach walk b-roll at Pippi, golden hour",
        "Living with shutters open, ocean in frame",
        "Kitchen island and pendants hero",
        "North deck with table styled for breakfast",
        "Master bedroom with shutters open",
        "Agent walk-and-talk from front gate",
      ],
    },
    agent: {
      elevator: "Three-bedroom coastal home on Yamba’s Seaview Terrace — elevated 612sqm with ocean glimpses, a covered north-facing deck, and 450m to Pippi Beach. Auction on-site Saturday 10 May. Guide $1.05M–$1.15M.",
      talkingPoints: [
        "Genuine walkability — Pippi Beach 450m, CBD 900m",
        "Northerly aspect captured by the deck and living",
        "Low-maintenance coastal garden — suits a weekender",
        "Held historically as a holiday rental — yield on request",
        "Vendors have purchased — clear motivation to sell",
      ],
      faq: [
        { q: "What is the auction guide?", a: "The current price guide is $1,050,000 – $1,150,000. We will update the guide in the final week if buyer feedback supports it." },
        { q: "Is there a building & pest available?", a: "Yes — an independent building and pest report is available on request. We can email it with the contract." },
        { q: "Can it be held as a short-stay rental?", a: "The property has historically been held as a holiday rental. We can share prior performance figures on request — please confirm current council regulations independently." },
        { q: "How far to Yamba Main Beach?", a: "Main Beach is around 1.2km on foot, with Pippi Beach at 450m via the headland path." },
      ],
      objections: [
        { o: "The guide feels strong for a three-bedroom.", r: "The guide reflects the walkable position, the orientation, and recent Yamba sales on elevated blocks within 500m of the coast. Happy to walk you through comparables." },
        { o: "No ocean view — only glimpses.", r: "Correct — the home offers glimpses rather than a full view. The trade-off is walkability: you are 450m to Pippi on foot, which is rare at this price." },
        { o: "Auction feels risky for us.", r: "We can arrange a pre-auction offer with the contract reviewed in advance. If it is accepted, you secure the property without auction day." },
      ],
    },
  },

  surryhills: {
    listing: {
      headline: "Architect-Reimagined Victorian Terrace on a Quiet Surry Hills Street",
      shortSummary: "A fully renovated two-bedroom terrace with a Studio Pasadena rear extension, landscaped courtyard, and two-minute walk to Crown Street.",
      listingDescription: "Set on a tightly-held Surry Hills street, this heritage-contributory terrace has been comprehensively reimagined by Studio Pasadena. A skylit rear extension draws northern light through engineered oak floors and into a marble kitchen with integrated appliances. Upstairs, two bedrooms sit either side of a skylit main bathroom. The landscaped courtyard centres on a gas firepit and runs to a rear service lane — a genuinely rare combination in a footprint this walkable. Two minutes to Bourke Street Bakery; five to Central.",
      featureBullets: [
        "Two bedrooms, two bathrooms, landscaped courtyard",
        "Architect-designed rear extension (Studio Pasadena, 2025)",
        "Marble kitchen with integrated Miele appliances",
        "Engineered European oak floors throughout",
        "Skylit main bathroom and rear extension",
        "Gas firepit and planted rear courtyard",
        "Ducted zoned air-conditioning",
        "Heritage-contributory listing, Crown Street precinct",
      ],
      buyerHook: "A design-led terrace on one of Surry Hills’ quietest streets — fully finished, ready to move in.",
      keywords: ["Surry Hills terrace", "renovated Surry Hills", "Studio Pasadena", "2 bedroom terrace Surry Hills", "Crown Street home", "Victorian terrace Sydney"],
    },
    social: {
      instagram: [
        "Studio Pasadena · marble · oak · skylit bath · firepit courtyard. Surry Hills at its best.",
        "Heritage-contributory terrace, fully reimagined. Auction campaign opens Thursday evening.",
        "Two minutes to Bourke Street Bakery. Five to Central. Worth the walk-through.",
      ],
      facebook: [
        "Rarely available — a fully renovated Victorian terrace on a quiet Surry Hills street, with a Studio Pasadena rear extension, marble kitchen, and landscaped courtyard with gas firepit. Heritage-contributory, ducted air, two bedrooms plus two bathrooms. Auction campaign now open.",
        "If you have been waiting for a terrace that is genuinely finished — this one is worth the visit. Thursday twilight and Saturday morning inspections.",
      ],
      teaser: "A Surry Hills terrace you won’t want to miss. Studio Pasadena. Thursday twilight open.",
      justListed: "NEW TO MARKET — 8 Hutchinson St, Surry Hills. Architect-renovated terrace · 2+2 · firepit courtyard. Inspect Thu 6pm & Sat 10am.",
      openHome: "TWILIGHT INSPECTION Thursday 6:00pm — 8 Hutchinson Street, Surry Hills. Wine on arrival.",
    },
    email: {
      buyerSubject: "Renovated Surry Hills terrace · 8 Hutchinson Street",
      buyerBody: "Hi {{firstName}},\n\nA new Surry Hills listing you may want to see — 8 Hutchinson Street. Fully renovated Victorian terrace with a Studio Pasadena rear extension, marble kitchen, and landscaped courtyard.\n\n• 2 bed / 2 bath / landscaped courtyard\n• Architect-designed (2025) rear extension\n• Heritage-contributory · quiet cul-de-sac end\n• Price guide $1,850,000 – $1,950,000\n\nInspections Thursday 6:00pm (twilight, wine on arrival) and Saturday 10:00am. Reply if you would like the contract and architectural drawings.\n\nKind regards,\nAva · Clarence Valley Realty",
      vendorSubject: "Campaign live — 8 Hutchinson Street",
      vendorBody: "Hi {{vendorName}},\n\nThe campaign for 8 Hutchinson Street is live. Digital assets went out on REA and Domain this morning; the Crown Street print piece lands Wednesday. Thursday twilight opens typically draw a smaller, more qualified group — we expect 12–20 couples through.",
      teamSubject: "New prestige listing: 8 Hutchinson St, Surry Hills",
      openHomeReminder: "Reminder — 8 Hutchinson St twilight inspection Thursday 6:00pm. Wine and canapés on arrival.",
    },
    sms: {
      buyer: "New Surry Hills listing — 8 Hutchinson St, fully renovated terrace, firepit courtyard. Thu 6pm twilight open. Reply for contract.",
      openHome: "Reminder: 8 Hutchinson St Surry Hills twilight open Thu 6:00pm. Wine on arrival.",
      priceUpdate: "8 Hutchinson St Surry Hills — guide now $1.90M–$1.98M ahead of Saturday’s inspection. Reply for details.",
    },
    video: {
      reel15: "Match cut from Bourke Street Bakery shopfront → entry door of the terrace · pan to marble kitchen · skylight · firepit lit · overlay ‘Thursday 6pm’.",
      reel30: "Street walk from Crown Street at dusk · gate push · entry and oak hallway · marble kitchen detail · through to rear extension and skylight · up the stairs · skylit bathroom · master · courtyard with firepit lit · agent to-camera at the gate.",
      voiceover: "A fully renovated Victorian terrace on a quiet Surry Hills street — Studio Pasadena extension, marble kitchen, landscaped firepit courtyard. Twilight inspection Thursday at six.",
      walkthrough: "Street → Entry → Hallway → Kitchen → Extension/Dining → Courtyard → Stairs → Main Bath → Bed 2 → Master/Ensuite",
      shotList: [
        "Crown Street dusk establishing",
        "Front door hero with house number",
        "Marble kitchen three-quarter wide",
        "Skylight pouring into dining",
        "Courtyard at blue hour, firepit lit",
        "Main bathroom with skylight",
        "Agent to-camera at the gate at twilight",
      ],
    },
    agent: {
      elevator: "Architect-renovated Victorian terrace on a quiet Surry Hills street — Studio Pasadena extension, marble kitchen, skylit bathroom, and a firepit courtyard. Heritage-contributory. Guide $1.85M–$1.95M.",
      talkingPoints: [
        "Completed renovation — not a project",
        "Architect with a recognised body of work (Studio Pasadena)",
        "Quiet cul-de-sac end — atypical for the precinct",
        "Rear service lane access — rare for a two-bedroom terrace",
        "Walking distance to Crown Street, Central, Oxford Street",
      ],
      faq: [
        { q: "Is there off-street parking?", a: "No off-street parking. The property qualifies for a residential parking permit — availability is confirmed via City of Sydney." },
        { q: "What heritage restrictions apply?", a: "The property is heritage-contributory. The recent works were completed under approved plans — documentation is available with the contract." },
        { q: "Who completed the renovation?", a: "Studio Pasadena completed the architectural design in January 2025. We can share the project brief and material schedule on request." },
        { q: "What are the strata or community fees?", a: "Freehold — no strata. Council and water rates are detailed on the property brochure." },
      ],
      objections: [
        { o: "No parking is a deal-breaker.", r: "For most buyers at this price point in Surry Hills, parking is rare — resident permits cover on-street, and secure parking nearby is available for lease. Worth weighing against the walkability to Central." },
        { o: "The guide is at the top of the street.", r: "The finish, the architect, and the heritage-contributory position place it above the broader Surry Hills two-bedroom average. We can share the three most comparable sales from the last quarter." },
        { o: "Only two bedrooms.", r: "Correct — this home is deliberately designed around a design-led couple or downsizer. The trade-off is quality and light; adding a third bedroom was not within the brief." },
      ],
    },
  },
};

function buildLaunchPack(property, angleId) {
  // Match on suburb to pick a pack; otherwise default to grafton
  const suburb = (property.suburb || "").toLowerCase();
  if (suburb.includes("yamba")) return MOCK_PACKS.yamba;
  if (suburb.includes("surry")) return MOCK_PACKS.surryhills;
  return MOCK_PACKS.grafton;
}

Object.assign(window, {
  SAMPLE_PROPERTY, CAMPAIGN_ANGLES, RECENT_LAUNCHES, buildLaunchPack,
  MOCK_PROPERTIES,
});
