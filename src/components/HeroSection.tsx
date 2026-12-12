import {useState} from 'react';
import {ArrowRight, Zap, MapPin} from 'lucide-react';
import {type PageId} from '../data/reportData';

interface HeroSectionProps {
  onNavigate: (page: PageId, subTab?: string) => void;
}

interface ChapterCard {
  id: PageId;
  subTab?: string;
  chapter: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  credit: string;
}

const CHAPTER_CARDS: ChapterCard[] = [
  {
    id: 'crossroads',
    subTab: 'brief',
    chapter: '01. Crossroads',
    title: 'A City at a Crossroads',
    description: 'The Nov 17 freeze, Alviso dispute, and the 10–1 Dec 8 vote lifting the pause.',
    image: './src/assets/real/ca_substation.jpg',
    imageAlt: 'Real-life California electrical substation and overhead power transmission lines',
    credit: 'Photo: Johan Jönsson (CC BY-SA 4.0)',
  },
  {
    id: 'crossroads',
    subTab: 'map',
    chapter: '01B. Project Map',
    title: 'Interactive San Jose Site Map',
    description: 'Click documented data center sites from Alviso Baylands to South San Jose.',
    image: './src/assets/real/alviso_sj.jpg',
    imageAlt: 'Real-life photograph of Alviso, San Jose baylands and coastal trail',
    credit: 'Photo: Vlad Butsky (CC BY 2.0)',
  },
  {
    id: 'hidden-costs',
    subTab: 'energy-dashboard',
    chapter: '02. Energy & Impact',
    title: 'Megawatts, Grid & Environmental Costs',
    description: 'Explore MW vs. MWh consumption charts, 24/7 noise, diesel backup, and cooling water.',
    image: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Real-life aerial photo of a data center rooftop with cooling towers and backup generators',
    credit: 'Photo: Rsparks3 (CC0)',
  },
  {
    id: 'community',
    subTab: 'perspectives',
    chapter: '03. Community',
    title: 'The Community Speaks',
    description: 'Residents, environmental groups, officials, union labor, AP Gov stance, and poll.',
    image: './src/assets/real/ca_powerlines.jpg',
    imageAlt: 'Real-life high-voltage transmission line tower carrying electrical supply in California',
    credit: 'Photo: Wikimedia Commons (CC BY-SA 3.0)',
  },
  {
    id: 'policy',
    subTab: 'standards',
    chapter: '04. Policy',
    title: 'Who Has the Power to Change This?',
    description: 'Dec 8 adopted 10–1 standards vs. the rejected 45-day moratorium extension.',
    image: './src/assets/real/sj_city_hall.jpg',
    imageAlt: 'Real-life photograph of San Jose City Hall glass rotunda',
    credit: 'Photo: HarshLight (CC BY 2.0)',
  },
  {
    id: 'take-action',
    subTab: 'outreach',
    chapter: '05. Take Action',
    title: 'Make Your Voice Count',
    description: 'Contact Senators & Councilmembers, join advocacy campaigns, and write your letter.',
    image: './src/assets/real/sj_skyline_wide.jpg',
    imageAlt: 'Real-life panoramic photograph of San Jose and Silicon Valley from the foothills',
    credit: 'Photo: Michael / Wikimedia (CC BY 2.0)',
  },
];

export default function HeroSection({onNavigate}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="animate-page-enter relative overflow-hidden bg-[#080A0F]">
      {/* Dramatic Hero Canvas with real San Jose skyline photograph */}
      <div className="relative border-b border-slate-800/80">
        <div className="absolute inset-0">
          {!heroImgError ? (
            <img
              src="./src/assets/real/sj_skyline_night.jpg"
              alt="Real-life night photograph of the San Jose skyline and electrical transmission tower"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="h-full w-full object-cover object-center opacity-50"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#0D111A] via-[#131823] to-[#080A0F]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080A0F]/85 via-[#080A0F]/65 to-[#080A0F]" />
          <div className="bg-grid-pattern absolute inset-0 opacity-40" />
        </div>

        {/* Animated electrical grid SVG (Orange, Yellow & Blue transmission lines) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        >
          <defs>
            <linearGradient id="gridLineOrange" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#FACC15" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <path
            d="M 80 560 C 280 480, 420 510, 620 420 C 820 330, 1020 360, 1360 220"
            fill="none"
            stroke="rgba(255, 107, 26, 0.2)"
            strokeWidth="1.5"
          />
          <path
            d="M 80 560 C 280 480, 420 510, 620 420 C 820 330, 1020 360, 1360 220"
            fill="none"
            stroke="url(#gridLineOrange)"
            strokeWidth="2"
            className="animate-grid-flow"
          />

          <path
            d="M 140 640 C 380 580, 560 540, 790 480 C 980 430, 1180 440, 1380 340"
            fill="none"
            stroke="rgba(56, 189, 248, 0.2)"
            strokeWidth="1.2"
          />
          <path
            d="M 140 640 C 380 580, 560 540, 790 480 C 980 430, 1180 440, 1380 340"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            className="animate-grid-flow"
          />

          <circle cx="620" cy="420" r="4" fill="#FACC15" fillOpacity="0.85" />
          <circle cx="620" cy="420" r="10" fill="none" stroke="#FACC15" strokeOpacity="0.35" />
          <circle cx="1020" cy="350" r="4" fill="#38BDF8" fillOpacity="0.9" />
          <circle cx="1020" cy="350" r="10" fill="none" stroke="#38BDF8" strokeOpacity="0.35" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider text-[#FACC15] sm:text-sm">
              Powering AI, At What Cost?{' '}
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>{' '}
              <span className="text-[#38BDF8]">AP Government Civic Investigation · San Jose, CA</span>
            </p>

            <p className="mt-3 text-base font-medium italic text-slate-300 sm:text-lg">
              The hidden impact of AI data centers on San Jose&rsquo;s communities.
            </p>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.05]">
              THE AI REVOLUTION HAS A{' '}
              <span className="text-energy-gradient">POWER PROBLEM.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Behind every AI-generated answer is a massive infrastructure that consumes electricity,
              requires cooling, and puts pressure on local communities. San Jose is facing an
              important question: How much should the city sacrifice to power the future of AI?
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('crossroads', 'brief')}
                className="card-hover-sheen inline-flex items-center gap-3 rounded-md bg-[#FF6B1A] px-7 py-4 text-sm font-bold tracking-wide text-[#080A0F] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                EXPLORE THE ISSUE
              </button>

              <button
                type="button"
                onClick={() => onNavigate('crossroads', 'map')}
                className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/60 bg-[#0D111A]/85 px-5 py-4 text-xs font-semibold tracking-wide text-[#38BDF8] whitespace-nowrap shrink-0 transition-colors hover:bg-[#38BDF8] hover:text-[#080A0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>View San Jose Map</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('take-action', 'outreach')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0D111A]/85 px-5 py-4 text-xs font-semibold tracking-wide text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#FACC15] hover:text-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <span>Take Action Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-[11px] text-slate-400">
              Background Photo: Downtown San Jose skyline and power transmission lines at twilight
              (Ben Loomis / Wikimedia Commons, CC BY 2.0).
            </p>
          </div>

          {/* Verified Key Facts Strip */}
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-800 bg-slate-800 sm:grid-cols-3">
            <div className="animate-stagger-1 bg-[#0D111A]/95 p-5 sm:p-6">
              <p className="text-xs font-medium text-slate-400">Pipeline Reopened Under New Rules</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-[#FACC15] tabular-nums sm:text-3xl">
                ~12 Proposals
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Active projects eligible to proceed subject to San Jose&rsquo;s adopted uniform standards
              </p>
            </div>

            <div className="animate-stagger-2 bg-[#0D111A]/95 p-5 sm:p-6">
              <p className="text-xs font-medium text-slate-400">Temporary Freeze Window</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-[#38BDF8] tabular-nums sm:text-3xl">
                Nov 17 – Dec 8
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                3-week emergency pause lifted after Dec 8 adoption (45-day extension rejected)
              </p>
            </div>

            <div className="animate-stagger-3 bg-[#0D111A]/95 p-5 sm:p-6">
              <p className="text-xs font-medium text-slate-400">Dec 8 Final Council Vote</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-[#FF6B1A] tabular-nums sm:text-3xl">
                Passed 10–1
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Uniform standards adopted immediately; Pamela Campos cast the sole dissenting vote
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Investigation Dashboards Directory */}
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 rounded-lg border border-slate-800 bg-[#0D111A] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
              WHY THIS MATTERS TO EVERYDAY SAN JOSE RESIDENTS
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Every AI prompt runs on physical facilities competing for local electricity, drinking
              water reserves, and clean neighborhood air. Read our AP Government student civic stance
              and see who is impacted most.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('community', 'student-take')}
            className="card-hover-sheen inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/70 bg-[#131823] px-4 py-2.5 text-xs font-semibold text-[#FACC15] whitespace-nowrap shrink-0 hover:bg-[#FF6B1A] hover:text-[#080A0F] transition-colors"
          >
            <span>Read AP Gov Student Take</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FF6B1A]">
              INVESTIGATION CHAPTERS
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Open Any Section to Explore in Detail
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Select a chapter below or use the top bar dropdowns to load each view.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTER_CARDS.map((card, index) => (
            <button
              key={`${card.id}-${card.subTab}`}
              type="button"
              onClick={() => onNavigate(card.id, card.subTab)}
              className={`card-hover-sheen animate-stagger-${Math.min(4, index + 1)} group flex flex-col overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A] text-left hover:border-[#FF6B1A] hover:bg-[#131823] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]`}
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-[#0D111A]/25 to-transparent" />
                <span className="absolute bottom-2 right-3 text-[10px] text-slate-300/80">
                  {card.credit}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#FACC15]">
                    {card.chapter}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#FACC15] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                  <span>Open Dashboard</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
