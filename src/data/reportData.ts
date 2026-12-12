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
      {id: 'brief', label: 'The Conflict & Dec 8 Outcome'},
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
    subtitle: 'Government Response & Adopted Standards',
    subSections: [
      {id: 'standards', label: 'Adopted Rules vs. Rejected Pause'},
      {id: 'local-gov', label: 'City Council Role & Oversight'},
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
  statusType: 'Pipeline · New Rules' | 'Under Construction' | 'Grid Hub';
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
    statusType: 'Pipeline · New Rules',
    summary:
      'Roughly 500,000 sq. ft. multi-building proposal that sparked community pushback and the Nov 17 moratorium; now eligible to proceed under San Jose’s Dec 8 uniform standards.',
    contextDetail:
      'Neighbors raised concerns that the project could advance before environmental rules were finalized. With the Dec 8 10–1 vote lifting the pause, projects in the pipeline must meet the newly adopted energy, water, noise, and fee standards.',
    mapX: 35,
    mapY: 22,
    sourceName: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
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
    capacityLabel: 'Up to 2,000 MW utility supply discussions',
    statusType: 'Grid Hub',
    summary:
      'Key high-voltage substation corridor feeding North San Jose industrial campuses and planned data center expansions.',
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
    statusType: 'Pipeline · New Rules',
    summary:
      'Downtown San Jose data center expansion and reinstatement proposal that was paused on Nov 17 and is now governed by the Dec 8 uniform standards framework.',
    contextDetail:
      'Alongside North San Jose campuses, downtown and mid-city applications were part of the roughly 12 active projects whose planning path reopened once Council voted 10–1 on December 8.',
    mapX: 51,
    mapY: 54,
    sourceName: 'City of San Jose Planning',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'harry-road-ibm',
    name: 'Former IBM Campus (650 Harry Rd)',
    neighborhood: 'South San Jose / Santa Teresa',
    address: '650 Harry Road, San Jose, CA',
    operator: 'Blackstart Digital (Site Acquisition)',
    capacityLabel: 'South San Jose Campus Redevelopment',
    statusType: 'Pipeline · New Rules',
    summary:
      'Former industrial technology campus in South San Jose acquired for large-scale data center redevelopment, subject to the newly adopted Dec 8 standards.',
    contextDetail:
      'Demonstrates how data center demand extends beyond Alviso into South San Jose neighborhoods, where District 2 Councilmember Pamela Campos voted against ending the moratorium on December 8.',
    mapX: 59,
    mapY: 82,
    sourceName: 'KQED · NBC Bay Area',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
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
    note: 'Minimum electrical capacity triggering San Jose’s adopted Data Center Uniform Standards.',
    sourceLabel: 'City of San Jose',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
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
  statusTag: 'Context' | 'Enacted' | 'Approved 10–1';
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
  statusBadge: 'ADOPTED 10–1 · Dec 8, 2026';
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
    phase: 'Emergency Council Pause',
    statusTag: 'Enacted',
    title: 'City Council Unanimously Enacts 3-Week Temporary Moratorium',
    summary:
      'Mayor Matt Mahan and Councilmembers Campos, Cohen, Ortiz, and Candelas enacted an emergency pause halting land-use approvals for data centers and large energy users.',
    detail:
      'The unanimous vote paused approvals for roughly 12 pending data center applications, closing a procedural window so active proposals could not bypass upcoming environmental, grid, and community benefit rules.',
    sourceLabel: 'KRON4 News',
    sourceUrl: 'https://www.kron4.com/news/technology-ai/san-jose-officials-taking-emergency-action-to-stop-data-center-development/',
  },
  {
    id: 'dec8-vote',
    date: 'December 8, 2026',
    phase: '10–1 Council Approval',
    statusTag: 'Approved 10–1',
    title: 'Council Votes 10–1 to Adopt Uniform Standards & Lift Moratorium',
    summary:
      'After roughly 220 public comments, City Council voted 10–1 to adopt strict Uniform Development Standards effective immediately—lifting the Nov 17 pause for ~12 queued projects.',
    detail:
      'District 2 Councilmember Pamela Campos cast the sole dissenting vote after her motion for a 45-day moratorium extension failed to win majority support. The adopted rules mandate 100% renewable power, 100% recycled or low-water cooling, a 55 dB noise cap, 1,500-ft public notice, prevailing wages, and $50,101/MW energy reliability fees.',
    sourceLabel: 'KQED · San José Spotlight',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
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
      {step: '3. Dec 8 Energy Rules', detail: 'Adopted standards require 100% renewable energy & $50,101/MW fees.'},
    ],
    verifiedContext:
      'San Jose’s adopted uniform standards apply to large energy-use facilities drawing 20 megawatts (MW) or more. With proposals like the 250 MW Disk Drive campus and broader regional expansion discussions reaching 2,000 MW, industrial load rivals San Jose’s entire peak city demand (1,000–1,200 MW).',
    communityImpact:
      'Residents worry rapid industrial load growth could still strain regional reliability during peak heat events and raise household utility bills despite the new city ordinance.',
    policyConnection:
      'Under the December 8 ordinance, new 20 MW+ facilities must source 100% renewable electricity, submit energy reliability reports, and pay an Energy Reliability Fee of $50,101 per MW.',
    keyMetricLabel: 'Adopted Threshold',
    keyMetricValue: '20 MW+ · 100% Clean',
    imageSrc: './src/assets/real/datacenter_servers.jpg',
    imageAlt: 'Real-life photograph of modern data center server racks and power distribution equipment',
    imageCaption:
      'Real-life data center server room infrastructure requiring uninterrupted electrical distribution (Carl Lender / Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'The Santa Clara · City of San Jose',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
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
      {step: '3. Dec 8 Noise Cap', detail: 'Adopted ordinance enforces a 55-decibel limit & sound dampeners.'},
    ],
    verifiedContext:
      'Community groups, residents near Alviso, and even some planning commissioners warned about continuous mechanical noise and low-frequency "infrasound"—arguing a standard 55-decibel cap may still miss low-frequency vibration.',
    communityImpact:
      'Even when facilities sit in industrial zones, steady nighttime hum and transformer vibration can travel across flat baylands and disrupt sleep or outdoor quality of life.',
    policyConnection:
      'San Jose’s adopted December 8 standards impose a 55-decibel noise threshold, require sound-dampening technology, and expand neighbor notification radii from 1,000 to 1,500 feet.',
    keyMetricLabel: 'Adopted Noise Limit',
    keyMetricValue: '55 dB Cap · 24/7',
    imageSrc: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Real-life aerial photograph of a data center rooftop showing rows of cooling fans and backup generators',
    imageCaption:
      'Real-life data center rooftop packed with rows of mechanical chiller fans and standby generators (Rsparks3 / Wikimedia Commons, CC0).',
    sourceLabel: 'San José Spotlight · San Jose Inside',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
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
      {step: '3. Dec 8 Diesel Cap', detail: 'Adopted standards cap diesel backup usage & tighten air rules.'},
    ],
    verifiedContext:
      'Health advocates raised alarms over diesel particulate matter and nitrogen oxide emissions near neighborhoods. While San Jose’s adopted rules restrict diesel backup use (capped at 25% of power parameters under specific rules), critics wanted a full phase-out and cumulative air study.',
    communityImpact:
      'Nearby families—particularly in frontline communities already near highways and industrial corridors—fear cumulative air quality impacts on children and older adults.',
    policyConnection:
      'The December 8 ordinance restricts backup diesel generator capacity/testing, mandates air quality and GHG mitigations, and requires expanded 1,500-ft public notice.',
    keyMetricLabel: 'Backup Diesel Rule',
    keyMetricValue: 'Capped · 25% Limit',
    imageSrc: './src/assets/real/industrial_standby_generator.jpg',
    imageAlt: 'Real-life photograph of a heavy industrial standby diesel backup generator being installed',
    imageCaption:
      'Real-life industrial standby diesel generator installation—large facilities deploy fleets of these units for outage backup (PEO ACWA / Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'San Jose Inside · KQED',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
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
      {step: '2. Wastewater Rules', detail: 'Process wastewater cannot go straight into municipal sewers.'},
      {step: '3. Dec 8 Water Ban', detail: 'Adopted standards prohibit potable water & mandate recycled/low-water.'},
    ],
    verifiedContext:
      'In response to resident worries over Santa Clara County’s drought resilience, San Jose’s December 8 ordinance prohibits potable (drinking) water for cooling, requires 100% recycled ("purple pipe") water or closed-loop/low-water systems, and bans direct sewer discharge of process wastewater.',
    communityImpact:
      'Residents living in a drought-prone region question dedicating massive industrial cooling infrastructure as multiple facilities build out across North and South San Jose.',
    policyConnection:
      'Adopted December 8 rules ban drinking-water cooling, enforce annual water tracking and reporting, and require off-site hauling or treatment of process wastewater.',
    keyMetricLabel: 'Potable Water Rule',
    keyMetricValue: 'Banned · Dec 8',
    imageSrc: './src/assets/real/datacenter_cooling.jpg',
    imageAlt: 'Real-life photograph of industrial data center rooftop cooling towers',
    imageCaption:
      'Real-life rooftop data center cooling tower array used to reject continuous server heat (Rsparks3 / Wikimedia Commons, CC0).',
    sourceLabel: 'City of San Jose · San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
];

export const STAKEHOLDER_PERSPECTIVES: StakeholderPerspective[] = [
  {
    id: 'residents',
    group: 'Neighborhood Residents',
    roleDescription: 'Alviso, North San Jose & South San Jose Families',
    corePriority: 'Health, Utility Bills & Cumulative Review',
    summary:
      'Residents packed City Hall on December 8 (contributing to roughly 220 public comments), arguing that lifting the temporary pause after just three weeks overlooks cumulative impacts on utility bills, noise, and health.',
    keyPoints: [
      'Concerns that grid expansion for ~12 queued projects could still contribute to higher household electricity bills.',
      'Criticism that a 55 dB threshold fails to capture low-frequency "infrasound" vibration near Alviso homes.',
      'Ongoing demand for cumulative neighborhood health studies as individual projects seek permits under the new rules.',
    ],
    sourceLabel: 'The Santa Clara · San José Spotlight',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'advocates',
    group: 'Environmental Organizations',
    roleDescription: 'People Over Data Centers · Climate Coalitions · Councilmember Campos',
    corePriority: '45-Day Extension & Stronger Protections',
    summary:
      'Environmental organizers and District 2 Councilmember Pamela Campos urged Council on December 8 to adopt a 45-day moratorium extension instead of lifting the freeze, casting the lone dissenting vote (10–1).',
    keyPoints: [
      'Pushed unsuccessfully on December 8 for a 45-day pause to complete deeper cumulative environmental impact reviews.',
      'Warned that reopening the pipeline for over 10 facilities concentrates burdens on frontline communities.',
      'Now mobilizing to track project-level compliance, diesel backup caps, and enforcement under the new ordinance.',
    ],
    sourceLabel: 'KQED · The Santa Clara',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'council',
    group: 'San Jose City Officials',
    roleDescription: 'Mayor Matt Mahan & 10-Member Council Majority',
    corePriority: 'Strictest National Guardrails Without Blocking Growth',
    summary:
      'On December 8, Mayor Mahan and a 10–1 Council majority rejected extending the moratorium, adopting uniform standards immediately that they called among the toughest data center rules in the nation.',
    keyPoints: [
      'Voted 10–1 (Campos dissenting) to adopt binding renewable energy, recycled water, noise, and notice rules immediately.',
      'Reopened the permitting pathway for roughly 12 queued projects rather than imposing a multi-month freeze.',
      'Enacted $50,101/MW energy reliability fees and Commercial Linkage Fees (~$5.20/sq. ft.) to fund local priorities.',
    ],
    sourceLabel: 'City of San Jose · KQED',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'industry',
    group: 'Businesses & Skilled Trades',
    roleDescription: 'Digital Infrastructure Developers, Tech Employers & Union Labor',
    corePriority: 'Union Jobs, Prevailing Wages & Clear Standards',
    summary:
      'Labor union members turned out strongly at the December 8 hearing alongside industry representatives to back the new uniform standards, citing prevailing-wage requirements and apprenticeship jobs.',
    keyPoints: [
      'Strong union turnout supported adopting the rules because they mandate prevailing wages, local hire, and apprenticeships.',
      'Clear uniform rules avoid a prolonged moratorium that developers warned could push infrastructure outside San Jose.',
      'Property taxes, Commercial Linkage Fees (~$5.20/sq. ft.), and energy reliability fees bring direct municipal revenue.',
    ],
    sourceLabel: 'The Santa Clara · San Jose Inside',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
];

export const STUDENT_OPINIONS: StudentOpinionCard[] = [
  {
    id: 'federalism',
    concept: 'AP Gov Concept · Federalism & Municipal Zoning Power',
    title: 'City Hall Proved Local Zoning Can Set Real Rules—Even If Critics Wanted More',
    stanceSummary:
      'The December 8 10–1 vote shows how municipal governments use zoning and fee authority to regulate AI infrastructure while national policy focuses on rapid expansion.',
    detail:
      'In our view, San Jose’s adopted requirements for 100% renewable energy, banned potable water cooling, and $50,101/MW reliability fees demonstrate the power of local government—though Councilmember Campos’s lone dissent highlights how hard it is to pause multi-billion-dollar investment once projects are queued.',
  },
  {
    id: 'linkage',
    concept: 'AP Gov Concept · Interest Groups & Competing Coalitions',
    title: '220 Public Comments Showed Democracy in Action Between Labor and Residents',
    stanceSummary:
      'The December 8 hearing illustrated classic pluralist politics: union labor and neighborhood/climate groups directly shaped the final ordinance in opposite ways.',
    detail:
      'Grassroots organizing by People Over Data Centers and Silicon Valley Youth Climate Action won the November 17 pause and forced stricter standards—while strong union turnout supporting prevailing-wage rules helped seal the 10–1 vote to lift the moratorium and let projects proceed.',
  },
  {
    id: 'tradeoffs',
    concept: 'AP Gov Concept · Policymaking & Ongoing Accountability',
    title: 'Passing an Ordinance Is Not the Finish Line—Enforcement Matters Most Now',
    stanceSummary:
      'With ~12 pending projects now moving forward under the Dec 8 rules, civic engagement cannot stop after a single City Council vote.',
    detail:
      'Residents and students must now use the expanded 1,500-foot public notice rule, inspect annual water and energy reliability reports, and hold developers accountable on noise and diesel limits project by project.',
  },
];

export const TARGET_AUDIENCES: TargetAudienceItem[] = [
  {
    id: 'households',
    group: 'San Jose Homeowners & Renters',
    whyTheyCare: 'Monthly utility bills, 24/7 facility noise, and diesel emissions near schools and homes.',
    hookMessage:
      'With the moratorium lifted on Dec 8, neighborhoods within 1,500 feet of proposed sites now receive mandatory notice to challenge project permits.',
  },
  {
    id: 'students',
    group: 'Students & Youth Climate Advocates',
    whyTheyCare: 'Daily AI users inheriting long-term climate, water, and energy infrastructure choices.',
    hookMessage:
      'Youth testimony helped push City Council to adopt 100% renewable power and recycled-water cooling mandates—now enforcement begins.',
  },
  {
    id: 'taxpayers',
    group: 'Local Taxpayers & Small Businesses',
    whyTheyCare: 'Municipal infrastructure budgets, grid reliability during heat waves, and housing offsets.',
    hookMessage:
      'San Jose’s newly enacted $50,101/MW Energy Reliability Fee and ~$5.20/sq. ft. linkage fee test whether fees actually cover grid strain.',
  },
  {
    id: 'workers',
    group: 'Tech Workers & Union Trades',
    whyTheyCare: 'Sustainable AI innovation paired with prevailing-wage union construction jobs.',
    hookMessage:
      'Adopted labor standards tie San Jose’s ~12 queued builds directly to prevailing wages, local hiring, and apprenticeship pipelines.',
  },
];

export const POLICY_PROPOSALS: PolicyProposal[] = [
  {
    id: 'carbon-neutral',
    number: '01',
    statusBadge: 'ADOPTED 10–1 · Dec 8, 2026',
    title: '100% Renewable Electricity & Diesel Backup Caps',
    shortSummary:
      'Adopted Dec 8 mandate requiring 20 MW+ data centers to source 100% renewable electricity, cap diesel backup use, and submit energy reliability reports.',
    mechanism:
      'Effective immediately under the urgency ordinance, qualifying facilities must use 100% renewable energy, comply with backup diesel restrictions (capped at 25% of power parameters under specified conditions), and meet a 55-decibel noise limit.',
    residentEffects:
      'Cuts direct greenhouse gas emissions from continuous AI computing and sets measurable acoustic and air-quality baselines around residential corridors.',
    tradeoffs:
      'Environmental advocates and Councilmember Campos warned that allowing ~12 queued facilities to advance at once still risks cumulative regional grid pressure and low-frequency noise.',
    sourceLabel: 'KQED · San Jose Inside',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'potable-water',
    number: '02',
    statusBadge: 'ADOPTED 10–1 · Dec 8, 2026',
    title: 'Ban Potable Water Cooling & Sewer Wastewater',
    shortSummary:
      'Adopted Dec 8 ban prohibiting drinking water for cooling; mandates 100% recycled ("purple pipe") water or low-water systems plus annual tracking.',
    mechanism:
      'New data centers cannot use municipal drinking water for server cooling and cannot discharge process wastewater directly into city sewers—requiring recycled water, closed-loop systems, or off-site hauling and treatment.',
    residentEffects:
      'Protects Santa Clara County drinking water supplies during dry seasons and forces transparent annual water reporting for every large energy campus.',
    tradeoffs:
      'Low-water or air-cooled cooling loops can consume additional peak electricity on hot summer days, reinforcing why energy grid expansion remains contested.',
    sourceLabel: 'City of San Jose · San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'impact-fees',
    number: '03',
    statusBadge: 'ADOPTED 10–1 · Dec 8, 2026',
    title: 'Energy Reliability Fees, Linkage Fees & Labor Rules',
    shortSummary:
      'Adopted Dec 8 financial and labor package enacting a $50,101/MW Energy Reliability Fee, ~$5.20/sq. ft. linkage fee, 1,500-ft notice, and union standards.',
    mechanism:
      'Large data centers must pay an Energy Reliability Fee of $50,101 per megawatt plus Commercial Linkage Fees (~$5.20/sq. ft.), uphold prevailing-wage and apprenticeship rules, and notify residents within 1,500 feet (up from 1,000 feet).',
    residentEffects:
      'Captures millions in dedicated fees to support grid reliability and housing while ensuring union construction wages and broader neighborhood hearing notices.',
    tradeoffs:
      'Neighborhood groups argue per-MW fees cannot compensate if household electricity rates rise or if cumulative impacts are only reviewed project-by-project.',
    sourceLabel: 'City of San Jose · The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
];

export const SOURCES: SourceCitation[] = [
  {
    id: 'kqed-dec8',
    outlet: 'KQED',
    category: 'News Reporting',
    title: 'San Jose Approves Data Center Standards, Bucking Moratorium Trend',
    description:
      'Coverage of the December 8, 2026 10–1 City Council vote adopting strict uniform standards immediately, Councilmember Pamela Campos’s sole dissent, and the lifting of the temporary pause.',
    url: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'sj-spotlight-dec8',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Adopts Development Standards for Data Centers',
    description:
      'Detailed local reporting on the December 8 Council vote, ~220 public comments, protest rallies at City Hall, and ongoing neighborhood and infrasound concerns.',
    url: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'city-sj-planning',
    outlet: 'City of San Jose',
    category: 'Official Government',
    title: 'Data Center and Other Large Energy-Use Projects (Adopted Standards)',
    description:
      'Official City of San Jose Planning Division resource detailing the adopted 20 MW+ Uniform Development Standards, $50,101/MW Energy Reliability Fee, ~$5.20/sq. ft. linkage fee, and water/noise mandates.',
    url: 'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'sj-inside-dec8',
    outlet: 'San Jose Inside',
    category: 'News Reporting',
    title: 'San Jose OKs Strict Rules on New Data Centers',
    description:
      'Breakdown of the enacted December 8 rules including the 55-decibel noise limit, 25% backup diesel cap, prohibition on potable water and sewer discharge, and labor standards.',
    url: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'santa-clara-dec8',
    outlet: 'The Santa Clara',
    category: 'Community & Campus Reporting',
    title: 'City of San Jose Passes New Datacenter Regulations',
    description:
      'On-the-ground coverage of the December 8 hearing contrasting labor union support, Campos’s failed 45-day moratorium memo, and People Over Data Centers protests.',
    url: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'sj-spotlight-nov17',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Enacts Temporary Data Center Moratorium (Nov 17, 2026)',
    description:
      'Earlier investigative reporting documenting the unanimous November 17 emergency moratorium affecting ~12 pending projects and Alviso community pushback.',
    url: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
];
