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
    subtitle: 'What Happened in San Jose',
    subSections: [
      {id: 'brief', label: 'The Dec 8 Vote'},
      {id: 'map', label: 'San Jose Sites'},
      {id: 'timeline', label: 'Timeline'},
      {id: 'comparison', label: 'Grid vs. Neighborhoods'},
    ],
  },
  {
    id: 'hidden-costs',
    label: 'Hidden Costs',
    chapterNumber: '02',
    subtitle: 'Power, Water, Noise, and Air',
    subSections: [
      {id: 'energy-dashboard', label: 'Power Numbers'},
      {id: 'explorer', label: 'Four Big Impacts'},
      {id: 'gallery', label: 'Site Photos'},
    ],
  },
  {
    id: 'community',
    label: 'Community',
    chapterNumber: '03',
    subtitle: 'What People Think and My Personal Opinion',
    subSections: [
      {id: 'perspectives', label: 'Four Main Groups'},
      {id: 'student-take', label: 'My Personal Opinion'},
    ],
  },
  {
    id: 'policy',
    label: 'Policy',
    chapterNumber: '04',
    subtitle: 'The New Rules and Who Decides',
    subSections: [
      {id: 'standards', label: 'What Passed vs. What Failed'},
      {id: 'local-gov', label: 'How Local Government Works'},
    ],
  },
  {
    id: 'take-action',
    label: 'Take Action',
    chapterNumber: '05',
    subtitle: 'How Residents Can Get Involved',
    subSections: [
      {id: 'outreach', label: 'Ways to Speak Up'},
      {id: 'letter', label: 'Write a Letter'},
    ],
  },
  {
    id: 'sources',
    label: 'Sources',
    chapterNumber: '06',
    subtitle: 'Where These Facts Come From',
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
      'This proposed 483,000 sq. ft. campus helped spark the Nov 17 pause. After the Dec 8 vote, it can move forward if it meets the new city rules.',
    contextDetail:
      'Neighbors worried this project would pass before environmental rules were ready. Now that the City Council voted 10 to 1 to lift the freeze, projects in line must follow the new energy, water, noise, and fee rules.',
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
    capacityLabel: '48 MW initial server load and 99 MW max load',
    statusType: 'Under Construction',
    summary:
      'Two single story buildings covering nearly 397,000 sq. ft. on 64.5 acres. It includes its own 115 kV substation tied into PG&E’s Los Esteros Substation.',
    contextDetail:
      'Reviewed by the California Energy Commission, this campus broke ground in June 2026 and aims to finish by 2028. It shows how much power North San Jose’s data centers need.',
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
    capacityLabel: 'Up to 2,000 MW planned utility supply',
    statusType: 'Grid Hub',
    summary:
      'A major power hub that feeds North San Jose industrial sites and planned data center expansions.',
    contextDetail:
      'Local news reports note PG&E plans to add up to 2,000 MW of power capacity in the South Bay. That is more than the entire city of San Jose uses at peak times (1,000 to 1,200 MW).',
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
    operator: 'Commercial Colocation and Downtown Expansion',
    capacityLabel: 'Downtown Data Center Expansion',
    statusType: 'Pipeline under New Rules',
    summary:
      'A downtown data center upgrade and expansion with ground floor shops. It now falls under San Jose’s Dec 8 rules.',
    contextDetail:
      'Like the North San Jose campuses, this project is one of roughly 12 proposals that moved back into review after the Council voted 10 to 1 on December 8.',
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
    operator: 'Blackstart Digital (Site Purchase Agreement)',
    capacityLabel: '35 Acre Industrial Lot and 25 MW Older Substation',
    statusType: 'Pipeline under New Rules',
    summary:
      'Part of the old 600 acre IBM site in District 10. In August 2026, the City Council voted 9 to 2 to zone 35 acres as industrial park and 565 acres as open space.',
    contextDetail:
      'District 10 Councilmember George Casey said the August rezoning matched the city General Plan. Nearby residents still worried about data centers near wildlife, and District 2 Councilmember Pamela Campos later pushed for a 45 day pause on Dec 8.',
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
    label: 'City Rules Cutoff',
    megawatts: 10,
    displayValue: '10 MW or greater',
    category: 'Threshold',
    note: 'Any data center needing 10 MW or more must follow San Jose’s Dec 8 rules. The city lowered this cutoff from 20 MW.',
    sourceLabel: 'San Jose Inside and San José Spotlight',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'ms-it',
    label: 'Microsoft Alviso (Starting Server Load)',
    megawatts: 48,
    displayValue: '48 MW',
    category: 'Single Project',
    note: 'Power going just to computer servers at first. That number is separate from the 99 MW max power limit for the whole site.',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://www.energy.ca.gov/',
  },
  {
    id: 'ms-max',
    label: 'Microsoft Alviso (Max Site Power)',
    megawatts: 99,
    displayValue: '99 MW',
    category: 'Single Project',
    note: 'Top power built for cooling gear and servers together. Expected real use is closer to 77 MW.',
    sourceLabel: 'CA Energy Commission',
    sourceUrl: 'https://www.energy.ca.gov/',
  },
  {
    id: 'google-disk',
    label: 'Disk Drive Proposal (Alviso)',
    megawatts: 250,
    displayValue: '250 MW',
    category: 'Single Project',
    note: 'Reported power request equal to roughly 250,000 homes.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'city-peak',
    label: 'All of San Jose at Peak Use',
    megawatts: 1100,
    displayValue: '1,000 to 1,200 MW',
    category: 'City Baseline',
    note: 'Typical peak power use for the entire City of San Jose combined.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'pge-supply',
    label: 'PG&E Planned South Bay Data Center Supply',
    megawatts: 2000,
    displayValue: '2,000 MW',
    category: 'Pipeline and Grid Plan',
    note: 'Added transmission capacity PG&E has discussed building by 2028 to keep up with large data center requests.',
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
  statusBadge: 'PASSED 10 to 1 · Dec 8, 2026';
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
    phase: 'More Projects Apply',
    statusTag: 'Context',
    title: 'About a Dozen Data Centers Apply to Build in San Jose',
    summary:
      'Tech companies and developers filed plans for massive AI data centers across San Jose, especially in North San Jose and Alviso.',
    detail:
      'When buildings asking for 10 megawatts or more entered city review, neighbors began asking if old zoning laws protected the grid, water supplies, and local air quality.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'pushback',
    date: 'Autumn 2026',
    phase: 'Residents Organize',
    statusTag: 'Context',
    title: 'Community Groups Pack City Hall',
    summary:
      'Groups like People Over Data Centers, Silicon Valley Youth Climate Action, and Mothers Out Front rallied and spoke at Council meetings.',
    detail:
      'Residents grew upset after learning a proposed Google site on Disk Drive in Alviso might clear permits under older rules before new city standards took effect. They asked the city to study the combined impact of all projects together.',
    sourceLabel: 'The Santa Clara',
    sourceUrl: 'https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/',
  },
  {
    id: 'moratorium',
    date: 'November 17, 2026',
    phase: 'Three Week Pause',
    statusTag: 'Enacted',
    title: 'City Council Votes Unanimously for a Three Week Freeze',
    summary:
      'Mayor Matt Mahan and Councilmembers Campos, Cohen, Ortiz, and Candelas backed an emergency pause on land use permits for large data centers.',
    detail:
      'The freeze put roughly 12 pending applications on hold so no project could slip past the upcoming city rules.',
    sourceLabel: 'San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
  {
    id: 'dec8-vote',
    date: 'December 8, 2026',
    phase: '10 to 1 Council Vote',
    statusTag: 'Approved 10 to 1',
    title: 'Council Passes New Rules 10 to 1 and Ends the Pause',
    summary:
      'After roughly 220 public comments, the City Council voted 10 to 1 to pass new development standards right away and reopen the pipeline for about 12 projects.',
    detail:
      'Councilmember Pamela Campos cast the only No vote after her push for a 45 day pause extension failed. The new rules require 100% renewable power, recycled or low water cooling, a 55 dB noise limit, 1,500 foot notice, union labor rules, and $50,101 per MW reliability fees.',
    sourceLabel: 'KQED and San José Spotlight',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
];

export const HIDDEN_COSTS: HiddenCostItem[] = [
  {
    id: 'energy',
    title: 'Power Use',
    shortLabel: 'Power Grid and Bills',
    headline: 'AI Servers Pull Heavy Power All Day and Night',
    summary:
      'Data centers never shut down. They need bigger substations and extra lines on San Jose’s electrical grid.',
    visualSteps: [
      {step: '1. Steady Demand', detail: 'Sites asking for 10 MW to 250 MW draw power around the clock.'},
      {step: '2. Bigger Substations', detail: 'PG&E has to expand high voltage lines and transformers.'},
      {step: '3. Dec 8 Power Rules', detail: 'New rules require 100% renewable power and $50,101 per MW fees.'},
    ],
    verifiedContext:
      'San Jose’s new rules apply to data centers using 10 megawatts (MW) or more. With projects like the 250 MW Disk Drive plan and regional utility talks reaching 2,000 MW, data center demand rivals the entire city’s peak electricity use of 1,000 to 1,200 MW.',
    communityImpact:
      'Neighbors worry that paying for new substations and wires will raise household electric bills and strain the grid during summer heat waves.',
    policyConnection:
      'Under the Dec 8 rules, projects of 10 MW or more must use 100% renewable electricity, run energy audits, and pay an Energy Reliability Fee of $50,101 per MW.',
    keyMetricLabel: 'Rule Cutoff',
    keyMetricValue: '10 MW or more · 100% Clean',
    imageSrc: './src/assets/real/datacenter_servers.jpg',
    imageAlt: 'Actual server racks inside a data center facility',
    imageCaption:
      'Server rows inside a data center that draw constant power (Carl Lender, Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'San Jose Inside and The Santa Clara',
    sourceUrl: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'noise',
    title: 'Noise',
    shortLabel: 'Constant Hum',
    headline: 'Cooling Fans and Transformers Never Turn Off',
    summary:
      'Outdoor chillers, rooftop fans, and big transformers create a steady hum and low rumble day and night.',
    visualSteps: [
      {step: '1. Fan Rows', detail: 'Rows of rooftop cooling fans run without stopping.'},
      {step: '2. Low Rumble', detail: 'Low frequency hum travels easily across flat baylands.'},
      {step: '3. Dec 8 Noise Cap', detail: 'The city set a 55 decibel limit and added sound barriers.'},
    ],
    verifiedContext:
      'Neighbors near Alviso warned city leaders that a standard 55 decibel rule measures regular loudness well, but still misses deep low frequency vibration.',
    communityImpact:
      'Even when a building sits inside an industrial area, steady nighttime hum can drift across open land and disrupt sleep in nearby homes.',
    policyConnection:
      'San Jose’s Dec 8 rules set a 55 decibel limit at property lines near homes, require sound dampening gear, and expand neighbor notice from 1,000 to 1,500 feet.',
    keyMetricLabel: 'Noise Cap',
    keyMetricValue: '55 dB Limit · 24/7',
    imageSrc: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Actual aerial photograph of a data center rooftop with cooling fans and backup generators',
    imageCaption:
      'Rooftop chillers and backup generators at a large data center (Rsparks3, Wikimedia Commons, CC0).',
    sourceLabel: 'KQED and San José Spotlight',
    sourceUrl: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'air',
    title: 'Air Quality',
    shortLabel: 'Backup Generators',
    headline: 'Diesel Backup Engines Add Exhaust Concerns',
    summary:
      'To stay online during blackouts, large data centers keep rows of diesel backup generators and test them regularly.',
    visualSteps: [
      {step: '1. Backup Fleets', detail: 'Buildings install dozens of Tier 4 diesel backup units.'},
      {step: '2. Engine Tests', detail: 'Test runs release diesel exhaust and nitrogen oxides.'},
      {step: '3. Dec 8 Testing Cap', detail: 'City rules cap test runs at 25 hours per year.'},
    ],
    verifiedContext:
      'Health advocates raised alarms about diesel exhaust near homes and schools. San Jose now requires cleaner Tier 4 engines and caps routine testing at 25 hours per generator per year, which is half the 50 hours typical under state air rules.',
    communityImpact:
      'Families living near busy highways worry that adding fleets of diesel generators adds even more pollution for kids and older adults.',
    policyConnection:
      'The Dec 8 rules limit backup generator tests to 25 hours a year on weekdays, require pollution controls, and send notice within 1,500 feet.',
    keyMetricLabel: 'Test Limit',
    keyMetricValue: '25 Hours per Year',
    imageSrc: './src/assets/real/industrial_standby_generator.jpg',
    imageAlt: 'Actual heavy industrial standby diesel backup generator being installed',
    imageCaption:
      'A heavy industrial backup generator like the units kept on site for power outages (PEO ACWA, Wikimedia Commons, CC BY 2.0).',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl: 'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'water',
    title: 'Water Use',
    shortLabel: 'Cooling and Supply',
    headline: 'Cooling Hot Chips in a Drought Prone Region',
    summary:
      'High density AI chips get very hot. Older cooling towers evaporate large amounts of water to cool them down.',
    visualSteps: [
      {step: '1. Intense Heat', detail: 'Packed server racks need nonstop liquid or air cooling.'},
      {step: '2. Wastewater Limits', detail: 'Industrial runoff cannot go straight into city sewers.'},
      {step: '3. Dec 8 Water Ban', detail: 'City rules ban drinking water and require recycled systems.'},
    ],
    verifiedContext:
      'To protect Santa Clara County’s water during dry years, San Jose banned using drinking water for cooling. New sites must use 100% recycled water or closed loop low water cooling, and cannot dump wastewater into city sewers.',
    communityImpact:
      'Because California faces regular droughts, residents questioned spending huge amounts of water to cool private servers.',
    policyConnection:
      'The Dec 8 rules ban potable drinking water cooling, require water tracking audits, and force sites to haul or treat process wastewater off site.',
    keyMetricLabel: 'Drinking Water Rule',
    keyMetricValue: 'Banned · Dec 8',
    imageSrc: './src/assets/real/datacenter_cooling.jpg',
    imageAlt: 'Actual industrial data center rooftop cooling towers',
    imageCaption:
      'Rooftop cooling towers built to pull heat away from server rooms (Rsparks3, Wikimedia Commons, CC0).',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
];

export const STAKEHOLDER_PERSPECTIVES: StakeholderPerspective[] = [
  {
    id: 'residents',
    group: 'Neighborhood Residents',
    roleDescription: 'Families in Alviso, North San Jose, and South San Jose',
    corePriority: 'Health, Utility Bills, and Full Impact Studies',
    summary:
      'Neighbors packed City Hall on Dec 8 and joined roughly 220 public comments. Many felt ending the freeze after three weeks ignored how a dozen projects together could raise power bills and affect health.',
    keyPoints: [
      'Worried that big grid upgrades for roughly 12 queued projects will raise household electric bills.',
      'Said a 55 dB limit does not stop low frequency vibration near Alviso homes.',
      'Asked for neighborhood wide health and grid studies before permits move forward.',
    ],
    sourceLabel: 'The Santa Clara and San José Spotlight',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'advocates',
    group: 'Environmental Groups',
    roleDescription: 'People Over Data Centers · Youth Climate Advocates · CM Campos',
    corePriority: '45 Day Pause and Tougher Limits',
    summary:
      'Climate organizers and Councilmember Pamela Campos pushed for a 45 day pause extension on Dec 8 instead of lifting the freeze. When that failed, Campos cast the sole No vote (10 to 1).',
    keyPoints: [
      'Pushed for 45 more days to study how multiple sites add up together.',
      'Warned that letting over 10 projects proceed hits frontline neighborhoods hardest.',
      'Now watch project permits closely to track diesel tests and rule enforcement.',
    ],
    sourceLabel: 'KQED and The Santa Clara',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'council',
    group: 'San Jose City Leaders',
    roleDescription: 'Mayor Matt Mahan and 10 Councilmembers',
    corePriority: 'Strong Guardrails Without Stopping Growth',
    summary:
      'On Dec 8, Mayor Mahan and a 10 to 1 majority voted down an extended pause and passed rules right away. They called the rules among the toughest data center laws in the country.',
    keyPoints: [
      'Voted 10 to 1 to mandate clean power, recycled water, noise limits, and wider notice.',
      'Reopened permitting for roughly 12 queued projects instead of keeping a longer freeze.',
      'Added a $50,101 per MW energy fee and $5.20 per sq. ft. housing linkage fee.',
    ],
    sourceLabel: 'City of San Jose and KQED',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'industry',
    group: 'Businesses and Union Workers',
    roleDescription: 'Data Center Builders, Tech Companies, and Construction Unions',
    corePriority: 'Union Jobs, Fair Wages, and Clear Rules',
    summary:
      'Union members showed up in large numbers on Dec 8 alongside business groups. Both backed passing the rules right away so building and hiring could move forward.',
    keyPoints: [
      'Unions backed the rules because they mandate prevailing wages, local hire, and apprenticeships.',
      'Clear rules keep projects inside San Jose instead of pushing them to nearby cities.',
      'Property taxes and city fees bring millions of dollars for local services.',
    ],
    sourceLabel: 'The Santa Clara and San Jose Inside',
    sourceUrl: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
];

export const STUDENT_OPINIONS: StudentOpinionCard[] = [
  {
    id: 'factions',
    concept: 'AP Gov · Interest Groups and Factions',
    title: 'Competing Factions Pushed Council From Both Sides',
    stanceSummary:
      'Just like James Madison described factions in Federalist No. 10, organized groups fought hard to shape the Dec 8 vote.',
    detail:
      'Groups like People Over Data Centers and Silicon Valley Youth Climate Action pushed for health protections and a 45 day freeze. Unions like UA Local 393 and IBEW 332 teamed up with tech groups to push for jobs and quick standards. KQED reported 264 lobbyist contacts with city officials over data centers in late 2026.',
  },
  {
    id: 'branches',
    concept: 'AP Gov · Branches of Government',
    title: 'City Council, City Agencies, and State Regulators Split the Job',
    stanceSummary:
      'I saw how different branches of government share power at the city and state level.',
    detail:
      'The San Jose City Council wrote the laws, setting zoning rules and fees on Dec 8. Mayor Matt Mahan shaped the agenda, while executive offices like Planning, Code Enforcement, and San José Clean Energy run permit checks and audits. State agencies like the California Energy Commission license huge plants, and courts handle legal fights.',
  },
  {
    id: 'policy',
    concept: 'AP Gov · Public Policy and Enforcement',
    title: 'Passing a Rule Is Only Half the Job',
    stanceSummary:
      'Watching the jump from the Nov 17 freeze to the Dec 8 vote taught me that public policy depends on follow through.',
    detail:
      'Even after Council voted 10 to 1 to end the freeze, about 12 projects still need individual permits, energy checks, and noise tests. Those rules only protect neighbors if the city enforces them out in the open.',
  },
];

export const TARGET_AUDIENCES: TargetAudienceItem[] = [
  {
    id: 'households',
    group: 'San Jose Homeowners and Renters',
    whyTheyCare: 'Monthly electric bills, nonstop fan hum, and diesel exhaust near neighborhoods.',
    hookMessage:
      'Since the pause ended on Dec 8, anyone living within 1,500 feet of a proposed site now gets mandatory notice before permits are decided.',
  },
  {
    id: 'students',
    group: 'Students and Youth Climate Advocates',
    whyTheyCare: 'We use AI every day, and we will live with these energy and water choices.',
    hookMessage:
      'Youth speakers helped push Council to pass 100% renewable power and recycled water rules. Now comes making sure developers follow them.',
  },
  {
    id: 'taxpayers',
    group: 'Local Taxpayers and Small Businesses',
    whyTheyCare: 'City budgets, grid reliability during heat waves, and local housing funds.',
    hookMessage:
      'The $50,101 per MW energy fee and $5.20 per sq. ft. housing fee will test whether developer payments actually cover grid strain.',
  },
  {
    id: 'workers',
    group: 'Tech Workers and Union Trades',
    whyTheyCare: 'Cleaner AI infrastructure paired with solid union construction jobs.',
    hookMessage:
      'The new rules tie roughly 12 queued builds directly to prevailing wages, local hiring, and union apprenticeships.',
  },
];

export const POLICY_PROPOSALS: PolicyProposal[] = [
  {
    id: 'carbon-neutral',
    number: '01',
    statusBadge: 'PASSED 10 to 1 · Dec 8, 2026',
    title: '100% Clean Power and Generator Caps',
    shortSummary:
      'Sites using 10 MW or more must run on 100% renewable electricity, cap diesel tests at 25 hours a year, and keep noise under 55 dB.',
    mechanism:
      'Taking effect right away on Dec 8, big data centers must buy 100% clean power, limit routine Tier 4 diesel generator tests to 25 hours per unit each year on weekdays, and meet a 55 decibel noise limit near homes.',
    residentEffects:
      'Cuts direct carbon pollution from nonstop AI computing and puts hard caps on generator smoke and fan noise next to homes.',
    tradeoffs:
      'Advocates and Councilmember Campos warned that reviewing roughly 12 sites one by one still misses combined strain on the grid and low frequency rumble.',
    sourceLabel: 'KQED and San Jose Inside',
    sourceUrl: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'potable-water',
    number: '02',
    statusBadge: 'PASSED 10 to 1 · Dec 8, 2026',
    title: 'Ban Drinking Water Cooling',
    shortSummary:
      'Data centers cannot use tap water for cooling. They must use 100% recycled water or closed loop low water cooling.',
    mechanism:
      'New sites cannot use city drinking water in evaporative towers and cannot dump cooling wastewater straight into city sewers. They have to use recycled water, closed systems, or haul wastewater off site.',
    residentEffects:
      'Saves Santa Clara County drinking water during dry years and requires regular water audits for large campuses.',
    tradeoffs:
      'Low water and air cooled systems use more electricity on hot afternoons, adding more demand to the power grid.',
    sourceLabel: 'City of San Jose and San Jose Inside',
    sourceUrl:
      'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'impact-fees',
    number: '03',
    statusBadge: 'PASSED 10 to 1 · Dec 8, 2026',
    title: 'Grid Fees, Housing Fees, and Union Rules',
    shortSummary:
      'Requires a $50,101 per MW energy fee, a $5.20 per sq. ft. linkage fee, 1,500 foot neighbor notice, and union wages.',
    mechanism:
      'Large data centers must pay $50,101 per megawatt into an Energy Reliability Fee plus $5.20 per sq. ft. for housing linkage fees, hire prevailing wage union workers, and notify neighbors within 1,500 feet instead of 1,000 feet.',
    residentEffects:
      'Brings in millions of dollars for grid reliability and affordable housing while backing union jobs and wider hearing notice.',
    tradeoffs:
      'Neighbors say per MW fees will not help much if monthly electric rates go up or if projects get approved without studying their combined impact.',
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
      'Official City of San Jose Planning page listing the new Uniform Development Standards, Energy Reliability Fee, linkage fees, water bans, and generator limits.',
    url: 'https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects',
  },
  {
    id: 'cec-primary',
    outlet: 'California Energy Commission',
    category: 'Official Government',
    title: 'California Energy Commission Licensing and Facility Filings',
    description:
      'Official California state agency records for power licensing, including Microsoft’s Alviso campus (48 MW starting server capacity and 99 MW max load).',
    url: 'https://www.energy.ca.gov/',
  },
  {
    id: 'kqed-dec8',
    outlet: 'KQED',
    category: 'News Reporting',
    title: 'San Jose Approves Data Center Standards, Bucking Moratorium Trend',
    description:
      'Report on the Dec 8, 2026 vote (10 to 1) passing strict rules right away, Pamela Campos’s lone dissent, and 264 lobbyist contacts in late 2026.',
    url: 'https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend',
  },
  {
    id: 'sj-spotlight-dec8',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Adopts Development Standards for Data Centers',
    description:
      'Coverage of the Dec 8 vote covering sites of 10 MW or more, protests outside City Hall, union support, and resident worries about low frequency noise.',
    url: 'https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/',
  },
  {
    id: 'sj-inside-dec8',
    outlet: 'San Jose Inside',
    category: 'News Reporting',
    title: 'San Jose OKs Strict Rules on New Data Centers',
    description:
      'Summary of the Dec 8 rules, including lowering the cutoff from 20 MW to 10 MW, the 55 dB noise cap, drinking water ban, and union rules.',
    url: 'https://www.sanjoseinside.com/news/san-jose-oks-strict-rules-on-new-data-centers/',
  },
  {
    id: 'santa-clara-dec8',
    outlet: 'The Santa Clara',
    category: 'Community and Campus Reporting',
    title: 'City of San Jose Passes New Datacenter Regulations',
    description:
      'Report from the Dec 8 hearing covering roughly 220 public comments, union turnout, Campos’s 45 day pause memo, and People Over Data Centers.',
    url: 'https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/',
  },
  {
    id: 'sj-spotlight-nov17',
    outlet: 'San José Spotlight',
    category: 'News Reporting',
    title: 'San Jose Enacts Temporary Data Center Moratorium (Nov 17, 2026)',
    description:
      'Story explaining the Nov 17 emergency pause affecting about 12 pending projects and the 250 MW Disk Drive plan in Alviso.',
    url: 'https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/',
  },
];
