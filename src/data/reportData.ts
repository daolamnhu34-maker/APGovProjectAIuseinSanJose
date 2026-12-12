export type PageId =
  | 'home'
  | 'crossroads'
  | 'hidden-costs'
  | 'community'
  | 'policy'
  | 'take-action'
  | 'sources';

export interface SubSectionItem {
  id: string;
  label: string;
}

export interface PageMeta {
  id: PageId;
  label: string;
  chapterNumber: string;
  subtitle: string;
  subSections?: SubSectionItem[];
}

export const PAGES: PageMeta[] = [
  {
    id: 'home',
    label: 'Overview',
    chapterNumber: '00',
    subtitle: 'Powering AI, At What Cost?',
  },
  {
    id: 'crossroads',
    label: 'Crossroads',
    chapterNumber: '01',
    subtitle: 'A City at a Crossroads',
    subSections: [
      {id: 'brief', label: 'The Conflict & Dec 8 Vote'},
      {id: 'map', label: 'Interactive San Jose Project Map'},
      {id: 'timeline', label: 'Interactive Council Timeline'},
      {id: 'comparison', label: 'Grid vs. Community'},
    ],
  },
  {
    id: 'hidden-costs',
    label: 'Hidden Costs',
    chapterNumber: '02',
    subtitle: 'Energy Dashboard & Environmental Impact',
    subSections: [
      {id: 'energy-dashboard', label: 'Energy & Megawatt Dashboard'},
      {id: 'explorer', label: 'Environmental Impact (4 Pillars)'},
      {id: 'gallery', label: 'Real Infrastructure Photos'},
    ],
  },
  {
    id: 'community',
    label: 'Community',
    chapterNumber: '03',
    subtitle: 'Community Perspectives & Poll',
    subSections: [
      {id: 'perspectives', label: 'Residents, Officials & Business'},
      {id: 'student-take', label: 'AP Gov Student Take & Audiences'},
      {id: 'opinions', label: 'Informal Poll & Personal Opinions'},
    ],
  },
  {
    id: 'policy',
    label: 'Policy',
    chapterNumber: '04',
    subtitle: 'Government Response & Standards',
    subSections: [
      {id: 'standards', label: 'Proposed vs. Approved Policies'},
      {id: 'local-gov', label: 'City Council Role & Hearings'},
    ],
  },
  {
    id: 'take-action',
    label: 'Take Action',
    chapterNumber: '05',
    subtitle: 'Civic Engagement & Representative Outreach',
    subSections: [
      {id: 'outreach', label: 'Council Resources & Campaigns'},
      {id: 'letter', label: 'Against or For? Write a Letter'},
    ],
  },
  {
    id: 'sources',
    label: 'Sources',
    chapterNumber: '06',
    subtitle: 'Sources & Further Reading',
  },
];

export interface DocumentedProject {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  operator: string;
  capacityLabel: string;
  statusType: 'Paused / Under Review' | 'Under Construction' | 'Planning Review' | 'Grid Hub';
  summary: string;
  contextDetail: string;
  mapX: number;
  mapY: number;
  sourceName: string;
  sourceUrl: string;
}

export const DOCUMENTED_PROJECTS: DocumentedProject[] = [
  {
    id: 'google-disk-drive',
    name: 'Disk Drive Facility (Google)',
    neighborhood: 'Alviso / North San Jose',
    address: '5079 & 5087 Disk Drive, San Jose, CA',
    operator: 'Google (filed as large energy-use / R&D facility)',
    capacityLabel: 'Up to 250 MW reported',
    statusType: 'Paused / Under Review',
    summary:
      'Roughly 500,000 sq. ft. multi-building proposal that sparked intense community pushback and prompted City Council’s temporary moratorium.',
    contextDetail:
      'Neighbors and advocates raised concerns that the project could clear review before stricter uniform data center environmental standards took effect. A 250 MW load equates roughly to 250,000 households.',
    mapX: 35,
    mapY: 22,
    sourceName: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'microsoft-alviso',
    name: 'Microsoft Alviso Campus',
    neighborhood: 'Alviso / North San Jose',
    address: '1657 Alviso-Milpitas Road, San Jose, CA',
    operator: 'Microsoft',
    capacityLabel: '48 MW critical IT · 99 MW max load',
    statusType: 'Under Construction',
    summary:
      'Two single-story buildings spanning ~397,000 sq. ft. on ~64.5 acres, including an on-site 115 kV substation tied to PG&E’s Los Esteros Substation.',
    contextDetail:
      'Reviewed through the California Energy Commission (CEC), the campus broke ground with completion targeted around 2028 and illustrates the scale of North San Jose’s electrical infrastructure buildout.',
    mapX: 52,
    mapY: 18,
    sourceName: 'California Energy Commission / San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'los-esteros-hub',
    name: 'Los Esteros Substation Corridor',
    neighborhood: 'North San Jose',
    address: 'North San Jose Transmission Corridor',
    operator: 'PG&E Grid Infrastructure',
    capacityLabel: 'Up to 2,000 MW proposed supply expansion',
    statusType: 'Grid Hub',
    summary:
      'Key high-voltage substation corridor feeding North San Jose industrial campuses and proposed data center expansions.',
    contextDetail:
      'Reporting by The Santa Clara notes PG&E discussed adding up to 2,000 MW of capacity for San Jose data centers—surpassing the entire city’s typical peak electricity demand of 1,000–1,200 MW.',
    mapX: 64,
    mapY: 26,
    sourceName: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'downtown-first-st',
    name: '150 S. First Street Facility',
    neighborhood: 'Downtown San Jose',
    address: '150 S. 1st Street, San Jose, CA',
    operator: 'Commercial Colocation / Data Center',
    capacityLabel: 'Urban Core Expansion Proposal',
    statusType: 'Planning Review',
    summary:
      'Downtown San Jose data center expansion and reinstatement proposal reviewed amid citywide scrutiny of high-energy commercial uses.',
    contextDetail:
      'Alongside North San Jose campuses, downtown and mid-city applications contributed to the roughly 12 active projects paused under the November 17 temporary moratorium.',
    mapX: 51,
    mapY: 54,
    sourceName: 'City of San Jose',
    sourceUrl: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
  {
    id: 'harry-road-ibm',
    name: 'Former IBM Campus (650 Harry Rd)',
    neighborhood: 'South San Jose / Santa Teresa',
    address: '650 Harry Road, San Jose, CA',
    operator: 'Blackstart Digital (Site Acquisition)',
    capacityLabel: 'Proposed Campus Redevelopment',
    statusType: 'Planning Review',
    summary:
      'Former industrial technology campus in South San Jose acquired for potential large-scale data center redevelopment.',
    contextDetail:
      'Demonstrates how data center demand extends beyond Alviso into South San Jose neighborhoods, raising broader citywide questions over zoning and grid upgrades.',
    mapX: 59,
    mapY: 82,
    sourceName: 'NBC Bay Area / San José Spotlight',
    sourceUrl: 'https://www.nbcbayarea.com/news/local/san-jose-stricter-standards-data-centers/4174825/',
  },
];

export interface EnergyBenchmark {
  id: string;
  label: string;
  megawatts: number;
  displayValue: string;
  category: 'Threshold' | 'Single Project' | 'City Baseline' | 'Pipeline / Grid Plan';
  note: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const ENERGY_BENCHMARKS: EnergyBenchmark[] = [
  {
    id: 'threshold',
    label: 'City Standards Threshold',
    megawatts: 20,
    displayValue: '20 MW+',
    category: 'Threshold',
    note: 'Minimum electrical capacity triggering San Jose’s proposed Data Center Uniform Standards.',
    sourceLabel: 'City of San Jose',
    sourceUrl: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
  {
    id: 'ms-it',
    label: 'Microsoft Alviso (Critical IT)',
    megawatts: 48,
    displayValue: '48 MW',
    category: 'Single Project',
    note: 'Critical server IT power rating (distinct from 99 MW max engineered electrical load).',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'ms-max',
    label: 'Microsoft Alviso (Max Load)',
    megawatts: 99,
    displayValue: '99 MW',
    category: 'Single Project',
    note: 'Maximum electrical capacity engineered for cooling, auxiliaries, and IT load combined.',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'google-disk',
    label: 'Disk Drive Proposal (Alviso)',
    megawatts: 250,
    displayValue: '250 MW',
    category: 'Single Project',
    note: 'Reported scale equivalent to roughly 250,000 residential households.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'city-peak',
    label: 'Entire City of San Jose Peak',
    megawatts: 1100,
    displayValue: '1,000–1,200 MW',
    category: 'City Baseline',
    note: 'Typical peak electricity demand across the entire City of San Jose.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'pge-supply',
    label: 'PG&E Proposed Data Center Supply',
    megawatts: 2000,
    displayValue: '2,000 MW',
    category: 'Pipeline / Grid Plan',
    note: 'Additional regional utility supply discussed for San Jose data center expansion.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
];

export interface TimelineEvent {
  id: string;
  date: string;
  phase: string;
  statusTag: 'Context' | 'Enacted' | 'Upcoming';
  title: string;
  summary: string;
  detail: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface HiddenCostItem {
  id: 'energy' | 'noise' | 'air' | 'water';
  title: string;
  shortLabel: string;
  headline: string;
  summary: string;
  visualSteps: {step: string; detail: string}[];
  verifiedContext: string;
  communityImpact: string;
  policyConnection: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface StakeholderPerspective {
  id: string;
  group: string;
  roleDescription: string;
  corePriority: string;
  summary: string;
  keyPoints: string[];
  sourceLabel: string;
  sourceUrl: string;
}

export interface StudentOpinionCard {
  id: string;
  concept: string;
  title: string;
  stanceSummary: string;
  detail: string;
}

export interface TargetAudienceItem {
  id: string;
  group: string;
  whyTheyCare: string;
  hookMessage: string;
}

export interface PolicyProposal {
  id: string;
  number: string;
  statusBadge: 'PROPOSED · Dec 8 Vote' | 'APPROVED · Nov 17 Moratorium';
  title: string;
  shortSummary: string;
  mechanism: string;
  residentEffects: string;
  tradeoffs: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface SourceCitation {
  id: string;
  outlet: string;
  category: 'News Reporting' | 'Official Government' | 'Community & Campus Reporting';
  title: string;
  description: string;
  url: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'surge',
    date: '2025 – Fall 2026',
    phase: 'Infrastructure Surge',
    statusTag: 'Context',
    title: 'Roughly a Dozen Data Center Proposals Enter City Pipeline',
    summary:
      'Driven by generative AI computing demand, developers filed applications for large-scale data centers across San Jose, including major proposals in North San Jose and Alviso.',
    detail:
      'As hyperscale facilities seeking 20 megawatts or more of continuous electricity entered review, residents and neighborhood advocates questioned whether existing zoning rules adequately addressed cumulative grid load, water use, and backup diesel emissions.',
    sourceLabel: 'San José Spotlight · KRON4',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'pushback',
    date: 'Autumn 2026',
    phase: 'Community Mobilization',
    statusTag: 'Context',
    title: 'Neighborhood Coalitions Pack Hearings and Demand Safeguards',
    summary:
      'Grassroots groups including People Over Data Centers, Silicon Valley Youth Climate Action, and Mothers Out Front organized rallies and packed City Council sessions.',
    detail:
      'Community members raised alarms after learning that a pending Google data center proposal on Disk Drive in Alviso could advance under older land-use rules before updated citywide environmental standards were finalized. Advocates called for cumulative impact studies rather than case-by-case approvals.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'moratorium',
    date: 'November 17, 2026',
    phase: 'Emergency Council Action',
    statusTag: 'Enacted',
    title: 'City Council Unanimously Enacts Temporary Moratorium',
    summary:
      'Mayor Matt Mahan and Councilmembers Campos, Cohen, Ortiz, and Candelas advanced an approved emergency pause halting land-use approvals for data centers and large energy users.',
    detail:
      'The unanimous vote paused approvals for roughly 12 pending data center applications, closing a procedural window so active proposals could not bypass forthcoming environmental, grid, and community benefit rules.',
    sourceLabel: 'KRON4 News',
    sourceUrl: 'https://www.kron4.com/news/technology-ai/san-jose-officials-taking-emergency-action-to-stop-data-center-development/',
  },
  {
    id: 'dec8-vote',
    date: 'December 8, 2026',
    phase: 'Upcoming Final Vote',
    statusTag: 'Upcoming',
    title: 'Council Scheduled to Vote on Uniform Standards & Urgency Ordinance',
    summary:
      'San Jose City Council is scheduled to vote on proposed Data Center Uniform Standards alongside an urgency ordinance—outcome pending Council decision.',
    detail:
      'Because standard ordinances normally take 30 days to go into effect, the urgency designation is proposed so new rules apply immediately upon approval. Some community coalitions continue urging a longer pause for cumulative impact study.',
    sourceLabel: 'City of San Jose · NBC Bay Area',
    sourceUrl: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
];

export const HIDDEN_COSTS: HiddenCostItem[] = [
  {
    id: 'energy',
    title: 'ENERGY CONSUMPTION',
    shortLabel: 'Power Grid & Rates',
    headline: 'High-Density AI Racks Demand Continuous Utility-Scale Load',
    summary:
      'AI clusters operate around the clock, requiring substation upgrades that place unprecedented demand on San Jose’s electrical grid.',
    visualSteps: [
      {step: '1. Continuous Demand', detail: 'Facilities rated 20 MW–250 MW draw constant power 24/7.'},
      {step: '2. Substation Upgrades', detail: 'High-voltage lines and substations expand to feed campuses.'},
      {step: '3. Ratepayer Risk', detail: 'Residents question whether grid expansion raises household bills.'},
    ],
    verifiedContext:
      'San Jose’s proposed uniform standards specifically target large energy-use facilities drawing 20 megawatts (MW) or more. With proposals like the 250 MW Disk Drive campus and broader North San Jose plans totaling 800–1,200+ MW, industrial load could rival San Jose’s entire peak city demand (1,000–1,200 MW).',
    communityImpact:
      'Residents worry rapid industrial load growth could strain regional reliability during peak heat events and pass higher transmission costs onto household utility bills.',
    policyConnection:
      'Proposed rules require 100% carbon-neutral electricity and introduce grid-reliability and community impact fees to offset local infrastructure strain.',
    keyMetricLabel: 'Proposed Standards Threshold',
    keyMetricValue: '20 MW+',
    imageSrc: './src/assets/real/datacenter_servers.jpg',
    imageAlt: 'Real-life photograph of modern data center server racks and power distribution equipment',
    imageCaption:
      'Real-life data center server room infrastructure requiring uninterrupted electrical distribution (Carl Lender / Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'The Santa Clara · San José Spotlight',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'noise',
    title: 'NOISE POLLUTION',
    shortLabel: '24/7 Mechanical Hum',
    headline: 'Industrial Cooling Fans & Transformers Run Day and Night',
    summary:
      'Exterior chillers, condenser fans, and high-voltage transformers create continuous ambient sound and low-frequency vibrations.',
    visualSteps: [
      {step: '1. Cooling Arrays', detail: 'Dozens of rooftop fans and chillers run without pause.'},
      {step: '2. Low-Frequency Hum', detail: 'Transformer vibration and infrasound travel across flat baylands.'},
      {step: '3. Acoustic Limits', detail: 'Draft standards propose barriers and continuous monitoring.'},
    ],
    verifiedContext:
      'Community groups and nearby residents have highlighted concerns about persistent mechanical noise and low-frequency "infrasound" near residential corridors such as Alviso, prompting city officials to include strict acoustic mitigation and monitoring requirements in the proposed standards.',
    communityImpact:
      'Even when facilities sit in industrial zones, steady nighttime hum and transformer vibration can travel across flat baylands and disrupt sleep or outdoor quality of life.',
    policyConnection:
      'Proposed standards mandate sound-attenuating barriers, acoustic setbacks, and ongoing noise compliance monitoring.',
    keyMetricLabel: 'Operating Schedule',
    keyMetricValue: '24 / 7',
    imageSrc: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Real-life aerial photograph of a data center rooftop showing rows of cooling fans and backup generators',
    imageCaption:
      'Real-life data center rooftop packed with rows of mechanical chiller fans and standby generators (Rsparks3 / Wikimedia Commons, CC0).',
    sourceLabel: 'The Santa Clara · NBC Bay Area',
    sourceUrl: 'https://www.nbcbayarea.com/news/local/san-jose-stricter-standards-data-centers/4174825/',
  },
  {
    id: 'air',
    title: 'AIR POLLUTION',
    shortLabel: 'Backup Generators',
    headline: 'Diesel Backup Fleets Raise Local Emissions Concerns',
    summary:
      'To guarantee uptime during power outages, hyperscale campuses install fleets of backup generators that undergo regular testing.',
    visualSteps: [
      {step: '1. Outage Redundancy', detail: 'Facilities install large diesel or fuel backup generator rows.'},
      {step: '2. Routine Testing', detail: 'Periodic engine runs emit particulates and nitrogen oxides.'},
      {step: '3. Cleaner Alternatives', detail: 'Proposed rules tighten emissions caps and promote clean backup.'},
    ],
    verifiedContext:
      'Local advocates and health-focused coalitions have raised concerns about diesel particulate matter and nitrogen oxide emissions from backup generator testing near neighborhoods. City leaders have proposed tighter emissions limits and cleaner backup alternatives.',
    communityImpact:
      'Nearby families—particularly in frontline communities already near highways and industrial corridors—fear cumulative air quality impacts on children and older adults.',
    policyConnection:
      'Proposed standards tighten backup generator emissions rules, encourage non-diesel clean backup systems, and expand public notice radii.',
    keyMetricLabel: 'Primary Local Concern',
    keyMetricValue: 'Backup Diesel',
    imageSrc: './src/assets/real/industrial_standby_generator.jpg',
    imageAlt: 'Real-life photograph of a heavy industrial standby diesel backup generator being installed',
    imageCaption:
      'Real-life industrial standby diesel generator installation—large facilities deploy fleets of these units for outage backup (PEO ACWA / Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'San José Spotlight · NBC Bay Area',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'water',
    title: 'WATER CONSUMPTION',
    shortLabel: 'Cooling & Supply',
    headline: 'Evaporative Cooling Competes with Drought-Sensitive Reserves',
    summary:
      'High-powered AI chips generate intense heat, traditionally dissipated through evaporative cooling towers that consume municipal water.',
    visualSteps: [
      {step: '1. Thermal Heat Load', detail: 'Dense GPU racks require constant liquid or air heat removal.'},
      {step: '2. Evaporation Loss', detail: 'Open-loop cooling towers consume significant water volumes.'},
      {step: '3. Potable Water Ban', detail: 'Proposed rules prohibit drinking water and require recycled/closed-loop.'},
    ],
    verifiedContext:
      'In response to resident worries over Santa Clara County’s water resilience, San Jose’s proposed policy package bans the use of potable (drinking) water and open-loop cooling systems for new facilities, steering developers toward closed-loop or recycled water networks.',
    communityImpact:
      'Residents living in a drought-prone region question dedicating municipal drinking water supplies to corporate server cooling.',
    policyConnection:
      'Proposed City Council standards prohibit potable water cooling and prioritize connections to South Bay Water Recycling or waterless closed-loop designs.',
    keyMetricLabel: 'Potable Water Standard',
    keyMetricValue: 'Proposed Ban',
    imageSrc: './src/assets/real/datacenter_cooling.jpg',
    imageAlt: 'Real-life photograph of industrial data center rooftop cooling towers',
    imageCaption:
      'Real-life rooftop data center cooling tower array used to reject continuous server heat (Rsparks3 / Wikimedia Commons, CC0).',
    sourceLabel: 'City of San Jose · NBC Bay Area',
    sourceUrl: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
];

export const STAKEHOLDER_PERSPECTIVES: StakeholderPerspective[] = [
  {
    id: 'residents',
    group: 'Neighborhood Residents',
    roleDescription: 'Alviso & North San Jose Homeowners and Families',
    corePriority: 'Health, Utility Bills & Transparency',
    summary:
      'Residents living near proposed corridors emphasize that neighborhoods deserve early notice, protection from rising electricity rates, and clear safeguards against noise and generator emissions.',
    keyPoints: [
      'Concerns that grid expansion for industrial AI facilities could contribute to higher household utility bills.',
      'Frustration over limited early community outreach before large proposals advanced.',
      'Desire for strict noise barriers and bans on polluting backup systems near homes and schools.',
    ],
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'advocates',
    group: 'Environmental Organizations',
    roleDescription: 'People Over Data Centers · Silicon Valley Youth Climate Action · Mothers Out Front',
    corePriority: 'Cumulative Impact Review & Longer Pause',
    summary:
      'Environmental and youth organizers argue that approving projects piecemeal hides the combined environmental burden of roughly a dozen facilities and urge the city to extend its pause beyond three weeks.',
    keyPoints: [
      'Call for comprehensive, citywide cumulative environmental impact studies before lifting holds.',
      'Push to eliminate fossil-fuel backup generation and verify true clean-energy additionality.',
      'Advocate for enforceable community benefits and full transparency without non-disclosure agreements.',
    ],
    sourceLabel: 'San José Spotlight · The Santa Clara',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'council',
    group: 'San Jose City Officials',
    roleDescription: 'Mayor Matt Mahan & San Jose City Council',
    corePriority: 'Balancing Growth with Binding Guardrails',
    summary:
      'City officials enacted the November 17 temporary moratorium to prevent pending projects from bypassing new rules while aiming to keep San Jose competitive under strict environmental standards.',
    keyPoints: [
      'Enacted a unanimous emergency pause on approvals until the December 8 final vote.',
      'Proposed an urgency ordinance so new rules apply immediately upon adoption.',
      'Seeking a middle path: requiring 100% carbon-neutral power, zero potable water cooling, and impact fees.',
    ],
    sourceLabel: 'KRON4 · City of San Jose',
    sourceUrl: 'https://www.kron4.com/news/technology-ai/san-jose-officials-taking-emergency-action-to-stop-data-center-development/',
  },
  {
    id: 'industry',
    group: 'Businesses & Skilled Trades',
    roleDescription: 'Digital Infrastructure Developers, Tech Employers & Union Labor',
    corePriority: 'Innovation Capacity, Jobs & Tax Revenue',
    summary:
      'Business and workforce advocates point out that AI computing infrastructure anchors Silicon Valley’s economy, creates prevailing-wage union construction jobs, and generates municipal revenue.',
    keyPoints: [
      'Local compute capacity supports regional AI research, cloud services, and enterprise employers.',
      'Facility construction creates prevailing-wage and unionized electrical, mechanical, and building jobs.',
      'Property taxes and proposed per-megawatt impact fees can fund housing and city infrastructure.',
    ],
    sourceLabel: 'NBC Bay Area',
    sourceUrl: 'https://www.nbcbayarea.com/news/local/san-jose-stricter-standards-data-centers/4174825/',
  },
];

export const STUDENT_OPINIONS: StudentOpinionCard[] = [
  {
    id: 'federalism',
    concept: 'AP Gov Concept · Federalism & Municipal Zoning Power',
    title: 'Local Governments Must Be the First Line of Accountability',
    stanceSummary:
      'Even when national policy encourages rapid AI growth, municipal councils hold zoning authority—and should never let private developers outpace public safeguards.',
    detail:
      'In our view, San Jose’s unanimous November 17 moratorium proves why federalism matters: while federal and state leaders promote technological leadership, local governments protect residents’ drinking water, electricity reliability, and neighborhood air quality.',
  },
  {
    id: 'linkage',
    concept: 'AP Gov Concept · Linkage Institutions & Grassroots Mobilization',
    title: 'Youth and Neighborhood Organizing Forced City Hall to Listen',
    stanceSummary:
      'Grassroots groups acted as vital linkage institutions, turning technical planning applications into a citywide democratic debate.',
    detail:
      'Without coalitions like People Over Data Centers, Silicon Valley Youth Climate Action, and Mothers Out Front packing council meetings, pending projects in Alviso could have cleared review under outdated standards. Civic pressure directly shaped the December 8 urgency ordinance.',
  },
  {
    id: 'tradeoffs',
    concept: 'AP Gov Concept · Policymaking & Public Externalities',
    title: 'Strict Guardrails Over Blanket Bans—With Cumulative Review',
    stanceSummary:
      'We believe San Jose should enforce binding clean-energy, zero-potable-water, and community impact fee rules—and pause approvals until cumulative grid and air impacts are studied.',
    detail:
      'Driving data centers just across city borders does not solve regional grid strain or climate emissions. Instead, San Jose should set the strongest enforceable standard in California: 100% clean power, non-diesel clean backup options, and community fees that protect household utility bills.',
  },
];

export const TARGET_AUDIENCES: TargetAudienceItem[] = [
  {
    id: 'households',
    group: 'San Jose Homeowners & Renters',
    whyTheyCare: 'Monthly utility bills, 24/7 facility noise, and diesel emissions near schools and homes.',
    hookMessage:
      'Industrial AI campuses can reshape neighborhood power grids—and ratepayers want to know who pays for upgrades.',
  },
  {
    id: 'students',
    group: 'Students & Youth Climate Advocates',
    whyTheyCare: 'Daily AI users inheriting long-term climate, water, and energy infrastructure choices.',
    hookMessage:
      'Every AI prompt carries a physical footprint in Santa Clara County. Youth testimony is already shifting City Hall votes.',
  },
  {
    id: 'taxpayers',
    group: 'Local Taxpayers & Small Businesses',
    whyTheyCare: 'Municipal infrastructure budgets, grid reliability during heat waves, and housing offsets.',
    hookMessage:
      'Data centers employ relatively few permanent staff—making community impact fees critical for public return.',
  },
  {
    id: 'workers',
    group: 'Tech Workers & Union Trades',
    whyTheyCare: 'Sustainable AI innovation paired with prevailing-wage union construction jobs.',
    hookMessage:
      'Strong uniform standards prove technology growth and environmental protection do not have to be enemies.',
  },
];

export const POLICY_PROPOSALS: PolicyProposal[] = [
  {
    id: 'carbon-neutral',
    number: '01',
    statusBadge: 'PROPOSED · Dec 8 Vote',
    title: 'Require 100% Carbon-Neutral Electricity',
    shortSummary:
      'Proposed standard requiring future data centers (20 MW+) to source 100% carbon-neutral or renewable electricity.',
    mechanism:
      'New facilities exceeding the city’s large energy threshold must commit to carbon-neutral power portfolios (such as through San Jose Clean Energy) alongside stricter limits on fossil-fuel backup generators.',
    residentEffects:
      'Reduces local and regional greenhouse gas emissions tied to AI expansion and encourages investment in cleaner grid resources rather than fossil generation.',
    tradeoffs:
      'Clean energy procurement must be paired with actual regional transmission and generation capacity so data centers do not simply compete with existing residents for finite renewable supply.',
    sourceLabel: 'NBC Bay Area · San José Spotlight',
    sourceUrl: 'https://www.nbcbayarea.com/news/local/san-jose-stricter-standards-data-centers/4174825/',
  },
  {
    id: 'potable-water',
    number: '02',
    statusBadge: 'PROPOSED · Dec 8 Vote',
    title: 'Prohibit Potable Water for Cooling',
    shortSummary:
      'Proposed ban on drinking water and open-loop evaporative cooling systems, steering facilities toward closed-loop or recycled water.',
    mechanism:
      'Developers must design cooling architecture that relies on zero potable water—utilizing closed-loop chillers, air-cooled heat rejection, or municipal recycled water networks such as South Bay Water Recycling.',
    residentEffects:
      'Protects Santa Clara County drinking water supplies during dry seasons and ensures household water reserves are not diverted to cool server racks.',
    tradeoffs:
      'Closed-loop or air-cooled systems can require slightly more electricity on peak hot days, reinforcing why water standards and grid capacity planning must be evaluated together.',
    sourceLabel: 'City of San Jose',
    sourceUrl: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
  {
    id: 'impact-fees',
    number: '03',
    statusBadge: 'PROPOSED · Dec 8 Vote',
    title: 'Mandate Community Impact Fees',
    shortSummary:
      'Proposed per-megawatt developer fees—cited at ~$50,000/MW in drafts—to help offset local grid, housing, and neighborhood burdens.',
    mechanism:
      'Under the proposed framework, large data center developments are assessed impact fees directed toward grid reliability, affordable housing, and community priorities.',
    residentEffects:
      'Captures direct public value from capital-intensive facilities that generate relatively few permanent on-site jobs once construction finishes, returning funds to neighborhoods.',
    tradeoffs:
      'City officials must calibrate fee levels carefully so they meaningfully offset municipal infrastructure costs without pushing projects just across city borders into neighboring jurisdictions with weaker rules.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
];

export const SOURCES: SourceCitation[] = [
  {
    id: 'sj-spotlight',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Enacts Temporary Data Center Moratorium',
    description:
      'Investigative local reporting detailing the unanimous November 17 City Council pause affecting roughly 12 pending projects, concerns over the Alviso Google proposal, and the push toward the December 8 urgency ordinance.',
    url: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'kron4',
    outlet: 'KRON4 News',
    category: 'News Reporting',
    title: 'San Jose Officials Taking Emergency Action to Stop Data Center Development',
    description:
      'Broadcast news coverage of the emergency proposal led by Mayor Matt Mahan and councilmembers to halt pending approvals while drafting enforceable environmental and labor rules.',
    url: 'https://www.kron4.com/news/technology-ai/san-jose-officials-taking-emergency-action-to-stop-data-center-development/',
  },
  {
    id: 'nbc-bay-area',
    outlet: 'NBC Bay Area',
    category: 'News Reporting',
    title: 'San Jose Considers Stricter Standards for Data Centers',
    description:
      'Regional reporting covering the proposed Uniform Standards package, including 100% carbon-neutral electricity, closed-loop cooling rules, clean backup power, and prevailing wage provisions.',
    url: 'https://www.nbcbayarea.com/news/local/san-jose-stricter-standards-data-centers/4174825/',
  },
  {
    id: 'city-sj',
    outlet: 'City of San Jose',
    category: 'Official Government',
    title: 'Official Municipal News Release & Data Center Standards Update',
    description:
      'Primary municipal record outlining the City of San Jose’s policy framework for large energy-use facilities, recycled water requirements, public notice expansion, and Council review timeline.',
    url: 'https://www.sanjoseca.gov/Home/Components/News/News/7584/4699',
  },
  {
    id: 'santa-clara',
    outlet: 'The Santa Clara',
    category: 'Community & Campus Reporting',
    title: 'San Jose Residents Say No to Data Centers',
    description:
      'On-the-ground reporting capturing resident testimony, protests led by the People Over Data Centers coalition, utility bill worries, PG&E 2,000 MW context, and calls for cumulative impact reviews.',
    url: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
];
