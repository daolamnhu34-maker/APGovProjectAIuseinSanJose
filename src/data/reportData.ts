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
      {id: 'brief', label: 'The Conflict and Dec 8 Outcome'},
      {id: 'map', label: 'San Jose Locations Guide'},
      {id: 'timeline', label: 'Interactive Council Timeline'},
      {id: 'comparison', label: 'Grid vs. Community'},
    ],
  },
  {
    id: 'hidden-costs',
    label: 'Hidden Costs',
    chapterNumber: '02',
    subtitle: 'Energy Dashboard and Environmental Impact',
    subSections: [
      {id: 'energy-dashboard', label: 'Energy and Megawatt Dashboard'},
      {id: 'explorer', label: 'Environmental Impact (4 Pillars)'},
      {id: 'gallery', label: 'Actual Infrastructure Photos'},
    ],
  },
  {
    id: 'community',
    label: 'Community',
    chapterNumber: '03',
    subtitle: 'Community Perspectives and Poll',
    subSections: [
      {id: 'perspectives', label: 'Residents, Officials and Business'},
      {id: 'student-take', label: 'My Personal Opinion'},
      {id: 'opinions', label: 'Informal Poll and Visitor Views'},
    ],
  },
  {
    id: 'policy',
    label: 'Policy',
    chapterNumber: '04',
    subtitle: 'Government Response and Adopted Standards',
    subSections: [
      {id: 'standards', label: 'Adopted Rules vs. Rejected Pause'},
      {id: 'local-gov', label: 'Local Government Role and Oversight'},
    ],
  },
  {
    id: 'take-action',
    label: 'Take Action',
    chapterNumber: '05',
    subtitle: 'Civic Engagement and Representative Outreach',
    subSections: [
      {id: 'outreach', label: 'Council Resources and Oversight'},
      {id: 'letter', label: 'Against or For? Write a Letter'},
    ],
  },
  {
    id: 'sources',
    label: 'Sources',
    chapterNumber: '06',
    subtitle: 'Sources and Further Reading',
  },
];

export interface DocumentedProject {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  operator: string;
  capacityLabel: string;
  statusType: 'Pipeline under New Rules' | 'Under Construction' | 'Grid Hub';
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
    neighborhood: 'Alviso and North San Jose',
    address: '5079 and 5087 Disk Drive, San Jose, CA',
    operator: 'Google (filed as a large energy research and development facility)',
    capacityLabel: 'Up to 250 MW reported',
    statusType: 'Pipeline under New Rules',
    summary:
      'Roughly 483,000 sq. ft. campus proposal that sparked community pushback and the Nov 17 moratorium; now eligible to proceed under San Jose’s Dec 8 uniform standards.',
    contextDetail:
      'Neighbors raised concerns that the project could advance before environmental rules were finalized. With the Dec 8 vote of 10 to 1 lifting the pause, projects in the pipeline must meet the newly adopted energy, water, noise, and fee standards.',
    mapX: 35,
    mapY: 22,
    sourceName: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'microsoft-alviso',
    name: 'Microsoft Alviso Campus',
    neighborhood: 'Alviso and North San Jose',
    address: '1657 Alviso Milpitas Road, San Jose, CA',
    operator: 'Microsoft',
    capacityLabel: '48 MW initial critical load and 99 MW max load',
    statusType: 'Under Construction',
    summary:
      'Two single story buildings spanning nearly 397,000 sq. ft. on roughly 64.5 acres, including an onsite 115 kV substation tied to PG&E’s Los Esteros Substation.',
    contextDetail:
      'Reviewed through the California Energy Commission (CEC), the campus broke ground in June 2026 with completion targeted for 2028 and illustrates the scale of North San Jose’s electrical buildout.',
    mapX: 52,
    mapY: 18,
    sourceName: 'California Energy Commission and San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'los-esteros-hub',
    name: 'Los Esteros Substation Corridor',
    neighborhood: 'North San Jose',
    address: 'North San Jose Transmission Corridor',
    operator: 'PG&E Grid Infrastructure',
    capacityLabel: 'Up to 2,000 MW utility supply plans',
    statusType: 'Grid Hub',
    summary:
      'Key high voltage substation corridor feeding North San Jose industrial campuses and planned data center expansions.',
    contextDetail:
      'Reporting by The Santa Clara and San José Spotlight notes PG&E agreements and planned transmission lines targeting up to 2,000 MW of added South Bay capacity, surpassing San Jose’s typical peak city demand of 1,000 to 1,200 MW.',
    mapX: 64,
    mapY: 26,
    sourceName: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'downtown-first-st',
    name: '150 S. First Street Facility (Paseo)',
    neighborhood: 'Downtown San Jose',
    address: '150 S. 1st Street, San Jose, CA',
    operator: 'Commercial Colocation and Downtown Expansion Proposal',
    capacityLabel: 'Downtown Data Center Expansion',
    statusType: 'Pipeline under New Rules',
    summary:
      'Downtown San Jose data center modernization and expansion proposal with ground floor retail, subject to San Jose’s updated Dec 8 uniform development standards.',
    contextDetail:
      'Alongside North San Jose campuses, downtown applications are part of the roughly 12 active projects whose planning path reopened once City Council voted 10 to 1 on December 8.',
    mapX: 51,
    mapY: 54,
    sourceName: 'City of San Jose Planning',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'harry-road-ibm',
    name: 'Former IBM Almaden Campus (650 Harry Rd)',
    neighborhood: 'South San Jose (District 10)',
    address: '650 Harry Road, San Jose, CA',
    operator: 'Blackstart Digital (Site Acquisition Agreement)',
    capacityLabel: '35 Acre Industrial Parcel and 25 MW Legacy Substation',
    statusType: 'Pipeline under New Rules',
    summary:
      'Former 600 acre IBM Almaden Research Center site in District 10 where City Council voted 9 to 2 in August 2026 to rezone 35 acres as industrial park and 565 acres as open space.',
    contextDetail:
      'Even though District 10 Councilmember George Casey described the August rezoning as aligning with the city General Plan, residents raised alarms about potential data center expansion near sensitive habitat while District 2 Councilmember Pamela Campos later urged a citywide 45 day moratorium on Dec 8.',
    mapX: 59,
    mapY: 82,
    sourceName: 'KQED and San José Spotlight',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
];

export interface EnergyBenchmark {
  id: string;
  label: string;
  megawatts: number;
  displayValue: string;
  category: 'Threshold' | 'Single Project' | 'City Baseline' | 'Pipeline and Grid Plan';
  note: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const ENERGY_BENCHMARKS: EnergyBenchmark[] = [
  {
    id: 'threshold',
    label: 'City Uniform Standards Threshold',
    megawatts: 10,
    displayValue: '10 MW or greater',
    category: 'Threshold',
    note: 'Minimum power demand triggering San Jose’s adopted December 8 Uniform Development Standards, lowered from an earlier 20 MW draft.',
    sourceLabel: 'San Jose Inside and San José Spotlight',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'ms-it',
    label: 'Microsoft Alviso (Initial Critical Capacity)',
    megawatts: 48,
    displayValue: '48 MW',
    category: 'Single Project',
    note: 'Initial critical IT server power rating (distinct from the campus’s 99 MW maximum engineered electrical load).',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://www.energy.ca.gov/',
  },
  {
    id: 'ms-max',
    label: 'Microsoft Alviso (Max Electrical Load)',
    megawatts: 99,
    displayValue: '99 MW',
    category: 'Single Project',
    note: 'Maximum electrical capacity engineered for cooling, support gear, and IT load combined (around 77 MW estimated operational load).',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://www.energy.ca.gov/',
  },
  {
    id: 'google-disk',
    label: 'Disk Drive Proposal (Alviso)',
    megawatts: 250,
    displayValue: '250 MW',
    category: 'Single Project',
    note: 'Reported substation demand equivalent to roughly 250,000 residential households.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'city-peak',
    label: 'Entire City of San Jose Peak',
    megawatts: 1100,
    displayValue: '1,000 to 1,200 MW',
    category: 'City Baseline',
    note: 'Typical peak electricity demand across the entire City of San Jose.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'pge-supply',
    label: 'PG&E Planned South Bay Data Center Supply',
    megawatts: 2000,
    displayValue: '2,000 MW',
    category: 'Pipeline and Grid Plan',
    note: 'Planned regional transmission expansion capacity by 2028 discussed for San Jose large load growth.',
    sourceLabel: 'The Santa Clara and San José Spotlight',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
];

export interface TimelineEvent {
  id: string;
  date: string;
  phase: string;
  statusTag: 'Context' | 'Enacted' | 'Approved 10 to 1';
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
  statusBadge: 'ADOPTED 10 to 1 · Dec 8, 2026';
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
  category: 'News Reporting' | 'Official Government' | 'Community and Campus Reporting';
  title: string;
  description: string;
  url: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'surge',
    date: '2025 to Fall 2026',
    phase: 'Infrastructure Surge',
    statusTag: 'Context',
    title: 'Roughly a Dozen Data Center Proposals Enter City Pipeline',
    summary:
      'Driven by generative AI computing demand, developers filed applications for major data centers across San Jose, including large proposals in North San Jose and Alviso.',
    detail:
      'As facilities seeking 10 megawatts or more of continuous electricity entered review, residents and neighborhood advocates questioned whether existing zoning rules adequately addressed cumulative grid load, water use, and backup diesel emissions.',
    sourceLabel: 'San José Spotlight',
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
      'Community members raised alarms after learning that a pending Google project on Disk Drive in Alviso could advance under older land use rules before updated citywide environmental standards were finalized. Advocates called for cumulative impact studies rather than project by project approvals.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'moratorium',
    date: 'November 17, 2026',
    phase: 'Emergency Council Pause',
    statusTag: 'Enacted',
    title: 'City Council Unanimously Enacts Three Week Temporary Moratorium',
    summary:
      'Mayor Matt Mahan and Councilmembers Campos, Cohen, Ortiz, and Candelas enacted an emergency pause halting land use approvals for data centers and large energy users.',
    detail:
      'The unanimous vote paused approvals for roughly 12 pending applications, closing a procedural window so active proposals could not bypass upcoming environmental, grid, and community benefit rules.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'dec8-vote',
    date: 'December 8, 2026',
    phase: '10 to 1 Council Approval',
    statusTag: 'Approved 10 to 1',
    title: 'Council Votes 10 to 1 to Adopt Uniform Standards and Lift Moratorium',
    summary:
      'After roughly 220 public comments, City Council voted 10 to 1 to adopt strict Uniform Development Standards effective immediately, lifting the Nov 17 pause for roughly 12 queued projects.',
    detail:
      'District 2 Councilmember Pamela Campos cast the sole dissenting vote after her memo proposing a 45 day moratorium extension failed to win majority support. The adopted rules mandate 100% renewable electricity, 100% recycled or low water cooling, a 55 dB noise cap, 1,500 foot notice, prevailing wages, and $50,101 per MW energy reliability fees.',
    sourceLabel: 'KQED and San José Spotlight',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
];

export const HIDDEN_COSTS: HiddenCostItem[] = [
  {
    id: 'energy',
    title: 'ENERGY CONSUMPTION',
    shortLabel: 'Power Grid and Rates',
    headline: 'High Density AI Racks Demand Continuous Utility Scale Load',
    summary:
      'AI clusters operate around the clock, requiring substation upgrades that place heavy demand on San Jose’s electrical grid.',
    visualSteps: [
      {step: '1. Continuous Demand', detail: 'Facilities rated 10 MW to 250 MW draw steady power 24/7.'},
      {step: '2. Substation Upgrades', detail: 'High voltage lines and substations expand to feed campuses.'},
      {step: '3. Dec 8 Energy Rules', detail: 'Adopted standards require 100% renewable energy and $50,101 per MW fees.'},
    ],
    verifiedContext:
      'San Jose’s adopted uniform standards cover data centers and large energy projects drawing 10 megawatts (MW) or more. With proposals like the 250 MW Disk Drive campus and broader regional expansion plans reaching 2,000 MW, industrial demand rivals San Jose’s entire peak city demand of 1,000 to 1,200 MW.',
    communityImpact:
      'Residents worry rapid industrial load growth could still strain regional reliability during peak heat events and raise household utility bills despite the new city ordinance.',
    policyConnection:
      'Under the December 8 ordinance, qualifying facilities of 10 MW or more must source 100% renewable electricity, complete energy audits, and pay an Energy Reliability Fee of $50,101 per MW.',
    keyMetricLabel: 'Adopted Threshold',
    keyMetricValue: '10 MW or greater · 100% Clean',
    imageSrc: './src/assets/real/datacenter_servers.jpg',
    imageAlt: 'Actual server racks inside a data center facility',
    imageCaption:
      'Actual data center server room infrastructure requiring uninterrupted electrical distribution (Carl Lender, Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'San Jose Inside and The Santa Clara',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'noise',
    title: 'NOISE POLLUTION',
    shortLabel: '24/7 Mechanical Hum',
    headline: 'Industrial Cooling Fans and Transformers Run Day and Night',
    summary:
      'Exterior chillers, condenser fans, and high voltage transformers create continuous ambient sound and low frequency vibrations.',
    visualSteps: [
      {step: '1. Cooling Arrays', detail: 'Dozens of rooftop fans and chillers run without pause.'},
      {step: '2. Low Frequency Hum', detail: 'Transformer vibration and infrasound travel across flat baylands.'},
      {step: '3. Dec 8 Noise Cap', detail: 'Adopted ordinance enforces a 55 decibel limit and sound dampeners.'},
    ],
    verifiedContext:
      'Community groups, residents near Alviso, and local advocates warned about continuous mechanical noise and low frequency infrasound, arguing a standard 55 decibel cap may still miss low frequency vibration.',
    communityImpact:
      'Even when facilities sit in industrial zones, steady nighttime hum and transformer vibration can travel across flat baylands and disrupt sleep or outdoor quality of life.',
    policyConnection:
      'San Jose’s adopted December 8 standards impose a 55 decibel noise limit at property lines near homes, require sound dampening technology and monitoring, and expand neighbor notification radii from 1,000 to 1,500 feet.',
    keyMetricLabel: 'Adopted Noise Limit',
    keyMetricValue: '55 dB Cap · 24/7',
    imageSrc: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Actual aerial photograph of a data center rooftop with cooling fans and backup generators',
    imageCaption:
      'Actual data center rooftop packed with rows of mechanical chiller fans and standby generators (Rsparks3, Wikimedia Commons, CC0).',
    sourceLabel: 'KQED and San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'air',
    title: 'AIR POLLUTION',
    shortLabel: 'Backup Generators',
    headline: 'Diesel Backup Fleets Raise Local Emissions Concerns',
    summary:
      'To guarantee uptime during power outages, major campuses install fleets of backup generators that undergo periodic testing.',
    visualSteps: [
      {step: '1. Outage Redundancy', detail: 'Facilities install rows of Tier 4 diesel or clean fuel backup generators.'},
      {step: '2. Routine Testing', detail: 'Periodic engine runs emit particulates and nitrogen oxides.'},
      {step: '3. Dec 8 Generator Cap', detail: 'Adopted standards cap routine testing at 25 hours per year.'},
    ],
    verifiedContext:
      'Health advocates raised alarms over diesel particulate matter and nitrogen oxide emissions near homes and schools. San Jose’s adopted rules require cleaner Tier 4 engines and cap routine testing and maintenance at 25 hours per generator per year (half of the 50 hours typically allowed under regional and state air rules), permitting other operation only during grid outages.',
    communityImpact:
      'Nearby families, especially in communities already near highways and industrial corridors, fear cumulative air quality impacts on children and older adults.',
    policyConnection:
      'The December 8 ordinance restricts backup diesel testing to 25 hours per year on weekdays, mandates air quality mitigations, and requires expanded 1,500 foot public notice.',
    keyMetricLabel: 'Backup Testing Cap',
    keyMetricValue: '25 Hours per Year',
    imageSrc: './src/assets/real/industrial_standby_generator.jpg',
    imageAlt: 'Actual heavy industrial standby diesel backup generator being installed',
    imageCaption:
      'Actual industrial standby diesel generator installation; large facilities deploy fleets of these units for outage backup (PEO ACWA, Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl: 'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'water',
    title: 'WATER CONSUMPTION',
    shortLabel: 'Cooling and Supply',
    headline: 'Evaporative Cooling Competes with Drought Sensitive Reserves',
    summary:
      'High powered AI chips generate intense heat, traditionally dissipated through evaporative cooling towers that consume water.',
    visualSteps: [
      {step: '1. Thermal Heat Load', detail: 'Dense GPU racks require constant liquid or air heat removal.'},
      {step: '2. Wastewater Rules', detail: 'Process wastewater cannot flow straight into city sewers.'},
      {step: '3. Dec 8 Water Ban', detail: 'Adopted standards ban potable water and mandate recycled or low water.'},
    ],
    verifiedContext:
      'In response to resident worries over Santa Clara County’s drought resilience, San Jose’s December 8 ordinance bans using potable drinking water for cooling, requires 100% recycled water or closed loop low water systems, and prohibits direct sewer discharge of process wastewater.',
    communityImpact:
      'Residents living in a drought prone region question dedicating massive industrial cooling infrastructure as multiple facilities build out across North and South San Jose.',
    policyConnection:
      'Adopted December 8 rules ban drinking water cooling, enforce periodic water audits and tracking, and require off site hauling or treatment of process wastewater.',
    keyMetricLabel: 'Potable Water Rule',
    keyMetricValue: 'Banned · Dec 8',
    imageSrc: './src/assets/real/datacenter_cooling.jpg',
    imageAlt: 'Actual industrial data center rooftop cooling towers',
    imageCaption:
      'Actual rooftop data center cooling tower array used to reject continuous server heat (Rsparks3, Wikimedia Commons, CC0).',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
];

export const STAKEHOLDER_PERSPECTIVES: StakeholderPerspective[] = [
  {
    id: 'residents',
    group: 'Neighborhood Residents',
    roleDescription: 'Alviso, North San Jose and South San Jose Families',
    corePriority: 'Health, Utility Bills and Cumulative Review',
    summary:
      'Residents packed City Hall on December 8, contributing to roughly 220 public comments and arguing that lifting the temporary pause after three weeks overlooks cumulative impacts on utility bills, noise, and health.',
    keyPoints: [
      'Concerns that grid expansion for roughly 12 queued projects could contribute to higher household electricity bills.',
      'Criticism that a 55 dB threshold fails to capture low frequency infrasound vibration near Alviso homes.',
      'Ongoing demand for cumulative neighborhood health studies before individual projects receive permits under the new rules.',
    ],
    sourceLabel: 'The Santa Clara and San José Spotlight',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'advocates',
    group: 'Environmental Organizations',
    roleDescription: 'People Over Data Centers · Climate Coalitions · CM Campos',
    corePriority: '45 Day Extension and Stronger Protections',
    summary:
      'Environmental organizers and District 2 Councilmember Pamela Campos urged Council on December 8 to adopt a 45 day moratorium extension instead of lifting the freeze, leading to Campos casting the lone dissenting vote (10 to 1).',
    keyPoints: [
      'Pushed unsuccessfully on December 8 for a 45 day pause to complete deeper cumulative environmental impact reviews.',
      'Warned that reopening the pipeline for over 10 facilities concentrates burdens on frontline neighborhoods.',
      'Continue organizing to track project level compliance, backup generator limits, and enforcement under the new ordinance.',
    ],
    sourceLabel: 'KQED and The Santa Clara',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'council',
    group: 'San Jose City Officials',
    roleDescription: 'Mayor Matt Mahan and 10 Member Council Majority',
    corePriority: 'Strictest National Guardrails Without Blocking Growth',
    summary:
      'On December 8, Mayor Mahan and a 10 to 1 Council majority rejected extending the moratorium, adopting uniform standards immediately that they described as among the toughest data center rules in the nation.',
    keyPoints: [
      'Voted 10 to 1 (with Campos dissenting) to adopt binding renewable energy, recycled water, noise, and notice rules immediately.',
      'Reopened the permitting pathway for roughly 12 queued projects rather than imposing a prolonged freeze.',
      'Enacted $50,101 per MW energy reliability fees and $5.20 per sq. ft. commercial linkage fees to fund grid upgrades and housing.',
    ],
    sourceLabel: 'City of San Jose and KQED',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'industry',
    group: 'Businesses and Skilled Trades',
    roleDescription: 'Digital Infrastructure Developers, Tech Employers and Union Labor',
    corePriority: 'Union Jobs, Prevailing Wages and Clear Standards',
    summary:
      'Labor union members turned out strongly at the December 8 hearing alongside business associations to back the new uniform standards, citing prevailing wage rules and apprenticeship pipelines.',
    keyPoints: [
      'Strong union turnout supported adopting the rules immediately because they mandate prevailing wages, local hire, and apprenticeships.',
      'Clear uniform rules avoid an extended moratorium that industry groups warned could push facilities outside San Jose.',
      'Property taxes, $5.20 per sq. ft. commercial linkage fees, and energy reliability fees bring direct city revenue.',
    ],
    sourceLabel: 'The Santa Clara and San Jose Inside',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
];

export const STUDENT_OPINIONS: StudentOpinionCard[] = [
  {
    id: 'factions',
    concept: 'AP Gov Concept · Interest Groups and Factions',
    title: 'Competing Factions Shaped Every Part of the City Council Debate',
    stanceSummary:
      'Just as James Madison described factions in Federalist No. 10, the December 8 hearing showed how organized interest groups compete directly to influence local lawmakers.',
    detail:
      'Grassroots coalitions like People Over Data Centers and Silicon Valley Youth Climate Action pushed for public health safeguards and a 45 day moratorium, while union trades such as UA Local 393 and IBEW 332 alongside tech industry groups lobbied for immediate standards and construction jobs. KQED even reported 264 lobbyist contacts with city officials over data centers during the second half of 2026.',
  },
  {
    id: 'branches',
    concept: 'AP Gov Concept · Branches of Government and Federalism',
    title: 'Local Legislative, Executive, and State Bodies Share Authority',
    stanceSummary:
      'I learned that local policymaking involves clear separation of powers across branches of government and coordination with California state agencies.',
    detail:
      'The San Jose City Council acted as the legislative branch by passing zoning ordinances and fee rules on December 8. Mayor Matt Mahan helped set the agenda, while executive city departments including the Planning Division, Code Enforcement, and San José Clean Energy enforce permits and audits. State agencies like the California Energy Commission and courts provide added oversight.',
  },
  {
    id: 'policy',
    concept: 'AP Gov Concept · Public Policy and Accountability',
    title: 'Public Policy Does Not End After One City Council Vote',
    stanceSummary:
      'Studying the shift from the November 17 pause to the December 8 ordinance showed me that creating public policy is an ongoing cycle of compromise and enforcement.',
    detail:
      'Even after Council voted 10 to 1 to lift the temporary freeze, roughly 12 queued projects must still clear individual planning reviews, energy audits, and noise monitoring. Whether those public policies truly protect neighborhoods depends on strict public enforcement.',
  },
];

export const TARGET_AUDIENCES: TargetAudienceItem[] = [
  {
    id: 'households',
    group: 'San Jose Homeowners and Renters',
    whyTheyCare: 'Monthly utility bills, 24/7 facility noise, and diesel emissions near schools and homes.',
    hookMessage:
      'With the moratorium lifted on Dec 8, neighbors within 1,500 feet of proposed sites now receive mandatory notice to follow project permits.',
  },
  {
    id: 'students',
    group: 'Students and Youth Climate Advocates',
    whyTheyCare: 'Daily AI users inheriting long term climate, water, and energy infrastructure choices.',
    hookMessage:
      'Youth testimony helped push City Council to adopt 100% renewable power and recycled water cooling mandates, and now oversight begins.',
  },
  {
    id: 'taxpayers',
    group: 'Local Taxpayers and Small Businesses',
    whyTheyCare: 'Local infrastructure budgets, grid reliability during heat waves, and housing offsets.',
    hookMessage:
      'San Jose’s newly enacted $50,101 per MW Energy Reliability Fee and $5.20 per sq. ft. linkage fee test whether fees actually cover grid strain.',
  },
  {
    id: 'workers',
    group: 'Tech Workers and Union Trades',
    whyTheyCare: 'Sustainable AI innovation paired with prevailing wage union construction jobs.',
    hookMessage:
      'Adopted labor standards tie San Jose’s roughly 12 queued builds directly to prevailing wages, local hiring, and apprenticeship pipelines.',
  },
];

export const POLICY_PROPOSALS: PolicyProposal[] = [
  {
    id: 'carbon-neutral',
    number: '01',
    statusBadge: 'ADOPTED 10 to 1 · Dec 8, 2026',
    title: '100% Renewable Electricity and Backup Generator Caps',
    shortSummary:
      'Adopted Dec 8 mandate requiring data centers of 10 MW or more to use 100% renewable electricity, cap diesel testing at 25 hours per year, and meet noise limits.',
    mechanism:
      'Effective immediately under the urgency ordinance, qualifying facilities must source 100% renewable electricity, limit routine Tier 4 diesel generator testing to 25 hours per generator per year on weekdays, and meet a 55 decibel noise limit near homes.',
    residentEffects:
      'Cuts direct greenhouse gas emissions from continuous AI computing and sets measurable acoustic and air quality baselines around residential corridors.',
    tradeoffs:
      'Environmental advocates and Councilmember Campos warned that allowing roughly 12 queued facilities to advance via individual permits still risks cumulative regional grid pressure and low frequency noise.',
    sourceLabel: 'KQED and San Jose Inside',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'potable-water',
    number: '02',
    statusBadge: 'ADOPTED 10 to 1 · Dec 8, 2026',
    title: 'Ban Potable Water Cooling and Sewer Wastewater',
    shortSummary:
      'Adopted Dec 8 ban prohibiting drinking water for cooling; mandates 100% recycled water or low water closed loop systems plus periodic tracking.',
    mechanism:
      'New data centers cannot use city drinking water for open loop cooling and cannot discharge process wastewater directly into city sewers, requiring recycled water, closed loop systems, or off site hauling and treatment.',
    residentEffects:
      'Protects Santa Clara County drinking water supplies during dry seasons and forces regular water audits for every large energy campus.',
    tradeoffs:
      'Low water or air cooled systems can consume additional peak electricity on hot summer days, reinforcing why energy grid expansion remains contested.',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'impact-fees',
    number: '03',
    statusBadge: 'ADOPTED 10 to 1 · Dec 8, 2026',
    title: 'Energy Reliability Fees, Linkage Fees and Labor Rules',
    shortSummary:
      'Adopted Dec 8 financial and labor package enacting a $50,101 per MW Energy Reliability Fee, $5.20 per sq. ft. linkage fee, 1,500 foot notice, and union rules.',
    mechanism:
      'Large data centers must pay an Energy Reliability Fee of $50,101 per megawatt plus Commercial Linkage Fees of $5.20 per sq. ft., uphold prevailing wage and skilled workforce rules, and notify neighbors within 1,500 feet (up from 1,000 feet).',
    residentEffects:
      'Captures millions in dedicated fees to support grid reliability and affordable housing while ensuring union construction wages and broader neighborhood hearing notices.',
    tradeoffs:
      'Neighborhood groups argue per MW fees cannot compensate if household electricity rates rise or if cumulative impacts are only reviewed project by project.',
    sourceLabel: 'City of San Jose and The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
];

export const SOURCES: SourceCitation[] = [
  {
    id: 'city-sj-planning',
    outlet: 'City of San Jose',
    category: 'Official Government',
    title: 'Data Center and Other Large Energy Use Projects (Adopted Standards)',
    description:
      'Primary City of San Jose Planning Division portal detailing the adopted Uniform Development Standards, Energy Reliability Fee, commercial linkage fees, water bans, and backup generator limits.',
    url: 'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'cec-primary',
    outlet: 'California Energy Commission',
    category: 'Official Government',
    title: 'California Energy Commission Licensing and Facility Filings',
    description:
      'Official California state energy agency overseeing licensing and electrical capacity filings such as Microsoft’s Alviso campus (48 MW initial critical capacity and 99 MW max load).',
    url: 'https://www.energy.ca.gov/',
  },
  {
    id: 'kqed-dec8',
    outlet: 'KQED',
    category: 'News Reporting',
    title: 'San Jose Approves Data Center Standards, Bucking Moratorium Trend',
    description:
      'Coverage of the December 8, 2026 vote of 10 to 1 adopting strict uniform standards immediately, Councilmember Pamela Campos’s sole dissent, and 264 lobbyist contacts in late 2026.',
    url: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'sj-spotlight-dec8',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Adopts Development Standards for Data Centers',
    description:
      'Reporting on the December 8 Council vote covering projects of 10 MW or more, rally protests at City Hall, union turnout, and ongoing neighborhood and infrasound concerns.',
    url: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'sj-inside-dec8',
    outlet: 'San Jose Inside',
    category: 'News Reporting',
    title: 'San Jose OKs Strict Rules on New Data Centers',
    description:
      'Breakdown of the enacted December 8 rules including the 10 MW threshold lowered from 20 MW, 55 decibel noise limit, prohibition on drinking water and sewer discharge, and labor rules.',
    url: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'santa-clara-dec8',
    outlet: 'The Santa Clara',
    category: 'Community and Campus Reporting',
    title: 'City of San Jose Passes New Datacenter Regulations',
    description:
      'On the ground coverage of the December 8 hearing contrasting roughly 220 public comments, labor union support, Campos’s 45 day moratorium memo, and People Over Data Centers protests.',
    url: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'sj-spotlight-nov17',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Enacts Temporary Data Center Moratorium (Nov 17, 2026)',
    description:
      'Investigative reporting documenting the unanimous November 17 emergency moratorium affecting roughly 12 pending projects and the 250 MW Disk Drive proposal in Alviso.',
    url: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
];
