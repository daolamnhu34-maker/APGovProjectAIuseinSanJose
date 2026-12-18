import {useState} from 'react';
import {ArrowRight, Zap, MapPin} from 'lucide-react';
import type {PageId} from '../data/reportData';

interface HeroSectionProps {
  onNavigate: (page: PageId, subTab?: string) => void;
}

interface ChapterCard {
  page: PageId;
  subTab?: string;
  chapter: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const CHAPTER_CARDS: ChapterCard[] = [
  {
    page: 'crossroads',
    subTab: 'brief',
    chapter: '01. Crossroads',
    title: 'What Happened in San Jose',
    description: 'Why the city paused data center permits in November, then voted 10 to 1 to lift the freeze.',
    image: './src/assets/real/ca_substation.jpg',
    imageAlt: 'California electrical substation and overhead power transmission lines',
  },
  {
    page: 'crossroads',
    subTab: 'map',
    chapter: '01B. Sites',
    title: 'Where Projects Are Planned',
    description: 'See the five main data center sites and power hubs from Alviso to South San Jose.',
    image: './src/assets/real/alviso_sj.jpg',
    imageAlt: 'Alviso baylands and trail in North San Jose',
  },
  {
    page: 'hidden-costs',
    subTab: 'explorer',
    chapter: '02. Hidden Costs',
    title: 'Power, Water, Noise, and Air',
    description: 'Compare megawatts to city demand, and look at fan hum, backup diesel, and cooling water.',
    image: './src/assets/real/datacenter_roof.jpg',
    imageAlt: 'Aerial photo of a data center rooftop with cooling towers and backup generators',
  },
  {
    page: 'community',
    subTab: 'perspectives',
    chapter: '03. Community',
    title: 'What People Think',
    description: 'Read what neighbors, climate groups, city leaders, union workers, and I think.',
    image: './src/assets/real/ca_powerlines.jpg',
    imageAlt: 'High voltage power transmission tower in California',
  },
  {
    page: 'policy',
    subTab: 'standards',
    chapter: '04. Policy',
    title: 'The New Rules and Who Decides',
    description: 'See what passed 10 to 1 on Dec 8, what failed, and how local government shares authority.',
    image: './src/assets/real/sj_city_hall.jpg',
    imageAlt: 'San Jose City Hall glass rotunda',
  },
  {
    page: 'take-action',
    subTab: 'outreach',
    chapter: '05. Take Action',
    title: 'How You Can Speak Up',
    description: 'Find your representatives, follow city hearings, and draft a quick letter.',
    image: './src/assets/real/sj_skyline_wide.jpg',
    imageAlt: 'Panoramic photo of San Jose and Silicon Valley from the foothills',
  },
];

export default function HeroSection({onNavigate}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="home" className="animate-page-enter bg-[#DEEBE5] py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Intro Box */}
        <div className="rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-block border-b-2 border-[#61A6AB] pb-1 text-xs font-bold tracking-wider text-[#605951] sm:text-sm">
                Powering AI, At What Cost? · AP Government Project · San Jose, CA
              </p>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#605951] sm:text-5xl leading-[1.08]">
                AI Tools Use Real Power. San Jose Is Deciding Who Pays for It.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#605951] sm:text-lg">
                Every time you send a prompt, real servers in real buildings burn electricity and
                need cooling. Around a dozen big data centers want to build in San Jose. That puts
                our city in a tough spot between new tech jobs and neighborhood electric bills,
                noise, and air quality.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('crossroads', 'brief')}
                  className="inline-flex items-center gap-2.5 rounded-md border border-[#61A6AB] bg-[#605951] px-6 py-3.5 text-sm font-bold text-[#FBEEC2] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                >
                  <Zap className="h-4 w-4 text-[#ACCEC0]" aria-hidden="true" />
                  <span>Start Here</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('crossroads', 'map')}
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#DEEBE5] px-5 py-3 text-xs font-bold text-[#605951] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ACCEC0]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>See San Jose Sites</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('take-action', 'outreach')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#C1B398] bg-[#FBEEC2] px-5 py-3 text-xs font-bold text-[#605951] whitespace-nowrap shrink-0 transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                >
                  <span>Take Action</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                {!heroImgError ? (
                  <img
                    src="./src/assets/real/sj_skyline_night.jpg"
                    alt="Night photograph of the San Jose skyline and electrical transmission tower"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                ) : (
                  <div className="flex h-64 w-full items-center justify-center bg-[#ACCEC0] text-sm font-semibold text-[#605951]">
                    San Jose Skyline and Electrical Transmission Lines
                  </div>
                )}
                <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs text-[#605951]">
                  Downtown San Jose skyline and power lines at dusk (Ben Loomis, Wikimedia Commons,
                  CC BY 2.0).
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Three Quick Facts */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#C1B398] pt-7 sm:grid-cols-3">
            <div className="rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#DEEBE5] p-5">
              <p className="text-xs font-bold text-[#605951]">Projects in Line</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#605951] tabular-nums">
                About 12 Sites
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                These projects can move forward again if they meet San Jose&rsquo;s new rules.
              </p>
            </div>

            <div className="rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#DEEBE5] p-5">
              <p className="text-xs font-bold text-[#605951]">Permit Freeze</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#605951] tabular-nums">
                Nov 17 to Dec 8
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                City Council paused approvals for three weeks. A 45 day extension failed.
              </p>
            </div>

            <div className="rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#DEEBE5] p-5">
              <p className="text-xs font-bold text-[#605951]">Dec 8 Final Vote</p>
              <p className="mt-2 font-mono text-2xl font-bold text-[#605951] tabular-nums">
                Passed 10 to 1
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#605951]">
                New rules took effect right away. Councilmember Pamela Campos cast the lone No vote.
              </p>
            </div>
          </div>
        </div>

        {/* Why I Chose This Topic */}
        <div className="flex flex-col gap-4 rounded-xl border border-[#C1B398] bg-[#FBEEC2] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4">
              Why I Picked This Topic
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#605951]">
              I live in Silicon Valley and use AI tools almost every day, so I wanted to see what
              happens behind the screen. Watching San Jose argue over roughly 12 data center
              proposals showed me how interest groups and factions, branches of government, and
              public policy actually work in local government.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('community', 'student-take')}
            className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <span>Read My Personal Opinion</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Separate Chapter Pages */}
        <div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#605951]">Pages</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                Pick a Part of the Story
              </h2>
            </div>
            <p className="text-sm text-[#605951]">
              Click any card below or use the menu at the top to jump to a page.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CHAPTER_CARDS.map((card) => (
              <button
                key={`${card.page}-${card.chapter}`}
                type="button"
                onClick={() => onNavigate(card.page, card.subTab)}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#C1B398] bg-[#FBEEC2] text-left transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]/40"
              >
                <div className="h-44 w-full overflow-hidden border-b border-[#C1B398] bg-[#DEEBE5]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 w-full">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#605951]">
                      <span className="border-b-2 border-[#61A6AB] pb-0.5">{card.chapter}</span>
                    </p>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-[#605951]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#605951]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#C1B398] pt-3 flex items-center justify-between gap-2 text-xs font-bold text-[#605951]">
                    <span className="underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                      Open Page
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
