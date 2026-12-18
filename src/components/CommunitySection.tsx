import {useState} from 'react';
import {
  ShieldAlert,
  TrendingUp,
  CheckCircle2,
  PenLine,
  Users,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import {
  STAKEHOLDER_PERSPECTIVES,
  STUDENT_OPINIONS,
  TARGET_AUDIENCES,
} from '../data/reportData';

interface CommunitySectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'perspectives', label: 'Four Main Groups'},
  {id: 'student-take', label: 'My Personal Opinion'},
];

export default function CommunitySection({activeTab, onTabChange}: CommunitySectionProps) {
  const [alvisoImgErr, setAlvisoImgErr] = useState(false);

  return (
    <section id="community" className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">03. Community</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Residents, Groups, Officials, and Business</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              What People in San Jose Say
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Community section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-1.5"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'border border-[#61A6AB] bg-[#605951] text-[#FBEEC2] shadow-[inset_0_-3px_0_#61A6AB]'
                      : 'text-[#605951] hover:bg-[#ACCEC0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subview 1: Four Main Groups */}
        {activeTab === 'perspectives' && (
          <div key="perspectives" className="animate-page-enter mt-10 space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#605951]">
                  This argument is not just tech versus the environment. Regular families, climate
                  groups, city leaders, union workers, and companies all care about different things:
                  electric bills, jobs, clean air, and city tax money.
                </p>
              </div>
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                  {!alvisoImgErr ? (
                    <img
                      src="./src/assets/real/alviso_sj.jpg"
                      alt="Alviso baylands and trail in North San Jose, California"
                      referrerPolicy="no-referrer"
                      onError={() => setAlvisoImgErr(true)}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                      Alviso, San Jose Baylands
                    </div>
                  )}
                  <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                    Fig. 3: Alviso in North San Jose (Vlad Butsky, Wikimedia Commons, CC BY 2.0).
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-[#C1B398] pb-4">
                  <ShieldAlert className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#605951]">
                      What Residents and Climate Groups Worry About
                    </h2>
                    <p className="text-xs text-[#605951]">Alviso and North San Jose</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#605951]">
                  <li>
                    <strong>Electric Bills:</strong> Bigger substations cost money, and neighbors
                    fear households will end up paying more.
                  </li>
                  <li>
                    <strong>Combined Impact:</strong> <em>People Over Data Centers</em>,{' '}
                    <em>Silicon Valley Youth Climate Action</em>, and <em>Mothers Out Front</em>{' '}
                    say checking sites one by one hides the total strain.
                  </li>
                  <li>
                    <strong>Air and Noise:</strong> People want limits on diesel generator fumes,
                    constant fan hum, and late notice before votes happen.
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-[#C1B398] pb-4">
                  <TrendingUp className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#605951]">
                      What City Leaders and Businesses Say
                    </h2>
                    <p className="text-xs text-[#605951]">Jobs, Tax Money, and Clear Rules</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#605951]">
                  <li>
                    <strong>Keeping Tech in San Jose:</strong> Supporters want AI computing and
                    major employers to stay in the city.
                  </li>
                  <li>
                    <strong>Union Jobs:</strong> Construction unions backed the Dec 8 vote because
                    the rules require prevailing wages and local hiring.
                  </li>
                  <li>
                    <strong>Tougher Guardrails:</strong> Ten councilmembers said 100% clean power,
                    zero drinking water cooling, and $50,101 per MW fees do enough.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8">
              <div className="flex flex-col gap-3 border-b border-[#C1B398] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                    All Four Groups Side by Side
                  </h2>
                  <p className="mt-1 text-xs text-[#605951]">
                    Here is what each group argued at City Hall, taken from meeting records and
                    local news.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTabChange('student-take')}
                  className="text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0] self-start sm:self-auto"
                >
                  Read My Personal Opinion →
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {STAKEHOLDER_PERSPECTIVES.map((perspective) => (
                  <article
                    key={perspective.id}
                    className="flex flex-col justify-between rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#FBEEC2] p-5 sm:p-6"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#605951]">
                        {perspective.roleDescription}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#605951]">
                        {perspective.group}
                      </h3>
                      <p className="mt-2 rounded border border-[#C1B398] bg-[#DEEBE5] px-3 py-1.5 text-xs text-[#605951]">
                        <strong>Main Goal:</strong> {perspective.corePriority}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#605951]">
                        {perspective.summary}
                      </p>

                      <div className="mt-4 border-t border-[#C1B398] pt-3">
                        <p className="text-xs font-bold text-[#605951]">Main Points</p>
                        <ul className="mt-2.5 space-y-2">
                          {perspective.keyPoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#605951]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#605951]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#C1B398] pt-3">
                      <a
                        href={perspective.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        <span>Source: {perspective.sourceLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Subview 2: My Personal Opinion */}
        {activeTab === 'student-take' && (
          <div key="student-take" className="animate-page-enter mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#605951]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span className="border-b-2 border-[#61A6AB] pb-0.5">
                    1. Why I Chose This Topic
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  From My Phone Screen to San Jose City Hall
                </h2>
                <p className="text-sm leading-relaxed text-[#605951]">
                  I use AI tools every day, and it is easy to forget they run on real buildings
                  using huge amounts of power. When San Jose argued over roughly 12 data center
                  plans in late 2026, including a reported 250 MW Google site in Alviso{' '}
                  <a
                    href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                  >
                    [San José Spotlight]
                  </a>
                  , it made AP Government feel real. I could watch{' '}
                  <strong>interest groups and factions</strong>, <strong>public policy</strong>, and{' '}
                  <strong>branches of government</strong> play out in my own city.
                </p>
              </article>

              <article className="rounded-xl border-2 border-[#61A6AB] bg-[#ACCEC0] p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#605951]">
                  <PenLine className="h-4 w-4" aria-hidden="true" />
                  <span className="border-b-2 border-[#605951] pb-0.5">
                    2. My Personal Opinion (My Viewpoint, Not Established Fact)
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  My Personal Opinion: Check Combined Impacts and Enforce the Rules
                </h2>
                <div className="rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-4 space-y-3 text-sm leading-relaxed text-[#605951]">
                  <p>
                    Here, <strong>AI related proposals or projects</strong> means large commercial
                    data centers and research campuses asking for 10 megawatts or more of continuous
                    power to run AI computing. San Jose’s December 8 ordinance requiring 100%
                    renewable power, banning drinking water cooling, and charging reliability fees
                    helps{' '}
                    <a
                      href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                    >
                      [KQED]
                    </a>
                    . Still, <strong>case by case permits alone are not enough</strong>.
                  </p>
                  <p>
                    In my view,{' '}
                    <strong>
                      local government should require cumulative impact studies for AI related
                      proposals or projects and enforce the rules strictly through public
                      enforcement
                    </strong>
                    . When about a dozen sites tap into the same grid, checking them one at a time
                    misses how their power use, electric rate pressure, diesel exhaust, and fan noise
                    add up. Good rules only work if city inspectors actually check sites and share
                    the results with the public.
                  </p>
                </div>
              </article>
            </div>

            {/* 3. Both Sides */}
            <div className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  3. Both Sides
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  Supporters vs. Critics of Data Center Growth
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-[#C1B398] border-l-4 border-l-[#61A6AB] bg-[#FBEEC2] p-5 space-y-3">
                  <p className="font-mono text-xs font-bold text-[#605951]">
                    Supporters (Mayor, 10 Councilmembers, Builders, and Unions)
                  </p>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#605951]">
                    <li>
                      • <strong>Taxes and Fees:</strong> Keeping sites in San Jose brings property
                      taxes, $5.20 per sq. ft. housing fees, and $50,101 per MW grid fees{' '}
                      <a
                        href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [KQED]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Union Jobs:</strong> The new rules require prevailing wages, local
                      hiring, and apprenticeships{' '}
                      <a
                        href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [The Santa Clara]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Rules Already Passed:</strong> 100% clean power and a drinking water
                      ban address environmental worries without stopping growth.
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-[#C1B398] border-l-4 border-l-[#605951] bg-[#FBEEC2] p-5 space-y-3">
                  <p className="font-mono text-xs font-bold text-[#605951]">
                    Critics (Residents, Climate Groups, and CM Campos)
                  </p>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#605951]">
                    <li>
                      • <strong>Higher Electric Bills:</strong> Adding hundreds of megawatts of 24/7
                      demand could strain the grid and push up home bills{' '}
                      <a
                        href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [The Santa Clara]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Noise and Diesel Exhaust:</strong> Alviso residents say 55 dB rules
                      still miss deep rumble noise and worry about diesel generator fleets{' '}
                      <a
                        href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [San José Spotlight]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Wanted More Time:</strong> Advocates and Councilmember Campos pushed
                      for 45 more days to study total impacts first{' '}
                      <a
                        href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [KQED]
                      </a>
                      .
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. What I Learned About Local Government */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#605951]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="border-b-2 border-[#61A6AB] pb-0.5">
                  4. What I Learned About Local Government
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                Three AP Gov Lessons From City Hall
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#605951]">
                Following the Nov 17 freeze and the Dec 8 vote showed me how interest groups and
                factions, branches of government, and public policy really work close to home.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {STUDENT_OPINIONS.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#DEEBE5] p-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#605951]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.concept}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#605951]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#605951]">
                        {item.stanceSummary}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#605951]">{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-[#C1B398] pt-10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#605951]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span className="border-b-2 border-[#61A6AB] pb-0.5">Who Feels the Impact</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                Four Groups Affected in San Jose
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#605951]">
                Data centers affect more than tech companies. Here is what each group has riding on
                these rules.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {TARGET_AUDIENCES.map((aud) => (
                  <div
                    key={aud.id}
                    className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#605951]">{aud.group}</h3>
                    <p className="mt-2 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                      At stake: {aud.whyTheyCare}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#605951]">{aud.hookMessage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
